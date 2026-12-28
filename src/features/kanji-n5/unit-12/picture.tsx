'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DrawingCard, FIGURE_SX } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit12Content } from './content.ts';

type Unit12PictureProps = {
  picture: Unit12Content['picture'];
};

/** Nine signs and notices as they look in Japan, each with its meaning. */
export function Unit12Picture({ picture }: Unit12PictureProps) {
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
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            // Two in a row on a phone, where a longer sign would break: the ninth stands in the middle.
            '& > :last-child': {
              gridColumn: {
                xs: '1 / -1',
                sm: 'auto'
              },
              justifySelf: {
                xs: 'center',
                sm: 'stretch'
              },
              width: {
                xs: 'calc(50% - 4px)',
                sm: 'auto'
              }
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.signs.map(({ sign, word, meaning }) => (
            <DrawingCard
              key={sign}
              word={word}
              meaning={meaning}
              wordSx={{
                fontSize: {
                  xs: '1.125rem',
                  sm: '1.375rem'
                }
              }}
            >
              <UnitImage unit={12} name={sign} size={[160, 112]} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
