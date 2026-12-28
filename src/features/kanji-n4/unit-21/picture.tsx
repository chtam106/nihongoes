'use client';

import type { JSX } from 'react';
import { Box } from '@mui/material';
import {
  Caption,
  DRAWING_SX,
  DrawingCard,
  FIGURE_SX,
  INK,
  PictureWord
} from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import type { Unit21Content, Unit21Scene } from './content.ts';

const LEFT_COLOR = '#ffe0e9';
const RIGHT_COLOR = '#d7efdd';

type SplitKanjiProps = {
  char: string;
  side: 'left' | 'right';
  label: string;
};

/** A kanji on a square whose left or right half is tinted. */
function SplitKanji({ char, side, label }: SplitKanjiProps) {
  const color = side === 'left' ? LEFT_COLOR : RIGHT_COLOR;

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        lang="ja"
        sx={{
          width: 112,
          height: 112,
          mx: 'auto',
          mb: 1,
          display: 'grid',
          placeItems: 'center',
          border: 1,
          borderColor: INK,
          borderRadius: 2,
          color: INK,
          fontSize: '5rem',
          lineHeight: 1,
          background: `linear-gradient(to ${side === 'left' ? 'right' : 'left'}, ${color} 42%, #ffffff 42%)`
        }}
      >
        {char}
      </Box>
      {label}
    </Box>
  );
}

/** A person sitting on the ground with their back against a tree. */
function Rest() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h200v130H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 108h200v22H0z" fill="#c5e1a5" stroke="none" />
      <path d="M124 112V46h18v66z" fill="#bcaaa4" />
      <path
        d="M133 5c-20 0-30 8-29 18-12 3-11 22 6 24h46c17-2 18-21 6-24 1-10-9-18-29-18z"
        fill="#a5d6a7"
      />
      <path d="M106 112c-2-16 2-28 10-30 6 1 8 6 8 12v18z" fill="#f8bbd0" />
      <path d="M108 100L84 82 62 104v8h12l12-15 14 15h12z" fill="#90caf9" />
      <path d="M113 87L90 84" strokeWidth="6" />
      <path d="M113 87L90 84" stroke="#f8bbd0" strokeWidth="2.5" />
      <circle cx="114" cy="69" r="11" fill="#ffe0b2" />
      <path d="M104 65c2-9 18-10 21 1" />
      <path d="M106 71h4" />
    </Box>
  );
}

/** The sun and the moon in one sky. */
function Bright() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h100v130H0z" fill="#fff9c4" stroke="none" />
      <path d="M100 0h100v130H100z" fill="#c5cae9" stroke="none" />
      <circle cx="50" cy="65" r="19" fill="#ffcc80" />
      <path d="M50 34v-9M50 105v-9M19 65h-9M90 65h-9M28 43l-6-6M78 93l-6-6M28 87l-6 6M78 37l-6 6" />
      <path d="M160 38a30 30 0 1 0 6 50 24 24 0 0 1-6-50z" fill="#fff59d" />
      <path d="M182 34v.1M124 30v.1M184 84v.1" strokeWidth="5" />
    </Box>
  );
}

/** Rice fields and a street with houses. */
function Town() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h200v130H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 60h200v70H0z" fill="#eeeeee" stroke="none" />
      <path d="M14 64h72v52H14zM50 64v52M14 90h72" fill="#c5e1a5" />
      <path d="M108 62h32v32h-32z" fill="#ffffff" />
      <path d="M103 62l21-20 21 20z" fill="#ef9a9a" />
      <path d="M119 94V78h10v16" fill="#bcaaa4" />
      <path d="M152 62h32v32h-32z" fill="#ffffff" />
      <path d="M147 62l21-20 21 20z" fill="#90caf9" />
      <path d="M163 94V78h10v16" fill="#bcaaa4" />
      <path d="M100 110h90" strokeDasharray="10 8" />
    </Box>
  );
}

const SCENES: Record<Unit21Scene['id'], () => JSX.Element> = {
  rest: Rest,
  bright: Bright,
  town: Town
};

type Unit21PictureProps = {
  picture: Unit21Content['picture'];
};

/** The opening of Unit 21: the two halves of a kanji, then three kanji put together. */
export function Unit21Picture({ picture }: Unit21PictureProps) {
  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gap: 4
        }}
      >
        <Box component="figure" sx={FIGURE_SX}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: {
                xs: 4,
                sm: 8
              }
            }}
          >
            <SplitKanji char="体" side="left" label={picture.left} />
            <SplitKanji char="動" side="right" label={picture.right} />
          </Box>
          <Caption>{picture.sidesCaption}</Caption>
        </Box>
        <Box component="figure" sx={FIGURE_SX}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(3, 1fr)'
              },
              gap: 2,
              width: '100%',
              maxWidth: {
                xs: 280,
                sm: 760
              },
              mx: 'auto'
            }}
          >
            {picture.scenes.map(({ id, equation, word, meaning }) => {
              const Scene = SCENES[id];

              return (
                <DrawingCard key={id} word={word} meaning={meaning}>
                  <Scene />
                  <PictureWord
                    word={equation}
                    sx={{
                      minHeight: 0,
                      pt: 1
                    }}
                  />
                </DrawingCard>
              );
            })}
          </Box>
          <Caption>{picture.scenesCaption}</Caption>
        </Box>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
