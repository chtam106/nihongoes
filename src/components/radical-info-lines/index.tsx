'use client';

import { Box, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import {
  capitalizeHanViet,
  confusableRadicalsOf,
  formatRadicalComponentMeaning,
  type Radical
} from '@/constants/kanji/index.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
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

/** A variant glyph with its note, when it has one: `氵 (bên trái chữ)`. */
export function radicalVariantText(radical: Radical, variants: readonly string[]): string {
  const noted = variants.some((variant) => radical.variantNotes?.[variant]);

  return variants
    .map((variant) => {
      const note = radical.variantNotes?.[variant];

      return note ? `${variant} (${note})` : variant;
    })
    .join(noted ? ', ' : ' ');
}

type RadicalInfoLinesProps = {
  radical: Radical;
  sx?: SxProps<Theme>;
  /**
   * The `Biến thể` line listing the variant forms: `all` on a flashcard, which shows no glyph
   * column; `noted` on the radical list, whose glyph column shows the forms already, so the line
   * comes only for the forms with a note (where they stand in a kanji).
   */
  variants?: 'all' | 'noted' | 'none';
  /**
   * The glyph the card itself shows: left out of the variants line, which a variant card (亻)
   * labels `Biến thể khác` / `Other variant forms`.
   */
  shownGlyph?: string;
  /**
   * Glyphs a question asks for (a flashcard whose meaning face is the front): shown as ～ in the
   * lines, and the look-alike line, which names the radical, is left out.
   */
  hiddenGlyphs?: readonly string[];
};

/**
 * A radical's `Label: text` lines, as on a radical card: the Hán-Việt reading (Vietnamese
 * only), the meaning, the sense as a building block (`formatRadicalComponentMeaning`), the
 * variant forms and the radicals it is easily taken for.
 */
export function RadicalInfoLines({
  radical,
  sx,
  variants: variantsMode = 'none',
  shownGlyph,
  hiddenGlyphs
}: RadicalInfoLinesProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const hide = (text: string) =>
    (hiddenGlyphs ?? []).reduce((shown, glyph) => shown.replaceAll(glyph, '～'), text);
  const hanViet = capitalizeHanViet(radical.hanViet);
  const componentMeaning = formatRadicalComponentMeaning(radical);
  const otherForms = (radical.variants ?? []).filter((variant) => variant !== shownGlyph);
  const variants =
    variantsMode === 'all' ||
    (variantsMode === 'noted' && otherForms.some((variant) => radical.variantNotes?.[variant]))
      ? otherForms
      : [];
  const confusables = hiddenGlyphs ? undefined : confusableRadicalsOf(radical, locale);

  return (
    <Stack spacing={1} sx={sx}>
      {hanViet && <RadicalInfoLine label={t('kanji.radicalHanVietLabel')} text={hanViet} />}
      <RadicalInfoLine label={t('kanji.radicalMeaningLabel')} text={hide(radical.meaning)} />
      {componentMeaning && (
        <RadicalInfoLine
          label={t('kanji.radicalComponentMeaningLabel')}
          text={hide(componentMeaning)}
        />
      )}
      {variants.length > 0 && (
        // On a variant card (亻) the line lists the radical's other forms, not forms of 亻.
        <RadicalInfoLine
          label={t(
            shownGlyph && shownGlyph !== radical.char
              ? 'kanji.radicalOtherVariantsLabel'
              : 'kanji.radicalVariantsLabel'
          )}
          text={radicalVariantText(radical, variants)}
        />
      )}
      {confusables && (
        <RadicalInfoLine
          label={t('kanji.radicalConfusableLabel')}
          text={`${confusables.radicals.map((item) => item.char).join(', ')}. ${confusables.note}`}
        />
      )}
    </Stack>
  );
}
