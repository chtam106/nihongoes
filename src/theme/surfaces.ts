import type { SxProps } from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';

// No vertical offset, so every edge of the card gets the same shadow.
const SHADOW = '0 0 2px rgba(0, 0, 0, 0.1), 0 0 4px rgba(0, 0, 0, 0.08)';
const SHADOW_HOVER = '0 0 2px rgba(0, 0, 0, 0.1), 0 0 16px rgba(0, 0, 0, 0.14)';

/** White surface separated by a soft shadow (Material elevated card). */
export const elevatedSurfaceSx = {
  borderRadius: 2,
  boxShadow: SHADOW
} satisfies SxProps<Theme>;

/** Elevated surface that lifts on hover, for clickable cards. */
export const interactiveSurfaceSx = {
  borderRadius: 2,
  boxShadow: SHADOW,
  transition: 'box-shadow 0.2s ease',
  '&:hover': { boxShadow: SHADOW_HOVER }
} satisfies SxProps<Theme>;

/**
 * Neutral tonal fill for secondary, low-emphasis boxes. A plain object (uses the
 * `grey.100` theme token) so it stays serializable and can be applied from
 * Server Components too - not just client ones.
 */
export const subtleSurfaceSx = {
  borderRadius: 2,
  bgcolor: 'grey.100'
} satisfies SxProps<Theme>;

/** Primary-tinted tonal fill for emphasised call-to-action surfaces. */
export const tonalSurfaceSx = (theme: Theme) => ({
  borderRadius: 2,
  backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.06 : 0.16)
});

/** Bright pink of the text in a highlighted row (4.5:1 on its fill). */
export const HIGHLIGHT_TEXT_COLOR = '#D90B5C';
/** Brighter pink for the icons in a highlighted row (3:1 is enough for an icon). */
export const HIGHLIGHT_ICON_COLOR = '#F0256F';

/**
 * Fresh light pink fill for a clickable row that must stand out on a page
 * (home and course "Continue" lesson, daily review). No border.
 */
export const highlightSurfaceSx = {
  borderRadius: 2,
  backgroundColor: '#FFF0F5',
  transition: 'background-color 0.2s ease',
  '&:hover': { backgroundColor: '#FFE6EE' }
} satisfies SxProps<Theme>;

/** 40px light sakura circle holding the icon of a `highlightSurfaceSx` row. */
export const highlightIconSx = {
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
  color: HIGHLIGHT_ICON_COLOR,
  backgroundColor: alpha(HIGHLIGHT_ICON_COLOR, 0.12)
} satisfies SxProps<Theme>;
