'use client';

import { Box, Divider, Typography } from '@mui/material';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { WholeJapanese } from './sheet.tsx';
import { WordCard, type BookWord } from './word-card.tsx';

export type LookupKanji<T = string> = {
  char: string;
  /** Vietnamese page only. */
  hanViet?: string;
  meanings: readonly T[];
  /** Empty leaves the row out: 百, 千 and 万 have none. */
  kun: readonly string[];
  /** Only readings a word on the page uses; empty leaves the row out. */
  on: readonly string[];
  words: readonly BookWord<T>[];
  /** Words this unit does not teach. */
  extraWords?: readonly BookWord<T>[];
  /** Why a word is read in an unexpected way. */
  note?: T;
};

/**
 * The width of the reference part itself, not of the screen, decides its layout: beside the menu
 * a 900px screen leaves it less room than a tablet. Written in px, since the root font size
 * changes with the screen.
 */
const ROW = '@container (min-width: 560px)';
const WIDE = '@container (min-width: 760px)';

type LookupWordsProps = {
  items: readonly BookWord[];
};

/** Small word cards of one width: two in a row, three where the row is wide. */
function LookupWords({ items }: LookupWordsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 1,
        [WIDE]: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }
      }}
    >
      {items.map((item) => (
        <WordCard key={item.word} {...item} compact />
      ))}
    </Box>
  );
}

type ReadingRowProps = {
  label: string;
  readings: readonly string[];
};

function ReadingRow({ label, readings }: ReadingRowProps) {
  // As wide as the longer label of the language, so the readings start close to it and in line.
  const labelWidth = usePageLocale() === 'vi' ? '4.25rem' : '6.5rem';

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '6.5rem 1fr',
        columnGap: 1.5,
        [ROW]: { gridTemplateColumns: `${labelWidth} 1fr` }
      }}
    >
      <Typography color="text.secondary">{label}</Typography>
      <Typography lang="ja">
        {readings.map((reading, index) => (
          // A reading stays whole: the line breaks between two readings only.
          <Box key={reading} component="span" sx={{ whiteSpace: 'nowrap' }}>
            {reading}
            {index < readings.length - 1 && '、'}
          </Box>
        ))}
      </Typography>
    </Box>
  );
}

type KanjiLookupProps = {
  entries: readonly LookupKanji[];
  /** Left out, the kanji are not numbered (a unit about numbers). */
  firstNumber?: number;
};

/**
 * The reference part: one kanji per row (per the user's choice), the glyph with its Hán-Việt,
 * meanings and readings on the left, its words and note on the right. Where there is no room for
 * a row (a phone), each kanji is a bordered block with the same parts one under the other.
 */
export function KanjiLookup({ entries, firstNumber }: KanjiLookupProps) {
  const { t } = useTranslation();
  const [{ showHanViet }] = useUserPreferences();

  return (
    <Box sx={{ containerType: 'inline-size' }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          [ROW]: { gap: 0 }
        }}
      >
        {entries.map((entry, index) => (
          <Box
            key={entry.char}
            sx={{
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              p: 2,
              minWidth: 0,
              [ROW]: {
                display: 'grid',
                gridTemplateColumns: '14rem minmax(0, 1fr)',
                columnGap: 3,
                alignItems: 'start',
                border: 0,
                borderTop: 1,
                borderColor: 'divider',
                borderRadius: 0,
                px: 0,
                py: 2.5,
                '&:last-of-type': {
                  borderBottom: 1,
                  borderColor: 'divider'
                }
              }
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2
                }}
              >
                <Box
                  lang="ja"
                  sx={{
                    fontSize: '3rem',
                    lineHeight: 1.1,
                    flexShrink: 0
                  }}
                >
                  {entry.char}
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0
                  }}
                >
                  {showHanViet && entry.hanViet && (
                    <Typography
                      sx={{
                        fontWeight: 700,
                        lineHeight: 1.4
                      }}
                    >
                      {entry.hanViet}
                    </Typography>
                  )}
                  <Typography
                    sx={{
                      fontWeight: showHanViet && entry.hanViet ? 400 : 700,
                      lineHeight: 1.4
                    }}
                  >
                    {entry.meanings.join(', ')}
                  </Typography>
                </Box>
                {firstNumber !== undefined && (
                  <Typography color="text.secondary" sx={{ alignSelf: 'flex-start' }}>
                    {firstNumber + index}
                  </Typography>
                )}
              </Box>
              <Box
                sx={{
                  my: 1.5,
                  py: 1,
                  borderTop: 1,
                  borderBottom: 1,
                  borderColor: 'divider',
                  [ROW]: {
                    mt: 1.5,
                    mb: 0,
                    py: 0,
                    border: 0
                  }
                }}
              >
                {entry.kun.length > 0 && (
                  <ReadingRow label={t('kanjiN5.kunReading')} readings={entry.kun} />
                )}
                {entry.on.length > 0 && (
                  <ReadingRow label={t('kanjiN5.onReading')} readings={entry.on} />
                )}
              </Box>
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <LookupWords items={entry.words} />
              {entry.extraWords && (
                <>
                  <Divider
                    sx={{
                      borderStyle: 'dashed',
                      my: 1.5
                    }}
                  />
                  <LookupWords items={entry.extraWords} />
                </>
              )}
              {entry.note && (
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  <WholeJapanese text={entry.note} />
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
