'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  WordRow
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit47Content } from './content.ts';

type Unit47PictureProps = {
  picture: Unit47Content['picture'];
};

/** A summer festival at night, then six words of the unit. */
export function Unit47Picture({ picture }: Unit47PictureProps) {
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
          <UnitImage unit={47} name="festival" size={[640, 300]} />
          <WordRow words={picture.words} />
        </Box>
        <Caption>{picture.festivalCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.festivalNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning}>
              <UnitImage unit={47} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
