/**
 * Width of a study flashcard and everything stacked with it (progress, Next
 * card, grade buttons): bigger from `md`, where the screen has room for it.
 */
export const FLASHCARD_MAX_WIDTH = { xs: 420, md: 560 } as const;

/** Card height. A face whose text would be taller zooms down to fit (`FitToCard`); only past the 1rem floor does it grow the card. */
export const FLASHCARD_MIN_HEIGHT = { xs: 250, md: 300 } as const;
