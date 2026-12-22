import {
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  mergeFlashcardStores,
  sanitizeFlashcardStore,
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
import { withoutSyncedChanges } from '@/utils/sync-events.ts';
import {
  notifyStorageKey,
  readPersistedValue,
  writeStorageItem
} from '@/utils/use-persistent-state.ts';

/** The new-card count of the review list, which travels with the account row. */
export type ReviewMeta = { newDay: number; newCount: number };

/**
 * What the account row holds (`user_data.data`): the collections, the synced
 * settings and the new-card count. The review cards have their own table
 * (`review_cards`, one row per card), so a grade sends one card only.
 */
export type AccountData = {
  store: FlashcardStore;
  settings: SyncedSettings;
  reviewMeta: ReviewMeta;
};

export const EMPTY_ACCOUNT_DATA: AccountData = {
  store: EMPTY_FLASHCARD_STORE,
  settings: {},
  reviewMeta: { newDay: 0, newCount: 0 }
};

/** The account row, and the review cards an older row still holds (before `review_cards`). */
export type ParsedAccountData = AccountData & { legacyCards: Record<string, ReviewCard> | null };

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/** Reads an account row safely (a store at the top level is read too). */
export function parseAccountData(value: unknown): ParsedAccountData {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ...EMPTY_ACCOUNT_DATA, legacyCards: null };
  }

  const record = value as {
    store?: unknown;
    reviews?: unknown;
    settings?: unknown;
    reviewMeta?: unknown;
  };
  const legacy = record.reviews == null ? null : sanitizeReviewStore(record.reviews);
  const meta = sanitizeReviewStore({
    ...(legacy ? { newDay: legacy.newDay, newCount: legacy.newCount } : {}),
    ...asRecord(record.reviewMeta)
  });

  return {
    store: sanitizeFlashcardStore(record.store ?? value),
    settings: sanitizeSyncedSettings(record.settings),
    reviewMeta: { newDay: meta.newDay, newCount: meta.newCount },
    legacyCards: legacy?.cards ?? null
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

/**
 * Both copies changed: collections are merged against `baseStore` (what both
 * held at the last sync, so a removal on either side stays), each setting
 * keeps its newest value.
 */
export function mergeAccountData(
  local: AccountData,
  remote: AccountData,
  baseStore?: FlashcardStore | null
): AccountData {
  return {
    store: mergeFlashcardStores(local.store, remote.store, baseStore),
    settings: mergeSyncedSettings(local.settings, remote.settings),
    reviewMeta: mergeReviewMeta(local.reviewMeta, remote.reviewMeta)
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

  return { id: row.card_id, card: row.card == null ? null : sanitizeReviewCard(row.card) };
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
    push: [...changed].map((id) => ({ id, card: cards[id] ?? null }))
  };
}

function readLocalReviews(): ReviewStore {
  return readPersistedValue(FLASHCARD_REVIEWS_KEY, EMPTY_REVIEW_STORE, sanitizeReviewStore);
}

export function readLocalAccountData(): AccountData {
  const reviews = readLocalReviews();

  return {
    store: readPersistedValue(
      FLASHCARD_COLLECTIONS_KEY,
      EMPTY_FLASHCARD_STORE,
      sanitizeFlashcardStore
    ),
    settings: readLocalSettings(),
    reviewMeta: { newDay: reviews.newDay, newCount: reviews.newCount }
  };
}

export function readLocalCards(): Record<string, ReviewCard> {
  return readLocalReviews().cards;
}

/**
 * Makes this browser hold exactly `data` (and `cards`, when given), without
 * reporting it as a change: a synced setting the data does not have is
 * removed here too. Only the keys whose value differs are written, and only
 * their open pages refresh.
 */
export function writeLocalAccountData(data: AccountData, cards?: Record<string, ReviewCard>) {
  const local = readLocalAccountData();
  const localReviews = readLocalReviews();
  const reviews: ReviewStore = { cards: cards ?? localReviews.cards, ...data.reviewMeta };
  const settings: SyncedSettings = { ...data.settings };

  for (const key of Object.keys(local.settings)) {
    settings[key] ??= { value: null, at: 0 };
  }

  withoutSyncedChanges(() => {
    const changed: string[] = [];

    if (JSON.stringify(local.store) !== JSON.stringify(data.store)) {
      writeStorageItem(FLASHCARD_COLLECTIONS_KEY, JSON.stringify(data.store));
      changed.push(FLASHCARD_COLLECTIONS_KEY);
    }

    if (JSON.stringify(localReviews) !== JSON.stringify(reviews)) {
      writeStorageItem(FLASHCARD_REVIEWS_KEY, JSON.stringify(reviews));
      changed.push(FLASHCARD_REVIEWS_KEY);
    }

    [...changed, ...writeLocalSettings(settings)].forEach(notifyStorageKey);
  });
}
