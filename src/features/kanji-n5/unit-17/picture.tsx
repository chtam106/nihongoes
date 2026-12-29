'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  DRAWING_CARD_SX,
  Caption,
  DrawingCard,
  FIGURE_SX,
  WordRow
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit17Content } from './content.ts';

type Unit17PictureProps = {
  picture: Unit17Content['picture'];
};

/** The map of a town, then putting on clothes, music and carrying a bag. */
export function Unit17Picture({ picture }: Unit17PictureProps) {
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
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <Box
            sx={{
              ...DRAWING_CARD_SX,
              width: '100%',
              mx: 'auto'
            }}
          >
            <UnitImage unit={17} name="town" size={[405, 270]} />
          </Box>
          <WordRow words={picture.places} />
        </Box>
        <Caption>{picture.mapCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.mapNote]} />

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
          {picture.scenes.map(({ id, ja, meaning }) => (
            <DrawingCard key={id} word={ja} meaning={meaning}>
              <UnitImage unit={17} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
