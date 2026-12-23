'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  hasOldCollectionIds,
  hasOldReviewIds,
  moveCollectionIds,
  moveReviewIds
} from '@/constants/flashcards/card-ids.ts';
import {
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  sanitizeFlashcardStore
} from '@/constants/flashcards/collections.ts';
import {
  EMPTY_REVIEW_STORE,
  FLASHCARD_REVIEWS_KEY,
  sanitizeReviewStore
} from '@/constants/flashcards/srs.ts';
import {
  getAccountSyncSnapshot,
  getServerAccountSyncSnapshot,
  subscribeAccountSync,
  type AccountSyncStatus
} from '@/features/account-sync/account-sync.ts';
import { updatePersistedValue, usePersistentState } from '@/utils/use-persistent-state.ts';

/** The account may be about to replace the stored list. */
const UNSETTLED: AccountSyncStatus[] = ['loading', 'signing-in', 'syncing'];

/**
 * Moves review schedules and collections saved under old course word and
 * grammar ids (positions, or a text since rewritten) to the ids of today. It waits for the
 * first account sync, so a card another device already moved or took off does
 * not come back, and runs again when a sync brings old ids from a device still
 * on an older build. Renders nothing; the table of old ids is loaded only
 * while some are stored.
 */
export function CardIdMigration() {
  const [reviews] = usePersistentState(
    FLASHCARD_REVIEWS_KEY,
    EMPTY_REVIEW_STORE,
    sanitizeReviewStore
  );
  const [collections] = usePersistentState(
    FLASHCARD_COLLECTIONS_KEY,
    EMPTY_FLASHCARD_STORE,
    sanitizeFlashcardStore
  );
  const { status } = useSyncExternalStore(
    subscribeAccountSync,
    getAccountSyncSnapshot,
    getServerAccountSyncSnapshot
  );
  const oldReviews = hasOldReviewIds(reviews);
  const oldCollections = hasOldCollectionIds(collections);
  const settled = !UNSETTLED.includes(status);

  useEffect(() => {
    if (!settled || (!oldReviews && !oldCollections)) {
      return;
    }

    let cancelled = false;

    void import('@/constants/flashcards/legacy-card-ids.ts').then(({ newCardIdOf }) => {
      if (cancelled) {
        return;
      }

      if (oldReviews) {
        updatePersistedValue(
          FLASHCARD_REVIEWS_KEY,
          EMPTY_REVIEW_STORE,
          sanitizeReviewStore,
          (previous) => moveReviewIds(previous, newCardIdOf)
        );
      }

      if (oldCollections) {
        updatePersistedValue(
          FLASHCARD_COLLECTIONS_KEY,
          EMPTY_FLASHCARD_STORE,
          sanitizeFlashcardStore,
          (previous) => moveCollectionIds(previous, newCardIdOf)
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [settled, oldReviews, oldCollections]);

  return null;
}
