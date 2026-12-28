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
import type { Unit40Content, Unit40Scene } from './content.ts';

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

type GuestProps = {
  x: number;
  shirt: string;
  /** Long hair on both sides of the face. */
  longHair?: boolean;
};

/** Someone sitting behind the table with a glass raised. */
function Guest({ x, shirt, longHair = false }: GuestProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      {longHair && <path d="M-21 118c-2-34 44-34 42 0v26h-42z" fill="#4e342e" />}
      <path d="M-30 186c0-28 8-40 30-40s30 12 30 40z" fill={shirt} />
      <circle cy="120" r="21" fill="#ffffff" />
      <path
        d="M-22 118c-2-30 46-30 44 0-6-1-9-4-12-8-8 4-22 4-28 0-1 4-2 7-4 8z"
        fill={longHair ? '#4e342e' : INK}
      />
      <path d="M-8 121v1M8 121v1M-6 130c4 4 8 4 12 0" />
      <path d="M26 172l10-22" strokeWidth="6" />
      <path d="M29 126h15v22H29z" fill="#ffca28" />
      <path d="M27 128c0-8 6-8 9-5 4-3 11-1 10 5z" fill="#ffffff" />
    </g>
  );
}

type BottleProps = {
  x: number;
};

function Bottle({ x }: BottleProps) {
  return (
    <g transform={`translate(${x} 156)`}>
      <path d="M4 0h8v12c5 3 6 6 6 12v20H-2V24c0-6 1-9 6-12z" fill="#8d6e63" />
      <path d="M-2 26h20v12H-2z" fill="#fff9c4" />
    </g>
  );
}

