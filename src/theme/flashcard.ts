/**
 * Width of a study flashcard and everything stacked with it (progress, Next
 * card, grade buttons): bigger from `md`, where the screen has room for it.
 */
export const FLASHCARD_MAX_WIDTH = {
  xs: '100%',
  md: '100%'
} as const;

/** Card height for every type (radicals included). A face whose text would be taller zooms down to fit (`FitToCard`); only past the 1rem floor does it grow the card. */
export const FLASHCARD_MIN_HEIGHT = {
  xs: 250,
  md: 333
} as const;
