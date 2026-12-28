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
import type { Unit36Content, Unit36Scene } from './content.ts';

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

/** The sea with a ship and a swimmer, a vegetable garden in front. */
function Coast() {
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
      <circle cx="430" cy="36" r="18" fill="#ffd54f" />
      <path
        d="M70 44c-14 0-14-16 0-16 3-13 24-13 27 0 14 0 14 16 0 16zM352 34c-10 0-10-12 0-12 3-10 19-10 21 0 11 0 11 12 0 12z"
        fill="#ffffff"
      />
      <path d="M0 100h480v90H0z" fill="#4fc3f7" />
      <path
        d="M30 130c6-4 11-4 17 0s11 4 17 0M50 156c6-4 11-4 17 0s11 4 17 0M262 144c6-4 11-4 17 0s11 4 17 0M420 126c6-4 11-4 17 0s11 4 17 0M400 164c6-4 11-4 17 0s11 4 17 0"
        stroke="#ffffff"
      />
      {/* The ship. */}
      <path d="M110 102h146l-18 34H130z" fill="#ffffff" />
      <path d="M118 116h131l-11 20H130z" fill="#1e88e5" />
      <path d="M136 102V78h92v24M150 78V60h52v18" fill="#ffffff" />
      <path d="M166 60V38h18v22z" fill="#e53935" />
      <path d="M172 34c-6-6 2-12 10-8 6-8 18-2 14 6" fill="#ffffff" />
      <path d="M160 69h.1M176 69h.1M192 69h.1M216 90h.1M150 90h.1" strokeWidth="6" />
      <path d="M167 78h32v24h-32z" fill="#ffffff" />
      <Sign x={183} y={98} size={20}>
        船
      </Sign>
      {/* The swimmer, one arm out of the water. */}
      <path d="M326 156c-6-18 6-28 20-22" strokeWidth="7" />
      <path d="M326 156c-6-18 6-28 20-22" strokeWidth="3" stroke="#ffffff" />
      <circle cx="352" cy="150" r="14" fill="#ffffff" />
      <path d="M338 147c0-20 28-20 28 0z" fill="#e53935" />
      <path d="M349 153h.1M359 153h.1M352 159c2 1 4 1 6 0" />
      <path d="M296 164c10-8 18-8 26 0s18 8 28 0 18-8 28 0v12h-82z" fill="#4fc3f7" stroke="none" />
      <path
        d="M296 164c10-8 18-8 26 0s18 8 28 0 18-8 28 0M282 160l-10-6M284 168h-12"
        stroke="#ffffff"
      />
      <Sign x={338} y={126} size={18}>
        泳ぎます
      </Sign>
      {/* The beach and the garden. */}
      <path d="M0 190c80-14 160 6 240-2s160-6 240 0v74H0z" fill="#ffe0b2" />
      <path d="M36 206h408l22 56H14z" fill="#a1887f" />
      <path d="M30 222h420M22 242h436" stroke="#6d4c41" />
      <path
        d="M66 232c-20-2-20-22-4-24 4-10 22-10 26 0 16 2 16 22-4 24zM138 232c-20-2-20-22-4-24 4-10 22-10 26 0 16 2 16 22-4 24z"
        fill="#9ccc65"
      />
      <path
        d="M75 230v-18M75 220l-8-6M75 222l8-6M147 230v-18M147 220l-8-6M147 222l8-6"
        stroke="#558b2f"
      />
      <path d="M322 214h16l-8 32zM358 214h16l-8 32zM394 214h16l-8 32z" fill="#ff9800" />
      <path
        d="M330 214c-10-4-12-12-8-14 4 2 7 6 8 14zm0 0c10-4 12-12 8-14-4 2-7 6-8 14zM366 214c-10-4-12-12-8-14 4 2 7 6 8 14zm0 0c10-4 12-12 8-14-4 2-7 6-8 14zM402 214c-10-4-12-12-8-14 4 2 7 6 8 14zm0 0c10-4 12-12 8-14-4 2-7 6-8 14z"
        fill="#66bb6a"
      />
      <path d="M238 246v12" strokeWidth="5" />
      <rect x="198" y="210" width="80" height="36" rx="4" fill="#ffffff" />
      <Sign x={238} y={236} size={24}>
        野菜
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit36Scene['id'], ReactNode> = {
  diary: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path
        d="M14 26c22-8 46-8 64 2 18-10 42-10 64-2v66c-22-8-46-8-64 2-18-10-42-10-64-2z"
        fill="#ffffff"
      />
      <path d="M78 28v66M26 42c12-3 26-3 40 1M26 54c12-3 26-3 40 1M26 66c12-3 26-3 40 1M26 78c10-2 18-2 26 0" />
      <circle cx="110" cy="48" r="8" fill="#ffd54f" />
      <path d="M110 34v-3M110 65v-3M96 48h-3M127 48h-3M100 38l-2-2M120 38l2-2" stroke="#ffa000" />
      <path d="M90 78c8-2 16-2 22-1" />
      {/* The pen. */}
      <path d="M118 78l26-46 10 6-26 46-11 5z" fill="#64b5f6" />
      <path d="M118 78l10 6" />
    </>
  ),
  cross: (
    <>
      <path d="M0 0h160v108H0z" fill="#90a4ae" stroke="none" />
      <path d="M0 0h14v108H0zM128 0h32v108h-32z" fill="#c5e1a5" />
      <path
        d="M22 60h12v38H22zM45 60h12v38H45zM68 60h12v38H68zM91 60h12v38H91zM114 60h9v38h-9z"
        fill="#ffffff"
        stroke="none"
      />
      <path d="M72 66L58 90M80 66l14 22" strokeWidth="6" />
      <path d="M64 38h24l2 32H62z" fill="#ffb74d" />
      <path d="M66 42L52 58M86 42l14 12" strokeWidth="5" />
      <circle cx="76" cy="24" r="14" fill="#ffffff" />
      <path d="M62 22c0-20 28-20 28 0-8 0-12-2-14-6-3 4-8 6-14 6z" fill={INK} />
      <path d="M78 27h.1M85 27h.1M79 32c2 1 3 1 5 0" />
      <path d="M144 62V20" strokeWidth="4" />
      <rect x="134" y="4" width="20" height="28" rx="3" fill={INK} />
      <circle cx="144" cy="24" r="5" fill="#66bb6a" stroke="none" />
      <circle cx="144" cy="12" r="5" fill="#78909c" stroke="none" />
    </>
  ),
  differ: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      {/* Two socks that do not match. */}
      <path d="M34 12h28v44c0 8 4 12 10 18 8 10-2 22-14 18-14-4-24-14-24-30z" fill="#ef5350" />
      <path d="M34 24h28M34 36h28M34 48h28" stroke="#ffffff" strokeWidth="4" />
      <path d="M34 12h28v44c0 8 4 12 10 18 8 10-2 22-14 18-14-4-24-14-24-30z" />
      <path d="M94 12h28v44c0 8 4 12 10 18 8 10-2 22-14 18-14-4-24-14-24-30z" fill="#64b5f6" />
      <path
        d="M104 28h.1M114 40h.1M104 52h.1M114 64h.1M108 78h.1M122 82h.1"
        stroke="#fff176"
        strokeWidth="7"
      />
      <path d="M94 20h28" />
    </>
  )
};

type Unit36PictureProps = {
  picture: Unit36Content['picture'];
};

/** The sea with a ship and a swimmer beside a vegetable garden, then a diary, a crossing and two socks. */
export function Unit36Picture({ picture }: Unit36PictureProps) {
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
