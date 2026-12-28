import {
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  mergeFlashcardStores,
  sanitizeFlashcardCollections,
  sanitizeFlashcardStore,
  type FlashcardCollection,
  type FlashcardStore
} from '@/constants/flashcards/collections.ts';
import {
  EMPTY_REVIEW_STORE,
  FLASHCARD_REVIEWS_KEY,
  newerCard,
  sanitizeReviewCard,
  sanitizeReviewStore,
  type ReviewCard,
  type ReviewStore
} from '@/constants/flashcards/srs.ts';
import {
  mergeSyncedSettings,
  readLocalSettings,
  sanitizeSyncedSettings,
  writeLocalSettings,
  type SyncedSettings
} from '@/utils/synced-settings.ts';
import {
  MOCK_TEST_RESULTS_KEY,
  NO_RESULTS,
  mergeMockResults,
  readMockResults,
  sanitizeMockResults,
  type MockLastResults
} from '@/features/mock-test/last-results.ts';
import { withoutSyncedChanges } from '@/utils/sync-events.ts';
import {
  notifyStorageKey,
  readPersistedValue,
  writeStorageItem
} from '@/utils/use-persistent-state.ts';

/** The new-card count of the review list, which travels with the account row. */
export type ReviewMeta = { newDay: number; newCount: number };

/**
 * What the account row holds (`user_data.data`): the synced settings, the
 * new-card count, the last result of each mock test and the order of the
 * collections. The review cards and the collections have their own tables
 * (`review_cards`, `flashcard_collections`, one row each), so a change sends
 * only what changed.
 */
export type AccountData = {
  /** Ids of the learner's collections, in the order the site lists them. */
  collectionOrder: string[];
  settings: SyncedSettings;
  reviewMeta: ReviewMeta;
  mockResults: MockLastResults;
};

export const EMPTY_ACCOUNT_DATA: AccountData = {
  collectionOrder: [],
  settings: {},
  reviewMeta: {
    newDay: 0,
    newCount: 0
  },
  mockResults: NO_RESULTS
};

/**
 * The account row, and what an older row still holds itself: the review cards (before
 * `review_cards`) and the collections (before `flashcard_collections`).
 */
export type ParsedAccountData = AccountData & {
  legacyCards: Record<string, ReviewCard> | null;
  legacyCollections: FlashcardCollection[] | null;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/** Reads an account row safely (a store at the top level is read too). */
export function parseAccountData(value: unknown): ParsedAccountData {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {
      ...EMPTY_ACCOUNT_DATA,
      legacyCards: null,
      legacyCollections: null
    };
  }

  const record = value as {
    store?: unknown;
    overrides?: unknown;
    collectionOrder?: unknown;
    reviews?: unknown;
    settings?: unknown;
    reviewMeta?: unknown;
    mockResults?: unknown;
  };
  const legacy = record.reviews == null ? null : sanitizeReviewStore(record.reviews);
  const meta = sanitizeReviewStore({
    ...(legacy
      ? {
          newDay: legacy.newDay,
          newCount: legacy.newCount
        }
      : {}),
    ...asRecord(record.reviewMeta)
  });

  const legacyStore = record.store ?? (record.overrides == null ? null : value);

  return {
    collectionOrder: Array.isArray(record.collectionOrder)
      ? record.collectionOrder.filter((id): id is string => typeof id === 'string')
      : [],
    settings: sanitizeSyncedSettings(record.settings),
    reviewMeta: {
      newDay: meta.newDay,
      newCount: meta.newCount
    },
    mockResults: sanitizeMockResults(record.mockResults),
    legacyCards: legacy?.cards ?? null,
    legacyCollections: legacyStore == null ? null : sanitizeFlashcardStore(legacyStore).overrides
  };
}

function mergeReviewMeta(local: ReviewMeta, remote: ReviewMeta): ReviewMeta {
  const newDay = Math.max(local.newDay, remote.newDay);

  return {
    newDay,
    newCount: Math.max(
      local.newDay === newDay ? local.newCount : 0,
      remote.newDay === newDay ? remote.newCount : 0
    )
  };
}

/** This browser's order, then the collections only the account lists. */
function mergeOrder(local: string[], remote: string[]) {
  return [...new Set([...local, ...remote])];
}

/**
 * Both copies changed: each setting keeps its newest value, each mock test the
 * attempt finished last.
 */
export function mergeAccountData(local: AccountData, remote: AccountData): AccountData {
  return {
    collectionOrder: mergeOrder(local.collectionOrder, remote.collectionOrder),
    settings: mergeSyncedSettings(local.settings, remote.settings),
    reviewMeta: mergeReviewMeta(local.reviewMeta, remote.reviewMeta),
    mockResults: mergeMockResults(local.mockResults, remote.mockResults)
  };
}

/** What a sync does with the account row. */
export type SyncPlan =
  | 'nothing' // both unchanged
  | 'pull' // the account changed or this browser just signed in: take it as it is, local data replaced
  | 'push' // only this browser changed: send it as it is
  | 'merge'; // both changed since the last sync: join them, keep the result in both places

