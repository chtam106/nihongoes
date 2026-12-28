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
import type { Unit38Content, Unit38Scene } from './content.ts';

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

type HouseProps = {
  x: number;
  y: number;
  roof: string;
};

function House({ x, y, roof }: HouseProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M4 24h46v32H4z" fill="#fff8e1" />
      <path d="M-4 26L27 2l31 24z" fill={roof} />
      <path d="M12 36h12v20H12z" fill="#bcaaa4" />
      <path d="M31 34h12v11H31z" fill="#90caf9" />
    </g>
  );
}

/** A small village, a factory with chimneys, the sand and the sea in front. */
function Coast() {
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
      <circle cx="238" cy="38" r="16" fill="#ffd54f" />
      <path d="M-6 132C30 60 80 44 128 78c40-30 90-18 130 54z" fill="#a5d6a7" />
      <path d="M0 126h480v74H0z" fill="#c5e1a5" stroke="none" />
      {/* The village and its board. */}
      <House x={18} y={78} roof="#ef9a9a" />
      <House x={82} y={70} roof="#ffb74d" />
      <House x={148} y={80} roof="#90a4ae" />
      <House x={40} y={126} roof="#ffb74d" />
      <path d="M148 184v-20" strokeWidth="5" stroke="#8d6e63" />
      <path d="M124 142h48v32h-48z" fill="#ffe0b2" />
      <Sign x={148} y={167} size={24}>
        村
      </Sign>
      {/* The factory. */}
      <path d="M394 98l6-78h16l6 78zM432 98l6-66h14l6 66z" fill="#cfd8dc" />
      <path
        d="M408 14c-4-8 8-14 14-8 8-6 18 2 12 8zM446 25c-3-7 7-11 12-6 8-3 14 4 8 9z"
        fill="#ffffff"
      />
      <path d="M264 180V96l42-26v26l42-26v26l42-26v26h70v84z" fill="#eceff1" />
      <path d="M280 108h100v36H280z" fill="#ffffff" />
      <Sign x={330} y={135} size={26}>
        工場
      </Sign>
      <path d="M280 154h24v14h-24zM318 154h24v14h-24zM356 154h24v14h-24z" fill="#90caf9" />
      <path d="M404 128h40v52h-40z" fill="#90a4ae" />
      <path d="M404 141h40M404 154h40M404 167h40" />
      {/* The sand and the sea. */}
      <path d="M0 192c80-14 180 10 260-2 80-12 150 4 220-6v96H0z" fill="#ffe082" />
      <path d="M0 246c60-18 120 6 190-6s110-14 170-4 90 0 120-8v52H0z" fill="#4fc3f7" />
      <path
        d="M30 264c8-4 14-4 22 0s14 4 22 0M200 262c8-4 14-4 22 0s14 4 22 0M390 258c8-4 14-4 22 0s14 4 22 0"
        stroke="#ffffff"
      />
      <Sign x={240} y={226} size={26}>
        海岸
      </Sign>
      <path d="M96 214l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ff8a65" />
      <path
        d="M372 216c0-16 28-16 28 0 0 6-28 6-28 0zM386 204v14M378 207l4 11M394 207l-4 11"
        fill="#f8bbd0"
      />
    </Box>
  );
}

