'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  WordRow
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit46Content } from './content.ts';

const FOUR_COLUMNS = {
  display: 'grid',
  gridTemplateColumns: {
    xs: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(4, minmax(0, 1fr))'
  }
} as const;

type Unit46PictureProps = {
  picture: Unit46Content['picture'];
};

/** A garden where four things happen at once, then people and events in four cards. */
export function Unit46Picture({ picture }: Unit46PictureProps) {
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
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          <UnitImage unit={46} name="garden" size={[640, 360]} />
          <WordRow words={picture.garden} />
        </Box>
        <Caption>{picture.gardenCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.gardenNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...FOUR_COLUMNS,
            gap: 2,
            width: '100%',
            maxWidth: 860,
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
                fontSize: '1.125rem'
              }}
            >
              <UnitImage unit={46} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
