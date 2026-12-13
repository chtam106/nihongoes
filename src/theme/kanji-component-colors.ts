import type { KanjiComponentRole } from '@/constants/kanji/index.ts';

/** Accent color for each kanji component role (shared by the card and the legend). */
export const COMPONENT_ROLE_COLORS: Record<KanjiComponentRole, string> = {
  radical: '#1565c0',
  semantic: '#2e7d32',
  phonetic: '#e65100',
  other: '#616161'
};

/**
 * Alternating text colors for the On/Kun readings on a kanji card, so several
 * readings stay apart without chips (black and orange, per the user's choice).
 */
export const KANJI_READING_COLORS = ['rgba(0, 0, 0, 0.87)', '#e65100'] as const;
