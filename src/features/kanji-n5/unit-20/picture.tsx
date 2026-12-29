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
import type { Unit20Content } from './content.ts';

type Unit20PictureProps = {
  picture: Unit20Content['picture'];
};

/** A street with three shops, then opening, singing and thinking. */
export function Unit20Picture({ picture }: Unit20PictureProps) {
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
          <UnitImage unit={20} name="street" size={[480, 270]} />
        </Box>
        <WordRow words={picture.street.slice(0, 3)} />
        <WordRow words={picture.street.slice(3)} />
        <Caption>{picture.streetCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.streetNote]} />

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
            <DrawingCard
              key={id}
              word={ja}
              meaning={meaning}
              wordSx={{
                fontSize: {
                  xs: '1.125rem',
                  sm: '1.5rem'
                }
              }}
            >
              <UnitImage unit={20} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
