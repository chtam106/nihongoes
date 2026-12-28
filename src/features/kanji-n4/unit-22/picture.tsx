'use client';

import { Box } from '@mui/material';
import { Caption, DrawingCard, FIGURE_SX, INK, PictureWord } from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit22Content, Unit22Place } from './content.ts';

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
              return (
                <DrawingCard key={id} word={word} meaning={meaning}>
                  <UnitImage unit={22} name={id} size={[200, 130]} />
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
