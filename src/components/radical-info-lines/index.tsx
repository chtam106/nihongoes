'use client';

import { createContext, Fragment, useContext, useState, type ReactNode } from 'react';
import { Box, Divider, Link, Typography, type SxProps, type Theme } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { DetailsDialog, DetailsTrigger, KanjiGlossList } from '@/components/kanji-gloss';
import {
  capitalizeHanViet,
  confusableRadicalsOf,
  formatKanjiMeaning,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  isCommonRadical,
  type KanjiGlossMap,
  type Radical,
  type RadicalConfusables
} from '@/constants/kanji/index.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/** Between two lines of a group, and between two groups of lines. */
const LINE_GAP = 0.5;
const GROUP_GAP = 1.5;

type RadicalInfoLineProps = {
  label: string;
  children: ReactNode;
  /** Space above: a small one inside a group of lines, a larger one between groups. */
  mt?: number;
};

/** One `Label: text` line on a radical card, the label in bold. */
function RadicalInfoLine({ label, children, mt = 0 }: RadicalInfoLineProps) {
  return (
    <Typography variant="body1" sx={{ mt }}>
      <Box component="span" sx={{ fontWeight: 600 }}>
        {label}:
      </Box>{' '}
      {typeof children === 'string' ? <RubyProse text={children} /> : children}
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

/** Dots under a glyph that opens its details, with a tap area larger than the glyph. */
const DOTTED_GLYPH_SX = {
  display: 'inline-block',
  position: 'relative',
  fontWeight: 600,
  textDecoration: 'underline dotted',
  textDecorationThickness: '2px',
  textUnderlineOffset: '4px',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: '-8px -4px'
  }
} as const;

type RadicalKanjiData = {
  /** The kanji filed under each radical, by Kangxi number. */
  kanji: Record<number, readonly string[]>;
  glosses: KanjiGlossMap;
  /** Each radical's place in the list shown, by Kangxi number. */
  positions: ReadonlyMap<number, number>;
};

/**
 * What the card of a look-alike radical needs beside the radical itself. The radicals page gives
 * it; without it (a flashcard) that card has no number and no kanji line.
 */
export const RadicalKanjiContext = createContext<RadicalKanjiData | null>(null);

/**
 * Where a look-alike line stands: in a modal, a function that shows another radical in that same
 * modal; in a hover tooltip `preview`, where nothing can be clicked; null on a card.
 */
const RadicalOpenContext = createContext<((radical: Radical) => void) | 'preview' | null>(null);

type RadicalFullCardProps = {
  radical: Radical;
};

/** The whole card of a look-alike radical, as in the radical list (hover tooltip and modal). */
function RadicalFullCard({ radical }: RadicalFullCardProps) {
  const data = useContext(RadicalKanjiContext);

  return (
    <RadicalCardContent
      radical={radical}
      position={data?.positions.get(radical.number)}
      kanji={data?.kanji[radical.number] ?? []}
      kanjiGlosses={data?.glosses ?? {}}
    />
  );
}

type RadicalConfusableLineProps = {
  confusables: RadicalConfusables;
  mt: number;
};

/**
 * The look-alike radicals and how to tell them apart. Each glyph has dots under it and shows its
 * whole card: a tooltip on hover, a modal on a click or tap.
 */
function RadicalConfusableLine({ confusables, mt }: RadicalConfusableLineProps) {
  const { t } = useTranslation();
  const outer = useContext(RadicalOpenContext);
  const [open, setOpen] = useState<Radical | null>(null);
  const show = typeof outer === 'function' ? outer : setOpen;

  return (
    <>
      <RadicalInfoLine label={t('kanji.radicalConfusableLabel')} mt={mt}>
        {confusables.radicals.map((item, index) => (
          <Fragment key={item.number}>
            {index > 0 && ', '}
            {outer === 'preview' && (
              <Box component="span" lang="ja" sx={{ fontWeight: 600 }}>
                {item.char}
              </Box>
            )}
            {outer !== 'preview' && (
              <DetailsTrigger
                wide
                title={
                  <RadicalOpenContext.Provider value="preview">
                    <Box inert>
                      <RadicalFullCard radical={item} />
                    </Box>
                  </RadicalOpenContext.Provider>
                }
                onOpen={() => show(item)}
                sx={DOTTED_GLYPH_SX}
              >
                <span lang="ja">{item.char}</span>
              </DetailsTrigger>
            )}
          </Fragment>
        ))}
        . <RubyProse text={confusables.note} />
      </RadicalInfoLine>
      {outer === null && (
        <DetailsDialog
          wide
          open={open !== null}
          onClose={() => setOpen(null)}
          label={open ? `${open.char} ${formatRadicalMeaning(open)}` : undefined}
        >
          {open && (
            <RadicalOpenContext.Provider value={setOpen}>
              <RadicalFullCard key={open.number} radical={open} />
            </RadicalOpenContext.Provider>
          )}
        </DetailsDialog>
      )}
    </>
  );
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
 * meaning; the sense as a part; the side notes), closer together inside a group.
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
      mt={part ? LINE_GAP : GROUP_GAP}
    >
      {radicalVariantText(radical, variants)}
    </RadicalInfoLine>
  );

  return (
    <Box sx={sx}>
      {showHead && hanViet && (
        <RadicalInfoLine label={t('kanji.radicalHanVietLabel')}>{hanViet}</RadicalInfoLine>
      )}
      {showHead && (
        <RadicalInfoLine label={t('kanji.radicalMeaningLabel')} mt={hanViet ? LINE_GAP : 0}>
          {hide(radical.meaning)}
        </RadicalInfoLine>
      )}
      {part === 'head' && variantsLine}
      {showDetails && componentMeaning && (
        <RadicalInfoLine label={t('kanji.radicalComponentMeaningLabel')} mt={part ? 0 : GROUP_GAP}>
          {hide(componentMeaning)}
        </RadicalInfoLine>
      )}
      {!part && variantsLine}
      {showDetails && confusables && (
        <RadicalConfusableLine
          confusables={confusables}
          mt={!part && variants.length > 0 ? LINE_GAP : GROUP_GAP}
        />
      )}
    </Box>
  );
}

