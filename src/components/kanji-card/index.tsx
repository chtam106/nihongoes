'use client';

import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Dialog, IconButton, Paper, Tooltip, Typography } from '@mui/material';
import { type Theme } from '@mui/material/styles';
import { SpeakableSurface } from '@/components/speakable-surface';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { kanjiPartsAskText, kanjiReadingsAskContext } from '@/features/flashcards/study-menu.ts';
import {
  capitalizeHanViet,
  formatKunReading,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  splitKanjiMeaning,
  formatExampleMeaning,
  formatKanjiMeaning,
  getRadicalByChar,
  KANJI_SHOW_COMPONENTS,
  KANJI_SHOW_ON_KUN_READINGS,
  type KanjiComponent,
  type KanjiEntry,
  type KanjiReadingPart,
  type KanjiTrackSlug,
  type Radical
} from '@/constants/kanji/index.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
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

/** A component on the Bộ thủ / Cấu tạo rows: glyph then Hán-Việt, plain text. */
const PART_SX = {
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: 0.5
} as const;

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
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5 }}>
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
  const { locale } = useTranslation();
  const componentMeaning = formatRadicalComponentMeaning(radical, locale);

  return (
    <Box sx={{ display: 'flex', gap: large ? 2.5 : 1.5, alignItems: 'center' }}>
      <Box sx={{ flexShrink: 0, textAlign: 'center', minWidth: large ? 72 : 44 }}>
        <Typography lang="ja" sx={{ fontWeight: 600, fontSize: large ? 64 : 36, lineHeight: 1.1 }}>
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
          {formatRadicalMeaning(radical, locale)}
        </Typography>
        {componentMeaning && (
          <Typography variant="body2" color="text.secondary">
            {componentMeaning}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

/** The white card look of the radical tooltip (instead of MUI's small dark one). */
const RADICAL_TOOLTIP_SX = {
  bgcolor: 'background.paper',
  color: 'text.primary',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08)',
  borderRadius: 2,
  p: 1.5,
  maxWidth: 320
} as const;

/**
 * Component chips colored by role (radical / semantic / phonetic / other), each
 * with the part's Hán-Việt in Vietnamese (no meaning) and the glyph alone in
 * English. A part that is one of the 214 radicals opens a modal with that radical's
 * details on a click or tap (no link), and hovering it with a mouse shows the same.
 */
function PartChips({ parts }: PartChipsProps) {
  const { locale, t } = useTranslation();
  const [open, setOpen] = useState<Radical | null>(null);

  const openDetails = (radical: Radical) => (event: MouseEvent | KeyboardEvent) => {
    if ('key' in event && event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    // The card around it may speak or open its own menu on a click.
    event.stopPropagation();
    setOpen(radical);
  };

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5 }}>
      {parts.map((part, partIndex) => {
        const radical = getRadicalByChar(part.char);
        const color = COMPONENT_ROLE_COLORS[part.role];
        const hanViet = radical?.hanViet ?? part.hanViet;
        // Hán-Việt is Vietnamese only: English shows the glyph alone (the hover tooltip has the meaning).
        const label = locale === 'vi' && hanViet ? capitalizeHanViet(hanViet) : null;
        // Plain text, no fill, border or shadow: the role color alone tells the parts apart.
        const chipSx = PART_SX;
        const content = (
          <>
            <Box component="span" lang="ja" sx={{ fontWeight: 600, color }}>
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
          <Tooltip
            key={key}
            title={<RadicalTooltip radical={radical} />}
            disableTouchListener
            placement="bottom-start"
            slotProps={{ tooltip: { sx: RADICAL_TOOLTIP_SX } }}
          >
            <Box
              component="span"
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              onClick={openDetails(radical)}
              onKeyDown={openDetails(radical)}
              sx={[
                chipSx,
                (theme: Theme) => ({
                  cursor: 'pointer',
                  '&:focus-visible': focusVisibleSx(theme)
                })
              ]}
            >
              {content}
            </Box>
          </Tooltip>
        );
      })}
      <Dialog
        open={open !== null}
        onClose={() => setOpen(null)}
        maxWidth="xs"
        fullWidth
        aria-label={open ? formatRadicalMeaning(open, locale) : undefined}
        slotProps={{ paper: { sx: { borderRadius: 4, p: 3, pr: 7, position: 'relative' } } }}
      >
        {open && <RadicalTooltip radical={open} large />}
        <IconButton
          aria-label={t('kanji.radicalDetailsClose')}
          onClick={() => setOpen(null)}
          sx={{ position: 'absolute', top: 12, right: 12 }}
        >
          <CloseOutlined />
        </IconButton>
      </Dialog>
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
              width: { xs: 64, md: 112, lg: 136 },
              textAlign: 'center',
              fontWeight: 600,
              fontSize: { xs: 56, md: 80, lg: 104 },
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
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 1
          }}
        >
          {entry.examples.map((example, exampleIndex) => {
            const isLoneLastOnSmall =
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
                  p: WORD_CARD_PADDING,
                  height: '100%',
                  gridColumn: isLoneLastOnSmall ? { sm: '1 / -1', md: 'auto' } : undefined
                }}
              >
                <Typography
                  component="div"
                  lang="ja"
                  sx={{ fontWeight: 600, fontSize: WORD_CARD_JA_FONT_SIZE, lineHeight: 1.3 }}
                >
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
