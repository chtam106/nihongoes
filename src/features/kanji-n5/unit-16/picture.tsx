'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import type { Unit16Content, Unit16Scene } from './content.ts';

const FRAME_SX = {
  ...DRAWING_CARD_SX,
  width: '100%',
  mx: 'auto'
} as const;

type HeadProps = {
  x: number;
  y: number;
  /** The hair is drawn for a face of radius 17. */
  children?: ReactNode;
};

/** A face with short hair, eyes and a mouth given by the scene. */
function Head({ x, y, children }: HeadProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill="#ffffff" />
      <path d="M-17-2c1-20 33-20 34 0-10-1-15-3-19-7-4 5-9 7-15 7z" fill={INK} />
      {children}
    </g>
  );
}

const SCENES: Record<Unit16Scene, ReactNode> = {
  think: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      <path d="M20 108c0-24 8-34 26-34s26 10 26 34z" fill="#ce93d8" />
      <Head x={46} y={56}>
        <path d="M-6 4v1M6 4v1M-3 11h6" />
      </Head>
      <path
        d="M92 50c-14-2-14-22 0-24 4-16 28-18 34-6 16-2 22 18 8 26-6 10-32 12-42 4z"
        fill="#ffffff"
      />
      <circle cx="80" cy="54" r="4" fill="#ffffff" strokeWidth="2" />
      <circle cx="72" cy="62" r="2.5" fill="#ffffff" strokeWidth="2" />
      <path d="M107 32c0-9 14-9 14-1 0 6-7 5-7 11M114 47v.1" />
    </>
  ),
  say: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M20 108c0-24 8-34 26-34s26 10 26 34z" fill="#4fc3f7" />
      <Head x={46} y={56}>
        <path d="M-6 3v1M6 3v1" />
        <ellipse cy="10" rx="4" ry="3.5" fill="#ef9a9a" strokeWidth="2" />
      </Head>
      <path
        d="M90 16h52a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H96L78 66l6-14V24a8 8 0 0 1 6-8z"
        fill="#ffffff"
      />
      <text x="117" y="45" fill={INK} stroke="none" fontSize="22" textAnchor="middle" lang="ja">
        はい
      </text>
    </>
  ),
  sleep: (
    <>
      <path d="M0 0h160v108H0z" fill="#5c6bc0" stroke="none" />
      <path d="M134 10a13 13 0 1 0 8 23a15 15 0 0 1-8-23z" fill="#fff59d" />
      <path d="M12 40v60M12 88h136M148 70v30" strokeWidth="5" />
      <path d="M18 64h36v16H18z" fill="#ffffff" />
      <Head x={42} y={60}>
        <path d="M-9 5c2 2 4 2 6 0M3 5c2 2 4 2 6 0" strokeWidth="2" />
      </Head>
      <path d="M58 88V72c14-12 60-10 86-4v20z" fill="#f48fb1" />
      <path d="M66 34h10l-10 11h10M84 20h13L84 34h13" stroke="#ffffff" />
    </>
  ),
  move: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 90h160" />
      <path d="M46 72c0-10 6-14 16-15l14-19h36l14 19c12 1 16 6 16 15v6H46z" fill="#ef5350" />
      <path d="M71 57l9-12h12v12zM98 57V45h11l9 12z" fill="#b3e5fc" />
      <circle cx="68" cy="79" r="11" fill="#cfd8dc" />
      <circle cx="120" cy="79" r="11" fill="#cfd8dc" />
      <path d="M36 48H16M32 60H8M36 72H18" stroke="#ffa000" />
    </>
  )
};

const RAIN = [
  [30, 24],
  [74, 52],
  [118, 18],
  [40, 92],
  [96, 104],
  [160, 60],
  [200, 24],
  [16, 146],
  [66, 154],
  [142, 128],
  [204, 100],
  [250, 40],
  [30, 206],
  [100, 200],
  [160, 178]
];

/** A bus in the rain, its door open, and a passenger with an umbrella on the step. */
const BUS = (
  <>
    <path d="M0 0h640v300H0z" fill="#cfd8dc" stroke="none" />
    <path d="M0 252h640v48H0z" fill="#90a4ae" stroke="none" />
    <path d="M0 252h640" />
    <path
      d={RAIN.map(([x, y]) => `M${x} ${y}l-8 24`).join('')}
      stroke="#1e88e5"
      strokeWidth="3.5"
    />
    <path d="M318 66h306a16 16 0 0 1 16 16v168H302V82a16 16 0 0 1 16-16z" fill="#66bb6a" />
    <path d="M302 196h338v16H302z" fill="#fffde7" />
    <path d="M320 92h70v158h-70z" fill="#455a64" />
    <path d="M320 92h14v158h-14zM376 92h14v158h-14z" fill="#b3e5fc" />
    <path d="M410 92h64v70h-64zM486 92h64v70h-64zM562 92h64v70h-64z" fill="#e1f5fe" />
    <g fill="#ffffff">
      <path d="M424 162c0-20 36-20 36 0zM576 162c0-20 36-20 36 0z" fill="#ffcc80" />
      <circle cx="442" cy="134" r="14" />
      <circle cx="594" cy="134" r="14" />
    </g>
    <path d="M428 131c2-18 26-18 28 0zM580 131c2-18 26-18 28 0z" fill={INK} />
    <circle cx="450" cy="252" r="26" fill="#546e7a" />
    <circle cx="450" cy="252" r="10" fill="#eceff1" />
    <circle cx="588" cy="252" r="26" fill="#546e7a" />
    <circle cx="588" cy="252" r="10" fill="#eceff1" />
    <path d="M276 236v26M262 262h12M298 226l10 22M308 248h13" strokeWidth="7" />
    <path d="M262 184c0-22 48-22 48 0l-4 54h-40z" fill="#ffb74d" />
    <path d="M268 188l-28-12" strokeWidth="7" />
    <circle cx="286" cy="148" r="19" fill="#ffffff" />
    <path d="M267 145c2-24 36-24 38 0-11-1-16-3-21-8-4 6-10 8-17 8z" fill={INK} />
    <path d="M278 153v1M291 153v1M281 160c3 2 6 2 9 0" />
    <path d="M240 188V96" strokeWidth="3.5" />
    <path
      d="M170 112c6-54 134-54 140 0-12-9-24-9-35 0-11-9-24-9-35 0-11-9-24-9-35 0-11-9-23-9-35 0z"
      fill="#ef5350"
    />
  </>
);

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
      <Box
        lang="ja"
        sx={{
          fontSize: {
            xs: '1.25rem',
            sm: '1.5rem'
          },
          lineHeight: 1.5,
          whiteSpace: 'nowrap'
        }}
      >
        {word}
      </Box>
      <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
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
          <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
            {BUS}
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              borderTop: 1,
              borderColor: INK
            }}
          >
            <BusLabel word="雨が降ります" meaning={picture.rainMeaning} />
            <BusLabel word="バスを降ります" meaning={picture.getOffMeaning} />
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
            <Box
              key={scene}
              sx={{
                ...FRAME_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[scene]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  borderTop: 1,
                  borderColor: INK,
                  pt: 0.5,
                  fontSize: '1.5rem',
                  lineHeight: 1.5
                }}
              >
                {word}
              </Box>
              <Box
                sx={{
                  px: 0.75,
                  pb: 1,
                  lineHeight: 1.3
                }}
              >
                {meaning}
              </Box>
            </Box>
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
                <Box>
                  <Box
                    lang="ja"
                    sx={{
                      fontSize: '1.25rem',
                      lineHeight: 1.4
                    }}
                  >
                    {label}
                  </Box>
                  <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
                </Box>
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