/**
 * `synced` is the account version this browser last matched (null: never with
 * this account), `remote` the version now on the account (null: no row yet),
 * `dirty` whether this browser changed anything since. On the first sync
 * with an account (a sign-in), the account wins when it has data: what this
 * browser held is dropped, so another account's data never leaks into it.
 * Only an account with no row yet takes this browser's data.
 */
export function planSync(synced: number | null, remote: number | null, dirty: boolean): SyncPlan {
  if (remote == null) {
    return 'push';
  }

  if (synced == null) {
    return 'pull';
  }

  if (remote === synced) {
    return dirty ? 'push' : 'nothing';
  }

  return dirty ? 'merge' : 'pull';
}

/** A short fingerprint (FNV-1a) of a value's JSON: tells whether it changed since the last sync. */
export function fingerprint(value: unknown): string {
  const text = JSON.stringify(value) ?? '';
  let hash = 0x811c9dc5;

  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return (hash >>> 0).toString(36) + text.length.toString(36);
}

/** A row of `review_cards`: `card` null once the card left the review list. */
export type RemoteCard = { id: string; card: ReviewCard | null };

export function parseRemoteCard(row: { card_id: unknown; card: unknown }): RemoteCard | null {
  if (typeof row.card_id !== 'string' || row.card_id.length === 0) {
    return null;
  }

  return {
    id: row.card_id,
    card: row.card == null ? null : sanitizeReviewCard(row.card)
  };
}

export type CardSync = {
  /** The review cards this browser should hold. */
  cards: Record<string, ReviewCard>;
  /** Fingerprint of each card the account holds, as far as this browser knows. */
  known: Record<string, string>;
  /** Cards to send (null: taken off the list). */
  push: RemoteCard[];
};

/**
 * Brings the review cards level with the account, one card at a time.
 * `local` is what this browser holds, `known` the fingerprints of what the
 * account held at the last sync (so a card whose fingerprint differs was
 * changed here), `rows` the account rows changed since. A card changed on one
 * side only takes that side; changed on both, the copy reviewed most recently
 * wins. A card removed here stays removed; a card removed elsewhere but
 * reviewed here comes back.
 */
export function reconcileCards(
  local: Record<string, ReviewCard>,
  known: Record<string, string>,
  rows: RemoteCard[]
): CardSync {
  const cards = { ...local };
  const nextKnown = { ...known };
  const changed = new Set<string>();

  for (const [id, card] of Object.entries(local)) {
    if (known[id] !== fingerprint(card)) {
      changed.add(id);
    }
  }

  for (const id of Object.keys(known)) {
    if (!(id in local)) {
      changed.add(id);
    }
  }

  for (const row of rows) {
    const remote = row.card;

    if (remote) {
      nextKnown[row.id] = fingerprint(remote);
    } else {
      delete nextKnown[row.id];
    }

    if (!changed.has(row.id)) {
      if (remote) {
        cards[row.id] = remote;
      } else {
        delete cards[row.id];
      }

      continue;
    }

    const mine = local[row.id];

    if (!mine) {
      // Removed here: stays removed (nothing to send when the account removed it too).
      if (!remote) {
        changed.delete(row.id);
      }

      continue;
    }

    if (!remote) {
      continue;
    }

    const winner = newerCard(mine, remote);
    cards[row.id] = winner;

    if (fingerprint(winner) === nextKnown[row.id]) {
      changed.delete(row.id);
    }
  }

  return {
    cards,
    known: nextKnown,
    push: [...changed].map((id) => ({
      id,
      card: cards[id] ?? null
    }))
  };
}

/** A row of `flashcard_collections`: `collection` null once it was deleted. */
export type RemoteCollection = { id: string; collection: FlashcardCollection | null };

/** Null for a row that cannot be read, which must not pass for a deleted one. */
export function parseRemoteCollection(row: {
  collection_id: unknown;
  collection: unknown;
}): RemoteCollection | null {
  if (typeof row.collection_id !== 'string' || row.collection_id.length === 0) {
    return null;
  }

  const id = row.collection_id;

  if (row.collection == null) {
    return {
      id,
      collection: null
    };
  }

  const [collection] = sanitizeFlashcardCollections(
    [
      {
        ...asRecord(row.collection),
        id
      }
    ],
    { keepRemoved: true }
  );

  return collection
    ? {
        id,
        collection
      }
    : null;
}

export type CollectionSync = {
  /** The collections this browser should hold. */
  collections: FlashcardCollection[];
  /** Collections to send (null: deleted). */
  push: RemoteCollection[];
};

type CollectionMap = Map<string, FlashcardCollection>;

function byId(collections: readonly FlashcardCollection[]): CollectionMap {
  return new Map(collections.map((collection) => [collection.id, collection]));
}

function sameCollection(left?: FlashcardCollection, right?: FlashcardCollection) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function storeOf(collection?: FlashcardCollection): FlashcardStore {
  return {
    overrides: collection ? [collection] : [],
    hidden: []
  };
}

