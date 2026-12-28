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
import type { Unit22Content, Unit22Place, Unit22Scene } from './content.ts';

const TINT = '#ffe0b2';

type Band = {
  top?: string | number;
  bottom?: string | number;
  left?: string | number;
  right?: string | number;
};

/** The tinted bands of the square: where the part sits. */
const BANDS: Record<Unit22Place['id'], Band[]> = {
  top: [
    {
      top: 0,
      left: 0,
      right: 0,
      bottom: '64%'
    }
  ],
  bottom: [
    {
      top: '56%',
      left: 0,
      right: 0,
      bottom: 0
    }
  ],
  topLeft: [
    {
      top: 0,
      left: 0,
      right: 0,
      bottom: '68%'
    },
    {
      top: '32%',
      left: 0,
      right: '70%',
      bottom: 0
    }
  ],
  bottomLeft: [
    {
      top: 0,
      left: 0,
      right: '66%',
      bottom: '20%'
    },
    {
      top: '80%',
      left: 0,
      right: 0,
      bottom: 0
    }
  ],
  around: [
    {
      top: 0,
      left: 0,
      right: 0,
      bottom: '76%'
    },
    {
      top: '78%',
      left: 0,
      right: 0,
      bottom: 0
    },
    {
      top: '24%',
      left: 0,
      right: '75%',
      bottom: '22%'
    },
    {
      top: '24%',
      left: '75%',
      right: 0,
      bottom: '22%'
    }
  ]
};

type PlacedKanjiProps = {
  place: Unit22Place;
};

/** A kanji on a square that is tinted where its part sits. */
function PlacedKanji({ place: { id, char, label } }: PlacedKanjiProps) {
  return (
    <Box
      sx={{
        width: {
          xs: 96,
          sm: 112
        },
        textAlign: 'center'
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: 88,
          height: 88,
          mx: 'auto',
          mb: 1,
          border: 1,
          borderColor: INK,
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: '#ffffff',
          color: INK
        }}
      >
        {BANDS[id].map((band, index) => (
          <Box
            key={index}
            sx={{
              position: 'absolute',
              bgcolor: TINT,
              ...band
            }}
          />
        ))}
        <Box
          lang="ja"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            fontSize: '4rem',
            lineHeight: 1
          }}
        >
          {char}
        </Box>
      </Box>
      {label}
    </Box>
  );
}

/** A man with a hoe in a rice field. */
function Man() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h200v130H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 78h200v52H0z" fill="#c5e1a5" stroke="none" />
      <path d="M0 78h200M0 104h200M62 78L40 130M138 78l22 52" stroke="#7cb342" />
      <path d="M90 82l-4 32h11l4-22 6 22h11l-6-32z" fill="#90caf9" />
      <path d="M86 50h28l-1 34H88z" fill="#ffcc80" />
      <path d="M150 112L126 34" strokeWidth="4" />
      <path d="M150 112l-19 5" strokeWidth="6" />
      <path d="M112 55l22 3M88 55l14 16 36 1" strokeWidth="8" />
      <path d="M112 55l22 3M88 55l14 16 36 1" stroke="#ffe0b2" strokeWidth="4" />
      <circle cx="100" cy="35" r="12" fill="#ffe0b2" />
      <path d="M78 30l22-17 22 17z" fill="#fff59d" />
      <path d="M96 38v.1M105 38v.1" strokeWidth="3.5" />
    </Box>
  );
}

/** A woman sitting quietly under a roof. */
function Calm() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h200v130H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 112h200v18H0z" fill="#c5e1a5" stroke="none" />
      <path d="M46 52h108v62H46z" fill="#ffffff" />
      <path d="M32 54l68-42 68 42z" fill="#ef9a9a" />
      <path d="M62 114c0-14 10-20 24-20h28c14 0 24 6 24 20z" fill="#f48fb1" />
      <path d="M86 98c0-12 5-18 14-18s14 6 14 18z" fill="#f48fb1" />
      <path d="M87 70c0-20 26-20 26 0v10c-4 4-22 4-26 0z" fill="#6d4c41" />
      <circle cx="100" cy="70" r="9.5" fill="#ffe0b2" />
      <path d="M96 70q-2 2-3 0M107 70q-2 2-3 0M97 75q3 2 6 0" strokeWidth="1.8" />
      <path d="M91 100h18l-2 8H93z" fill="#a5d6a7" />
    </Box>
  );
}

/** The sun seen between the two halves of a gate. */
function Between() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 200 130" sx={DRAWING_SX}>
      <path d="M0 0h200v130H0z" fill="#fff9c4" stroke="none" />
      <path d="M0 112h200v18H0z" fill="#c5e1a5" stroke="none" />
      <circle cx="100" cy="72" r="16" fill="#ffcc80" />
      <path d="M100 48v-7M100 103v-7M83 55l-4-4M117 55l4-4M83 89l-4 4M117 89l4 4" />
      <path d="M36 30h12v84H36zM152 30h12v84h-12z" fill="#a1887f" />
      <path d="M48 40h24v68H48zM128 40h24v68h-24z" fill="#d7ccc8" />
      <path d="M48 62h24M48 86h24M128 62h24M128 86h24" />
      <path d="M24 30l10-14h132l10 14z" fill="#78909c" />
    </Box>
  );
}

const SCENES: Record<Unit22Scene['id'], () => JSX.Element> = {
  man: Man,
  calm: Calm,
  between: Between
};

type Unit22PictureProps = {
  picture: Unit22Content['picture'];
};

/** The opening of Unit 22: where a part sits in a kanji, then three kanji put together. */
export function Unit22Picture({ picture }: Unit22PictureProps) {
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
              flexWrap: 'wrap',
              justifyContent: 'center',
              rowGap: 2,
              columnGap: {
                xs: 1.5,
                sm: 4
              }
            }}
          >
            {picture.places.map((place) => (
              <PlacedKanji key={place.id} place={place} />
            ))}
          </Box>
          <Caption>{picture.placesCaption}</Caption>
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
