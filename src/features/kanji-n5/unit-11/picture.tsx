'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit11Content } from './content.ts';

type Unit11PictureProps = {
  picture: Unit11Content['picture'];
};

/** Lending and borrowing, teaching and learning side by side, then four single words. */
export function Unit11Picture({ picture }: Unit11PictureProps) {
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
          {picture.pairs.map(({ scene, left, right }) => (
            <Box
              key={scene}
              sx={{
                ...DRAWING_CARD_SX,
                gridColumn: 'span 2'
              }}
            >
              <UnitImage unit={11} name={scene} size={[320, 116]} />
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
                }}
              >
                <WordUnder {...left} />
                <WordUnder {...right} />
              </Box>
            </Box>
          ))}
          {picture.scenes.map(({ scene, word, meaning }) => (
            <DrawingCard key={scene} word={word} meaning={meaning}>
              <UnitImage unit={11} name={scene} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