/** How many kanji a radical card lists before its See all link. */
const RADICAL_KANJI_SHOWN = 8;

/**
 * On a phone, a kanji line with a See more link is two lines of running text with the link in the
 * bottom-right corner. The empty float keeps that corner free: its shape lets the first line run
 * the whole width and stops the second one before the link. Kanji past the second line are cut off.
 */
const KANJI_ROW_PX = 32;
const twoLinesWithLinkSx = {
  display: {
    xs: 'block',
    md: 'flex'
  },
  position: 'relative',
  maxHeight: {
    xs: 2 * KANJI_ROW_PX,
    md: 'none'
  },
  overflow: {
    xs: 'clip',
    md: 'visible'
  },
  lineHeight: {
    xs: `${KANJI_ROW_PX}px`,
    md: 'inherit'
  },
  '&::before': {
    content: '""',
    display: {
      xs: 'block',
      md: 'none'
    },
    float: 'right',
    width: '5.5em',
    height: 2 * KANJI_ROW_PX,
    shapeOutside: `inset(${KANJI_ROW_PX}px 0 0 0)`
  },
  '& [role="button"]': {
    mr: {
      xs: 1.5,
      md: 0
    },
    py: 0
  }
} as const;

type RadicalKanjiLineProps = {
  radical: Radical;
  kanji: readonly string[];
  glosses: KanjiGlossMap;
};

/**
 * The first kanji filed under a radical, as a `Label: text` line: each shows its own meaning on
 * hover or click (`KanjiGlossList`), and a link opens the whole list when there are more.
 */
