import { storageKey } from '@/constants/site.ts';

/** Where the card's button row (menu, copy, Google Translate, ChatGPT, speaker) sits. */
export type FlashcardButtonRowPosition = 'left' | 'center' | 'right';

/** The two grade buttons (Got it / Not yet) side by side, or one above the other. */
export type FlashcardGradeLayout = 'row' | 'column';

/** The learner's flashcard layout, set from the card's settings button; synced with the account. */
export type FlashcardLayout = {
  buttonRow: FlashcardButtonRowPosition;
  gradeButtons: FlashcardGradeLayout;
  /** The `N5 / Bài 14` lesson link in the card's corner (review and custom collection pages). */
  showLessonLabel: boolean;
};

export const FLASHCARD_LAYOUT_KEY = storageKey('FLASHCARD_LAYOUT');

export const BUTTON_ROW_POSITIONS: readonly FlashcardButtonRowPosition[] = [
  'left',
  'center',
  'right'
];

export const GRADE_LAYOUTS: readonly FlashcardGradeLayout[] = ['row', 'column'];

export const DEFAULT_FLASHCARD_LAYOUT: FlashcardLayout = {
  buttonRow: 'right',
  gradeButtons: 'row',
  showLessonLabel: true
};

/** Any stored value back to a full layout: an unknown or missing part keeps its default. */
export function sanitizeFlashcardLayout(value: unknown): FlashcardLayout {
  const stored = value && typeof value === 'object' ? (value as Partial<FlashcardLayout>) : {};

  return {
    buttonRow: BUTTON_ROW_POSITIONS.includes(stored.buttonRow as FlashcardButtonRowPosition)
      ? (stored.buttonRow as FlashcardButtonRowPosition)
      : DEFAULT_FLASHCARD_LAYOUT.buttonRow,
    gradeButtons: GRADE_LAYOUTS.includes(stored.gradeButtons as FlashcardGradeLayout)
      ? (stored.gradeButtons as FlashcardGradeLayout)
      : DEFAULT_FLASHCARD_LAYOUT.gradeButtons,
    showLessonLabel:
      typeof stored.showLessonLabel === 'boolean'
        ? stored.showLessonLabel
        : DEFAULT_FLASHCARD_LAYOUT.showLessonLabel
  };
}
