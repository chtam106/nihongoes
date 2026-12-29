'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DrawingCard, FIGURE_SX, WordRow } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit43Content } from './content.ts';

type Picture = Unit43Content['picture'];

const GRID_SX = {
  display: 'grid',
  gap: {
    xs: 1,
    sm: 2
  },
  width: '100%',
  maxWidth: 640,
  mx: 'auto'
} as const;

type Unit43PictureProps = {
  picture: Picture;
};

/** One tree in the four seasons, then two tickets, a candle and someone being met. */
export function Unit43Picture({ picture }: Unit43PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.seasons.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={43} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.seasonsCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.seasonsNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            }
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={43} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
