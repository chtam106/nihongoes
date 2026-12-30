import { Typography } from '@mui/material';
import { FONT_FAMILY_JP } from '@/theme/fonts.ts';

/** A fixed size or a responsive `{ breakpoint: value }` map for `sx`. */
type ResponsiveSize = string | Record<string, string>;

/**
 * Glyph sizing:
 * - `sm`: quiz options. `md`: desktop chart. `lg`: quiz prompt.
 * - `responsive`: chart cells - small on mobile, larger on desktop, driven by
 *   CSS breakpoints (no `useMediaQuery`, so no hydration flash).
 */
export type YoonGlyphSize = 'sm' | 'md' | 'lg' | 'responsive';

type YoonGlyphProps = {
  base: string;
  suffix: string;
  size?: YoonGlyphSize;
};

/**
 * One size for both characters: the small ゃ ゅ ょ are already drawn small in the font, and shrinking
 * them again made ゃ and ょ look the same.
 */
const FONT_SIZES: Record<YoonGlyphSize, ResponsiveSize> = {
  sm: '1.25rem',
  md: '2.125rem',
  lg: '3.75rem',
  responsive: {
    xs: '1.25rem',
    md: '1.75rem'
  }
};

const kanaFontSx = {
  fontFamily: FONT_FAMILY_JP,
  fontWeight: 400,
  lineHeight: 1
} as const;

export function YoonGlyph({ base, suffix, size = 'md' }: YoonGlyphProps) {
  return (
    <Typography
      component="span"
      lang="ja"
      sx={{
        ...kanaFontSx,
        whiteSpace: 'nowrap',
        fontSize: FONT_SIZES[size]
      }}
    >
      {base}
      {suffix}
    </Typography>
  );
}
