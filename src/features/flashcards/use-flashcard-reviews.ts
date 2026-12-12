'use client';

import { useCallback, useMemo } from 'react';
import { reviewKindOf } from '@/constants/flashcards/collections.ts';
import {
  addAllToReview,
  addToReview,
  applyGrade,
  dayNumber,
  EMPTY_REVIEW_STORE,
  FLASHCARD_REVIEWS_KEY,
  packPools,
  recordMiss,
  releasePools,
  removeAllFromReview,
  removeCard,
  restoreCard,
  REVIEW_POOL_SIZE_KEY,
  sanitizeReviewPoolSizes,
  type ReviewPoolSizes,
  sanitizeReviewStore,
  type ReviewStore,
  type ReviewCard,
  type ReviewGrade
} from '@/constants/flashcards/srs.ts';
import { notifyReviewAdded } from '@/features/flashcards/review-toast.tsx';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

const NO_POOL_SIZES: ReviewPoolSizes = {};

/** The daily pool size of each review page (left out: no limit), kept in localStorage. */
export function useReviewPoolSizes() {
  return usePersistentState(REVIEW_POOL_SIZE_KEY, NO_POOL_SIZES, sanitizeReviewPoolSizes);
}

/**
 * Spaced-repetition state for every flashcard, kept in localStorage. Every
 * read and write goes through `packPools`, so each review page sees at most
 * one daily pool due today, also right after a Drive sync wrote the store.
 */
export function useFlashcardReviews() {
  const [savedStore, setSavedStore] = usePersistentState(
    FLASHCARD_REVIEWS_KEY,
    EMPTY_REVIEW_STORE,
    sanitizeReviewStore
  );
  const [poolSizes] = useReviewPoolSizes();
  const today = dayNumber();
  const store = useMemo(
    () => packPools(savedStore, today, (kind) => poolSizes[kind] ?? 0, reviewKindOf),
    [savedStore, today, poolSizes]
  );

  const setStore = useCallback(
    (update: (previous: ReviewStore) => ReviewStore) => {
      setSavedStore((previous) => {
        const day = dayNumber();
        const pack = (value: ReviewStore) =>
          packPools(value, day, (kind) => poolSizes[kind] ?? 0, reviewKindOf);

        return pack(update(pack(previous)));
      });
    },
    [setSavedStore, poolSizes]
  );

  const grade = useCallback(
    (cardId: string, value: ReviewGrade) => {
      setStore((previous) => applyGrade(previous, cardId, value, dayNumber()));
    },
    [setStore]
  );

  const recordMisses = useCallback(
    (cardIds: readonly string[]) => {
      if (cardIds.length === 0) {
        return;
      }

      setStore((previous) => {
        const today = dayNumber();

        return cardIds.reduce((next, cardId) => recordMiss(next, cardId, today), previous);
      });
    },
    [setStore]
  );

  const remove = useCallback(
    (cardId: string) => {
      setStore((previous) => removeCard(previous, cardId));
    },
    [setStore]
  );

  const add = useCallback(
    (cardId: string) => {
      notifyReviewAdded(cardId in store.cards ? 0 : 1);
      setStore((previous) => addToReview(previous, cardId, dayNumber()));
    },
    [setStore, store]
  );

  // `silent` skips the "added" modal, when adding is not what the learner pressed (chart Start).
  const addAll = useCallback(
    (cardIds: readonly string[], { silent = false }: { silent?: boolean } = {}) => {
      if (!silent) {
        notifyReviewAdded(new Set(cardIds.filter((cardId) => !(cardId in store.cards))).size);
      }

      setStore((previous) => addAllToReview(previous, cardIds, dayNumber()));
    },
    [setStore, store]
  );

  // Cards added on their own for a given day (grammar cards following their point), no modal.
  const addScheduled = useCallback(
    (entries: readonly { id: string; due: number }[]) => {
      setStore((previous) => {
        const today = dayNumber();

        return entries.reduce((next, { id, due }) => addToReview(next, id, today, due), previous);
      });
    },
    [setStore]
  );

  const restore = useCallback(
    (cardId: string, card: ReviewCard | undefined) => {
      setStore((previous) => restoreCard(previous, cardId, card));
    },
    [setStore]
  );

  const removeAll = useCallback(
    (cardIds: readonly string[]) => {
      setStore((previous) => removeAllFromReview(previous, cardIds));
    },
    [setStore]
  );

  // A page's pool size changed: cards a pool moved go back to their day before it.
  const releasePoolsOf = useCallback(
    (kind: string) => {
      setSavedStore((previous) => releasePools(previous, kind, reviewKindOf));
    },
    [setSavedStore]
  );

  return {
    store,
    releasePools: releasePoolsOf,
    grade,
    recordMisses,
    remove,
    add,
    addAll,
    addScheduled,
    removeAll,
    restore
  };
}
