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
import type { Unit39Content, Unit39Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type SignProps = {
  x: number;
  y: number;
  size?: number;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Sign({ x, y, size = 22, children }: SignProps) {
  return (
    <text
      x={x}
      y={y}
      lang="ja"
      textAnchor="middle"
      fontSize={size}
      fill={INK}
      stroke="none"
      style={{ fontFamily: 'inherit' }}
    >
      {children}
    </text>
  );
}

/** A train on its bridge, a bus and a taxi on the road, a narrow street between two buildings. */
function Town() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 280"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h480v280H0z" fill="#e1f5fe" stroke="none" />
      <path d="M392 34c-10-2-10-16 0-17 2-11 20-11 23-1 11 1 11 17 0 18z" fill="#ffffff" />
      {/* Two buildings with a narrow street between them. */}
      <path d="M262 206V52h84v154z" fill="#ffe0b2" />
      <path d="M382 206V70h82v136z" fill="#d1c4e9" />
      <path d="M346 206v-96h36v96z" fill="#eceff1" />
      <path d="M352 206l9-96h6l9 96z" fill="#b0bec5" />
      <path
        d="M274 64h16v18h-16zM296 64h16v18h-16zM318 64h16v18h-16zM274 96h16v18h-16zM296 96h16v18h-16zM318 96h16v18h-16zM274 128h16v18h-16zM296 128h16v18h-16zM318 128h16v18h-16z"
        fill="#90caf9"
      />
      <path
        d="M394 84h16v18h-16zM415 84h16v18h-16zM436 84h16v18h-16zM394 116h16v18h-16zM415 116h16v18h-16zM436 116h16v18h-16z"
        fill="#90caf9"
      />
      <path d="M292 164h24v42h-24zM411 160h24v46h-24z" fill="#8d6e63" />
      <path d="M342 74h44v28h-44z" fill="#ffffff" />
      <Sign x={364} y={95} size={19}>
        狭い
      </Sign>
      {/* The train on its bridge. */}
      <path d="M0 118h262v14H0z" fill="#b0bec5" />
      <path d="M22 132h16v74H22zM112 132h16v74h-16zM206 132h16v74h-16z" fill="#cfd8dc" />
      <path d="M-10 70h206c16 0 28 16 30 40H-10z" fill="#ffffff" />
      <path d="M-10 94h232l4 16H-10z" fill="#66bb6a" />
      <path
        d="M10 78h28v14H10zM48 78h28v14H48zM86 78h28v14H86zM124 78h28v14h-28zM162 78h20v14h-20z"
        fill="#90caf9"
      />
      <path d="M194 78h6c7 2 12 8 15 14h-21z" fill="#90caf9" />
      <path d="M18 114h.1M60 114h.1M102 114h.1M144 114h.1M190 114h.1" strokeWidth="7" />
      {/* The road, the bus and the taxi. */}
      <path d="M0 206h480v74H0z" fill="#90a4ae" />
      <path
        d="M8 268h40M88 268h40M168 268h40M248 268h40M328 268h40M408 268h40"
        stroke="#ffffff"
        strokeWidth="3"
      />
      <path d="M30 172h150a8 8 0 0 1 8 8v62H22v-62a8 8 0 0 1 8-8z" fill="#ef5350" />
      <path d="M32 182h26v22H32zM64 182h26v22H64zM96 182h26v22H96z" fill="#e1f5fe" />
      <path d="M130 182h22v60h-22zM160 182h22v28h-22z" fill="#e1f5fe" />
      <Sign x={76} y={229} size={18}>
        バス
      </Sign>
      <circle cx="54" cy="243" r="12" fill="#546e7a" />
      <circle cx="158" cy="243" r="12" fill="#546e7a" />
      <path d="M262 242v-16c0-7 8-9 18-10l14-20h48l16 20c12 1 18 5 18 12v14z" fill="#ffd54f" />
      <path d="M290 216l10-13h16v13zM322 216v-13h16l11 13z" fill="#e1f5fe" />
      <path d="M302 188h36v8h-36z" fill="#ffffff" />
      <circle cx="286" cy="243" r="11" fill="#546e7a" />
      <circle cx="350" cy="243" r="11" fill="#546e7a" />
      {/* A man walking to the narrow street. */}
      <path d="M426 252l-5 18M430 252l8 17" strokeWidth="5" />
      <path d="M418 228h20l2 26h-24z" fill="#64b5f6" />
      <circle cx="428" cy="216" r="11" fill="#ffffff" />
      <path d="M417 215c-1-16 23-16 22 0-6-1-9-3-11-6-3 4-7 6-11 6z" fill={INK} />
    </Box>
  );
}

