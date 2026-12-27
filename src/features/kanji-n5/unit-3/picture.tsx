'use client';

import { Box, Typography } from '@mui/material';
import { SheetHint } from '@/features/kanji-n5/sheet.tsx';
import { rubyPlain } from '@/utils/ruby-text.ts';
import type { Unit3Content } from './content.ts';

const INK = '#37474f';

const MEANING_SX = {
  color: 'text.secondary',
  px: 0.75,
  lineHeight: 1.3
} as const;

type Unit3PictureProps = Pick<Unit3Content, 'labels' | 'people'>;

/**
 * Five cards: who each person is, what they do and where they are from. No furigana on a card: the
 * names were taught in Unit 1, the jobs and countries are what this unit teaches and asks.
 */
export function Unit3Picture({ labels, people }: Unit3PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        mt: 3
      }}
    >
      <Box
        component="figure"
        sx={{
          m: 0,
          display: 'grid',
          gap: 1.5
        }}
      >
        <Box
          sx={{
            // Two, three or five in a row; a short last row sits in the middle.
            '--columns': {
              xs: 2,
              sm: 3,
              md: 5
            },
            '--gap': '12px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 'var(--gap)'
          }}
        >
          {people.map(({ name, job, jobMeaning, country, countryMeaning, color }) => (
            <Box
              key={name}
              sx={{
                flex: '0 0 calc((100% - (var(--columns) - 1) * var(--gap)) / var(--columns))',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                border: 1,
                borderColor: INK,
                borderRadius: 2,
                overflow: 'hidden',
                bgcolor: '#ffffff',
                color: INK,
                textAlign: 'center'
              }}
            >
              <Box
                lang="ja"
                sx={{
                  bgcolor: color,
                  py: 0.75,
                  lineHeight: 2
                }}
              >
                {rubyPlain(name)}
              </Box>
              <Box
                lang="ja"
                sx={{
                  pt: 1,
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  lineHeight: 1.3
                }}
              >
                {job}
              </Box>
              <Typography sx={MEANING_SX}>{jobMeaning}</Typography>
              <Box
                lang="ja"
                sx={{
                  // At the foot of the card, so the countries of one row line up.
                  mt: 'auto',
                  pt: 1,
                  fontSize: '1.25rem',
                  lineHeight: 1.3
                }}
              >
                {country}
              </Box>
              <Typography
                sx={{
                  ...MEANING_SX,
                  pb: 1.25
                }}
              >
                {countryMeaning}
              </Typography>
            </Box>
          ))}
        </Box>
        <Typography component="figcaption" color="text.secondary" sx={{ textAlign: 'center' }}>
          {labels.peopleCaption}
        </Typography>
      </Box>
      <SheetHint parts={labels.endingsNote} />
    </Box>
  );
}
