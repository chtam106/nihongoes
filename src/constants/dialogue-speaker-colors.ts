import { ACCENT_BLUE, ACCENT_ORANGE } from '@/theme/accent-colors.ts';

/**
 * Accent colors for dialogue speakers (lesson conversation + grammar mini-dialogues), in speaker
 * order: the Okabe-Ito colors (per the user's choice), told apart with red-green color blindness
 * too: blue, vermillion, bluish green, reddish purple, then black.
 */
export const DIALOGUE_SPEAKER_COLORS = [
  ACCENT_BLUE,
  ACCENT_ORANGE,
  '#009e73',
  '#cc79a7',
  '#212121'
] as const;
