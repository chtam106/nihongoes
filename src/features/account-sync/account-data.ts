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
  mergeReviewStores,
  sanitizeReviewStore,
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

/**
 * What the account row holds (`user_data.data`): the collections, the
 * review progress and the synced settings.
 */
export type AccountData = {
  store: FlashcardStore;
  reviews: ReviewStore;
  settings: SyncedSettings;
};

export const EMPTY_ACCOUNT_DATA: AccountData = {
  store: EMPTY_FLASHCARD_STORE,
  reviews: EMPTY_REVIEW_STORE,
  settings: {}
};

/** Reads an account row safely (a store at the top level is read too). */
export function parseAccountData(value: unknown): AccountData {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return EMPTY_ACCOUNT_DATA;
  }

  const record = value as { store?: unknown; reviews?: unknown; settings?: unknown };

  return {
    store: sanitizeFlashcardStore(record.store ?? value),
    reviews: sanitizeReviewStore(record.reviews),
    settings: sanitizeSyncedSettings(record.settings)
  };
}

/** Both copies changed: collections and review cards are joined, each setting keeps its newest value. */
export function mergeAccountData(local: AccountData, remote: AccountData): AccountData {
  return {
    store: mergeFlashcardStores(local.store, remote.store),
    reviews: mergeReviewStores(local.reviews, remote.reviews),
    settings: mergeSyncedSettings(local.settings, remote.settings)
  };
}

/** What a sync does with the two copies. */
export type SyncPlan =
  | 'nothing' // both unchanged
  | 'pull' // only the account changed: take it as it is (so a removal elsewhere stays removed)
  | 'push' // only this browser changed: send it as it is
  | 'merge'; // both changed (or first sign-in here): join them, keep the result in both places

/**
 * `synced` is the account version this browser last matched (null: never with
 * this account), `remote` the version now on the account (null: no row yet),
 * `dirty` whether this browser changed anything since.
 */
export function planSync(synced: number | null, remote: number | null, dirty: boolean): SyncPlan {
  if (remote == null) {
    return 'push';
  }

  if (synced == null) {
    return 'merge';
  }

  if (remote === synced) {
    return dirty ? 'push' : 'nothing';
  }

  return dirty ? 'merge' : 'pull';
}

export function readLocalAccountData(): AccountData {
  return {
    store: readPersistedValue(
      FLASHCARD_COLLECTIONS_KEY,
      EMPTY_FLASHCARD_STORE,
      sanitizeFlashcardStore
    ),
    reviews: readPersistedValue(FLASHCARD_REVIEWS_KEY, EMPTY_REVIEW_STORE, sanitizeReviewStore),
    settings: readLocalSettings()
  };
}

/** Writes the data into this browser without reporting it as a change, and refreshes open pages. */
export function writeLocalAccountData(data: AccountData) {
  withoutSyncedChanges(() => {
    writeStorageItem(FLASHCARD_COLLECTIONS_KEY, JSON.stringify(data.store));
    writeStorageItem(FLASHCARD_REVIEWS_KEY, JSON.stringify(data.reviews));
    const changed = writeLocalSettings(data.settings);
    [FLASHCARD_COLLECTIONS_KEY, FLASHCARD_REVIEWS_KEY, ...changed].forEach(notifyStorageKey);
  });
}
