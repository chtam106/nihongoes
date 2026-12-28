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
import type { Unit26Content } from './content.ts';

type Unit26PictureProps = {
  picture: Unit26Content['picture'];
};

/** The city hall with its parking lot beside it, then a hat, picking up, throwing away and being late. */
export function Unit26Picture({ picture }: Unit26PictureProps) {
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
          <UnitImage unit={26} name="city-hall" size={[640, 280]} />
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
              <UnitImage unit={26} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.cardsCaption}</Caption>
      </Box>
    </Box>
  );
}
