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
import type { Unit31Content } from './content.ts';

type Unit31PictureProps = {
  picture: Unit31Content['picture'];
};

/** A town with a shrine, a church and a zoo, then taking along, an exam, deciding, finding. */
export function Unit31Picture({ picture }: Unit31PictureProps) {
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
          <UnitImage unit={31} name="town" size={[480, 280]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.townCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.townNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: {
              xs: 440,
              md: 760
            },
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
                fontSize: {
                  xs: '1.25rem',
                  md: '1.125rem'
                }
              }}
            >
              <UnitImage unit={31} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