/** Four people at a low table with beer under a banner, their shoes on the floor in front. */
function Party() {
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
      <path d="M0 0h480v280H0z" fill="#fff3e0" stroke="none" />
      {/* Paper screens on both sides. */}
      <path d="M16 20h84v120H16zM380 20h84v120h-84z" fill="#ffffff" />
      <path d="M44 20v120M72 20v120M16 60h84M16 100h84M408 20v120M436 20v120M380 60h84M380 100h84" />
      <path d="M124 18h232v52H124z" fill="#ef9a9a" />
      <path d="M132 26h216v36H132z" fill="#ffffff" />
      <Sign x={240} y={54} size={28}>
        忘年会
      </Sign>
      <Guest x={78} shirt="#81c784" />
      <Guest x={182} shirt="#f48fb1" longHair />
      <Guest x={286} shirt="#64b5f6" />
      <Guest x={390} shirt="#ce93d8" longHair />
      {/* The table with bottles and food. */}
      <path d="M22 198h436v14H22z" fill="#bcaaa4" />
      <path d="M44 212h14v20H44zM422 212h14v20h-14z" fill="#a1887f" />
      <Bottle x={122} />
      <Bottle x={226} />
      <Bottle x={330} />
      <path
        d="M44 190h56l-8 9H52zM156 190h50l-7 9h-36zM264 190h50l-7 9h-36zM366 190h56l-8 9h-40z"
        fill="#ffffff"
      />
      <path
        d="M56 190c2-12 30-12 32 0zM166 190c2-10 26-10 28 0zM274 190c2-10 26-10 28 0zM378 190c2-12 30-12 32 0z"
        fill="#ffab91"
      />
      {/* The step and the shoes below it. */}
      <path d="M0 232h480v10H0z" fill="#d7a77a" />
      <path d="M0 242h480v38H0z" fill="#cfd8dc" />
      {[96, 200, 304, 408].map((x, index) => (
        <path
          key={x}
          d={`M${x - 24} 254h9l4 6c6 1 9 3 9 8h-22zM${x + 4} 254h9l4 6c6 1 9 3 9 8h-22z`}
          fill={index % 2 === 0 ? '#5d4037' : '#ef5350'}
        />
      ))}
      <Sign x={36} y={270} size={24}>
        靴
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit40Scene['id'], ReactNode> = {
  shoes: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 84h160v24H0z" fill="#d7ccc8" />
      <path d="M36 28h30l8 26c18 4 42 6 46 24v10H34c-2-20-2-40 2-60z" fill="#8d6e63" />
      <path d="M34 80h86v10H34z" fill="#ffffff" />
      <path d="M36 28h30l2 8H35z" fill="#bcaaa4" />
      <path d="M70 42l-9 5M73 50l-9 6M81 56l-7 8M91 59l-5 9" stroke="#ffffff" strokeWidth="3" />
    </>
  ),
  present: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      {/* A chart on the board and a speaker with a microphone. */}
      <path d="M72 12h78v56H72z" fill="#ffffff" />
      <path d="M84 60V48h10v12zM102 60V38h10v22zM120 60V26h10v34z" fill="#ffb74d" />
      <path d="M80 60h62" />
      <path d="M12 108c0-20 8-30 26-30s26 10 26 30" fill="#7986cb" />
      <circle cx="38" cy="54" r="21" fill="#ffffff" />
      <path d="M16 51c-2-28 46-28 44 0-5-1-7-4-8-8-9 3-20 3-29 0-1 4-3 7-7 8z" fill={INK} />
      <path d="M31 55v1M46 55v1" strokeWidth="3" />
      <ellipse cx="39" cy="65" rx="5" ry="4" fill="#ef5350" />
      <path d="M58 98l24-30" strokeWidth="6" />
      <path d="M82 68l14-14" />
    </>
  ),
  count: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      {/* Apples in a row, a number under each one that is counted. */}
      <path d="M0 74h160v34H0z" fill="#d7a77a" />
      <path
        d="M28 40c-16-8-22 8-18 18 3 8 10 12 18 8 8 4 15 0 18-8 4-10-2-26-18-18zM80 40c-16-8-22 8-18 18 3 8 10 12 18 8 8 4 15 0 18-8 4-10-2-26-18-18zM132 40c-16-8-22 8-18 18 3 8 10 12 18 8 8 4 15 0 18-8 4-10-2-26-18-18z"
        fill="#ef5350"
      />
      <path d="M28 40c0-6 2-9 6-11M80 40c0-6 2-9 6-11M132 40c0-6 2-9 6-11" />
      <text x="28" y="97" fill={INK} stroke="none" fontSize="20" textAnchor="middle">
        1
      </text>
      <text x="80" y="97" fill={INK} stroke="none" fontSize="20" textAnchor="middle">
        2
      </text>
      <text x="132" y="97" fill={INK} stroke="none" fontSize="20" textAnchor="middle">
        3
      </text>
      <path
        d="M28 20c14-14 36-14 48-2M80 20c14-14 36-14 48-2M76 8v11H65M128 8v11h-11"
        stroke="#0277bd"
      />
    </>
  ),
  left: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M0 78h160v30H0z" fill="#d7a77a" />
      {/* A pizza with slices missing, and a glass still half full. */}
      <ellipse cx="66" cy="72" rx="58" ry="22" fill="#ffffff" />
      <path d="M66 68L30 58c10-12 62-14 76 2 6 12-14 24-40 25z" fill="#ffca28" />
      <path d="M30 58c10-12 62-14 76 2 6 12-14 24-40 25" stroke="#8d6e63" strokeWidth="5" />
      <circle cx="68" cy="58" r="4" fill="#ef5350" />
      <circle cx="88" cy="64" r="4" fill="#ef5350" />
      <circle cx="76" cy="75" r="4" fill="#ef5350" />
      <path d="M126 42h24l-3 48h-18z" fill="#ffffff" />
      <path d="M127 64h22l-2 26h-18z" fill="#ffb74d" />
    </>
  )
};

type Unit40PictureProps = {
  picture: Unit40Content['picture'];
};

/** A year-end party in a Japanese-style room, then shoes, a presentation, counting and leftovers. */
export function Unit40Picture({ picture }: Unit40PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Party />
        <Caption>{picture.partyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.partyNote]} />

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
