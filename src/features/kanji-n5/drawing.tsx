import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

/** What the pictures of the units are drawn with: one ink, one line, one kind of card. */
export const INK = '#37474f';

/** The line of a drawing whose size is set where it is used. */
export const LINE_SX = {
  display: 'block',
  fill: 'none',
  stroke: INK,
  strokeWidth: 2.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
} as const;

/** A drawing as wide as its card. */
export const DRAWING_SX = {
  ...LINE_SX,
  width: '100%'
} as const;

/** The white card around a drawing and its word. */
export const DRAWING_CARD_SX = {
  border: 1,
  borderColor: INK,
  borderRadius: 2,
  overflow: 'hidden',
  bgcolor: '#ffffff',
  color: INK
} as const;

/** A drawing and its caption. */
export const FIGURE_SX = {
  m: 0,
  display: 'grid',
  gap: 1.5
} as const;

type CaptionProps = {
  children: ReactNode;
};

export function Caption({ children }: CaptionProps) {
  return (
    <Typography
      component="figcaption"
      sx={{
        color: 'text.secondary',
        textAlign: 'center'
      }}
    >
      {children}
    </Typography>
  );
}

type WordUnderProps = {
  word: string;
  meaning: string;
};

/** The word a drawing shows, with its meaning, under the drawing. */
export function WordUnder({ word, meaning }: WordUnderProps) {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        lang="ja"
        sx={{
          fontSize: '1.5rem',
          lineHeight: 1.4,
          whiteSpace: 'nowrap'
        }}
      >
        {word}
      </Box>
      {meaning}
    </Box>
  );
}
