import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { dayNumber, FLASHCARD_REVIEWS_KEY } from '@/constants/flashcards/srs.ts';
import { useExerciseQuiz } from '@/features/alphabet/exercise/use-exercise-quiz.ts';

afterEach(() => {
  window.localStorage.removeItem(FLASHCARD_REVIEWS_KEY);
});

describe.each([false, true])('alphabet miss with existing review card: %s', (existing) => {
  it('keeps the review schedule unchanged while recording the miss', () => {
    const { result } = renderHook(() =>
      useExerciseQuiz({
        mode: 'character',
        script: 'hiragana',
        scope: 'seion'
      })
    );
    const { question } = result.current;
    const wrong = question.optionItems.find(
      (option) => !question.correctAnswers.includes(option.char)
    );
    if (!wrong) throw new Error('Expected an incorrect option');
    const today = dayNumber();
    const initial = existing
      ? JSON.stringify({
          cards: {
            [`kana:h:${question.correctItem.char}`]: {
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
        })
      : null;
    if (initial) window.localStorage.setItem(FLASHCARD_REVIEWS_KEY, initial);

    act(() => result.current.handleAnswer(wrong.char));
    act(() => result.current.handleAnswer(question.correctItem.char));

    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
    expect(result.current.misses[0]?.card?.id).toBe(`kana:h:${question.correctItem.char}`);
  });
});
