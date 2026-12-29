'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DrawingCard,
  FIGURE_SX,
  WordRow,
  DRAWING_CARD_SX
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit33Content } from './content.ts';

type Unit33PictureProps = {
  picture: Unit33Content['picture'];
};

/** A street with a parking lot and a building site, then throwing, touching and turning. */
export function Unit33Picture({ picture }: Unit33PictureProps) {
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
            ...DRAWING_CARD_SX,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <UnitImage unit={33} name="street" size={[480, 270]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.streetCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.streetNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard
              key={id}
              word={word}
              meaning={meaning}
              wordSx={{
                fontSize: {
                  xs: '1.125rem',
                  sm: '1.5rem'
                },
                whiteSpace: 'nowrap'
              }}
            >
              <UnitImage unit={33} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
