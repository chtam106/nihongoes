'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  LINE_SX,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import type { PictureWord, Unit8Content } from './content.ts';

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  alignContent: 'start'
} as const;

/** A sitting dog facing right, in a box of 80 x 70. */
const DOG = (
  <>
    <path d="M18 68c-4-18 6-28 22-30h14l4 30h-9l-3-14-6 14z" fill="#d7a86e" />
    <path d="M18 62C6 60 4 48 8 42" />
    <path
      d="M38 16c2-12 22-14 28-4l10 6c4 4 2 11-5 12l-9 1c-3 6-8 9-14 9-8 0-12-12-10-24z"
      fill="#d7a86e"
    />
    <path d="M44 10c-10 0-12 14-8 22 6 0 11-8 8-22z" fill="#8d6e63" />
    <path d="M59 17h.1M75 21h.1" strokeWidth="5" />
  </>
);

const TREE = (
  <>
    <path d="M33 62h14v46H33z" fill="#a1887f" />
    <path
      d="M40 6c14 0 20 8 20 14 12 2 16 12 14 22-2 14-18 22-34 22S8 56 6 42C4 32 8 22 20 20 20 14 26 6 40 6z"
      fill="#a5d6a7"
    />
  </>
);

/** An open box seen from the front: the back edge, then the front that hides what is inside. */
const BOX_BACK = <path d="M8 58l10-14h64l10 14z" fill="#bcaaa4" />;
const BOX_FRONT = <path d="M8 58h84v50H8zM60 58v14H40V58" fill="#ffcc80" />;

const FIGURES: Record<string, ReactNode> = {
  'dog-between': (
    <>
      <g transform="translate(4 2)">{TREE}</g>
      <g transform="translate(80 40)">{DOG}</g>
      <g transform="translate(156 2)">{TREE}</g>
    </>
  ),
  'dog-right': (
    <>
      <g transform="translate(40 2)">{TREE}</g>
      <g transform="translate(122 40)">{DOG}</g>
    </>
  ),
  'dog-in': (
    <>
      <g transform="translate(70 2)">{BOX_BACK}</g>
      <g transform="translate(76 8)">{DOG}</g>
      <g transform="translate(70 2)">{BOX_FRONT}</g>
    </>
  ),
  'dog-behind': (
    <>
      <g transform="translate(86 40)">{DOG}</g>
      <g transform="translate(66 2)">{TREE}</g>
    </>
  ),
  'dog-left': (
    <>
      <g transform="translate(30 40)">{DOG}</g>
      <g transform="translate(124 2)">{BOX_FRONT}</g>
    </>
  ),
  'dog-front': (
    <>
      <g transform="translate(80 2)">{TREE}</g>
      <g transform="translate(78 42)">{DOG}</g>
    </>
  )
};

type TaskFigureProps = {
  /** `dog-right`, `dog-in`... */
  name: string;
};

/** A dog beside, between, behind, in front of or in something. */
export function TaskFigure({ name }: TaskFigureProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 240 114"
      sx={[
        LINE_SX,
        {
          width: 220,
          mb: 1
        }
      ]}
    >
      <path d="M4 110h232" stroke="#b0bec5" />
      {FIGURES[name]}
    </Box>
  );
}

const WOMAN = (
  <>
    <path d="M17 38c-4 22-2 32 2 38h42c4-6 6-16 2-38" fill="#6d4c41" />
    <path d="M30 124v20M50 124v20" />
    <path d="M26 66h28l14 60H12z" fill="#f8bbd0" />
    <circle cx="40" cy="38" r="20" fill="#ffe0b2" />
    <path d="M20 40c-2-30 42-30 40 0-9-3-14-8-16-14-5 8-14 12-24 14z" fill="#6d4c41" />
    <path d="M33 42h.1M47 42h.1" strokeWidth="5" />
    <path d="M35 50q5 4 10 0" strokeWidth="2" />
  </>
);

const MAN = (
  <>
    <path d="M24 100h32v44H43v-28h-6v28H24z" fill="#78909c" />
    <path d="M14 104V78q0-16 16-16h20q16 0 16 16v26z" fill="#90caf9" />
    <circle cx="40" cy="38" r="20" fill="#ffe0b2" />
    <path d="M20 34c2-24 38-24 40 0-8-1-11-5-12-9-8 6-18 9-28 9z" fill="#5d4037" />
    <path d="M33 42h.1M47 42h.1" strokeWidth="5" />
    <path d="M35 50q5 4 10 0" strokeWidth="2" />
  </>
);

/** A house with a cat at the window and a dog in the garden, in a box of 260 x 150. */
const HOUSE = (
  <>
    <path d="M4 146h252" stroke="#b0bec5" />
    <path d="M20 68h136v78H20z" fill="#fff8e1" />
    <path d="M8 68L88 14l80 54z" fill="#ef9a9a" />
    <path d="M36 82h80v48H36z" fill="#b3e5fc" />
    <path d="M60 130c-4-16 2-22 10-24V88l8 7h10l8-7v18c8 4 12 12 10 24z" fill="#ffe0b2" />
    <path d="M78 104h.1M90 104h.1" strokeWidth="4" />
    <path d="M82 110l2 2 2-2" strokeWidth="2" />
    <path d="M126 146v-54h20v54" fill="#a1887f" />
    <g transform="translate(174 77)">{DOG}</g>
  </>
);

type SceneProps = {
  viewBox: string;
  drawing: ReactNode;
  places: PictureWord[];
  /** Widths of the word columns, so that each word stands under its part of the drawing. */
  columns: string;
  caption: string;
};

/** A drawing with position words under it. */
function Scene({ viewBox, drawing, places, columns, caption }: SceneProps) {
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
        <Box
          component="svg"
          aria-hidden
          viewBox={viewBox}
          sx={[
            LINE_SX,
            {
              width: '100%',
              mb: 0.5
            }
          ]}
        >
          {drawing}
        </Box>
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
        viewBox="0 0 270 150"
        columns="repeat(3, 1fr)"
        places={picture.places}
        caption={picture.parkCaption}
        drawing={
          <>
            <path d="M4 146h262" stroke="#b0bec5" />
            <g transform="translate(5 0)">{WOMAN}</g>
            <g transform="translate(95 77)">{DOG}</g>
            <g transform="translate(185 0)">{MAN}</g>
          </>
        }
      />
      <Scene
        viewBox="0 0 260 150"
        columns="2fr 1fr"
        places={picture.house}
        caption={picture.houseCaption}
        drawing={HOUSE}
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
