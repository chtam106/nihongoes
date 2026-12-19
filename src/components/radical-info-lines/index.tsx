'use client';

import { Box, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import {
  capitalizeHanViet,
  formatRadicalComponentMeaning,
  type Radical
} from '@/constants/kanji/index.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type RadicalInfoLineProps = {
  label: string;
  text: string;
};

/** One `Label: text` line on a radical card, the label in bold. */
function RadicalInfoLine({ label, text }: RadicalInfoLineProps) {
  return (
    <Typography variant="body1">
      <Box component="span" sx={{ fontWeight: 600 }}>
        {label}:
      </Box>{' '}
      {text}
    </Typography>
  );
}

type RadicalInfoLinesProps = {
  radical: Radical;
  sx?: SxProps<Theme>;
  /** Ends with a `Biến thể` line listing the variant forms (the flashcard, which shows no glyph column). */
  showVariants?: boolean;
  /**
   * The glyph the card itself shows: left out of the variants line, which a variant card (亻)
   * labels `Biến thể khác` / `Other variant forms`.
   */
  shownGlyph?: string;
};

/**
 * A radical's `Label: text` lines, as on a radical card: the Hán-Việt reading (Vietnamese
 * only), the meaning and the sense as a building block (`formatRadicalComponentMeaning`).
 */
export function RadicalInfoLines({
  radical,
  sx,
  showVariants = false,
  shownGlyph
}: RadicalInfoLinesProps) {
  const { locale, t } = useTranslation();
  const hanViet = locale === 'vi' ? capitalizeHanViet(radical.hanViet) : undefined;
  const componentMeaning = formatRadicalComponentMeaning(radical, locale);
  const variants = showVariants
    ? (radical.variants ?? []).filter((variant) => variant !== shownGlyph)
    : [];

  return (
    <Stack spacing={1} sx={sx}>
      {hanViet && <RadicalInfoLine label={t('kanji.radicalHanVietLabel')} text={hanViet} />}
      <RadicalInfoLine label={t('kanji.radicalMeaningLabel')} text={radical.meaning[locale]} />
      {componentMeaning && (
        <RadicalInfoLine label={t('kanji.radicalComponentMeaningLabel')} text={componentMeaning} />
      )}
      {variants.length > 0 && (
        // On a variant card (亻) the line lists the radical's other forms, not forms of 亻.
        <RadicalInfoLine
          label={t(
            shownGlyph && shownGlyph !== radical.char
              ? 'kanji.radicalOtherVariantsLabel'
              : 'kanji.radicalVariantsLabel'
          )}
          text={variants.join(' ')}
        />
      )}
    </Stack>
  );
}
