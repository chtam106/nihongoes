'use client';

import { Box } from '@mui/material';
import {
  Caption,
  DrawingCard,
  FIGURE_SX,
  WordRow,
  DRAWING_CARD_SX
} from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit24Content } from './content.ts';

type Unit24PictureProps = {
  picture: Unit24Content['picture'];
};

/** The opening of Unit 24: a test sheet, then six words. */
export function Unit24Picture({ picture }: Unit24PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box>
        <Box component="figure" sx={FIGURE_SX}>
          <Box
            sx={{
              ...DRAWING_CARD_SX,
              width: '100%',
              maxWidth: 520,
              mx: 'auto'
            }}
          >
            <UnitImage unit={24} name="exam-sheet" size={[360, 240]} />
          </Box>
          <WordRow words={picture.words} />
          <Caption>{picture.examCaption}</Caption>
        </Box>
        <SheetNote lines={[picture.examNote]} />
      </Box>
      <Box component="figure" sx={FIGURE_SX}>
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
              <UnitImage unit={24} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
