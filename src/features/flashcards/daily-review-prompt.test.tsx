import { describe, expect, it } from 'vitest';
import { REVIEW_KINDS, REVIEW_KIND_PATHS } from '@/constants/flashcards/review-kinds.ts';
import { routes } from '@/constants/routes.ts';
import {
  readPromptAtPageOpen,
  shouldOpenDailyReviewPrompt
} from '@/features/flashcards/daily-review-prompt.tsx';

describe('readPromptAtPageOpen', () => {
  it('keeps the first page-open day and due count after the day changes', () => {
    const prompt = readPromptAtPageOpen(() => ({ day: 20_000, due: 3 }));
    const afterMidnight = readPromptAtPageOpen(() => ({ day: 20_001, due: 4 }));

    expect(afterMidnight).toEqual(prompt);
    expect(shouldOpenDailyReviewPrompt('/home', afterMidnight, 20_000, true)).toBe(false);
  });

  it('does not open on the review hub or any review page', () => {
    const reviewPaths = [routes.review, ...REVIEW_KINDS.map((kind) => REVIEW_KIND_PATHS[kind])];

    for (const pathname of reviewPaths) {
      expect(shouldOpenDailyReviewPrompt(pathname, { day: 20_001, due: 3 }, 20_000, true)).toBe(
        false
      );
    }
  });
});
