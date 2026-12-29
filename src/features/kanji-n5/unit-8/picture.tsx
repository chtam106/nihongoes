'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { PictureWord, Unit8Content } from './content.ts';

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  alignContent: 'start'
} as const;

type TaskFigureProps = {
  /** `dog-right`, `dog-in`... */
  name: string;
};

/** A dog beside, between, behind, in front of or in something. */
export function TaskFigure({ name }: TaskFigureProps) {
  return (
    // Full width, so the frame has its size before the picture loads.
    <Box
      sx={{
        width: '100%',
        mb: 1
      }}
    >
      <UnitImage unit={8} name={name} size={[240, 135]} maxWidth={220} align="start" />
    </Box>
  );
}

type SceneProps = {
  name: string;
  size: [width: number, height: number];
  places: PictureWord[];
  /** Widths of the word columns, so that each word stands under its part of the drawing. */
  columns: string;
  caption: string;
};

/** A drawing with position words under it. */
function Scene({ name, size, places, columns, caption }: SceneProps) {
  return (
    <Box component="figure" sx={COLUMN_FIGURE_SX}>
      <Box
        sx={[
          DRAWING_CARD_SX,
          {
            width: '100%',
            maxWidth: 360,
            mx: 'auto',
            px: 2,
            py: 1.5
          }
        ]}
      >
        <UnitImage unit={8} name={name} size={size} style={{ marginBottom: 4 }} />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: columns
          }}
        >
          {places.map((place) => (
            <WordUnder key={place.word} {...place} />
          ))}
        </Box>
      </Box>
      <Caption>{caption}</Caption>
    </Box>
  );
}

type Unit8PictureProps = {
  picture: Unit8Content['picture'];
};

/** Two people with a dog between them, a house with a cat inside, and the curtains of a public bath. */
export function Unit8Picture({ picture }: Unit8PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(2, 1fr)'
        },
        gap: 4,
        mt: 3
      }}
    >
      <Scene
        name="park"
        size={[256, 144]}
        columns="repeat(3, 1fr)"
        places={picture.places}
        caption={picture.parkCaption}
      />
      <Scene
        name="house"
        size={[256, 144]}
        columns="2fr 1fr"
        places={picture.house}
        caption={picture.houseCaption}
      />

      <Box
        component="figure"
        sx={[
          COLUMN_FIGURE_SX,
          {
            gridColumn: '1 / -1'
          }
        ]}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 3,
            width: '100%',
            maxWidth: 360,
            mx: 'auto',
            textAlign: 'center'
          }}
        >
          {picture.curtains.map(({ word, meaning }, index) => (
            <SpeakingBox key={word} word={word} meaning={meaning}>
              <Box
                sx={{
                  borderTop: 6,
                  borderColor: '#8d6e63',
                  mb: 0.5
                }}
              >
                <Box
                  lang="ja"
                  sx={{
                    bgcolor: index === 0 ? '#1a237e' : '#b71c1c',
                    color: '#ffffff',
                    mx: 1,
                    py: 2,
                    fontSize: '3rem',
                    lineHeight: 1.3,
                    borderRadius: '0 0 4px 4px'
                  }}
                >
                  {word}
                </Box>
              </Box>
              {meaning}
            </SpeakingBox>
          ))}
        </Box>
        <Caption>{picture.curtainCaption}</Caption>
      </Box>
      <Box sx={{ gridColumn: '1 / -1' }}>
        <SheetNote lines={[picture.curtainNote]} />
      </Box>
    </Box>
  );
}