/** What the account holds now: what it held at the last sync with the rows changed since. */
export function applyCollectionRows(
  base: readonly FlashcardCollection[],
  rows: readonly RemoteCollection[]
): FlashcardCollection[] {
  const collections = byId(base);

  for (const { id, collection } of rows) {
    if (collection) {
      collections.set(id, collection);
    } else {
      collections.delete(id);
    }
  }

  return [...collections.values()];
}

/**
 * Brings the collections level with the account, one at a time. `base` is what
 * both held at the last sync, `remote` what the account holds now. A collection
 * changed on one side only takes that side (a deletion too); changed on both,
 * its cards are merged against `base`.
 */
export function reconcileCollections(
  local: readonly FlashcardCollection[],
  base: readonly FlashcardCollection[],
  remote: readonly FlashcardCollection[]
): CollectionSync {
  const mine = byId(local);
  const before = byId(base);
  const theirs = byId(remote);
  const collections: FlashcardCollection[] = [];
  const push: RemoteCollection[] = [];

  for (const id of new Set([...mine.keys(), ...theirs.keys()])) {
    const here = mine.get(id);
    const there = theirs.get(id);
    const last = before.get(id);
    let kept: FlashcardCollection | undefined;

    if (sameCollection(here, last)) {
      kept = there;
    } else if (sameCollection(there, last)) {
      kept = here;
    } else {
      [kept] = mergeFlashcardStores(storeOf(here), storeOf(there), storeOf(last)).overrides;
    }

    if (kept) {
      collections.push(kept);
    }

    if (!sameCollection(kept, there)) {
      push.push({
        id,
        collection: kept ?? null
      });
    }
  }

  return {
    collections,
    push
  };
}

/** In the account's order; a collection it does not list goes last. */
export function orderCollections(
  collections: readonly FlashcardCollection[],
  order: readonly string[]
): FlashcardCollection[] {
  const place = new Map(order.map((id, index) => [id, index]));
  const placeOf = (collection: FlashcardCollection) => place.get(collection.id) ?? order.length;

  return [...collections].sort((left, right) => placeOf(left) - placeOf(right));
}

function readLocalStore(): FlashcardStore {
  return readPersistedValue(
    FLASHCARD_COLLECTIONS_KEY,
    EMPTY_FLASHCARD_STORE,
    sanitizeFlashcardStore
  );
}

function readLocalReviews(): ReviewStore {
  return readPersistedValue(FLASHCARD_REVIEWS_KEY, EMPTY_REVIEW_STORE, sanitizeReviewStore);
}

export function readLocalAccountData(): AccountData {
  const reviews = readLocalReviews();

  return {
    collectionOrder: readLocalCollections().map((collection) => collection.id),
    settings: readLocalSettings(),
    reviewMeta: {
      newDay: reviews.newDay,
      newCount: reviews.newCount
    },
    mockResults: readMockResults()
  };
}

export function readLocalCollections(): FlashcardCollection[] {
  return readLocalStore().overrides;
}

export function readLocalCards(): Record<string, ReviewCard> {
  return readLocalReviews().cards;
}

type LocalRows = {
  collections?: FlashcardCollection[];
  cards?: Record<string, ReviewCard>;
};

/**
 * Makes this browser hold exactly `data` (and the collections and cards, when given), without
 * reporting it as a change: a synced setting the data does not have is
 * removed here too. Only the keys whose value differs are written, and only
 * their open pages refresh.
 */
export function writeLocalAccountData(data: AccountData, { collections, cards }: LocalRows = {}) {
  const localStore = readLocalStore();
  const store: FlashcardStore = collections
    ? {
        overrides: collections,
        hidden: []
      }
    : localStore;
  const local = readLocalAccountData();
  const localReviews = readLocalReviews();
  const reviews: ReviewStore = {
    cards: cards ?? localReviews.cards,
    ...data.reviewMeta
  };
  const settings: SyncedSettings = { ...data.settings };

  for (const key of Object.keys(local.settings)) {
    settings[key] ??= {
      value: null,
      at: 0
    };
  }

  withoutSyncedChanges(() => {
    const changed: string[] = [];

    if (JSON.stringify(localStore) !== JSON.stringify(store)) {
      writeStorageItem(FLASHCARD_COLLECTIONS_KEY, JSON.stringify(store));
      changed.push(FLASHCARD_COLLECTIONS_KEY);
    }

    if (JSON.stringify(localReviews) !== JSON.stringify(reviews)) {
      writeStorageItem(FLASHCARD_REVIEWS_KEY, JSON.stringify(reviews));
      changed.push(FLASHCARD_REVIEWS_KEY);
    }

    if (JSON.stringify(local.mockResults) !== JSON.stringify(data.mockResults)) {
      writeStorageItem(MOCK_TEST_RESULTS_KEY, JSON.stringify(data.mockResults));
      changed.push(MOCK_TEST_RESULTS_KEY);
    }

    [...changed, ...writeLocalSettings(settings)].forEach(notifyStorageKey);
  });
}

/** Removes everything the account holds from this browser, without reporting it as a change. */
export function clearLocalAccountData() {
  writeLocalAccountData(EMPTY_ACCOUNT_DATA, {
    collections: [],
    cards: {}
  });
}
