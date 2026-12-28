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
import type { Unit50Content, Unit50Scene } from './content.ts';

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

/** A teacher's house among trees and hills: the teacher at the door, a visitor with a gift. */
function Visit() {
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
      <path d="M0 0h480v270H0z" fill="#e1f5fe" stroke="none" />
      <path d="M-10 170L60 78l54 60 60-84 92 116z" fill="#a5d6a7" />
      <path d="M0 164h480v106H0z" fill="#c5e1a5" stroke="none" />
      <path d="M0 164h200" />
      <Sign x={60} y={130} size={24}>
        自然
      </Sign>
      {/* Trees on both sides. */}
      <path d="M34 214v-30M462 200v-34" strokeWidth="8" stroke="#8d6e63" />
      <path d="M8 172c-6-22 12-34 26-30 14-6 34 8 26 30-8 14-44 14-52 0z" fill="#66bb6a" />
      <path d="M436 152c-6-22 12-34 26-30 14-6 34 8 26 30-8 14-44 14-52 0z" fill="#66bb6a" />
      {/* The house and its open door. */}
      <path d="M266 104h166v122H266z" fill="#fff8e1" />
      <path d="M246 106l36-46h134l36 46z" fill="#8d6e63" />
      <path d="M284 124h66v102h-66z" fill="#ffe0b2" />
      <path d="M366 132h50v44h-50z" fill="#fff59d" />
      <path d="M391 132v44M366 154h50" />
      <path d="M258 226h182v10H258z" fill="#bcaaa4" />
      {/* The teacher in the door. */}
      <path d="M306 198v28M326 198v28" strokeWidth="8" />
      <path d="M294 200c-2-36 6-50 22-50s24 14 22 50z" fill="#90a4ae" />
      <circle cx="316" cy="138" r="16" fill="#ffffff" />
      <path d="M300 135c0-20 32-20 32 0-4-1-6-4-7-7-6 2-12 2-18 0-1 3-3 6-7 7z" fill="#90a4ae" />
      <circle cx="310" cy="138" r="4" />
      <circle cx="322" cy="138" r="4" />
      <path d="M310 138h.1M322 138h.1M313 146c2 2 4 2 6 0" />
      {/* The path and the visitor with a wrapped box. */}
      <path d="M200 270c20-24 50-34 88-34h62c-34 4-54 16-62 34z" fill="#efebe9" />
      <path d="M194 218v34M212 218v34" strokeWidth="8" />
      <path d="M178 222c-2-42 8-56 26-56s28 14 26 56z" fill="#64b5f6" />
      <circle cx="204" cy="148" r="18" fill="#ffffff" />
      <path d="M186 146c0-23 36-23 36 0-8-1-14-3-20-9-3 6-8 9-16 9z" fill={INK} />
      <path d="M200 150v1M212 150v1M203 157c3 2 5 2 8 0" />
      <path d="M190 190l34 10" strokeWidth="7" />
      <path d="M220 184h32v24h-32z" fill="#f48fb1" />
      <path d="M236 184v24M220 196h32" />
      <path
        d="M54 12h176a10 10 0 0 1 10 10v32a10 10 0 0 1-10 10h-18l-6 50-14-50H54a10 10 0 0 1-10-10V22a10 10 0 0 1 10-10z"
        fill="#ffffff"
      />
      <Sign x={142} y={47} size={25}>
        鈴木と申します
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit50Scene['id'], ReactNode> = {
  wedding: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path
        d="M60 14c-4-8-14-2-8 5l8 8 8-8c6-7-4-13-8-5z"
        fill="#f06292"
        transform="translate(20 2)"
      />
      {/* The groom, then the bride in white with her veil and flowers. */}
      <path d="M34 108c-2-30 6-42 22-42s22 12 20 42z" fill="#546e7a" />
      <path d="M49 67l7 14 7-14z" fill="#ffffff" />
      <path d="M52 71l4 3 4-3v6l-4-3-4 3z" fill="#ef5350" />
      <circle cx="56" cy="50" r="15" fill="#ffffff" />
      <path d="M41 48c0-20 30-20 30 0-7-1-12-3-16-7-3 4-7 7-14 7z" fill={INK} />
      <path d="M51 52v1M61 52v1M52 57c3 2 5 2 8 0" />
      <path d="M86 92c-4-30 0-60 20-60s24 30 20 60z" fill="#e3f2fd" />
      <path d="M80 108c2-30 10-42 26-42s24 12 26 42z" fill="#ffffff" />
      <circle cx="106" cy="50" r="15" fill="#ffffff" />
      <path d="M91 50c-1-24 31-24 30 0-6-2-11-6-14-11-4 6-9 9-16 11z" fill="#4e342e" />
      <path d="M101 53v1M111 53v1M102 58c3 2 5 2 8 0" />
      <path d="M98 94l8 12 8-12z" fill="#81c784" />
      <circle cx="99" cy="90" r="5" fill="#f48fb1" />
      <circle cx="113" cy="90" r="5" fill="#f48fb1" />
      <circle cx="106" cy="85" r="5" fill="#fff59d" />
    </>
  ),
  guide: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#c5e1a5" />
      {/* The guide with a flag, two visitors behind. */}
      <path d="M28 98c-1-26 4-36 18-36s19 10 18 36z" fill="#ffb74d" />
      <path d="M36 74L22 56" strokeWidth="6" />
      <path d="M22 62V14" strokeWidth="3" />
      <path d="M22 14h24l-6 9 6 9H22z" fill="#ef5350" />
      <circle cx="46" cy="48" r="13" fill="#ffffff" />
      <path d="M33 47c0-19 26-19 26 0-6-1-10-3-13-6-3 3-7 5-13 6z" fill="#4e342e" />
      <path d="M42 50v1M51 50v1M43 55c3 2 5 2 7 0" />
      <path d="M84 98c-1-24 4-32 15-32s16 8 15 32z" fill="#64b5f6" />
      <circle cx="99" cy="53" r="12" fill="#ffffff" />
      <path d="M87 52c0-17 24-17 24 0-5-1-9-3-12-6-3 3-7 5-12 6z" fill={INK} />
      <path d="M94 55v1M102 55v1M95 59c2 2 4 2 6 0" />
      <path d="M118 98c-1-24 4-32 15-32s16 8 15 32z" fill="#ce93d8" />
      <circle cx="133" cy="53" r="12" fill="#ffffff" />
      <path d="M121 60c-3-28 27-28 24 0l-3-9c-4-1-7-3-9-6-2 3-5 5-9 6z" fill="#6d4c41" />
      <path d="M128 55v1M136 55v1M129 59c2 2 4 2 6 0" />
    </>
  ),
  win: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff9c4" stroke="none" />
      {/* A cup held over the head, on the highest step. */}
      <path d="M44 86h72v22H44z" fill="#ffffff" />
      <path d="M12 98h32v10H12zM116 98h32v10h-32z" fill="#eceff1" />
      <path d="M80 91v12M76 94l4-3" strokeWidth="3" />
      <path d="M62 86c-2-20 4-28 18-28s20 8 18 28z" fill="#4fc3f7" />
      <path d="M66 66L60 32M94 66l6-34" strokeWidth="7" />
      <circle cx="80" cy="47" r="13" fill="#ffffff" />
      <path d="M67 46c0-18 26-18 26 0-7-1-11-3-14-6-3 4-7 6-12 6z" fill={INK} />
      <path d="M74 49c1-2 3-2 4 0M83 49c1-2 3-2 4 0M76 53c2 3 6 3 8 0" />
      <path d="M58 6h44c0 14-8 20-16 21v4H74v-4c-8-1-16-7-16-21z" fill="#ffca28" />
      <path d="M58 9c-9-1-9 11 2 11M102 9c9-1 9 11-2 11M68 32h24" />
      <path
        d="M22 22l6 6M28 22l-6 6M136 40l6 6M142 40l-6 6M20 62h8M24 58v8M136 16h8M140 12v8"
        stroke="#f57c00"
      />
    </>
  )
};

type Unit50PictureProps = {
  picture: Unit50Content['picture'];
};

/** A visit to a teacher's home, and under it a wedding, a guide and a champion. */
export function Unit50Picture({ picture }: Unit50PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Visit />
        <Caption>{picture.visitCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.visitNote]} />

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
