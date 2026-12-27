import { describe, expect, it } from 'vitest';
import { DEFAULT_FLASHCARD_LAYOUT, sanitizeFlashcardLayout } from './layout.ts';

describe('sanitizeFlashcardLayout', () => {
  it('keeps a valid layout', () => {
    const layout = {
      buttonRow: 'center',
      reverseButtonRow: true,
      gradeButtons: 'column',
      showLessonLabel: false
    } as const;
    expect(sanitizeFlashcardLayout(layout)).toEqual(layout);
  });

  it('falls back to the default for missing or unknown parts', () => {
    expect(sanitizeFlashcardLayout(null)).toEqual(DEFAULT_FLASHCARD_LAYOUT);
    expect(
      sanitizeFlashcardLayout({
        buttonRow: 'top',
        gradeButtons: 'column'
      })
    ).toEqual({
      ...DEFAULT_FLASHCARD_LAYOUT,
      gradeButtons: 'column'
    });
  });
});
