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
import type { Unit49Content, Unit49Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type SignProps = {
  x: number;
  y: number;
  size: number;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Sign({ x, y, size, children }: SignProps) {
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

/** The front desk of a Japanese inn: a woman in a kimono at the counter, a guest with a suitcase. */
function Inn() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 270"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h480v270H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 226h480v44H0z" fill="#d7ccc8" />
      {/* The plate of the inn, hung over the desk. */}
      <path d="M204 0v14M276 0v14" />
      <rect x="180" y="14" width="120" height="44" rx="4" fill="#d7a77a" />
      <Sign x={240} y={46} size={30}>
        旅館
      </Sign>
      {/* A paper screen and a vase behind the desk. */}
      <path d="M12 92h62v134H12z" fill="#ffffff" />
      <path d="M43 92v134M12 126h62M12 160h62M12 194h62" />
      {/* The woman of the inn, bowing a little. */}
      <path d="M100 190c-2-34 10-48 34-48s36 14 34 48z" fill="#ce93d8" />
      <path d="M134 164l-14-20M134 164l14-20" />
      <path d="M103 176h62v14h-62z" fill="#ffd54f" />
      <circle cx="134" cy="120" r="22" fill="#ffffff" />
      <circle cx="134" cy="92" r="9" fill="#4e342e" />
      <path d="M112 120c0-30 44-30 44 0-10-2-18-7-22-14-5 8-12 12-22 14z" fill="#4e342e" />
      <path d="M125 123c2 2 4 2 6 0M138 123c2 2 4 2 6 0M130 131c3 3 6 3 9 0" />
      <path d="M82 188h128v44H82z" fill="#a1887f" />
      <path d="M76 180h140v10H76z" fill="#8d6e63" />
      <path d="M182 180v-14h22v14z" fill="#ffffff" />
      {/* The guest and his suitcase. */}
      <path d="M326 208v42M350 208v42" strokeWidth="9" />
      <path d="M306 212c-2-46 8-66 32-66s34 20 32 66z" fill="#64b5f6" />
      <path d="M362 166l20 34" strokeWidth="8" />
      <circle cx="338" cy="122" r="22" fill="#ffffff" />
      <path d="M316 120c0-28 44-28 44 0-10 0-17-3-24-10-4 6-10 10-20 10z" fill={INK} />
      <path d="M328 124v1M342 124v1M330 132c3 3 6 3 9 0" />
      <path d="M374 208v-10h22v10" strokeWidth="4" />
      <rect x="362" y="208" width="48" height="42" rx="5" fill="#ef9a9a" />
      <path d="M374 208v42M398 208v42" />
      {/* What they say. */}
      <path
        d="M52 14h100a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-8l-6 16-10-16H52a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z"
        fill="#ffffff"
      />
      <Sign x={102} y={46} size={25}>
        鈴木様
      </Sign>
      <path
        d="M328 26h134a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10h-98l-12 18-6-18h-18a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10z"
        fill="#ffffff"
      />
      <Sign x={395} y={59} size={25}>
        泊まります
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit49Scene['id'], ReactNode> = {
  tired: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <path d="M0 90h160v18H0z" fill="#d1c4e9" />
      {/* Someone sunk into a sofa. */}
      <path d="M20 94V56a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v38z" fill="#ffb74d" />
      <path d="M12 98V68a8 8 0 0 1 16 0v14h104V68a8 8 0 0 1 16 0v30z" fill="#ffa726" />
      <path d="M58 84c-2-20 6-28 22-28s24 8 22 28z" fill="#81c784" />
      <path d="M60 68L40 84M100 68l20 16" strokeWidth="6" />
      <circle cx="82" cy="38" r="17" fill="#ffffff" />
      <path d="M66 32c4-20 34-16 33 6-8-1-13-4-16-9-5 4-10 5-17 3z" fill={INK} />
      <path d="M72 42l6 1M86 44l6-1M78 50c3-2 6-2 8 0" />
      <path d="M120 22c8 0 10 4 6 8s0 8 8 8M44 20c-7 0-9 3-5 7s0 7-7 7" stroke="#7e57c2" />
    </>
  ),
  move: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 90h160v18H0z" fill="#cfd8dc" />
      {/* An open truck full of furniture. */}
      <path d="M12 82V60h88v22z" fill="#66bb6a" />
      <path d="M100 82V44h24l22 20v18z" fill="#ffffff" />
      <path d="M108 50h14l14 14h-28z" fill="#b3e5fc" />
      <path d="M18 60V40h22v20z" fill="#d7a77a" />
      <path d="M29 40v8" />
      <path d="M44 60V18h22v42z" fill="#bcaaa4" />
      <path d="M55 18v42M51 40v4M59 40v4" />
      <path d="M72 60v-8h22v8M74 52V34h18v18z" fill="#ef9a9a" />
      <circle cx="36" cy="86" r="11" fill="#546e7a" />
      <circle cx="122" cy="86" r="11" fill="#546e7a" />
      <circle cx="36" cy="86" r="4" fill="#eceff1" />
      <circle cx="122" cy="86" r="4" fill="#eceff1" />
    </>
  ),
  pass: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff9c4" stroke="none" />
      <path d="M20 100V20M88 100V20" strokeWidth="5" />
      <path d="M12 14h84v56H12z" fill="#ffffff" />
      <Sign x={54} y={53} size={31}>
        合格
      </Sign>
      {/* Both arms up in front of the board. */}
      <path d="M116 78l-10-22M136 78l12-22" strokeWidth="7" />
      <path d="M108 108c-2-26 4-38 18-38s20 12 18 38z" fill="#f48fb1" />
      <circle cx="126" cy="54" r="15" fill="#ffffff" />
      <path d="M111 53c0-20 30-20 30 0-8-1-13-3-16-7-3 4-7 7-14 7z" fill="#4e342e" />
      <path d="M118 57c2-2 4-2 5 0M129 57c2-2 4-2 5 0M121 62c3 4 7 4 10 0" />
    </>
  )
};

type Unit49PictureProps = {
  picture: Unit49Content['picture'];
};

/** A guest at the desk of an inn, and under it being tired, moving house and passing an exam. */
export function Unit49Picture({ picture }: Unit49PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Inn />
        <Caption>{picture.innCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.innNote]} />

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
