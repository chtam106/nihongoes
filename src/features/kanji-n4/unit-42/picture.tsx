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
import type { Unit42Content } from './content.ts';

type Picture = Unit42Content['picture'];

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

type Unit42PictureProps = {
  picture: Picture;
};

/** The sections of a newspaper, people and greenery, then four things people do. */
export function Unit42Picture({ picture }: Unit42PictureProps) {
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
            bgcolor: '#fafafa',
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <UnitImage unit={42} name="newspaper" size={[480, 270]} />
        </Box>
        <WordRow
          words={picture.sections.map(({ word, meaning }) => ({
            word,
            meaning
          }))}
        />
        <Caption>{picture.paperCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.paperNote]} />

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
          {picture.people.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={42} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.peopleCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.actions.map(({ id, word, meaning }) => (
            <DrawingCard key={id} word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }}>
              <UnitImage unit={42} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.actionsCaption}</Caption>
      </Box>
    </Box>
  );
}
