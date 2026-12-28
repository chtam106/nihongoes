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
import type { Unit40Content } from './content.ts';

type Unit40PictureProps = {
  picture: Unit40Content['picture'];
};

/** A year-end party in a Japanese-style room, then shoes, a presentation, counting and leftovers. */
export function Unit40Picture({ picture }: Unit40PictureProps) {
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
          <UnitImage unit={40} name="party" size={[480, 270]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.partyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.partyNote]} />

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
            maxWidth: 860,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard
              key={id}
              word={word}
              meaning={meaning}
              wordSx={{
                whiteSpace: 'nowrap',
                fontSize: '1.125rem'
              }}
            >
              <UnitImage unit={40} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
