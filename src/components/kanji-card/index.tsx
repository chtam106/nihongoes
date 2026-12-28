'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useState } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import {
  DetailsDialog,
  DetailsTrigger,
  GLYPH_TEXT_SX,
  KanjiGlossList
} from '@/components/kanji-gloss';
import { radicalVariantText } from '@/components/radical-info-lines';
import { SpeakableSurface } from '@/components/speakable-surface';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import { KANJI_VOICE } from '@/constants/voicevox.ts';
import { kanjiWordCardId } from '@/constants/flashcards/collections.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { kanjiPartsAskText, kanjiReadingsAskContext } from '@/features/flashcards/study-menu.ts';
import {
  capitalizeHanViet,
  formatKunReadings,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  splitKanjiMeaning,
  formatKanjiMeaning,
  getPartRadical,
  KANJI_SHOW_COMPONENTS,
  KANJI_SHOW_ON_KUN_READINGS,
  type KanjiComponent,
  type KanjiEntry,
  type KanjiReadingPart,
  type KanjiTrackSlug,
  type Radical
} from '@/constants/kanji/index.ts';
import { COMPONENT_ROLE_COLORS, KANJI_READING_COLORS } from '@/theme/kanji-component-colors.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { renderKanjiExampleText } from '@/utils/japanese-text.tsx';
import { WORD_CARD_JA_FONT_SIZE, WORD_CARD_PADDING } from '@/theme/word-card.ts';

/** Full kana reading of an example (also spoken), joined from its parts. */
function exampleReading(parts: KanjiReadingPart[]): string {
  return parts.map((part) => part.reading).join('');
}

/** The example word surface text, joined from its parts. */
function exampleWord(parts: KanjiReadingPart[]): string {
  return parts.map((part) => part.text).join('');
}

/** Turn a kun'yomi with okurigana (ひと.つ) into ひと（つ） for display. */
type InfoRowProps = {
  label: string;
  value: string;
  /** Render the value with the Japanese language attribute. */
  japanese?: boolean;
  /** Emphasize the value (e.g. the meaning). */
  emphasize?: boolean;
};

type RowLabelProps = {
  children: string;
};

/**
 * A row label cell. All info rows share one CSS grid (see KanjiCard) so the label
 * column auto-sizes to the widest label and every value column lines up.
 */
function RowLabel({ children }: RowLabelProps) {
  return (
    <Typography variant="body2" color="text.secondary">
      {children}
    </Typography>
  );
}

function InfoRow({ label, value, japanese, emphasize }: InfoRowProps) {
  return (
    <>
      <RowLabel>{label}</RowLabel>
      <Typography
        variant="body2"
        lang={japanese ? 'ja' : undefined}
        sx={{ fontWeight: emphasize ? 600 : 400 }}
      >
        {value}
      </Typography>
    </>
  );
}

type ReadingRowProps = {
  label: string;
  readings: string[];
};

/**
 * A label followed by the readings as plain bold text, colored alternately
 * (`KANJI_READING_COLORS`) so several readings stay apart without chips or borders.
 */
function ReadingRow({ label, readings }: ReadingRowProps) {
  return (
    <>
      <RowLabel>{label}</RowLabel>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: 2,
          rowGap: 0.5
        }}
      >
        {readings.map((reading, readingIndex) => (
          <Box
            component="span"
            lang="ja"
            key={`${reading}-${readingIndex}`}
            sx={{
              fontWeight: 600,
              color: KANJI_READING_COLORS[readingIndex % KANJI_READING_COLORS.length]
            }}
          >
            {reading}
          </Box>
        ))}
      </Box>
    </>
  );
}

type ComponentsRowProps = {
  entry: KanjiEntry;
};

/** Display order for component chips: radical first, then semantic, phonetic, other. */
const ROLE_ORDER: Record<KanjiComponent['role'], number> = {
  radical: 0,
  semantic: 1,
  phonetic: 2,
  other: 3
};

function sortedParts(entry: KanjiEntry) {
  return [...entry.parts].sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role]);
}

type PartChipsProps = {
  parts: KanjiComponent[];
};

type RadicalTooltipProps = {
  radical: Radical;
  /** The modal's roomier version. */
  large?: boolean;
};

