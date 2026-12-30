'use client';

import { useEffect, useMemo } from 'react';
import { hasOldReviewIds, isOldCardId } from '@/constants/flashcards/card-ids.ts';
import { reviewKindOf } from '@/constants/flashcards/collections.ts';
import {
  dayNumber,
  GRAMMAR_CARDS_KNOWN_KEY,
  newGrammarSiblings
} from '@/constants/flashcards/srs.ts';
import { loadCourseCards } from '@/features/flashcards/use-course-cards.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { readStorageItem, writeStorageItem } from '@/utils/use-persistent-state.ts';

function readKnown(): Set<string> {
  try {
    const value: unknown = JSON.parse(readStorageItem(GRAMMAR_CARDS_KNOWN_KEY) ?? '[]');

    return new Set(Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

/** The ids offered before, under the ids of today, so a card the learner took off stays off. */
async function readKnownToday(): Promise<Set<string>> {
  const known = readKnown();

  if (![...known].some(isOldCardId)) {
    return known;
  }

  const { newCardIdOf } = await import('@/constants/flashcards/legacy-card-ids.ts');

  return new Set([...known].flatMap((id) => (isOldCardId(id) ? (newCardIdOf(id) ?? []) : id)));
}

/**
 * Keeps every card of a grammar point on the review list once one of them is:
 * a card written later for that point (or one the point had before the
 * learner put it on the list) is added with no toast, due today. A card the
 * learner took off stays off. A grammar card id the course no longer has (its
 * sentence was merged into another) comes off the list, so it is not counted
 * as due when it cannot be shown. Renders nothing; the course data is loaded only
 * while some grammar card is on the list.
 */
export function GrammarCardSync() {
  const { store, addScheduled, removeAll } = useFlashcardReviews();
  const locale = usePageLocale();
  // Old ids first move to their new ones (`CardIdMigration`); before that they would look stale.
  const moving = hasOldReviewIds(store);
  const cardIds = useMemo(
    () =>
      Object.keys(store.cards)
        .filter((id) => reviewKindOf(id) === 'grammar')
        .sort()
        .join(' '),
    [store.cards]
  );

  useEffect(() => {
    if (moving || !cardIds) {
      return;
    }

    let cancelled = false;

    void Promise.all([
      import('@/constants/flashcards/lesson-cards.ts'),
      // The ids are the same in both languages.
      loadCourseCards(locale, 'grammar'),
      readKnownToday()
    ]).then(
      ([{ grammarCardIdsByPoint }, lessons, knownToday]) => {
        if (cancelled) {
          return;
        }

        const idsByPoint = grammarCardIdsByPoint(lessons);
        const existing = new Set(idsByPoint.flat());
        const stale = Object.keys(store.cards).filter(
          (id) => reviewKindOf(id) === 'grammar' && !existing.has(id)
        );

        if (stale.length > 0) {
          removeAll(stale);
        }

        const { add, known } = newGrammarSiblings(store, idsByPoint, knownToday, dayNumber());

        writeStorageItem(GRAMMAR_CARDS_KNOWN_KEY, JSON.stringify(known));

        if (add.length > 0) {
          addScheduled(add);
        }
      },
      // Offline: checked on the next visit.
      () => {}
    );

    return () => {
      cancelled = true;
    };
    // Only a change in which grammar cards are on the list needs a new check.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardIds, moving]);

  return null;
}
