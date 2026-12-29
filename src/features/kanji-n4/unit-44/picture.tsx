'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DrawingCard,
  FIGURE_SX,
  WordRow,
  DRAWING_CARD_SX,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit44Content } from './content.ts';

type Picture = Unit44Content['picture'];

const GRID_SX = {
  display: 'grid',
  gap: {
    xs: 1,
    sm: 2
  },
  width: '100%',
  maxWidth: 640,
  mx: 'auto'
} as const;

type Unit44PictureProps = {
  picture: Picture;
};

/** Someone with a headache, three pairs of opposites, then a broken cup, a meal and a quiet night. */
export function Unit44Picture({ picture }: Unit44PictureProps) {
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
            maxWidth: 560,
            mx: 'auto'
          }}
        >
          <UnitImage unit={44} name="patient" size={[400, 225]} />
        </Box>
        <WordRow words={picture.words} />
        <Caption>{picture.patientCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.patientNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            maxWidth: {
              xs: 320,
              sm: 860
            }
          }}
        >
          {picture.pairs.map(({ id, left, right }) => (
            <Box
              key={id}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <UnitImage unit={44} name={id} size={[192, 108]} />
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  pb: 1
                }}
              >
                <WordUnder {...left} />
                <WordUnder {...right} />
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.pairsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            }
          }}
        >
          {picture.scenes.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={44} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
