'use client';

import { Box, Typography, type SxProps, type Theme } from '@mui/material';
import {
  capitalizeHanViet,
  confusableRadicalsOf,
  formatRadicalComponentMeaning,
  type Radical
} from '@/constants/kanji/index.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/** Between two lines of a group, and between two groups of lines. */
const LINE_GAP = 0.5;
export const GROUP_GAP = 1.5;

type RadicalInfoLineProps = {
  label: string;
  text: string;
  /** Space above: a small one inside a group of lines, a larger one between groups. */
  mt?: number;
  /** A side note: its text is grey, so the meaning stands out. */
  muted?: boolean;
};

/** One `Label: text` line on a radical card, the label in bold. */
function RadicalInfoLine({ label, text, mt = 0, muted = false }: RadicalInfoLineProps) {
  return (
    <Typography variant="body1" sx={{ mt }}>
      <Box component="span" sx={{ fontWeight: 600 }}>
        {label}:
      </Box>{' '}
      <Box component="span" sx={{ color: muted ? 'text.secondary' : undefined }}>
        {text}
      </Box>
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
  /**
   * On a radical card the lines are two blocks with a divider between them: what the radical is
   * (`head`: reading, meaning, variant forms), then how it is used (`details`: the sense as a part,
   * the look-alikes). Every line in one block when left out.
   */
  part?: 'head' | 'details';
  sx?: SxProps<Theme>;
  /** The `Biến thể` line: every variant form with its note (where it stands in a kanji). */
  variants?: 'all' | 'none';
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
 * variant forms and the radicals it is easily taken for. The lines come in groups (reading and
 * meaning; the sense as a part; the grey side notes), closer together inside a group.
 */
export function RadicalInfoLines({
  radical,
  part,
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
  const variants = variantsMode === 'all' ? otherForms : [];
  const confusables = hiddenGlyphs ? undefined : confusableRadicalsOf(radical, locale);

  const showHead = part !== 'details';
  const showDetails = part !== 'head';
  // On a variant card (亻) the line lists the radical's other forms, not forms of 亻.
  const variantsLine = variants.length > 0 && (
    <RadicalInfoLine
      label={t(
        shownGlyph && shownGlyph !== radical.char
          ? 'kanji.radicalOtherVariantsLabel'
          : 'kanji.radicalVariantsLabel'
      )}
      text={radicalVariantText(radical, variants)}
      mt={part ? LINE_GAP : GROUP_GAP}
      muted
    />
  );

  return (
    <Box sx={sx}>
      {showHead && hanViet && (
        <RadicalInfoLine label={t('kanji.radicalHanVietLabel')} text={hanViet} />
      )}
      {showHead && (
        <RadicalInfoLine
          label={t('kanji.radicalMeaningLabel')}
          text={hide(radical.meaning)}
          mt={hanViet ? LINE_GAP : 0}
        />
      )}
      {part === 'head' && variantsLine}
      {showDetails && componentMeaning && (
        <RadicalInfoLine
          label={t('kanji.radicalComponentMeaningLabel')}
          text={hide(componentMeaning)}
          mt={part ? 0 : GROUP_GAP}
        />
      )}
      {!part && variantsLine}
      {showDetails && confusables && (
        <RadicalInfoLine
          label={t('kanji.radicalConfusableLabel')}
          text={`${confusables.radicals.map((item) => item.char).join(', ')}. ${confusables.note}`}
          mt={!part && variants.length > 0 ? LINE_GAP : GROUP_GAP}
          muted
        />
      )}
    </Box>
  );
}
