'use client';

import { useEffect, useMemo } from 'react';
import { grammarPointKey } from '@/constants/flashcards/collections.ts';
import {
  dayNumber,
  GRAMMAR_CARDS_KNOWN_KEY,
  newGrammarSiblings
} from '@/constants/flashcards/srs.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { readStorageItem, writeStorageItem } from '@/utils/use-persistent-state.ts';

function readKnown(): Set<string> {
  try {
    const value: unknown = JSON.parse(readStorageItem(GRAMMAR_CARDS_KNOWN_KEY) ?? '[]');

    return new Set(Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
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
  const points = useMemo(
    () =>
      [
        ...new Set(
          Object.keys(store.cards)
            .map(grammarPointKey)
            .filter((key) => key !== null)
        )
      ]
        .sort()
        .join(' '),
    [store.cards]
  );

  useEffect(() => {
    if (!points) {
      return;
    }

    let cancelled = false;

    void import('@/constants/flashcards/catalog.ts').then(({ grammarCardIdsByPoint }) => {
      if (cancelled) {
        return;
      }

      const idsByPoint = grammarCardIdsByPoint();
      const existing = new Set([...idsByPoint.values()].flat());
      const stale = Object.keys(store.cards).filter(
        (id) => grammarPointKey(id) !== null && !existing.has(id)
      );

      if (stale.length > 0) {
        removeAll(stale);
      }

      const { add, known } = newGrammarSiblings(
        store,
        idsByPoint,
        readKnown(),
        grammarPointKey,
        dayNumber()
      );

      writeStorageItem(GRAMMAR_CARDS_KNOWN_KEY, JSON.stringify(known));

      if (add.length > 0) {
        addScheduled(add);
      }
    });

    return () => {
      cancelled = true;
    };
    // Only a change in which points are on the list needs a new check.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points]);

  return null;
}
