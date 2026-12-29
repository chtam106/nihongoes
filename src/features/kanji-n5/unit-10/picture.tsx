'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DrawingCard, FIGURE_SX } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Shop, Unit10Content } from './content.ts';

const SHOPS: Record<Shop['sign'], string> = {
  お茶: 'tea',
  酒: 'sake',
  紙: 'paper',
  写真: 'photo',
  映画: 'movie',
  英語: 'english'
};

type Unit10PictureProps = {
  picture: Unit10Content['picture'];
};

/** A street of six shops, each with the kanji on its sign. */
export function Unit10Picture({ picture }: Unit10PictureProps) {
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
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.shops.map(({ sign, word, meaning }) => (
            <DrawingCard key={sign} word={word} meaning={meaning}>
              <UnitImage unit={10} name={SHOPS[sign]} size={[160, 160]} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
