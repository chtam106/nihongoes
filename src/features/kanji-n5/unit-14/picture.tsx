'use client';

import { Box } from '@mui/material';
import { Caption, DrawingCard, FIGURE_SX, INK, WordRow } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit14Content } from './content.ts';

type Unit14PictureProps = {
  picture: Unit14Content['picture'];
};

/** The way down to the subway, then six words with a small picture each. */
export function Unit14Picture({ picture }: Unit14PictureProps) {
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
            width: '100%',
            maxWidth: 640,
            mx: 'auto',
            border: 1,
            borderColor: INK,
            borderRadius: 2,
            overflow: 'hidden'
          }}
        >
          <UnitImage unit={14} name="subway" size={[640, 336]} />
        </Box>
        <WordRow words={picture.street} />
        <Caption>{picture.subwayCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ scene, word, meaning }) => (
            <DrawingCard key={scene} word={word} meaning={meaning}>
              <UnitImage unit={14} name={scene} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
