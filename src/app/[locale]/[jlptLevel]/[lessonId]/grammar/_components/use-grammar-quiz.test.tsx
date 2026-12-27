import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { grammarCardId } from '@/constants/flashcards/collections.ts';
import { dayNumber, FLASHCARD_REVIEWS_KEY } from '@/constants/flashcards/srs.ts';
import { useGrammarQuiz } from './use-grammar-quiz.ts';

afterEach(() => {
  window.localStorage.removeItem(FLASHCARD_REVIEWS_KEY);
});

describe.each([false, true])('grammar miss with existing review card: %s', (existing) => {
  it('keeps the review schedule unchanged', () => {
    const lesson = getCourse('n5', 'vi').lessons[1]!;
    const { result } = renderHook(() =>
      useGrammarQuiz({
        lesson,
        level: 'n5'
      })
    );
    const { question } = result.current;
    const cardId = grammarCardId(
      'n5',
      lesson.number,
      lesson.grammar[question.pointIndex]!.flashcardSentences![0]!.ja
    );
    const today = dayNumber();
    const initial = existing
      ? JSON.stringify({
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
        })
      : null;
    if (initial) window.localStorage.setItem(FLASHCARD_REVIEWS_KEY, initial);

    const wrong = question.options.find((option) => option.id !== question.correctId);
    if (!wrong) throw new Error('Expected an incorrect option');
    act(() => result.current.handleSelect(wrong.id));
    act(() => result.current.handleSelect(question.correctId));

    expect(result.current.misses[0]?.card?.id).toBe(cardId);
    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
  });
});
