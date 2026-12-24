import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { dayNumber, FLASHCARD_REVIEWS_KEY } from '@/constants/flashcards/srs.ts';
import { useVocabMatch, useVocabQuiz } from './use-vocab-quiz.ts';

const lesson = getCourse('n5').lessons[1]!;

function savedReview(cardId: string): string {
  const today = dayNumber();

  return JSON.stringify({
    cards: {
      [cardId]: {
        due: today + 20,
        interval: 8,
        ease: 2.5,
        reps: 2,
        lapses: 0,
        last: today - 1
      }
    },
    newDay: today,
    newCount: 0
  });
}

afterEach(() => {
  window.localStorage.removeItem(FLASHCARD_REVIEWS_KEY);
});

describe.each([false, true])('quiz misses with existing review card: %s', (existing) => {
  it('keeps the review schedule unchanged after a wrong multiple-choice answer', () => {
    const { result } = renderHook(() =>
      useVocabQuiz({
        lesson,
        level: 'n5',
        locale: 'vi',
        mode: 'word-meaning',
        includeReference: false
      })
    );
    const { question } = result.current;
    if (!question.cardId) throw new Error('Expected a flashcard for the question');
    const initial = existing ? savedReview(question.cardId) : null;
    if (initial) window.localStorage.setItem(FLASHCARD_REVIEWS_KEY, initial);

    const wrong = question.options.find((option) => option.id !== question.correctId);
    if (!wrong) throw new Error('Expected an incorrect option');
    act(() => result.current.handleSelect(wrong.id));
    act(() => result.current.handleSelect(question.correctId));

    expect(result.current.misses).toHaveLength(1);
    expect(result.current.misses[0]?.card?.id).toBe(question.cardId);
    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
  });

  it('keeps the review schedule unchanged after a wrong match', () => {
    const { result } = renderHook(() =>
      useVocabMatch({ lesson, locale: 'vi', includeReference: false })
    );
    const [word, other] = result.current.activePairs;
    if (!word?.cardId || !other) throw new Error('Expected two flashcard pairs');
    const initial = existing ? savedReview(word.cardId) : null;
    if (initial) window.localStorage.setItem(FLASHCARD_REVIEWS_KEY, initial);

    act(() => result.current.selectWord(word.id));
    act(() => result.current.selectMeaning(other.id));

    expect(result.current.selectedWordId).toBe(word.id);
    expect(result.current.selectedMeaningId).toBe(other.id);
    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
  });
});
