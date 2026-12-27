'use client';

import { Box, Divider, Typography } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { WordCard, type BookWord } from './word-card.tsx';

export type LookupKanji<T = string> = {
  char: string;
  /** Vietnamese page only. */
  hanViet?: string;
  meanings: readonly T[];
  kun: readonly string[];
  /** Only readings a word on the page uses; empty leaves the row out. */
  on: readonly string[];
  words: readonly BookWord<T>[];
  /** Words this unit does not teach. */
  extraWords?: readonly BookWord<T>[];
  /** Why a word is read in an unexpected way. */
  note?: T;
};

type LookupWordsProps = {
  items: readonly BookWord[];
};

/** Small word cards, two in a row. */
function LookupWords({ items }: LookupWordsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 1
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
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '6.5rem 1fr',
        columnGap: 1.5
      }}
    >
      <Typography color="text.secondary">{label}</Typography>
      <Typography lang="ja">{readings.join('、')}</Typography>
    </Box>
  );
}

type KanjiLookupProps = {
  entries: readonly LookupKanji[];
  firstNumber: number;
};

/** The reference pages: a block per kanji with its Hán-Việt, meanings, readings and words. */
export function KanjiLookup({ entries, firstNumber }: KanjiLookupProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 19rem), 1fr))',
        gap: 2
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
            minWidth: 0
          }}
        >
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
              {entry.hanViet && (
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
                  fontWeight: entry.hanViet ? 400 : 700,
                  lineHeight: 1.4
                }}
              >
                {entry.meanings.join(', ')}
              </Typography>
            </Box>
            <Typography color="text.secondary" sx={{ alignSelf: 'flex-start' }}>
              {firstNumber + index}
            </Typography>
          </Box>
          <Box
            sx={{
              my: 1.5,
              py: 1,
              borderTop: 1,
              borderBottom: 1,
              borderColor: 'divider'
            }}
          >
            <ReadingRow label={t('kanjiN5.kunReading')} readings={entry.kun} />
            {entry.on.length > 0 && (
              <ReadingRow label={t('kanjiN5.onReading')} readings={entry.on} />
            )}
          </Box>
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
              {entry.note}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}
