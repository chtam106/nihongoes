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
import type { Unit34Content, Unit34Scene } from './content.ts';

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

/** Left: a person puts a table together with the manual. Right: a tea ceremony. */
function Rooms() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 276"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h240v276H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 196h240v80H0z" fill="#d7ccc8" />
      <Sign x={120} y={32}>
        家具
      </Sign>
      {/* The table upside down, three legs on, the fourth in the hand. */}
      <path d="M116 176h104v14H116z" fill="#ffb74d" />
      <path d="M124 176v-54h10v54M156 176v-46h9v46M202 176v-54h10v54" fill="#ffcc80" />
      <path d="M48 224h52c6 0 8-10 0-12l-26-8-4-34H38l-2 40c0 8 4 14 12 14z" fill="#5c6bc0" />
      <path d="M36 172c-2-40 6-52 20-52s24 14 20 52z" fill="#81c784" />
      <path d="M66 138l34 14 12-4M62 130l36 4" strokeWidth="6" />
      <path d="M108 104h9v52h-9z" fill="#ffcc80" />
      <circle cx="58" cy="98" r="20" fill="#ffffff" />
      <path d="M38 96c-1-30 40-30 40-2-10 0-16-4-20-9-4 7-11 11-20 11z" fill={INK} />
      <path d="M62 100v1M72 100v1M64 108c3 2 5 2 7 0" />
      {/* The manual, open at its diagram. */}
      <path d="M128 208l46-6 46 6v36l-46-6-46 6zM174 202v36" fill="#ffffff" />
      <Sign x={151} y={229} size={14}>
        図
      </Sign>
      <path d="M184 216h26M188 216v14M206 216v14" />
      <Sign x={174} y={267} size={18}>
        説明書
      </Sign>

      <path d="M240 0h240v276H240z" fill="#f1f8e9" stroke="none" />
      <path d="M240 178h240v98H240z" fill="#dce775" />
      <path d="M320 178l-40 98M400 178l40 98M240 178h240M240 0v276" />
      <Sign x={300} y={32}>
        茶道
      </Sign>
      {/* A scroll and a flower on the wall. */}
      <path d="M426 18h36v96h-36z" fill="#ffffff" />
      <path d="M420 18h48M420 114h48" strokeWidth="4" />
      <path
        d="M444 98V62M444 80c-10 0-12-8-10-12 8 0 10 6 10 12zM444 74c10 0 12-8 10-12-8 0-10 6-10 12z"
        fill="#a5d6a7"
      />
      <circle cx="444" cy="50" r="8" fill="#f06292" />
      {/* A woman in a kimono, sitting on her heels, the bowl in her hands. */}
      <path d="M308 214c-6-22 10-28 18-60 4-14 32-14 36 0 8 32 26 38 20 60z" fill="#ce93d8" />
      <path d="M332 142l12 18 12-18" fill="#ffffff" />
      <path d="M322 178h44v12h-44z" fill="#fff176" />
      <circle cx="344" cy="116" r="22" fill="#ffffff" />
      <path d="M322 114c-2-32 46-32 44 0-8-2-16-7-22-14-6 7-13 12-22 14z" fill={INK} />
      <circle cx="344" cy="84" r="10" fill={INK} />
      <path d="M335 118v1M352 118v1M340 127c3 2 5 2 8 0" />
      <path d="M324 164c-6 8-2 14 6 12M364 164c6 8 2 14-6 12" strokeWidth="5" />
      <path d="M328 160h32c0 16-6 20-16 20s-16-4-16-20z" fill="#6d4c41" />
      <path d="M332 163h24" stroke="#9ccc65" strokeWidth="4" />
      <path d="M316 154c4-10 14-12 26-12M366 146c8 2 12 8 10 16" stroke="#e53935" strokeWidth="3" />
      <path d="M372 158l4 6 6-6" stroke="#e53935" strokeWidth="3" />
      {/* The sweets on their plate. */}
      <ellipse cx="426" cy="214" rx="32" ry="9" fill="#ffffff" />
      <path d="M402 210c0-16 20-16 20 0zM428 210c0-16 20-16 20 0z" fill="#f8bbd0" />
      <rect x="392" y="230" width="68" height="26" rx="4" fill="#ffffff" />
      <Sign x={426} y={250} size={18}>
        お菓子
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit34Scene['id'], ReactNode> = {
  brush: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      <path d="M44 108c0-20 12-28 34-28s34 8 34 28" fill="#64b5f6" />
      <circle cx="78" cy="48" r="30" fill="#ffffff" />
      <path d="M48 44c-2-42 62-42 60 0-10-2-22-8-30-16-7 8-18 14-30 16z" fill={INK} />
      <path d="M64 46v2M92 46v2" strokeWidth="3" />
      {/* The open mouth with its teeth, the brush in it. */}
      <path d="M64 58h28c0 14-28 14-28 0z" fill="#ffffff" />
      <path d="M71 58v7M78 58v9M85 58v7" />
      <path d="M84 62h50" strokeWidth="5" stroke="#e53935" />
      <path d="M82 56h12v5H82z" fill="#b3e5fc" />
      <path d="M112 100c14-4 20-18 14-34" strokeWidth="8" />
      <path d="M120 58c8-4 16 2 14 10h-14z" fill="#ffffff" />
      <circle cx="58" cy="68" r="3" fill="#ffffff" />
      <circle cx="98" cy="72" r="3" fill="#ffffff" />
    </>
  ),
  shower: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 27h160M0 54h160M0 81h160M40 0v108M80 0v108M120 0v108" stroke="#b3e5fc" />
      <path d="M130 108V16q0-8-8-8H98" strokeWidth="4" />
      <path d="M78 20c0-16 34-16 34 0z" fill="#90a4ae" />
      <path
        d="M80 28l-6 16M90 28l-2 14M100 28l2 14M110 28l6 16M70 54l-6 18M118 54l6 18"
        stroke="#0288d1"
      />
      <path d="M72 108c0-14 6-22 23-22s23 8 23 22" fill="#ffffff" />
      <circle cx="95" cy="64" r="21" fill="#ffffff" />
      <path d="M74 62c-1-28 43-28 42 0-14-8-28-8-42 0z" fill={INK} />
      <path d="M84 68c2-3 5-3 7 0M99 68c2-3 5-3 7 0M91 76c3 2 5 2 8 0" />
      <path d="M12 108V88c0-6 20-6 20 0v20z" fill="#f8bbd0" />
      <path d="M18 82v-8h8v8" fill="#ffffff" />
    </>
  ),
  dance: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#f8bbd0" />
      <path d="M0 10c50 14 110 14 160 0" />
      <path d="M30 17v16M80 21v14M130 17v16" />
      <path d="M22 24h16v16H22zM72 26h16v16H72zM122 24h16v16h-16z" fill="#ef5350" />
      {/* Two dancers in summer kimonos, arms up. */}
      <path d="M36 74L22 52M58 74l16-20" strokeWidth="6" />
      <path d="M34 66h26l4 32H30z" fill="#64b5f6" />
      <path d="M33 78h28v7H33z" fill="#fff176" />
      <circle cx="47" cy="54" r="12" fill="#ffffff" />
      <path d="M35 52c0-18 24-18 24 0-8 0-20 0-24 0z" fill={INK} />
      <path d="M43 57h.1M51 57h.1M45 61c2 1 3 1 4 0" />
      <path d="M102 74L88 54M124 74l16-22" strokeWidth="6" />
      <path d="M100 66h26l4 32H96z" fill="#ba68c8" />
      <path d="M99 78h28v7H99z" fill="#fff176" />
      <circle cx="113" cy="54" r="12" fill="#ffffff" />
      <path d="M101 52c0-18 24-18 24 0-8 0-20 0-24 0z" fill="#6d4c41" />
      <path d="M109 57h.1M117 57h.1M111 61c2 1 3 1 4 0" />
    </>
  )
};

type Unit34PictureProps = {
  picture: Unit34Content['picture'];
};

/** Furniture being put together and a tea ceremony, then brushing, a shower and a dance. */
export function Unit34Picture({ picture }: Unit34PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Rooms />
        <Caption>{picture.roomsCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.roomsNote]} />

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