/** A component radical's glyph, variants, meaning and component sense (hover tooltip and modal). */
function RadicalTooltip({ radical, large = false }: RadicalTooltipProps) {
  const componentMeaning = formatRadicalComponentMeaning(radical);
  // Where a variant form stands in a kanji, for the forms that have such a note.
  const notedVariants = (radical.variants ?? []).filter(
    (variant) => radical.variantNotes?.[variant]
  );

  return (
    <Box
      sx={{
        display: 'flex',
        gap: large ? 2.5 : 1.5,
        alignItems: 'center'
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          textAlign: 'center',
          minWidth: large ? 72 : 44
        }}
      >
        <Typography
          lang="ja"
          sx={{
            fontWeight: 600,
            fontSize: large ? 64 : 36,
            lineHeight: 1.1
          }}
        >
          {radical.char}
        </Typography>
        {radical.variants && (
          <Typography lang="ja" variant="body2" color="text.secondary" sx={{ lineHeight: 1.2 }}>
            {radical.variants.join(' ')}
          </Typography>
        )}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {formatRadicalMeaning(radical)}
        </Typography>
        {componentMeaning && (
          <Typography variant="body2" color="text.secondary">
            {componentMeaning}
          </Typography>
        )}
        {notedVariants.length > 0 && (
          <Typography variant="body2" color="text.secondary">
            {radicalVariantText(radical, notedVariants)}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

/**
 * Component chips colored by role (radical / semantic / phonetic / other), each
 * with the part's Hán-Việt (no meaning). A part that is one of the 214 radicals opens a modal with that radical's
 * details on a click or tap (no link), and hovering it with a mouse shows the same.
 */
function PartChips({ parts }: PartChipsProps) {
  const locale = usePageLocale();
  const [open, setOpen] = useState<Radical | null>(null);

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 2,
        rowGap: 0.5
      }}
    >
      {parts.map((part, partIndex) => {
        const radical = getPartRadical(part, locale);
        const color = COMPONENT_ROLE_COLORS[part.role];
        const hanViet = radical?.hanViet ?? part.hanViet;
        const label = hanViet ? capitalizeHanViet(hanViet) : null;

        // Plain text, no fill, border or shadow: the role color alone tells the parts apart.
        const chipSx = GLYPH_TEXT_SX;
        const content = (
          <>
            <Box
              component="span"
              lang="ja"
              sx={{
                fontWeight: 600,
                color
              }}
            >
              {part.char}
            </Box>
            {label && (
              // Glyph and Hán-Việt both take the role color (as in the legend).
              <Box component="span" sx={{ color }}>
                {label}
              </Box>
            )}
          </>
        );
        const key = `${part.char}-${partIndex}`;

        if (!radical) {
          return (
            <Box component="span" key={key} sx={chipSx}>
              {content}
            </Box>
          );
        }

        return (
          <DetailsTrigger
            key={key}
            title={<RadicalTooltip radical={radical} />}
            onOpen={() => setOpen(radical)}
          >
            {content}
          </DetailsTrigger>
        );
      })}
      <DetailsDialog
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open ? formatRadicalMeaning(open) : undefined}
      >
        {open && <RadicalTooltip radical={open} large />}
      </DetailsDialog>
    </Box>
  );
}

/**
 * Two rows: "Bộ thủ" holds the main radical, "Cấu tạo" the other building
 * blocks in role order (semantic, phonetic, other). An atomic kanji, whose only
 * part is its own radical, has no "Cấu tạo" row.
 */
function ComponentsRow({ entry }: ComponentsRowProps) {
  const { t } = useTranslation();
  const parts = sortedParts(entry);
  const radicalParts = parts.filter((part) => part.role === 'radical');
  const otherParts = parts.filter((part) => part.role !== 'radical');

  return (
    <>
      {radicalParts.length > 0 && (
        <>
          <RowLabel>{t('kanji.radicalLabel')}</RowLabel>
          <PartChips parts={radicalParts} />
        </>
      )}
      {KANJI_SHOW_COMPONENTS && otherParts.length > 0 && (
        <>
          <RowLabel>{t('kanji.componentsLabel')}</RowLabel>
          <PartChips parts={otherParts} />
        </>
      )}
    </>
  );
}

type KanjiCardProps = {
  entry: KanjiEntry;
  /** 1-based position of this kanji within the lesson. */
  index: number;
  trackSlug: KanjiTrackSlug;
};

/**
 * A full study card for a single kanji: big glyph, meaning, component radicals,
 * on/kun readings, optional mnemonic and usage note, and speakable example words.
 */
