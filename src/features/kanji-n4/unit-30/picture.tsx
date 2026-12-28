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
import type { Unit30Content, Unit30Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type LabelProps = {
  x: number;
  y: number;
  children: string;
};

/** The name of a thing on the drawing, on white so that it reads over any color. */
function Label({ x, y, children }: LabelProps) {
  const width = children.length * 18 + 10;

  return (
    <g transform={`translate(${x - width / 2} ${y - 13})`}>
      <rect width={width} height="26" rx="5" fill="#ffffff" strokeWidth="1.5" />
      <text
        x={width / 2}
        y="20"
        lang="ja"
        textAnchor="middle"
        fontSize="18"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        {children}
      </text>
    </g>
  );
}

/** A room: a desk with its drawers, a shelf with a doll and a box, a trash can in the corner. */
function Room() {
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
      {/* Two walls that meet in the corner on the right, and the floor. */}
      <path d="M0 0h400v208H0z" fill="#fff8e1" stroke="none" />
      <path d="M400 0h80v246l-80-38z" fill="#ffecb3" stroke="none" />
      <path d="M0 208h400l80 38v34H0z" fill="#e0c9a6" stroke="none" />
      <path d="M0 208h400l80 38M400 0v208" />

      {/* The shelf, with a doll and a box. */}
      <path d="M232 98h150v10H232z" fill="#bc8f5f" />
      <path d="M246 98l10-32h20l10 32z" fill="#e57373" />
      <path d="M250 84h32" stroke="#ffd54f" strokeWidth="5" />
      <path d="M250 60c-6-34 38-34 32 0z" fill={INK} />
      <circle cx="266" cy="52" r="13" fill="#ffffff" />
      <path d="M253 50c4-1 9-4 13-8 4 4 9 7 13 8-1-18-25-18-26 0z" fill={INK} />
      <path d="M261 54v1M271 54v1M264 59h4" />
      <path d="M314 60h54v38h-54z" fill="#d7a77a" />
      <path d="M308 50h66v14h-66z" fill="#e0b88a" />
      <path d="M336 50h10v14h-10z" fill="#fff3e0" />

      {/* The desk: a lamp and a book on it, three drawers below. */}
      <path d="M30 128h176v12H30z" fill="#a1887f" />
      <path d="M38 140h12v104H38z" fill="#8d6e63" />
      <path d="M126 140h74v104h-74z" fill="#8d6e63" />
      <path d="M132 146h62v26h-62z" fill="#d7ccc8" />
      <path d="M132 212h62v26h-62z" fill="#d7ccc8" />
      <path d="M124 176h78v32h-78z" fill="#efebe9" />
      <path d="M156 159h14M156 192h14M156 225h14" strokeWidth="4" />
      <path d="M52 128h34M68 128V96l22-22" strokeWidth="4" />
      <path d="M82 62l28 26c-12 8-34-10-28-26z" fill="#ffca28" />
      <path d="M130 118h56v10h-56zM136 108h46v10h-46z" fill="#90caf9" />

      {/* The trash can, in the corner. */}
      <path d="M354 178h52l-6 56h-40z" fill="#90a4ae" />
      <ellipse cx="380" cy="178" rx="26" ry="7" fill="#cfd8dc" />
      <path d="M368 176c2-10 10-12 14-6 6-4 12 0 10 7z" fill="#ffffff" />
      <path d="M368 194l3 32M380 194v32M392 194l-3 32" />

      <Label x={88} y={174}>
        机
      </Label>
      <Label x={254} y={192}>
        引き出し
      </Label>
      <path d="M212 192h-10" />
      <Label x={266} y={124}>
        人形
      </Label>
      <Label x={341} y={124}>
        箱
      </Label>
      <Label x={380} y={254}>
        ごみ箱
      </Label>
      <Label x={440} y={150}>
        隅
      </Label>
      <path d="M432 164l-24 36M408 200l1-11M408 200l10-5" />
    </Box>
  );
}

const SCENES: Record<Unit30Scene['id'], ReactNode> = {
  tidy: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 92h160" />
      {/* Books and a ball going into a box. */}
      <path d="M44 56h72v36H44z" fill="#d7a77a" />
      <path d="M44 56l-14-10M116 56l14-10" />
      <path d="M56 56V32h11v24M67 56V28h10v28" fill="#ef9a9a" />
      <path d="M77 56V34h10v22" fill="#90caf9" />
      <circle cx="101" cy="26" r="11" fill="#ffca28" />
      <path d="M91 22c6 4 14 4 20 0M101 42v8M97 47l4 4 4-4" />
    </>
  ),
  lineUp: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M10 30h140l10 78H0z" fill="#d7b98e" />
      {[34, 80, 126].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="68" rx="19" ry="15" fill="#ffffff" />
          <ellipse cx={x} cy="68" rx="11" ry="8" fill="#e3f2fd" />
        </g>
      ))}
      <path d="M57 54v28M103 54v28" strokeWidth="3" />
    </>
  ),
  book: (
    <>
      <path d="M0 0h160v108H0z" fill="#e3f2fd" stroke="none" />
      {/* A calendar with one day marked, and the hotel. */}
      <rect x="16" y="24" width="66" height="64" rx="5" fill="#ffffff" />
      <path d="M16 40V29c0-3 2-5 5-5h56c3 0 5 2 5 5v11z" fill="#ef5350" />
      <path d="M32 18v12M66 18v12" strokeWidth="4" />
      <path
        d="M28 52h.1M42 52h.1M56 52h.1M70 52h.1M28 64h.1M42 64h.1M70 64h.1M28 76h.1M42 76h.1M56 76h.1"
        strokeWidth="5"
      />
      <circle cx="56" cy="64" r="8" fill="#fff59d" stroke="#d32f2f" />
      <path d="M52 64l3 3 6-6" stroke="#d32f2f" />
      <path d="M102 26h42v66h-42z" fill="#ffe0b2" />
      <path d="M110 34h8v8h-8zM128 34h8v8h-8zM110 50h8v8h-8zM128 50h8v8h-8z" fill="#81d4fa" />
      <path d="M116 92V70h14v22" fill="#bcaaa4" />
      <path d="M92 92h60" />
    </>
  ),
  contact: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      {/* A message from one phone to another. */}
      <rect x="16" y="30" width="32" height="56" rx="6" fill="#455a64" />
      <path d="M21 38h22v36H21z" fill="#b3e5fc" />
      <rect x="112" y="30" width="32" height="56" rx="6" fill="#455a64" />
      <path d="M117 38h22v36h-22z" fill="#c8e6c9" />
      <path d="M31 80h2M127 80h2" stroke="#ffffff" strokeWidth="3" />
      <path d="M60 30h40v26H60z" fill="#ffffff" />
      <path d="M60 30l20 15 20-15" />
      <path d="M58 70h42M92 63l9 7-9 7" />
    </>
  )
};

type Unit30PictureProps = {
  picture: Unit30Content['picture'];
};

/** A room and the things in it, then tidying up, setting out plates, booking, contacting. */
export function Unit30Picture({ picture }: Unit30PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Room />
        <Caption>{picture.roomCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.roomNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: {
              xs: 440,
              md: 760
            },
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
                  fontSize: '1.25rem',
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
