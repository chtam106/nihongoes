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
import type { Unit37Content, Unit37Scene } from './content.ts';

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

const GOLD = '#ffca28';

/** A golden temple with curved roofs, its pond in front, stones in the water. */
function Temple() {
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
      <path
        d="M-6 130c50-60 100-74 160-50 40-46 120-52 170-6 50-26 110-12 164 56z"
        fill="#a5d6a7"
      />
      <path d="M0 124h480v60H0z" fill="#c5e1a5" stroke="none" />
      {/* Trees on both sides. */}
      <path d="M60 172v-40M404 172v-44" strokeWidth="6" stroke="#8d6e63" />
      <circle cx="60" cy="112" r="28" fill="#66bb6a" />
      <circle cx="404" cy="108" r="30" fill="#66bb6a" />
      {/* The pond. */}
      <path d="M0 186c120-16 360-16 480 0v94H0z" fill="#4fc3f7" />
      <path
        d="M30 212c8-4 14-4 22 0s14 4 22 0M170 262c8-4 14-4 22 0s14 4 22 0M420 214c8-4 14-4 22 0s14 4 22 0M60 256c8-4 14-4 22 0s14 4 22 0"
        stroke="#ffffff"
      />
      {/* The temple: two floors under two wide roofs. */}
      <path d="M150 178h180v12H150z" fill="#bcaaa4" />
      <path d="M168 134h144v44H168z" fill={GOLD} />
      <path d="M196 134v44M284 134v44M168 158h28M284 158h28" />
      <path d="M212 142h56v36h-56z" fill="#fff8e1" />
      <path d="M240 142v36M212 160h56" />
      <path d="M142 136c18-4 28-14 38-28h120c10 14 20 24 38 28z" fill="#8d6e63" />
      <path d="M190 76h100v32H190z" fill={GOLD} />
      <path d="M215 76v32M240 76v32M265 76v32M190 98h100" />
      <path d="M156 78c30-6 58-20 74-42h20c16 22 44 36 74 42z" fill="#8d6e63" />
      <path d="M240 36V22M234 24c4-8 8-8 12 0" />
      {/* A wooden board with the word for temple. */}
      <path d="M112 184v-40" strokeWidth="5" stroke="#8d6e63" />
      <path d="M92 128h40v44H92z" fill="#ffe0b2" />
      <Sign x={112} y={159} size={26}>
        寺
      </Sign>
      {/* Stones in the pond. */}
      <path d="M312 252c-6-26 14-40 38-38 28 2 42 18 34 38z" fill="#b0bec5" />
      <path d="M392 252c-2-16 10-22 22-20 12 1 18 10 14 20z" fill="#cfd8dc" />
      <path d="M300 252h138" stroke="#ffffff" />
      <Sign x={348} y={243} size={24}>
        石
      </Sign>
      <Sign x={240} y={240} size={28}>
        池
      </Sign>
      {/* A carp. */}
      <path d="M128 228c10-10 28-10 36 0-8 10-26 10-36 0zM128 228l-12-8v16z" fill="#ff8a65" />
      <path d="M155 226v.1" strokeWidth="3.5" />
    </Box>
  );
}

const SCENES: Record<Unit37Scene['id'], ReactNode> = {
  export: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 82h160v26H0z" fill="#4fc3f7" />
      {/* A cargo ship with cars, leaving to the right. */}
      <path d="M14 64h112l-12 26H26z" fill="#ef5350" />
      <path d="M18 34h22v30H18z" fill="#ffffff" />
      <path d="M23 40h12v8H23z" fill="#90caf9" />
      <path
        d="M50 58c0-6 4-7 8-8l5-8h14l6 8c5 1 7 3 7 8zM92 58c0-5 3-6 6-7l4-6h9l4 6c4 1 5 3 5 7z"
        fill="#ffd54f"
      />
      <circle cx="59" cy="59" r="4.5" fill="#cfd8dc" />
      <circle cx="81" cy="59" r="4.5" fill="#cfd8dc" />
      <circle cx="99" cy="59" r="4" fill="#cfd8dc" />
      <circle cx="114" cy="59" r="4" fill="#cfd8dc" />
      <path d="M74 22h62M124 12l14 10-14 10" stroke="#ef6c00" strokeWidth="5" />
    </>
  ),
  call: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M22 108c0-22 10-32 30-32s30 10 30 32" fill="#81c784" />
      <circle cx="52" cy="50" r="25" fill="#ffffff" />
      <path d="M26 48c-3-34 55-34 52 0-9-3-17-8-22-15-7 8-17 13-30 15z" fill="#4e342e" />
      <path d="M42 50v2M60 50v2" strokeWidth="3" />
      <ellipse cx="54" cy="63" rx="5" ry="6" fill="#ef5350" />
      {/* A hand beside the mouth. */}
      <path d="M86 104c4-14 0-24-8-31" strokeWidth="7" />
      <path d="M72 56c8 2 12 10 8 19l-9-3z" fill="#ffffff" />
      <path d="M90 42l9-5M92 54h9M90 66l9 5" stroke="#ef6c00" strokeWidth="3" />
      <Sign x={130} y={59} size={16}>
        おーい
      </Sign>
    </>
  ),
  invite: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M36 44l44-30 44 30v52H36z" fill="#ffffff" />
      {/* The card coming out of the envelope. */}
      <path d="M46 20h68v50H46z" fill="#fff9c4" />
      <path d="M80 40c-5-9-18-4-14 6 3 6 9 9 14 14 5-5 11-8 14-14 4-10-9-15-14-6z" fill="#f06292" />
      <path d="M36 44l44 32 44-32v52H36z" fill="#f8bbd0" />
      <path d="M36 96l34-27M124 96L90 69" />
      <path
        d="M18 24l3 6 6 1-5 4 2 7-6-4-6 4 2-7-5-4 6-1zM142 60l3 6 6 1-5 4 2 7-6-4-6 4 2-7-5-4 6-1z"
        fill="#ffd54f"
      />
    </>
  ),
  warn: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M16 108c0-22 10-32 30-32s30 10 30 32" fill="#64b5f6" />
      <circle cx="46" cy="50" r="24" fill="#ffffff" />
      <path d="M21 46c-3-32 53-32 50 0-5-1-7-5-8-10-11 3-24 3-34 0-1 5-3 9-8 10z" fill={INK} />
      <path d="M33 45l8 3M59 45l-8 3M38 52v1M54 52v1M41 64c3-3 7-3 10 0" />
      {/* A raised finger. */}
      <path d="M80 104V76" strokeWidth="8" />
      <path d="M73 74h15v-9c0-4-6-4-7-2V44c0-5-7-5-7 0v18c-4 2-4 8-1 12z" fill="#ffffff" />
      <path d="M124 20l28 50H96z" fill="#ffd54f" />
      <path d="M124 38v14M124 61v.1" strokeWidth="5" />
    </>
  )
};

type Unit37PictureProps = {
  picture: Unit37Content['picture'];
};

/** A golden temple by a pond, then exporting, calling, inviting and warning. */
export function Unit37Picture({ picture }: Unit37PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Temple />
        <Caption>{picture.templeCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.templeNote]} />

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
