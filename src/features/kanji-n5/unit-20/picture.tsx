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
import type { Unit20Content, Unit20Scene } from './content.ts';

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

type ShopProps = {
  x: number;
  name: string;
  wall: string;
  awning: string;
  /** What stands in the window, drawn from its top left corner. */
  children: ReactNode;
};

/** A shop with its sign, a striped awning, a window with the goods and a door. */
function Shop({ x, name, wall, awning, children }: ShopProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 104h132v124H0z" fill={wall} />
      <rect x="10" y="110" width="112" height="32" rx="4" fill="#ffffff" />
      <Sign x={66} y={134}>
        {name}
      </Sign>
      <path d="M0 150h132l6 20H-6z" fill={awning} />
      <path d="M22 150l-3 20h23l2-20zM66 150v20h23l-1-20zM110 150l3 20h25l-6-20z" fill="#ffffff" />
      <path d="M10 178h70v38H10z" fill="#e1f5fe" />
      <g transform="translate(10 178)">{children}</g>
      <path d="M90 178h30v50H90z" fill="#bcaaa4" />
      <path d="M95 183h20v20H95z" fill="#e1f5fe" />
      <path d="M114 211h.1" strokeWidth="4" />
    </g>
  );
}

/** Three shops with 屋 on their signs, the mountains and the river behind. */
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
      <circle cx="430" cy="32" r="15" fill="#ffd54f" />
      <path d="M-10 96L62 26l40 40 38-46 86 76z" fill="#a5d6a7" />
      <path d="M122 42l18-22 22 20-10 6-10-6-9 8z" fill="#ffffff" />
      <path d="M0 96h480v132H0z" fill="#c5e1a5" stroke="none" />
      <path d="M0 96h480" />
      {/* The river, from the foot of the mountains to the right, with its far bank. */}
      <path d="M196 74c70-14 200-18 284-12v36H222z" fill="#a5d6a7" />
      <path d="M204 80c80-10 190-12 276-8v26H222z" fill="#4fc3f7" />
      <path
        d="M246 88c5-3 9-3 14 0s9 3 14 0M282 82c5-3 9-3 14 0s9 3 14 0M372 80c5-3 9-3 14 0s9 3 14 0M408 91c5-3 9-3 14 0s9 3 14 0"
        stroke="#ffffff"
      />
      <Sign x={62} y={76} size={24}>
        山
      </Sign>
      <Sign x={341} y={94} size={20}>
        川
      </Sign>
      <Shop x={20} name="本屋" wall="#ffe0b2" awning="#64b5f6">
        <path d="M8 38V14h9v24M17 38V10h9v28M26 38V16h8v22" fill="#ef9a9a" />
        <path d="M40 38l6-24 9 2-6 22M57 38V18h8v20" fill="#90caf9" />
      </Shop>
      <Shop x={174} name="花屋" wall="#f8bbd0" awning="#81c784">
        <path d="M16 26V14M35 26V12M54 26V14" stroke="#388e3c" />
        <circle cx="16" cy="11" r="6" fill="#f06292" />
        <circle cx="35" cy="10" r="6" fill="#ffd54f" />
        <circle cx="54" cy="11" r="6" fill="#ba68c8" />
        <path d="M8 24h16l-3 14H11zM27 24h16l-3 14H30zM46 24h16l-3 14H49z" fill="#d7a77a" />
      </Shop>
      <Shop x={328} name="パン屋" wall="#fff9c4" awning="#ffb74d">
        <path d="M7 34V20c-5-8 5-12 12-12s17 4 12 12v14z" fill="#d7a77a" />
        <path d="M37 34c-2-12 28-12 27 0z" fill="#e0a458" />
        <path d="M45 28l2 4M52 27l1 4" />
        <path d="M0 34h70" />
      </Shop>
      <path d="M0 228h480v34H0z" fill="#cfd8dc" />
      <path
        d="M24 246h40M104 246h40M184 246h40M264 246h40M344 246h40M424 246h40"
        stroke="#ffffff"
        strokeWidth="3"
      />
    </Box>
  );
}

const SCENES: Record<Unit20Scene['id'], ReactNode> = {
  open: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      {/* An open window: the frame, the sky, the two leaves turned to the room. */}
      <path d="M52 14h72v66H52z" fill="#b3e5fc" />
      <path d="M52 66c14-14 28-10 38-2s24 6 34-4v20H52z" fill="#a5d6a7" />
      <path d="M52 14L34 6v84l18-10zM124 14l18-8v84l-18-10z" fill="#ffffff" />
      <path d="M47 18l-8-4v66l8-4zM129 18l8-4v66l-8-4z" fill="#e1f5fe" />
      <path d="M46 80h84v7H46z" fill="#bcaaa4" />
      {/* The wind coming in. */}
      <path d="M74 32h26c8 0 8-10 1-10M66 44h42c9 0 9 11 1 11" stroke="#0277bd" />
    </>
  ),
  sing: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M46 108c0-22 12-32 32-32s32 10 32 32" fill="#ffb74d" />
      <circle cx="78" cy="48" r="26" fill="#ffffff" />
      <path d="M51 46c-3-36 57-36 54 0-10-2-20-8-26-15-6 8-16 13-28 15z" fill="#4e342e" />
      <path d="M64 48c2-3 6-3 8 0M84 48c2-3 6-3 8 0" />
      <ellipse cx="80" cy="61" rx="6" ry="6" fill="#ef5350" />
      {/* The microphone in a hand. */}
      <path d="M99 74l14 18" strokeWidth="7" />
      <circle cx="95" cy="69" r="7" fill="#90a4ae" />
      <circle cx="108" cy="86" r="6" fill="#ffffff" />
      <path d="M26 44V22l14-4v22" />
      <ellipse cx="22" cy="44" rx="5" ry="4" fill={INK} />
      <ellipse cx="36" cy="40" rx="5" ry="4" fill={INK} />
      <path d="M130 46V20c2 6 10 6 10 14" />
      <ellipse cx="126" cy="46" rx="5" ry="4" fill={INK} />
    </>
  ),
  think: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M32 108c0-22 12-32 32-32s32 10 32 32" fill="#64b5f6" />
      <circle cx="64" cy="50" r="26" fill="#ffffff" />
      <path d="M37 46c-3-34 57-34 54 0-4-1-7-5-8-10-11 3-27 3-38 0-1 5-4 9-8 10z" fill={INK} />
      <path d="M52 44l7 2M77 44l-7 2M55 51v1M74 51v1M60 63h9" />
      {/* A hand on the chin. */}
      <path d="M88 104c2-12-2-20-8-24" strokeWidth="7" stroke="#ffffff" />
      <path d="M92 104c2-14-3-22-9-27M84 104c1-9-1-15-5-19" />
      <circle cx="78" cy="78" r="6" fill="#ffffff" />
      <circle cx="98" cy="38" r="3" fill="#ffffff" />
      <circle cx="105" cy="31" r="4" fill="#ffffff" />
      <path d="M116 36c-10-2-10-16 0-17 2-11 20-11 23-1 11 1 11 17 0 18z" fill="#ffffff" />
      <path d="M124 21c0-6 9-5 8 0 0 3-4 3-4 6M128 31h.1" />
    </>
  )
};

type Unit20PictureProps = {
  picture: Unit20Content['picture'];
};

/** A street with three shops, then opening, singing and thinking. */
export function Unit20Picture({ picture }: Unit20PictureProps) {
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
                    xs: '1.25rem',
                    sm: '1.5rem'
                  },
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
