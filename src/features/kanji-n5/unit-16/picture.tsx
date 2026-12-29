'use client';

import { Box } from '@mui/material';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  INK,
  PictureWord,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit16Content } from './content.ts';

const FRAME_SX = {
  ...DRAWING_CARD_SX,
  width: '100%',
  mx: 'auto'
} as const;

/** The raindrop strokes of 雨 as its first steps: one line, the frame, the drops. */
const RAIN_KANJI_STEPS = [
  ['M22 24h65'],
  ['M22 24h65', 'M16 42v52', 'M16 43h77v43q0 8-11 4'],
  ['M22 24h65', 'M16 42v52', 'M16 43h77v43q0 8-11 4', 'M54 24v70'],
  [
    'M22 24h65',
    'M16 42v52',
    'M16 43h77v43q0 8-11 4',
    'M54 24v70',
    'M29 55l10 7',
    'M29 73l10 7',
    'M68 55l10 7',
    'M68 73l10 7'
  ]
];

function WritingSteps() {
  return RAIN_KANJI_STEPS.map((strokes) => (
    <Box
      key={strokes.length}
      component="svg"
      aria-hidden
      viewBox="0 0 109 109"
      sx={{
        width: {
          xs: 30,
          sm: 36
        },
        height: {
          xs: 30,
          sm: 36
        },
        fill: 'none',
        stroke: INK,
        strokeWidth: 6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {strokes.map((d) => (
        <path key={d} d={d} />
      ))}
    </Box>
  ));
}

type BusLabelProps = {
  word: string;
  meaning: string;
};

function BusLabel({ word, meaning }: BusLabelProps) {
  return (
    <Box
      sx={{
        px: 1,
        py: 0.75,
        '& + &': {
          borderLeft: 1,
          borderColor: INK
        }
      }}
    >
      <WordUnder word={word} meaning={meaning} />
    </Box>
  );
}

type Unit16PictureProps = {
  picture: Unit16Content['picture'];
};

/** Someone getting off a bus in the rain, four verbs, and a page of a kanji notebook. */
export function Unit16Picture({ picture }: Unit16PictureProps) {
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
            ...FRAME_SX,
            maxWidth: 640,
            textAlign: 'center'
          }}
        >
          <UnitImage unit={16} name="bus" size={[640, 360]} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
            }}
          >
            <BusLabel word="{雨|あめ}が{降|ふ}ります" meaning={picture.rainMeaning} />
            <BusLabel word="バスを{降|お}ります" meaning={picture.getOffMeaning} />
          </Box>
        </Box>
        <Caption>{picture.busCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ scene, word, meaning }) => (
            <DrawingCard key={scene} word={word} meaning={meaning}>
              <UnitImage unit={16} name={scene} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...FRAME_SX,
            maxWidth: 440,
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr)',
            bgcolor: '#fffdf5'
          }}
        >
          <Box
            lang="ja"
            sx={{
              display: 'grid',
              placeItems: 'center',
              px: {
                xs: 1.5,
                sm: 3
              },
              fontSize: {
                xs: '3.5rem',
                sm: '4.5rem'
              },
              lineHeight: 1,
              borderRight: 1,
              borderColor: INK
            }}
          >
            雨
          </Box>
          <Box>
            {picture.card.map(({ label, meaning, text }, index) => (
              <Box
                key={label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '6.25rem minmax(0, 1fr)',
                  alignItems: 'center',
                  px: 1.5,
                  py: 1,
                  borderTop: index ? 1 : 0,
                  borderColor: '#b0bec5'
                }}
              >
                <SpeakingBox word={label} meaning={meaning} sx={{ textAlign: 'left' }}>
                  <PictureWord
                    word={label}
                    sx={{
                      minHeight: 0,
                      fontSize: '1.25rem',
                      justifyContent: 'flex-start'
                    }}
                  />
                  <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
                </SpeakingBox>
                {text && (
                  <Box
                    lang="ja"
                    sx={{
                      fontSize: '1.25rem',
                      pl: 0.5
                    }}
                  >
                    {text}
                  </Box>
                )}
                {!text && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 0.25
                    }}
                  >
                    <WritingSteps />
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Box>
        <Caption>{picture.cardCaption}</Caption>
      </Box>
    </Box>
  );
}
