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
import type { Unit39Content } from './content.ts';

type Unit39PictureProps = {
  picture: Unit39Content['picture'];
};

/** A town with a train, a bus and a taxi, then an earthquake, a fire, a fallen tree and a man in trouble. */
export function Unit39Picture({ picture }: Unit39PictureProps) {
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
          <UnitImage unit={39} name="town" size={[480, 270]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.townCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.townNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 760,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning}>
              <UnitImage unit={39} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
