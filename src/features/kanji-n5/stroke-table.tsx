'use client';

import { Box, Typography } from '@mui/material';
import { HintText } from '@/components/hint-text';
import { KANJI_N5_STROKE_VIEWBOX, kanjiN5Strokes } from '@/constants/kanji-n5/strokes.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type StrokeCellProps = {
  strokes: readonly string[];
};

/** Where the pen first touches the paper: the `M` of the path. */
function strokeStart(path: string) {
  const [, cx, cy] = /^M([\d.]+),([\d.]+)/.exec(path) ?? [];

  return {
    cx,
    cy
  };
}

/** The kanji after some of its strokes, the newest one in pink with a dot where it starts. */
function StrokeCell({ strokes }: StrokeCellProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox={`0 0 ${KANJI_N5_STROKE_VIEWBOX} ${KANJI_N5_STROKE_VIEWBOX}`}
      sx={{
        width: {
          xs: 40,
          sm: 48
        },
        height: {
          xs: 40,
          sm: 48
        },
        display: 'block'
      }}
    >
      {strokes.map((d, index) => (
        <Box
          key={d}
          component="path"
          d={d}
          sx={{
            fill: 'none',
            stroke: (theme) =>
              index === strokes.length - 1
                ? theme.palette.primary.main
                : theme.palette.text.primary,
            strokeWidth: 6,
            strokeLinecap: 'round',
            strokeLinejoin: 'round'
          }}
        />
      ))}
      <Box
        component="circle"
        {...strokeStart(strokes[strokes.length - 1])}
        r={8}
        sx={{ fill: (theme) => theme.palette.primary.main }}
      />
    </Box>
  );
}

type StrokeTableProps = {
  kanji: string;
};

/** The writing table: one row per kanji, one more stroke in every cell. */
export function StrokeTable({ kanji }: StrokeTableProps) {
  const { t } = useTranslation();

  return (
    <>
      <HintText sx={{ mb: 1 }}>{t('kanjiN5.strokeHint')}</HintText>
      <Box
        sx={{
          border: 1,
          borderColor: 'grey.700',
          width: 'fit-content',
          maxWidth: '100%'
        }}
      >
        {[...kanji].map((char) => {
          const strokes = kanjiN5Strokes[char] ?? [];

          return (
            <Box
              key={char}
              role="img"
              aria-label={t('kanjiN5.strokeOrder', {
                char,
                count: strokes.length
              })}
              sx={{
                display: 'flex',
                '& + &': {
                  borderTop: 1,
                  borderColor: 'grey.700'
                }
              }}
            >
              <Box
                sx={{
                  width: {
                    xs: 52,
                    sm: 64
                  },
                  flexShrink: 0,
                  display: 'grid',
                  placeContent: 'center',
                  justifyItems: 'center',
                  gap: 0.5,
                  py: 0.5,
                  borderRight: 1,
                  borderColor: 'grey.700'
                }}
              >
                <Box
                  component="span"
                  lang="ja"
                  sx={{
                    fontSize: '1.75rem',
                    lineHeight: 1
                  }}
                >
                  {char}
                </Box>
                <Typography component="span" color="text.secondary" sx={{ lineHeight: 1.2 }}>
                  {t('kanjiN5.strokeCount', { count: strokes.length })}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 0.5,
                  px: 1,
                  py: 0.5
                }}
              >
                {strokes.map((_, index) => (
                  <StrokeCell key={index} strokes={strokes.slice(0, index + 1)} />
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </>
  );
}
