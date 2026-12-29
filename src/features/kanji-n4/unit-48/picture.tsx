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
import type { Unit48Content } from './content.ts';

type Unit48PictureProps = {
  picture: Unit48Content['picture'];
};

/** A restaurant getting ready and then open, and under it milk, judo and a busy person. */
export function Unit48Picture({ picture }: Unit48PictureProps) {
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
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          <div>
            <Box sx={DRAWING_CARD_SX}>
              <UnitImage unit={48} name="preparing" size={[320, 240]} />
            </Box>
            <WordUnder {...picture.words[0]} />
          </div>
          <div>
            <Box sx={DRAWING_CARD_SX}>
              <UnitImage unit={48} name="open" size={[320, 240]} />
            </Box>
            <WordUnder {...picture.words[1]} />
          </div>
        </Box>
        <Caption>{picture.shopCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.shopNote]} />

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
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard
              key={id}
              word={word}
              meaning={meaning}
              wordSx={{
                fontSize: {
                  xs: '1.125rem',
                  sm: '1.5rem'
                }
              }}
            >
              <UnitImage unit={48} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
