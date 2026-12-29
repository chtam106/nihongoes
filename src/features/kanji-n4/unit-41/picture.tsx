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
import type { Unit41Content } from './content.ts';

type Unit41PictureProps = {
  picture: Unit41Content['picture'];
};

/** Three occasions for a gift, a family photo and four small gifts. */
export function Unit41Picture({ picture }: Unit41PictureProps) {
  const gridSx = {
    display: 'grid',
    gap: {
      xs: 1,
      sm: 2
    },
    width: '100%',
    maxWidth: 640,
    mx: 'auto'
  } as const;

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
            ...gridSx,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            }
          }}
        >
          {picture.occasions.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={41} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.occasionsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...DRAWING_CARD_SX,
            width: '100%',
            maxWidth: 560,
            mx: 'auto'
          }}
        >
          <UnitImage unit={41} name="family-photo" size={[400, 225]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.familyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.familyNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...gridSx,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.gifts.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={41} name={id} size={[112, 84]} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.giftsCaption}</Caption>
      </Box>
    </Box>
  );
}
