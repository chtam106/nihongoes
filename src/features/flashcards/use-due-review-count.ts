'use client';

import { reviewKindOf, type ReviewKind } from '@/constants/flashcards/collections.ts';
import { dayNumber, dueCardIds } from '@/constants/flashcards/srs.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';

/**
 * Cards due for review today, of one kind or (no kind) of both.
 * 0 during server rendering and hydration.
 */
export function useDueReviewCount(kind?: ReviewKind) {
  const { store } = useFlashcardReviews();
  const due = dueCardIds(store, dayNumber());

  return kind ? due.filter((id) => reviewKindOf(id) === kind).length : due.length;
}