function RadicalKanjiLine({ radical, kanji, glosses }: RadicalKanjiLineProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const preview = useContext(RadicalOpenContext) === 'preview';
  const title = t('kanji.radicalKanjiDialogTitle', { char: radical.char });
  const hasMore = kanji.length > RADICAL_KANJI_SHOWN;

  const list = (
    <KanjiGlossList
      inline
      kanji={kanji.slice(0, RADICAL_KANJI_SHOWN).map((char) => glosses[char] ?? { char })}
    />
  );

  return (
    <Box
      sx={[
        {
          display: 'flex',
          flexWrap: {
            xs: 'wrap',
            md: hasMore ? 'nowrap' : 'wrap'
          },
          alignItems: 'baseline',
          columnGap: 1.5,
          rowGap: {
            xs: 0,
            md: 0.5
          },
          // On a phone the kanji's own padding makes most of the gap.
          mt: {
            xs: 1,
            md: GROUP_GAP
          }
        },
        hasMore && twoLinesWithLinkSx
      ]}
    >
      <Typography
        component="span"
        variant="body1"
        sx={{
          flexShrink: 0,
          fontWeight: 600,
          lineHeight: hasMore ? { xs: 'inherit' } : undefined,
          mr: hasMore
            ? {
                xs: 1.5,
                md: 0
              }
            : 0
        }}
      >
        {t('kanji.radicalKanjiLabel')}:
      </Typography>
      {!hasMore && list}
      {/* From `md` the kanji keep to the label's line with the link at its end: those that do not fit
          wrap to a second line, which is cut off. */}
      {hasMore && (
        <Box
          sx={{
            typography: 'body1',
            display: {
              xs: 'contents',
              md: 'flex'
            },
            alignItems: 'baseline',
            columnGap: 1.5,
            minWidth: 0
          }}
        >
          <Box
            sx={{
              display: {
                xs: 'contents',
                md: 'flex'
              },
              flexWrap: 'wrap',
              columnGap: 1.5,
              minWidth: 0,
              maxHeight: '1lh',
              overflow: 'clip'
            }}
          >
            {list}
          </Box>
          {!preview && (
            <Link
              component="button"
              type="button"
              variant="body1"
              underline="hover"
              aria-haspopup="dialog"
              aria-label={`${t('kanji.radicalKanjiAll')}: ${title}`}
              onClick={() => setOpen(true)}
              sx={{
                flexShrink: 0,
                lineHeight: {
                  xs: `${KANJI_ROW_PX}px`,
                  md: 'inherit'
                },
                position: {
                  xs: 'absolute',
                  md: 'static'
                },
                right: 0,
                bottom: 0
              }}
            >
              {t('kanji.radicalKanjiAll')}
            </Link>
          )}
        </Box>
      )}
      <DetailsDialog open={open} onClose={() => setOpen(false)} title={title}>
        {open && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))'
              },
              columnGap: 3,
              rowGap: 1
            }}
          >
            {kanji.map((char) => (
              <Box
                key={char}
                sx={{
                  display: 'flex',
                  // Not on the baseline: the kanji would sit higher than its meaning.
                  alignItems: 'center',
                  gap: 2
                }}
              >
                <Typography
                  lang="ja"
                  sx={{
                    flexShrink: 0,
                    width: 28,
                    textAlign: 'center',
                    fontSize: 24,
                    fontWeight: 600,
                    lineHeight: 1.3
                  }}
                >
                  {char}
                </Typography>
                {/* Its small letters sit 2px lower than the middle of the kanji. */}
                <Typography
                  variant="body1"
                  sx={{
                    position: 'relative',
                    top: -2
                  }}
                >
                  {formatKanjiMeaning(glosses[char]?.meaning ?? '')}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </DetailsDialog>
    </Box>
  );
}

type RadicalCardContentProps = {
  radical: Radical;
  /** The tag in the top-left corner: the radical's place in the list shown, if there is one. */
  position?: number;
  /** The kanji filed under the radical. */
  kanji: readonly string[];
  kanjiGlosses: KanjiGlossMap;
};

/**
 * The body of a radical card, two blocks with a divider between them. On top the radical,
 * with the Hán-Việt reading (Vietnamese only), the meaning and the variant forms beside it from
 * `md`, under it on a phone. Below, over the card's whole width, the sense as a
 * building block, the look-alikes and the kanji filed under it.
 */
export function RadicalCardContent({
  radical,
  position,
  kanji,
  kanjiGlosses
}: RadicalCardContentProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        position: 'relative',
        // Room for the #N tag in the top-left corner.
        pt: 2.5
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'flex',
          columnGap: 1,
          fontSize: 14,
          lineHeight: 1,
          fontWeight: 600
        }}
      >
        {position !== undefined && (
          <Box component="span" sx={{ color: 'text.secondary' }}>
            #{position}
          </Box>
        )}
        {isCommonRadical(radical) && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {t('kanji.radicalsCommonTag')}
          </Box>
        )}
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            md: 'row'
          },
          alignItems: {
            xs: 'flex-start',
            md: 'center'
          },
          gap: {
            xs: 1.5,
            md: 3
          }
        }}
      >
        <Typography
          lang="ja"
          sx={{
            flexShrink: 0,
            fontWeight: 600,
            fontSize: {
              xs: 40,
              md: 56
            },
            lineHeight: 1.1
          }}
        >
          {radical.char}
        </Typography>
        <RadicalInfoLines radical={radical} part="head" variants="all" sx={{ minWidth: 0 }} />
      </Box>
      <Divider
        sx={{
          my: 1.5,
          borderStyle: 'dashed',
          borderBottomWidth: 1,
          opacity: 0.8
        }}
      />
      <RadicalInfoLines radical={radical} part="details" />
      {kanji.length > 0 && (
        <RadicalKanjiLine radical={radical} kanji={kanji} glosses={kanjiGlosses} />
      )}
    </Box>
  );
}
