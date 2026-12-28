'use client';

import { Box } from '@mui/material';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  WordRow
} from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit28Content } from './content.ts';

type Unit28PictureProps = {
  picture: Unit28Content['picture'];
};

/** A kitchen with a view of autumn mountains, then strength, a fever, being sleepy and choosing. */
export function Unit28Picture({ picture }: Unit28PictureProps) {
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
          <UnitImage unit={28} name="kitchen" size={[640, 360]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.mainCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.mainNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1.5,
              sm: 2
            },
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          {picture.cards.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning}>
              <UnitImage unit={28} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.cardsCaption}</Caption>
      </Box>
    </Box>
  );
}
