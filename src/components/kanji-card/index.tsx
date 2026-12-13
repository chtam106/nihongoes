'use client';

import { Box, Paper, Typography } from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';
import { SpeakableSurface } from '@/components/speakable-surface';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { kanjiPartsAskText, kanjiReadingsAskContext } from '@/features/flashcards/study-menu.ts';
import {
  capitalizeHanViet,
  formatKunReading,
  formatRadicalMeaning,
  splitKanjiMeaning,
  formatExampleMeaning,
  formatKanjiMeaning,
  getRadicalByChar,
  KANJI_SHOW_ON_KUN_READINGS,
  type KanjiComponent,
  type KanjiEntry,
  type KanjiReadingPart,
  type KanjiTrackSlug
} from '@/constants/kanji/index.ts';
import { COMPONENT_ROLE_COLORS } from '@/theme/kanji-component-colors.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { renderKanjiExampleText } from '@/utils/japanese-text.tsx';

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

// Shared soft-shadow pill styling, mirroring the component-radical pills.
const PILL_SHADOW = '0 1px 2px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.1)';

/** The pill shape shared by component and reading chips. */
const PILL_SX = {
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: 0.5,
  px: 0.75,
  py: 0.25,
  borderRadius: 1,
  boxShadow: PILL_SHADOW
} as const;

/** White with a soft grey border instead of a fill: the reading chips. */
const OUTLINED_PILL_SX = {
  bgcolor: 'background.paper',
  boxShadow: 'none',
  border: 1,
  borderColor: 'grey.400'
} as const;

type ReadingRowProps = {
  label: string;
  readings: string[];
};

/**
 * A label followed by one chip per reading, shaped like the component chips but
 * outlined (`OUTLINED_PILL_SX`) instead of filled, so they stay calm next to the colored chips.
 */
function ReadingRow({ label, readings }: ReadingRowProps) {
  return (
    <>
      <RowLabel>{label}</RowLabel>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
        {readings.map((reading, readingIndex) => (
          <Box
            component="span"
            lang="ja"
            key={`${reading}-${readingIndex}`}
            sx={[PILL_SX, OUTLINED_PILL_SX, { fontWeight: 600 }]}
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

/**
 * Component chips colored by role (radical / semantic / phonetic / other). Chips
 * whose char is one of the 214 radicals also show its meaning; others show the char only.
 */
function PartChips({ parts }: PartChipsProps) {
  const { locale } = useTranslation();

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {parts.map((part, partIndex) => {
        const radical = getRadicalByChar(part.char);
        const color = COMPONENT_ROLE_COLORS[part.role];

        return (
          <Box
            component="span"
            key={`${part.char}-${partIndex}`}
            sx={{
              ...PILL_SX,
              // The main radical sits alone on its row as plain text; the other parts are filled chips.
              ...(part.role === 'radical'
                ? { px: 0, boxShadow: 'none' }
                : {
                    bgcolor: (theme: Theme) =>
                      alpha(color, theme.palette.mode === 'light' ? 0.12 : 0.24)
                  })
            }}
          >
            <Box component="span" lang="ja" sx={{ fontWeight: 600, color }}>
              {part.char}
            </Box>
            {radical && (
              <Box component="span" sx={{ color: 'text.secondary' }}>
                {formatRadicalMeaning(radical, locale)}
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

/**
 * Two rows: "Bộ thủ" holds the main radical, "Thành phần" the other building
 * blocks in role order (semantic, phonetic, other). An atomic kanji, whose only
 * part is its own radical, has no "Thành phần" row.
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
      {otherParts.length > 0 && (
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
  const { locale, t } = useTranslation();
  const meaningVi = splitKanjiMeaning(entry.meaning.vi);

  return (
    <SaveableCard
      cardId={`kanji:${trackSlug}:${entry.char}`}
      cardType="kanji"
      askText={entry.char}
      askContext={{
        meaning: locale === 'vi' ? meaningVi.meaning : entry.meaning.en,
        hanViet: locale === 'vi' ? (meaningVi.hanViet ?? undefined) : undefined,
        parts: kanjiPartsAskText(sortedParts(entry), locale),
        ...kanjiReadingsAskContext(entry.onyomi, entry.kunyomi)
      }}
    >
      <Paper elevation={0} sx={[subtleSurfaceSx, { p: { xs: 2, md: 2.5 } }]}>
        <Paper
          elevation={0}
          sx={[
            elevatedSurfaceSx,
            {
              position: 'relative',
              p: 2,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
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
              width: { xs: 64, md: 72 },
              textAlign: 'center',
              fontWeight: 600,
              fontSize: { xs: 56, md: 64 },
              lineHeight: 1
            }}
          >
            {entry.char}
          </Typography>
          <Box sx={{ width: { xs: '100%', sm: 'auto' }, flex: { sm: 1 }, minWidth: 0 }}>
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
                value={locale === 'vi' ? formatKanjiMeaning(entry.meaning.vi) : entry.meaning.en}
                emphasize
              />
              <ComponentsRow entry={entry} />
              {KANJI_SHOW_ON_KUN_READINGS && entry.onyomi.length > 0 && (
                <ReadingRow label={t('kanji.onReading')} readings={entry.onyomi} />
              )}
              {KANJI_SHOW_ON_KUN_READINGS && entry.kunyomi.length > 0 && (
                <ReadingRow
                  label={t('kanji.kunReading')}
                  readings={entry.kunyomi.map(formatKunReading)}
                />
              )}
            </Box>
          </Box>
        </Paper>

        {entry.mnemonic && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block' }}>
              {t('kanji.mnemonic')}
            </Typography>
            <Typography variant="body2">{entry.mnemonic[locale]}</Typography>
          </Box>
        )}

        {entry.note && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block' }}>
              {t('kanji.note')}
            </Typography>
            <Typography variant="body2">{entry.note[locale]}</Typography>
          </Box>
        )}

        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ display: 'block', mt: 2, mb: 0.5 }}
        >
          {t('kanji.examples')}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 1
          }}
        >
          {entry.examples.map((example, exampleIndex) => {
            const isLoneLastOnMobile =
              entry.examples.length % 2 === 1 && exampleIndex === entry.examples.length - 1;

            return (
              <SpeakableSurface
                key={exampleWord(example.parts)}
                text={exampleReading(example.parts)}
                askText={exampleWord(example.parts)}
                askContext={{
                  meaning: example.meaning[locale],
                  hanViet:
                    locale === 'vi' && example.hanViet
                      ? capitalizeHanViet(example.hanViet)
                      : undefined
                }}
                sx={{
                  p: 1.5,
                  height: '100%',
                  gridColumn: isLoneLastOnMobile ? { xs: '1 / -1', md: 'auto' } : undefined
                }}
              >
                <Typography variant="body1" component="span" lang="ja" sx={{ fontWeight: 600 }}>
                  {renderKanjiExampleText(example.parts)}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.25 }}>
                  {locale === 'vi'
                    ? formatExampleMeaning(example.meaning.vi, example.hanViet)
                    : example.meaning.en}
                </Typography>
              </SpeakableSurface>
            );
          })}
        </Box>
      </Paper>
    </SaveableCard>
  );
}
