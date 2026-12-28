'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import type { DayMoment, Unit9Content } from './content.ts';

const HAIR = '#6d4c41';

type PersonProps = {
  /** Center of the head. */
  x: number;
  y: number;
  shirt?: string;
  hair?: string;
  /** Eyes closed, as when yawning or listening. */
  resting?: boolean;
};

/** Head and shoulders, 44 wide. */
function Person({ x, y, shirt = '#90caf9', hair = HAIR, resting = false }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-22 44c0-18 6-26 22-26s22 8 22 26z" fill={shirt} />
      <circle r="15" fill="#ffe0c7" />
      <path d="M-15-1c0-20 30-20 30 0-8 0-13-3-16-7-3 5-8 7-14 7z" fill={hair} />
      {!resting && <path d="M-5 3v1M5 3v1" />}
      {resting && <path d="M-8 3q2 2 4 0M4 3q2 2 4 0" />}
      <path d="M-4 9q4 3 8 0" />
    </g>
  );
}

const SCENES: Record<DayMoment['scene'], ReactNode> = {
  getUp: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M100 12h46v40h-46z" fill="#b3e5fc" />
      <circle cx="123" cy="38" r="9" fill="#ffd54f" />
      <path d="M100 52h46M123 24v-4M108 30l-3-3M138 30l3-3" />
      <path d="M46 44L30 20M74 44l16-24" strokeWidth="7" stroke="#90caf9" />
      <Person x={60} y={40} resting />
      <path d="M14 58v44M14 74h132v28M14 96h132" />
      <path d="M36 74c18-6 90-6 110 0v22H36z" fill="#f8bbd0" />
    </>
  ),
  read: (
    <>
      <path d="M0 0h160v108H0z" fill="#f1f8e9" stroke="none" />
      <Person x={80} y={30} />
      <path d="M32 46l48 6 48-6v50l-48 6-48-6z" fill="#ffffff" />
      <path d="M80 52v50" />
      <text x="56" y="67" fontSize="16" textAnchor="middle" fill={INK} stroke="none">
        新聞
      </text>
      <path
        d="M40 76l32 3M40 85l32 3M88 62l32-4M88 71l32-4M88 80l32-4M88 89l32-4"
        strokeWidth="2"
      />
    </>
  ),
  listen: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <Person x={80} y={56} shirt="#a5d6a7" resting />
      <path d="M63 56c-2-28 36-28 34 0" strokeWidth="3.5" />
      <path d="M59 50h8v14h-8zM93 50h8v14h-8z" fill="#ef9a9a" />
      <path d="M30 48V28l14-4v20M122 40V20l14-4v20" />
      <ellipse cx="26" cy="48" rx="4.5" ry="3.5" fill={INK} />
      <ellipse cx="40" cy="44" rx="4.5" ry="3.5" fill={INK} />
      <ellipse cx="118" cy="40" rx="4.5" ry="3.5" fill={INK} />
      <ellipse cx="132" cy="36" rx="4.5" ry="3.5" fill={INK} />
    </>
  ),
  write: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 66h160v42H0z" fill="#d7ccc8" stroke="none" />
      <path d="M0 66h160" />
      <path d="M50 22h62v76H50z" fill="#ffffff" />
      <path d="M60 38h42M60 50h42M60 62h30" strokeWidth="2" />
      <path d="M92 74l32-42 9 7-32 42-12 5z" fill="#ffd54f" />
      <path d="M119 39l9 7M60 74h20" />
    </>
  ),
  meet: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 98h160" />
      <Person x={48} y={54} />
      <Person x={112} y={54} shirt="#ffcc80" hair={INK} />
      <path d="M66 82l8-24M94 82l-8-24" strokeWidth="7" stroke="#ffe0c7" />
      <path d="M80 34v-8M70 38l-5-6M90 38l5-6" />
    </>
  ),
  buy: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M0 76h160v32H0z" fill="#d7ccc8" />
      <path d="M22 60c0-22 60-22 60 0v16H22z" fill="#ffcc80" />
      <path d="M38 48l6 8M52 45l6 9M66 48l5 7" />
      <path d="M96 24h48v34H96z" fill="#a5d6a7" />
      <circle cx="120" cy="41" r="9" fill="#ffffff" />
      <path d="M116 36l4 5 4-5M120 41v6M116 43h8" strokeWidth="1.8" />
      <circle cx="108" cy="68" r="7" fill="#ffd54f" />
      <circle cx="128" cy="68" r="7" fill="#ffd54f" />
    </>
  ),
  goHome: (
    <>
      <path d="M0 0h160v108H0z" fill="#5c6bc0" stroke="none" />
      <path d="M130 12a12 12 0 1 0 7 21 14 14 0 0 1-7-21z" fill="#fff59d" />
      <path d="M0 92h160v16H0z" fill="#7e9a5f" />
      <path d="M84 92V54h56v38zM76 56l36-28 36 28z" fill="#ffffff" />
      <path d="M94 64h14v12H94z" fill="#ffd54f" />
      <path d="M120 92V68h13v24" fill="#bcaaa4" />
      <Person x={40} y={50} />
      <path d="M18 92h44" />
      <path d="M50 76h14M58 70l7 6-7 6" stroke="#ffffff" />
    </>
  ),
  phone: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      <Person x={70} y={52} />
      <path d="M96 94L86 62" strokeWidth="7" stroke="#ffe0c7" />
      <path d="M82 40h9v26h-9z" fill="#b0bec5" />
      <path d="M102 42q6 9 0 18M112 36q10 15 0 30M122 30q14 21 0 42" />
    </>
  ),
  watch: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M22 12h116v64H22z" fill="#455a64" />
      <path d="M30 20h100v48H30z" fill="#b3e5fc" />
      <path d="M30 68l26-30 18 20 12-12 26 22z" fill="#a5d6a7" />
      <circle cx="112" cy="33" r="6" fill="#ffd54f" />
      <path d="M66 76v12M94 76v12M34 88h92v12H34z" fill="#d7ccc8" />
    </>
  )
};

type Unit9PictureProps = {
  picture: Unit9Content['picture'];
};

/** A day in nine small pictures, each with its verb. */
export function Unit9Picture({ picture }: Unit9PictureProps) {
  return (
    <>
      <Box
        component="figure"
        sx={{
          ...FIGURE_SX,
          mt: 3
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.moments.map(({ scene, word, meaning }) => (
            <Box
              key={scene}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[scene]}
              </Box>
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
              <Box
                sx={{
                  px: 0.5,
                  pb: 1,
                  lineHeight: 1.3
                }}
              >
                {meaning}
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
