import { ACCENT_BLUE, ACCENT_ORANGE } from '@/theme/accent-colors.ts';
import type { KanjiComponentRole } from '@/constants/kanji/index.ts';

/**
 * Accent color for each kanji component role (shared by the card and the legend): the main radical
 * on the Bộ thủ row is plain black, the parts take the Okabe-Ito bluish green and vermillion of the
 * speaker icons and furigana (per the user's choice).
 */
export const COMPONENT_ROLE_COLORS: Record<KanjiComponentRole, string> = {
  radical: 'rgba(0, 0, 0, 0.87)',
  semantic: '#009e73',
  phonetic: ACCENT_ORANGE,
  other: '#616161'
};

/**
 * Text colors for the On/Kun readings on a kanji card, in turn, so several readings stay apart
 * without chips: black first (a lone reading stays black), then vermillion and blue
 * (per the user's choice).
 */
export const KANJI_READING_COLORS = ['rgba(0, 0, 0, 0.87)', ACCENT_ORANGE, ACCENT_BLUE] as const;
