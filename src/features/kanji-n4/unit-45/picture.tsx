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
import type { Unit45Content, Unit45Scene } from './content.ts';

type WrittenProps = {
  x: number;
  y: number;
  size: number;
  color?: string;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Written({ x, y, size, color = INK, children }: WrittenProps) {
  return (
    <text
      x={x}
      y={y}
      lang="ja"
      textAnchor="middle"
      fontSize={size}
      fill={color}
      stroke="none"
      style={{ fontFamily: 'inherit' }}
    >
      {children}
    </text>
  );
}

/** A tree bent to the right by the wind, from the foot of its trunk. */
function BentTree() {
  return (
    <>
      <path d="M-9 0c0-40 4-74 34-104l10 7C12-68 9-36 9 0z" fill="#a1887f" />
      <path
        d="M4-96c-14-20 4-40 24-36 10-20 42-18 50 0 24-2 38 18 26 34-12 14-32 12-42 4-18 12-46 12-58-2z"
        fill="#81c784"
      />
      <path d="M36-118c12-4 24-2 32 4M58-98c10-4 20-3 28 2" />
    </>
  );
}

/** A windy riverside, the notice of the cancelled fireworks, and two people who came to see them. */
const WINDY = (
  <>
    <path d="M0 0h640v300H0z" fill="#cfd8dc" stroke="none" />
    <path d="M0 238h640v62H0z" fill="#aed581" stroke="none" />
    <path d="M0 238h640" />
    <path d="M40 44c-24 0-24-26 0-26 6-18 40-18 46 0 24-2 28 26 4 26z" fill="#ffffff" />
    <path d="M520 40c-22 0-22-24 0-24 6-16 38-16 44 0 22-2 26 24 4 24z" fill="#ffffff" />
    <g stroke="#0277bd" strokeWidth="4">
      <path d="M150 34h96c22 0 20-26 2-22M20 86h84c20 0 18 24 2 20M430 74h90c22 0 20-26 2-22" />
      <path d="M452 104h120c20 0 18 24 2 20M10 178h66" />
    </g>
    <g transform="translate(96 252)">
      <BentTree />
    </g>
    {/* The notice board. */}
    <path d="M236 180v74M396 180v74" strokeWidth="7" />
    <path d="M216 74h200v116H216z" fill="#ffffff" />
    <Written x={316} y={114} size={30}>
      花火大会
    </Written>
    <Written x={316} y={172} size={48} color="#d32f2f">
      中止
    </Written>
    {/* A woman in front, her hair and scarf blown to the right. */}
    <path d="M476 262v22M496 262v22" strokeWidth="7" />
    <path d="M462 268l8-60c4-14 28-14 32 0l8 60z" fill="#f48fb1" />
    <path d="M500 214c16 0 22 12 38 6-2 10-18 18-36 10z" fill="#ffd54f" />
    <circle cx="486" cy="178" r="19" fill="#ffffff" />
    <path
      d="M467 178c-2-28 38-34 46-10 12 6 22 2 32-4-2 16-18 26-34 24 0-8-6-14-10-20-8 8-20 10-34 10z"
      fill="#6d4c41"
    />
    <path d="M478 182v1M491 182v1M480 192c3-3 6-3 9 0" />
    {/* A man beside her, whose hat has blown off. */}
    <path d="M564 264v22M584 264v22" strokeWidth="7" />
    <path d="M550 268v-50c0-20 48-20 48 0v50z" fill="#64b5f6" />
    <path d="M592 214c18-6 22-26 22-42" strokeWidth="7" />
    <circle cx="574" cy="180" r="19" fill="#ffffff" />
    <path d="M555 177c1-26 38-26 39 0-12-1-17-4-22-8-4 5-10 8-17 8z" fill={INK} />
    <path d="M566 184v1M579 184v1M568 194c3-3 6-3 9 0" />
    <path d="M588 140l40-12M596 137c-2-20 18-26 24-7z" fill="#ffb74d" />
  </>
);

const SCENES: Record<Unit45Scene, ReactNode> = {
  score: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M36 12h88v96H36z" fill="#ffffff" />
      <path d="M48 58h52M48 72h60M48 86h44" stroke="#90a4ae" />
      <Written x={80} y={42} size={24} color="#e53935">
        ９０点
      </Written>
      <path d="M48 50h64" stroke="#e53935" />
    </>
  ),
  papers: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M62 14h62v80H62z" fill="#cfd8dc" />
      <path d="M50 10h62v84H50z" fill="#eceff1" />
      <path d="M38 14h62v84H38z" fill="#ffffff" />
      <Written x={64} y={42} size={16}>
        会議
      </Written>
      <path d="M50 84V70M62 84V58M74 84V64M86 84V52" stroke="#42a5f5" strokeWidth="6" />
      <path d="M44 88h48" />
      <path d="M88 8v14a5 5 0 0 0 10 0V6" stroke="#ef5350" />
    </>
  ),
  work: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M26 90V74c0-24 44-24 46 0l2 16z" fill="#ffb74d" />
      <circle cx="50" cy="38" r="17" fill="#ffffff" />
      <path d="M33 36c1-22 33-22 34 0-10-1-15-3-19-7-4 5-9 7-15 7z" fill={INK} />
      <path d="M50 42v1M60 42v1M52 49h7" />
      <path d="M92 50h44l-6 40H86z" fill="#90a4ae" />
      <path d="M60 70l24 14" strokeWidth="7" stroke="#ffffff" />
      <path d="M58 66l28 16M56 76l26 12" />
      <path d="M0 90h160v18H0z" fill="#d7a77a" />
      <circle cx="122" cy="24" r="14" fill="#ffffff" />
      <path d="M122 15v9l6 4" />
    </>
  ),
  pay: (
    <>
      <path d="M0 0h160v108H0z" fill="#fffde7" stroke="none" />
      <path d="M78 22h62v34H78zM72 34h62v34H72z" fill="#a5d6a7" />
      <circle cx="103" cy="51" r="9" fill="#ffffff" />
      <path d="M24 12h50v86H24z" fill="#d7b98e" />
      <path d="M24 26h50" />
      <Written x={49} y={54} size={22}>
        給
      </Written>
      <Written x={49} y={82} size={22}>
        料
      </Written>
      <circle cx="96" cy="86" r="10" fill="#ffd54f" />
      <circle cx="120" cy="86" r="10" fill="#cfd8dc" />
      <circle cx="96" cy="86" r="3" fill="#ffffff" />
    </>
  ),
  rent: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <path d="M22 40h62v56H22z" fill="#ffffff" />
      <path d="M14 42l39-30 39 30z" fill="#ef9a9a" />
      <path d="M44 66h18v30H44z" fill="#bcaaa4" />
      <path d="M57 82h.1" strokeWidth="4" />
      <path d="M28 50h12v12H28zM66 50h12v12H66z" fill="#b3e5fc" />
      <path d="M0 96h160" />
      {/* Money handed over every month. */}
      <path d="M100 52h48v28h-48z" fill="#a5d6a7" />
      <circle cx="124" cy="66" r="8" fill="#ffffff" />
      <path d="M144 34h-34M118 26l-10 8 10 8" stroke="#7e57c2" />
    </>
  ),
  price: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path
        d="M62 40c-8-14-22-16-32-10M62 40c-2-14 8-26 22-26M62 40c6-10 18-12 28-6"
        fill="none"
        stroke="#388e3c"
        strokeWidth="5"
      />
      <path d="M42 42c16-10 34-8 40 2 2 22-16 44-24 54-14-12-24-36-16-56z" fill="#ff8a65" />
      <path d="M46 56h12M66 66h10M50 76h9" />
      <path d="M96 58h58v32H96l-14-16z" fill="#ffffff" />
      <circle cx="93" cy="74" r="2.5" />
      <Written x={126} y={79} size={12}>
        １８０円
      </Written>
    </>
  )
};

type Unit45PictureProps = {
  picture: Unit45Content['picture'];
};

/** A windy evening with the fireworks called off, then six words about scores, work and money. */
export function Unit45Picture({ picture }: Unit45PictureProps) {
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
          <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
            {WINDY}
          </Box>
        </Box>
        <Caption>{picture.windyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.windyNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: 2,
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
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
