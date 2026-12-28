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
import type { Unit33Content, Unit33Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type SignProps = {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Sign({ x, y, size = 22, fill = INK, children }: SignProps) {
  return (
    <text
      x={x}
      y={y}
      lang="ja"
      textAnchor="middle"
      fontSize={size}
      fill={fill}
      stroke="none"
      style={{ fontFamily: 'inherit' }}
    >
      {children}
    </text>
  );
}

type GateProps = {
  x: number;
  name: string;
  color: string;
  car: string;
};

/** A gate of the parking lot: its sign and a car in it. */
function Gate({ x, name, color, car }: GateProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 126h88v84H0z" fill="#546e7a" />
      <rect x="8" y="90" width="72" height="30" rx="4" fill={color} />
      <Sign x={44} y={113} fill="#ffffff">
        {name}
      </Sign>
      <path d="M20 176l8-20h32l8 20z" fill="#e1f5fe" />
      <rect x="12" y="174" width="64" height="26" rx="6" fill={car} />
      <circle cx="22" cy="185" r="4" fill="#fff9c4" />
      <circle cx="66" cy="185" r="4" fill="#fff9c4" />
      <path d="M18 200v8h10v-8M60 200v8h10v-8" fill={INK} />
    </g>
  );
}

/** A parking lot with its entrance and exit, a building site and a person with luggage. */
function Street() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 262"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h480v262H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 210h480v52H0z" fill="#cfd8dc" />
      <path d="M12 34h208v176H12z" fill="#ffe0b2" />
      <path d="M12 34h208v16H12z" fill="#bcaaa4" />
      <path
        d="M26 62h28v16H26zM66 62h28v16H66zM138 62h28v16h-28zM178 62h28v16h-28z"
        fill="#ffffff"
      />
      <rect x="103" y="58" width="26" height="26" rx="4" fill="#1e88e5" />
      <path d="M112 79V64h6c7 0 7 9 0 9h-6" stroke="#ffffff" strokeWidth="3" />
      <Gate x={20} name="入口" color="#2e7d32" car="#ef9a9a" />
      <Gate x={124} name="出口" color="#1565c0" car="#fff59d" />
      {/* The building site behind its fence: a crane and a house frame. */}
      <path d="M392 150V40h-96M392 40h58l-58-18-96 18M296 40v26" stroke="#ef6c00" strokeWidth="4" />
      <path d="M284 66h24v16h-24z" fill="#ffb74d" />
      <path d="M252 210v-86h196v86M300 124v86M350 124v86M400 124v86M252 124l98-34 98 34" />
      <path d="M244 146h216v64H244z" fill="#fff176" />
      <path
        d="M244 170l24-24h22l-46 46zM268 210l64-64h22l-64 64zM312 210l64-64h22l-64 64zM356 210l64-64h22l-64 64zM400 210l60-60v22l-38 38z"
        fill={INK}
        stroke="none"
      />
      <path d="M244 146h216v64H244z" />
      <rect x="252" y="152" width="74" height="36" rx="3" fill="#ffffff" />
      <Sign x={289} y={178} size={24} fill="#c62828">
        危険
      </Sign>
      <rect x="336" y="152" width="116" height="36" rx="3" fill="#c62828" />
      <Sign x={394} y={178} size={24} fill="#ffffff">
        立入禁止
      </Sign>
      {/* A person walking round with a suitcase in each hand. */}
      <path d="M222 232l-8 22M230 232l8 22" strokeWidth="4" />
      <path d="M214 196h24l4 38h-32z" fill="#64b5f6" />
      <path d="M214 200l-12 24M238 200l12 24" strokeWidth="4" />
      <circle cx="226" cy="182" r="13" fill="#ffffff" />
      <path d="M213 180c0-20 26-20 26 0-8 0-12-2-15-5-3 3-7 5-11 5z" fill={INK} />
      <path d="M222 185h.1M231 185h.1M223 190c2 1 4 1 6 0" />
      <rect x="184" y="226" width="26" height="26" rx="3" fill="#a1887f" />
      <rect x="242" y="226" width="26" height="26" rx="3" fill="#a1887f" />
      <path d="M192 226v26M202 226v26M250 226v26M260 226v26" />
      <Sign x={300} y={250} size={20}>
        荷物
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit33Scene['id'], ReactNode> = {
  throw: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#a5d6a7" />
      <path d="M44 74L32 97M54 74l12 23" strokeWidth="6" />
      <path d="M38 44h22v32H38z" fill="#ffb74d" />
      <circle cx="50" cy="28" r="14" fill="#ffffff" />
      <path d="M36 26c0-22 28-22 28 0z" fill="#e53935" />
      <path d="M60 26h12" strokeWidth="4" stroke="#e53935" />
      <path d="M54 32h.1M58 37c2 0 3 0 4-1" />
      {/* One arm thrown forward, the ball in the air. */}
      <path d="M58 50l26-14M40 50L24 60" strokeWidth="6" />
      <path
        d="M92 32c12-8 22-10 32-8M94 40c10-6 18-8 26-8"
        stroke="#78909c"
        strokeDasharray="5 6"
      />
      <circle cx="138" cy="28" r="11" fill="#ffffff" />
      <path d="M131 20c5 5 5 12 0 17M145 20c-5 5-5 12 0 17" stroke="#e53935" />
    </>
  ),
  touch: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      {/* A hand on the back of a cat. */}
      <path d="M126 84c22-2 22-30 10-32" strokeWidth="7" />
      <path d="M58 100c-4-34 14-46 36-46 24 0 40 16 38 46z" fill="#ffcc80" />
      <circle cx="50" cy="62" r="22" fill="#ffcc80" />
      <path d="M32 50l-2-18 16 9M68 50l2-18-16 9" fill="#ffcc80" />
      <path d="M38 60c2-3 5-3 7 0M55 60c2-3 5-3 7 0M47 68l3 3 3-3M30 66l-14-2M30 71l-13 3" />
      <path d="M60 100h76" />
      <path
        d="M160 8l-30 14c-10 4-18 12-24 22-3 6 4 9 8 4l6-6-6 14c-2 6 5 8 8 3l7-12-3 12c-1 6 6 7 8 2l6-14c4-3 12-8 20-12z"
        fill="#ffffff"
      />
      <path d="M160 0l-20 10 8 28 12-4z" fill="#64b5f6" />
    </>
  ),
  turn: (
    <>
      <path d="M0 0h160v108H0z" fill="#c5e1a5" stroke="none" />
      <path d="M52 108V28h108v44h-56v36z" fill="#b0bec5" />
      <path d="M8 12h34v34H8zM116 82h36v20h-36z" fill="#ffe0b2" />
      <path d="M8 24h34M116 90h36" />
      {/* The way: up the road, then right. */}
      <path d="M78 104V60q0-10 10-10h48" stroke="#e53935" strokeWidth="7" />
      <path d="M130 38l16 12-16 12z" fill="#e53935" stroke="#e53935" />
    </>
  )
};

type Unit33PictureProps = {
  picture: Unit33Content['picture'];
};

/** A street with a parking lot and a building site, then throwing, touching and turning. */
export function Unit33Picture({ picture }: Unit33PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Street />
        <Caption>{picture.streetCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.streetNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <Box
              key={id}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={SVG_SX}>
                {SCENES[id]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  pt: 1,
                  fontSize: {
                    xs: '1.125rem',
                    sm: '1.5rem'
                  },
                  lineHeight: 1.4,
                  whiteSpace: 'nowrap'
                }}
              >
                {ja}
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
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