const SCENES: Record<Unit39Scene['id'], ReactNode> = {
  quake: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 88h50l8 8 8-12 10 14 8-10h76v20H0z" fill="#bcaaa4" />
      <g transform="rotate(-7 80 88)">
        <path d="M48 44h64v44H48z" fill="#ffffff" />
        <path d="M40 46l40-30 40 30z" fill="#ef9a9a" />
        <path d="M58 56h14v14H58zM88 56h14v32H88z" fill="#90caf9" />
        <path d="M80 46l-5 10 8 8-6 10" />
      </g>
      <path
        d="M30 34c-6 6-6 14 0 20s6 14 0 20M18 40c-5 5-5 10 0 15s5 10 0 15M132 30c6 6 6 14 0 20s-6 14 0 20M144 36c5 5 5 10 0 15s-5 10 0 15"
        stroke="#ef6c00"
        strokeWidth="3"
      />
    </>
  ),
  fire: (
    <>
      <path d="M0 0h160v108H0z" fill="#eceff1" stroke="none" />
      <path d="M46 34c-12-2-10-18 2-17 2-12 20-12 24-3 12-4 20 10 10 17z" fill="#90a4ae" />
      <path d="M32 56h72v44H32z" fill="#ffffff" />
      <path d="M24 58l44-28 44 28z" fill="#8d6e63" />
      <path
        d="M56 100c-12-10-8-24 0-32 1 7 4 9 7 10-2-14 5-22 13-28-1 12 14 20 14 34 0 8-4 13-8 16z"
        fill="#ff7043"
      />
      <path d="M66 100c-5-7-1-13 5-19 1 7 9 10 6 19z" fill="#ffd54f" />
      <path
        d="M100 52c-8-7-5-16 1-22 1 5 3 6 5 7 0-6 2-10 6-14 0 9 8 13 6 22-1 5-4 8-7 9z"
        fill="#ff7043"
      />
      {/* A fire extinguisher. */}
      <path d="M128 100V78c0-8 16-8 16 0v22z" fill="#ef5350" />
      <path d="M136 72v-7M130 65h13M130 65c-10 1-10 12-9 20" />
      <path d="M132 84h8v7h-8z" fill="#ffffff" />
      <path d="M0 100h160" />
    </>
  ),
  fall: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 86h160v22H0z" fill="#c5e1a5" />
      {/* A broken trunk and the tree lying beside it. */}
      <path d="M20 90l2-24 6 6 5-9 5 27z" fill="#8d6e63" />
      <path d="M44 72l44 4v11l-46-3 5-6z" fill="#8d6e63" />
      <path
        d="M86 90c-12-6-8-22 4-22-4-14 14-22 24-13 8-12 28-4 26 10 14 2 14 24-2 25z"
        fill="#66bb6a"
      />
      <path d="M52 26h30c9 0 9-12 1-11M40 38h54c10 0 10 12 1 12M66 50H36" stroke="#0277bd" />
    </>
  ),
  trouble: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <path d="M48 108c0-22 12-32 32-32s32 10 32 32" fill="#ffb74d" />
      <circle cx="80" cy="50" r="25" fill="#ffffff" />
      <path d="M54 46c-3-33 55-33 52 0-5-1-7-5-9-10-11 3-24 3-35 0-1 5-3 9-8 10z" fill={INK} />
      <path d="M66 45l8-3M94 45l-8-3M71 51v1M89 51v1M73 65c4-4 10-4 14 0" />
      <path d="M103 34c4 5 4 9 0 9s-4-4 0-9z" fill="#4fc3f7" />
      {/* Two hands on the head. */}
      <path
        d="M50 100c-10-14-10-34 2-44M110 100c10-14 10-34-2-44"
        strokeWidth="7"
        stroke="#ffb74d"
      />
      <circle cx="54" cy="54" r="6" fill="#ffffff" />
      <circle cx="106" cy="54" r="6" fill="#ffffff" />
      <path
        d="M22 26c0-10 15-10 15 0 0 7-8 6-8 13M29 47v.1M128 22c0-9 13-9 13 0 0 6-7 5-7 11M134 41v.1"
        stroke="#7e57c2"
        strokeWidth="3"
      />
    </>
  )
};

type Unit39PictureProps = {
  picture: Unit39Content['picture'];
};

/** A town with a train, a bus and a taxi, then an earthquake, a fire, a fallen tree and a man in trouble. */
export function Unit39Picture({ picture }: Unit39PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Town />
        <Caption>{picture.townCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.townNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 760,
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
                  fontSize: '1.375rem',
                  lineHeight: 1.4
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