const SCENES: Record<Unit38Scene['id'], ReactNode> = {
  egg: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M26 62c0-22 12-40 24-40s24 18 24 40c0 16-10 26-24 26S26 78 26 62z" fill="#ffe0b2" />
      <path d="M36 50c1-7 4-12 8-15" stroke="#ffffff" strokeWidth="4" />
      {/* A fried egg on a plate. */}
      <ellipse cx="112" cy="70" rx="38" ry="22" fill="#b3e5fc" />
      <path
        d="M88 68c-2-12 14-10 18-13 8-6 14 2 22 3 10 2 10 12 2 16-6 4-12 0-18 4-8 4-22 2-24-10z"
        fill="#ffffff"
      />
      <ellipse cx="110" cy="66" rx="10" ry="7" fill="#ffb300" />
    </>
  ),
  raise: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#a1887f" />
      <path
        d="M58 92V52M58 74c-14 0-18-8-18-16 12 0 18 6 18 16zM58 66c12 0 18-6 18-16-12 0-18 6-18 16z"
        fill="#81c784"
      />
      <circle cx="58" cy="27" r="8" fill="#f06292" />
      <circle cx="69" cy="35" r="8" fill="#f06292" />
      <circle cx="65" cy="48" r="8" fill="#f06292" />
      <circle cx="51" cy="48" r="8" fill="#f06292" />
      <circle cx="47" cy="35" r="8" fill="#f06292" />
      <circle cx="58" cy="39" r="7" fill="#ffd54f" />
      {/* A watering can. */}
      <path d="M108 26h34v32h-34z" fill="#64b5f6" />
      <path d="M142 32c14 0 14 20 0 20M108 50L90 34M85 38l9-9" />
      <path d="M82 44l-4 8M88 46l-3 8M78 56l-4 8" stroke="#0288d1" />
    </>
  ),
  lose: (
    <>
      <path d="M0 0h160v108H0z" fill="#eceff1" stroke="none" />
      {/* The score, then the player who lost. */}
      <path d="M92 16h56v36H92z" fill="#455a64" />
      <path d="M120 16v36" stroke="#ffffff" />
      <text x="106" y="42" fill="#ffffff" stroke="none" fontSize="20" textAnchor="middle">
        1
      </text>
      <text x="134" y="42" fill="#ffffff" stroke="none" fontSize="20" textAnchor="middle">
        5
      </text>
      <path d="M20 108c0-20 10-30 30-30s30 10 30 30" fill="#ef5350" />
      <circle cx="50" cy="54" r="24" fill="#ffffff" />
      <path d="M25 52c-3-34 53-34 50 0-6-1-9-4-11-9-9 3-20 3-29 0-2 5-5 8-10 9z" fill={INK} />
      <path d="M36 57c2 3 6 3 8 0M56 57c2 3 6 3 8 0M45 69c3-3 7-3 10 0" />
      <path d="M68 62c4 5 4 9 0 9s-4-4 0-9z" fill="#4fc3f7" />
      <circle cx="122" cy="84" r="16" fill="#ffffff" />
      <path d="M122 76l8 6-3 9h-10l-3-9z" fill={INK} />
      <path d="M122 76v-8M130 82l7-3M127 91l5 6M117 91l-5 6M114 82l-7-3" />
    </>
  ),
  walk: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 88h160v20H0z" fill="#a5d6a7" />
      <path d="M22 88V56" strokeWidth="5" stroke="#8d6e63" />
      <circle cx="22" cy="40" r="17" fill="#66bb6a" />
      {/* A person walking a dog. */}
      <path d="M68 68l-9 28M72 68l11 27" strokeWidth="6" />
      <path d="M60 42h20l2 28H58z" fill="#ffb74d" />
      <circle cx="70" cy="28" r="13" fill="#ffffff" />
      <path d="M57 28c-2-20 28-20 26 0-6 0-9-2-12-6-4 4-8 6-14 6z" fill="#4e342e" />
      <path d="M78 50l16 8" strokeWidth="5" />
      <path d="M94 58c8 8 16 12 26 14" />
      <path d="M100 76h26v12h-26z" fill="#d7a77a" />
      <path
        d="M122 66h16v13h-16zM103 88v8M110 88v8M118 88v8M125 88v8M100 78c-6-2-7-8-5-12"
        fill="#d7a77a"
      />
      <path d="M124 66v10M133 71v.1" strokeWidth="3.5" />
    </>
  )
};

type Unit38PictureProps = {
  picture: Unit38Content['picture'];
};

/** A village and a factory on the coast, then an egg, growing plants, losing and taking a walk. */
export function Unit38Picture({ picture }: Unit38PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Coast />
        <Caption>{picture.coastCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.coastNote]} />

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
