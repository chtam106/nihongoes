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
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import type { Unit25Card, Unit25Content } from './content.ts';

const STATIONS = [50, 140, 230, 320, 410, 500, 590];

type TrainLineProps = {
  y: number;
  name: string;
  color: string;
  /** Where the train is now. */
  trainX: number;
  /** The stations it stops at, counted from 0. */
  stops: number[];
};

/** A line with its stations, colored where the train stops, and the train on its way. */
function TrainLine({ y, name, color, trainX, stops }: TrainLineProps) {
  return (
    <g transform={`translate(0 ${y})`}>
      <text x="28" y="34" lang="ja" fontSize="34" fill={INK} stroke="none">
        {name}
      </text>
      <path d="M20 92h600" strokeWidth="6" stroke={color} />
      {STATIONS.map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="92"
          r={stops.includes(index) ? 13 : 9}
          fill={stops.includes(index) ? color : '#ffffff'}
        />
      ))}
      <g transform={`translate(${trainX} 24)`}>
        <path d="M0 6a6 6 0 0 1 6-6h112c20 0 34 20 40 44H0z" fill={color} />
        <path
          d="M10 10h24v14H10zM44 10h24v14H44zM78 10h24v14H78zM112 10h12c8 2 13 8 17 14h-29z"
          fill="#e1f5fe"
        />
        <path d="M0 34h153" stroke="#ffffff" strokeWidth="4" />
      </g>
    </g>
  );
}

/** The limited express, with fewer stops, is ahead of the express. */
function MainScene() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 640 262" sx={DRAWING_SX}>
      <path d="M0 0h640v262H0z" fill="#f1f8e9" stroke="none" />
      <TrainLine y={12} name="急行" color="#42a5f5" trainX={162} stops={[0, 2, 4, 6]} />
      <path d="M0 131h640" strokeWidth="1.5" stroke="#b0bec5" />
      <TrainLine y={138} name="特急" color="#ef5350" trainX={416} stops={[0, 3, 6]} />
    </Box>
  );
}

const SCENES: Record<Unit25Card['id'], ReactNode> = {
  rice: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M44 52c2-34 70-34 72 0z" fill="#ffffff" />
      <path d="M66 36l4 4M84 30l3 5M96 42l4-3M76 44l5-1" strokeWidth="2" />
      <path d="M36 52h88c0 24-14 36-28 40H64c-14-4-28-16-28-40z" fill="#ef5350" />
      <path d="M62 92h36v6H62z" fill="#ef5350" />
      <path d="M66 20c-4-5 4-8 0-13M94 20c-4-5 4-8 0-13" stroke="#90a4ae" />
      <path d="M130 100l22-62M138 102l18-62" stroke="#8d6e63" strokeWidth="4" />
    </>
  ),
  world: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <circle cx="80" cy="54" r="42" fill="#4fc3f7" />
      <path
        d="M50 25c10-8 22-10 30-8 2 8-8 10-6 18-8 2-6 12-14 12-6-4-14 2-19-2 0-8 4-15 9-20zM62 58c10-2 20 6 18 14-4 6-6 14-12 18-6-6-6-14-10-20-2-4 0-10 4-12zM94 34c8-8 16-6 20-6 6 8 8 18 8 26-6 6-10 2-12 10-6 2-6-10-12-12-6-4-10-10-4-18zM98 78c6-4 12-2 14 0-4 6-8 10-12 12-4-4-4-8-2-12z"
        fill="#81c784"
      />
      <circle cx="80" cy="54" r="42" />
    </>
  ),
  newYear: (
    <>
      <path d="M0 0h160v108H0z" fill="#ffebee" stroke="none" />
      {/* The New Year decoration: two round rice cakes with an orange on a wooden stand. */}
      <path d="M40 80h80l-6 10H46z" fill="#d7a77a" />
      <path d="M54 90h52v14H54z" fill="#e0b98c" />
      <ellipse cx="80" cy="67" rx="36" ry="14" fill="#ffffff" />
      <ellipse cx="80" cy="47" rx="26" ry="12" fill="#ffffff" />
      <circle cx="80" cy="25" r="12" fill="#ffa726" />
      <path d="M80 13c4-7 12-8 16-6-2 6-10 9-16 6z" fill="#66bb6a" />
      <path
        d="M22 18v22M14 24l16 10M30 24L14 34M138 18v22M130 24l16 10M146 24l-16 10"
        stroke="#e57373"
        strokeWidth="2"
      />
    </>
  ),
  low: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M58 92L112 12l54 80z" fill="#cfd8dc" stroke="#90a4ae" />
      <path d="M97 34l15-22 15 22-8 5-7-6-7 6z" fill="#ffffff" stroke="#90a4ae" />
      <path d="M8 92c10-22 22-32 36-32s26 10 36 32z" fill="#81c784" />
      <path d="M0 92h160v16H0z" fill="#c5e1a5" stroke="none" />
      <path d="M0 92h160" />
      <path d="M44 22v26M34 39l10 11 10-11" stroke="#e53935" strokeWidth="4" />
    </>
  )
};

type Unit25PictureProps = {
  picture: Unit25Content['picture'];
};

/** Where an express and a limited express stop, then a meal, the world, New Year and a low mountain. */
export function Unit25Picture({ picture }: Unit25PictureProps) {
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
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <MainScene />
        </Box>
        <Caption>{picture.mainCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.mainNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1.5,
              sm: 2
            },
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          {picture.cards.map(({ id, ja, meaning }) => (
            <Box
              key={id}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[id]}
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
                {ja}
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
        <Caption>{picture.cardsCaption}</Caption>
      </Box>
    </Box>
  );
}
