'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DrawingCard, FIGURE_SX } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit9Content } from './content.ts';

type Unit9PictureProps = {
  picture: Unit9Content['picture'];
};

/** A day in nine small pictures, each with its verb. */
export function Unit9Picture({ picture }: Unit9PictureProps) {
  return (
    <>
      <Box
        component="figure"
        sx={{
          ...FIGURE_SX,
          mt: 3
        }}
      >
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
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.moments.map(({ scene, word, meaning }) => (
            <DrawingCard key={scene} word={word} meaning={meaning}>
              <UnitImage unit={9} name={scene} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