export function KanjiCard({ entry, index, trackSlug }: KanjiCardProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const meaning = splitKanjiMeaning(entry.meaning);

  return (
    <Paper
      elevation={0}
      sx={[
        subtleSurfaceSx,
        {
          p: {
            xs: 2,
            md: 2.5
          }
        }
      ]}
    >
      {/* The card menu (right-click, long press) covers the main kanji box only, not the whole lesson block. */}
      <SaveableCard
        cardId={`kanji:${trackSlug}:${entry.char}`}
        cardType="kanji"
        askText={entry.char}
        askContext={{
          meaning: meaning.meaning,
          hanViet: meaning.hanViet ?? undefined,
          parts: kanjiPartsAskText(sortedParts(entry), locale),
          ...kanjiReadingsAskContext(entry.onyomi, entry.kunyomi)
        }}
      >
        <Paper
          elevation={0}
          sx={[
            elevatedSurfaceSx,
            {
              position: 'relative',
              p: 2,
              display: 'flex',
              flexDirection: {
                xs: 'column',
                sm: 'row'
              },
              gap: 2,
              alignItems: 'center'
            }
          ]}
        >
          <Typography
            component="span"
            aria-label={t('kanji.kanjiHeading', { number: index })}
            sx={{
              position: 'absolute',
              top: 6,
              left: 8,
              zIndex: 1,
              fontSize: 14,
              lineHeight: 1,
              fontWeight: 600,
              color: 'text.secondary'
            }}
          >
            #{index}
          </Typography>
          <Typography
            component="span"
            lang="ja"
            sx={{
              flexShrink: 0,
              width: {
                xs: 64,
                md: 112,
                lg: 136
              },
              textAlign: 'center',
              fontWeight: 600,
              fontSize: {
                xs: 56,
                md: 80,
                lg: 104
              },
              lineHeight: 1
            }}
          >
            {entry.char}
          </Typography>
          <Box
            sx={{
              width: {
                xs: '100%',
                sm: 'auto'
              },
              flex: { sm: 1 },
              minWidth: 0
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                columnGap: 1,
                rowGap: 0.5,
                alignItems: 'baseline'
              }}
            >
              <InfoRow
                label={t('kanji.meaningLabel')}
                value={formatKanjiMeaning(entry.meaning)}
                emphasize
              />
              <ComponentsRow entry={entry} />
              {KANJI_SHOW_ON_KUN_READINGS && entry.onyomi.length > 0 && (
                <ReadingRow label={t('kanji.onReading')} readings={entry.onyomi} />
              )}
              {KANJI_SHOW_ON_KUN_READINGS && entry.kunyomi.length > 0 && (
                <ReadingRow
                  label={t('kanji.kunReading')}
                  readings={formatKunReadings(entry.kunyomi)}
                />
              )}
            </Box>
          </Box>
        </Paper>
      </SaveableCard>

      {entry.mnemonic && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block' }}>
            {t('kanji.mnemonic')}
          </Typography>
          <Typography variant="body2">{entry.mnemonic}</Typography>
        </Box>
      )}

      {entry.note && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block' }}>
            {t('kanji.note')}
          </Typography>
          <Typography variant="body2">{entry.note}</Typography>
        </Box>
      )}

      <Typography
        variant="overline"
        color="text.secondary"
        sx={{
          display: 'block',
          mt: 2,
          mb: 0.5
        }}
      >
        {t('kanji.examples')}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: 1
        }}
      >
        {entry.examples.map((example, exampleIndex) => {
          const isLoneLastOnSmall =
            entry.examples.length % 2 === 1 && exampleIndex === entry.examples.length - 1;

          const word = exampleWord(example.parts);
          const reading = exampleReading(example.parts);
          const askContext = {
            meaning: example.meaning,
            hanViet: example.hanViet ? capitalizeHanViet(example.hanViet) : undefined
          };

          return (
            // Each example word has its own card menu, saving the word itself (its `kanji-word:` card).
            <SaveableCard
              key={word}
              cardId={kanjiWordCardId(word, reading)}
              cardType="vocab"
              askText={word}
              askContext={askContext}
              sx={{
                gridColumn: isLoneLastOnSmall
                  ? {
                      sm: '1 / -1',
                      md: 'auto'
                    }
                  : undefined
              }}
            >
              <SpeakableSurface
                text={reading}
                voice={KANJI_VOICE}
                askText={word}
                askContext={askContext}
                sx={{
                  p: WORD_CARD_PADDING,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Typography
                  component="div"
                  lang="ja"
                  sx={{
                    fontWeight: 600,
                    fontSize: WORD_CARD_JA_FONT_SIZE,
                    lineHeight: 1.3
                  }}
                >
                  {renderKanjiExampleText(example.parts)}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.25 }}>
                  {/* No Hán-Việt here: the kanji list below gives each kanji's (per the user's choice). */}
                  {example.meaning}
                </Typography>
                {example.wordKanji && (
                  <KanjiGlossList kanji={example.wordKanji} cardPadding={WORD_CARD_PADDING} />
                )}
              </SpeakableSurface>
            </SaveableCard>
          );
        })}
      </Box>
    </Paper>
  );
}
