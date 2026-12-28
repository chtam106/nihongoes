'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import type { Unit23Content, Unit23Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SKIN = '#ffe0b2';

const SCENES: Record<Unit23Scene['id'], ReactNode> = {
  opinion: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      {/* A person at a meeting table with one hand up, and a light bulb in the bubble. */}
      <path
        d="M72 14h70a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H92L78 72l3-8h-9a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z"
        fill="#ffffff"
      />
      <path
        d="M107 20c-9 0-14 6-14 13 0 6 5 8 6 14h16c1-6 6-8 6-14 0-7-5-13-14-13z"
        fill="#ffee58"
      />
      <path d="M100 52h14M102 57h10" />
      <path d="M26 88c0-18 6-26 20-26s20 8 20 26z" fill="#64b5f6" />
      <path d="M30 72L18 42" strokeWidth="9" />
      <path d="M30 72L18 42" stroke="#64b5f6" strokeWidth="5" />
      <circle cx="17" cy="37" r="5" fill={SKIN} />
      <circle cx="46" cy="46" r="13" fill={SKIN} />
      <path d="M33 45c0-18 26-18 26 0-6 0-9-3-11-7-3 4-9 7-15 7z" fill="#6d4c41" />
      <path d="M43 49v.1M52 49v.1" strokeWidth="3" />
      <path d="M44 54q4 3 8 0" />
      <path d="M0 88h160v20H0z" fill="#bcaaa4" />
    </>
  ),
  blossoms: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 78h160v30H0z" fill="#c5e1a5" stroke="none" />
      <path d="M22 86c4-20 2-34-4-48l10 6 8-14 4 18 10-4c-8 12-10 24-8 42z" fill="#8d6e63" />
      <path
        d="M2 34C-4 14 16 2 32 8c10-10 34-8 38 6 16 0 18 22 2 26-8 10-24 8-30 2C30 50 8 48 2 34z"
        fill="#f8bbd0"
      />
      <path
        d="M16 20v.1M30 28v.1M46 18v.1M60 30v.1M24 38v.1M66 20v.1"
        stroke="#ec407a"
        strokeWidth="4"
      />
      <path d="M84 40v.1M96 58v.1M76 66v.1M122 30v.1" stroke="#ec407a" strokeWidth="4" />
      {/* Two people on a blue sheet, looking up. */}
      <path d="M62 88h90l6 14H54z" fill="#64b5f6" />
      <path d="M76 94c0-16 4-22 13-22s13 6 13 22z" fill="#ffcc80" />
      <circle cx="89" cy="61" r="10" fill={SKIN} />
      <path d="M80 65c-3-16 18-20 20-6-8 0-12-2-14 0s-1 6-6 6z" fill="#6d4c41" />
      <path d="M116 94c0-16 4-22 13-22s13 6 13 22z" fill="#a5d6a7" />
      <circle cx="129" cy="61" r="10" fill={SKIN} />
      <path d="M120 57c2-13 20-11 19 4 1 8 0 12-2 16-4 0-4-10-5-16-5 0-9-2-12-4z" fill="#37474f" />
    </>
  ),
  president: (
    <>
      <path d="M0 0h160v108H0z" fill="#eceff1" stroke="none" />
      <path d="M104 12h44v40h-44zM126 12v40M104 32h44" fill="#b3e5fc" />
      {/* The president in a high chair behind a desk with a name plate. */}
      <path d="M52 78V34c0-14 48-14 48 0v44z" fill="#8d6e63" />
      <path d="M52 78c0-16 8-24 24-24s24 8 24 24z" fill="#455a64" />
      <path d="M70 54l6 12 6-12z" fill="#ffffff" />
      <path d="M76 60v12" stroke="#e53935" strokeWidth="4" />
      <circle cx="76" cy="40" r="13" fill={SKIN} />
      <path d="M63 39c0-18 26-18 26 0-3-4-6-7-13-7s-10 3-13 7z" fill="#cfd8dc" />
      <path d="M71 42v.1M81 42v.1" strokeWidth="3" />
      <path d="M72 47q4 3 8 0" />
      <path d="M10 76h140v8H10zM18 84h124v24H18z" fill="#a1887f" />
      <path d="M54 88h44v17H54z" fill="#ffffff" />
      <text
        x="76"
        y="101.5"
        lang="ja"
        textAnchor="middle"
        fontSize="13"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        社長
      </text>
    </>
  ),
  careful: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 64h160v44H0z" fill="#b0bec5" stroke="none" />
      <path d="M0 64h160" />
      <path d="M6 100h22M42 100h22M78 100h22M114 100h22" stroke="#ffffff" strokeWidth="4" />
      {/* A yellow warning sign, and a car coming toward a child who waits. */}
      <path d="M134 40v34" strokeWidth="4" />
      <path d="M134 6l19 32h-38z" fill="#ffee58" />
      <path d="M134 17v10M134 33v.1" strokeWidth="4" />
      <path d="M66 58l9-16h28l10 16z" fill="#ffffff" />
      <path d="M56 58h62c5 0 6 4 6 8v14H50V66c0-5 2-8 6-8z" fill="#ef5350" />
      <path d="M89 42v16" />
      <circle cx="68" cy="81" r="8" fill="#546e7a" />
      <circle cx="106" cy="81" r="8" fill="#546e7a" />
      <path d="M50 68h-5M40 66h-6" stroke="#fbc02d" strokeWidth="4" />
      <path d="M12 84v12M22 84v12" strokeWidth="4" />
      <path d="M7 86c0-18 3-24 10-24s10 6 10 24z" fill="#64b5f6" />
      <circle cx="17" cy="50" r="11" fill={SKIN} />
      <path d="M5 48c0-16 24-16 24 0z" fill="#ffee58" />
      <path d="M21 52v.1" strokeWidth="3" />
    </>
  ),
  meal: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      {/* Two people at a table with rice, soup and a plate between them. */}
      <path d="M16 84c0-20 6-28 18-28s18 8 18 28z" fill="#ffcc80" />
      <circle cx="34" cy="41" r="13" fill={SKIN} />
      <path d="M21 42c-1-20 26-20 26-3-7 0-11-2-14-5-2 5-6 8-12 8z" fill="#6d4c41" />
      <path d="M36 44v.1M44 44v.1" strokeWidth="3" />
      <path d="M37 49q4 3 7 0" />
      <path d="M108 84c0-20 6-28 18-28s18 8 18 28z" fill="#f48fb1" />
      <path d="M113 56c-3-34 32-34 28 2z" fill="#37474f" />
      <circle cx="126" cy="42" r="12" fill={SKIN} />
      <path d="M114 40c2-14 24-14 25 0-7 0-12-2-15-5-2 3-6 5-10 5z" fill="#37474f" />
      <path d="M116 45v.1M124 45v.1" strokeWidth="3" />
      <path d="M116 50q4 3 7 0" />
      <path d="M50 73c0-9 20-9 20 0z" fill="#ffffff" />
      <path d="M48 73h24c0 8-4 11-7 11h-10c-3 0-7-3-7-11z" fill="#90caf9" />
      <path d="M88 73h24c0 8-4 11-7 11H95c-3 0-7-3-7-11z" fill="#ef5350" />
      <path d="M95 67c-3-4 3-6 0-10M104 67c-3-4 3-6 0-10" />
      <path d="M0 84h160v10H0z" fill="#bcaaa4" />
      <path d="M18 94v14M142 94v14" strokeWidth="5" />
    </>
  ),
  enough: (
    <>
      <path d="M0 0h160v108H0z" fill="#f1f8e9" stroke="none" />
      {/* A cake with its price, and a hand with too few coins. */}
      <path d="M18 34h44v26H18z" fill="#fff9c4" />
      <path
        d="M18 34c0-9 44-9 44 0-3 8-8 8-11 1-3 8-8 8-11 1-3 7-8 7-11 0-3 7-8 6-11-2z"
        fill="#ffffff"
      />
      <circle cx="40" cy="22" r="6" fill="#ef5350" />
      <path d="M10 60h60l-6 8H16z" fill="#b0bec5" />
      <path d="M8 75h64v24H8z" fill="#ffffff" />
      <text
        x="40"
        y="92"
        textAnchor="middle"
        fontSize="14"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        ５００円
      </text>
      <path
        d="M84 72c8-8 16-6 22-2h26c6 0 6 9 0 9h-12 20l12-9c6-3 10 3 6 8l-16 16c-3 3-6 4-10 4H98l-14 6z"
        fill={SKIN}
      />
      <circle cx="108" cy="58" r="12" fill="#ffd54f" />
      <circle cx="136" cy="58" r="12" fill="#ffd54f" />
      <text
        x="108"
        y="62.5"
        textAnchor="middle"
        fontSize="12"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        100
      </text>
      <text
        x="136"
        y="62.5"
        textAnchor="middle"
        fontSize="12"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        100
      </text>
    </>
  )
};

type Unit23PictureProps = {
  picture: Unit23Content['picture'];
};

/** The opening of Unit 23: six words written with kanji that are already known. */
export function Unit23Picture({ picture }: Unit23PictureProps) {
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
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)'
            },
            gap: {
              xs: 1.5,
              sm: 2
            },
            width: '100%',
            maxWidth: 760,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <Box key={id} sx={DRAWING_CARD_SX}>
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={SVG_SX}>
                {SCENES[id]}
              </Box>
              <Box
                sx={{
                  px: 0.5,
                  py: 1,
                  textAlign: 'center',
                  lineHeight: 1.4
                }}
              >
                <Box
                  lang="ja"
                  sx={{
                    fontSize: {
                      xs: '1.25rem',
                      sm: '1.5rem'
                    },
                    lineHeight: 1.4,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {ja}
                </Box>
                {meaning}
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
