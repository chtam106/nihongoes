'use client';

import { Box } from '@mui/material';
import { Caption, DrawingCard, FIGURE_SX } from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit23Content } from './content.ts';

type Unit23PictureProps = {
  picture: Unit23Content['picture'];
};

/** The opening of Unit 23: six words written with kanji that are already known. */
export function Unit23Picture({ picture }: Unit23PictureProps) {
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
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)'
            },
            gap: {
              xs: 1.5,
              sm: 2
            },
            width: '100%',
            maxWidth: 760,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning}>
              <UnitImage unit={23} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
