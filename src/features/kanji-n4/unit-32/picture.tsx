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
import type { Unit32Content, Unit32Scene } from './content.ts';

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

type StarProps = {
  x: number;
  y: number;
  size?: number;
};

/** A five-pointed star around its center. */
function Star({ x, y, size = 1 }: StarProps) {
  return (
    <path
      d="M0-9l2.6 5.6 6 .8-4.4 4.2 1.1 6.1L0 3.8l-5.3 2.9 1.1-6.1-4.4-4.2 6-.8z"
      transform={`translate(${x} ${y}) scale(${size})`}
      fill="#fff176"
      stroke="none"
    />
  );
}

type HouseProps = {
  x: number;
  y: number;
  wall: string;
};

/** A house with snow on its roof and light in its window. */
function House({ x, y, wall }: HouseProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M8 30h64v40H8z" fill={wall} />
      <path
        d="M0 32L40 2l40 30c-6 6-12 6-16 0-5 6-12 6-16 0-5 6-12 6-16 0-5 6-12 6-16 0-4 6-10 6-16 0z"
        fill="#ffffff"
      />
      <path d="M18 44h18v14H18z" fill="#ffe082" />
      <path d="M27 44v14M18 51h18" />
      <path d="M48 46h14v24H48z" fill="#8d6e63" />
    </g>
  );
}

/** A winter night: the sky, the moon, the stars and snow on everything below. */
function WinterNight() {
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
      <path d="M0 0h480v280H0z" fill="#283593" stroke="none" />
      <path d="M398 24a34 34 0 1 0 26 52 28 28 0 1 1-26-52z" fill="#ffecb3" stroke="none" />
      <Star x={52} y={36} size={1.4} />
      <Star x={118} y={74} />
      <Star x={172} y={28} size={1.2} />
      <Star x={300} y={40} size={1.4} />
      <Star x={332} y={88} />
      <Star x={452} y={104} size={1.1} />
      <Star x={28} y={98} size={0.9} />

      {/* Mountains with snow on top. */}
      <path d="M-20 200L98 96l74 66 58-44 100 82z" fill="#7986cb" />
      <path d="M98 96l40 36-14-2-10 12-16-12-14 12-10-10-12 2z" fill="#ffffff" />
      <path d="M230 118l34 28-13-1-9 10-12-9-12 8-10-8-12 1z" fill="#ffffff" />
      <path d="M0 196c90-20 170-14 250-2s160 8 230-8v94H0z" fill="#ffffff" />
      <House x={268} y={150} wall="#ef9a9a" />
      <House x={372} y={162} wall="#ffcc80" />

      {/* Trees under the snow, and a snowman. */}
      <path d="M60 250v-12M36 238l24-26 24 26zM42 218l18-22 18 22z" fill="#66bb6a" />
      <path d="M50 207l10-13 10 13c-4 4-7 0-10 3-4-3-7 1-10-3z" fill="#ffffff" />
      <circle cx="146" cy="238" r="20" fill="#ffffff" />
      <circle cx="146" cy="206" r="14" fill="#ffffff" />
      <path d="M146 207l11 3-11 3z" fill="#ff9800" strokeWidth="1" />
      <path d="M134 196h24M138 196v-12h16v12" fill="#ef5350" />
      <path d="M141 204v1M151 204v1M146 230v.1M146 240v.1" strokeWidth="3" />
      <path
        d="M20 140h.1M80 120h.1M150 110h.1M206 80h.1M250 100h.1M290 130h.1M356 142h.1M430 138h.1M464 160h.1M14 60h.1M90 14h.1M226 48h.1M348 20h.1M466 36h.1M196 150h.1"
        stroke="#ffffff"
        strokeWidth="6"
      />

      <Label x={234} y={22}>
        空
      </Label>
      <Label x={378} y={108}>
        月
      </Label>
      <Label x={82} y={50}>
        星
      </Label>
      <Label x={226} y={236}>
        雪
      </Label>
    </Box>
  );
}

const SCENES: Record<Unit32Scene['id'], ReactNode> = {
  play: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#c5e1a5" />
      {/* Two children throwing a ball. */}
      <path d="M32 96V82M44 96V82M116 96V82M128 96V82" strokeWidth="5" />
      <path d="M24 84c0-20 4-28 14-28s14 8 14 28z" fill="#ffb74d" />
      <path d="M108 84c0-20 4-28 14-28s14 8 14 28z" fill="#ba68c8" />
      <path d="M48 62l14-16M112 62L98 46" strokeWidth="4" />
      <circle cx="38" cy="42" r="15" fill="#ffffff" />
      <path d="M23 40c-1-22 31-22 30 0-8-1-12-3-15-6-3 4-8 6-15 6z" fill={INK} />
      <path d="M33 44v1M43 44v1M34 49c3 3 5 3 8 0" />
      <circle cx="122" cy="42" r="15" fill="#ffffff" />
      <path d="M107 48c-6-34 36-34 30 0 0-6-3-10-7-14-6 5-14 6-19 6-2 2-4 5-4 8z" fill="#6d4c41" />
      <path d="M117 44v1M127 44v1M118 49c3 3 5 3 8 0" />
      <circle cx="80" cy="24" r="10" fill="#ef5350" />
      <path d="M71 21c6 4 12 4 18 0M62 40c3-6 6-9 9-10M98 40c-3-6-6-9-9-10" />
    </>
  ),
  practice: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      {/* Writing the same character again and again. */}
      <path d="M26 14h92v82H26z" fill="#ffffff" />
      <path d="M57 14v82M87 14v82M26 41h92M26 69h92" stroke="#b0bec5" />
      <text
        lang="ja"
        fontSize="21"
        fill={INK}
        stroke="none"
        textAnchor="middle"
        style={{ fontFamily: 'inherit' }}
      >
        <tspan x="41" y="35">
          星
        </tspan>
        <tspan x="72" y="35">
          星
        </tspan>
        <tspan x="103" y="35">
          星
        </tspan>
        <tspan x="41" y="62">
          星
        </tspan>
        <tspan x="72" y="62">
          星
        </tspan>
      </text>
      <g transform="translate(97 63) rotate(38)">
        <path d="M-5-12h10v-38H-5z" fill="#ffca28" />
        <path d="M-5-12L0 0l5-12z" fill="#ffffff" />
        <path d="M-5-50h10v8H-5z" fill="#f48fb1" />
      </g>
    </>
  ),
  win: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M50 62h60v46H50z" fill="#42a5f5" transform="translate(0 8)" />
      <path d="M54 78L34 44M106 78l20-34" strokeWidth="11" />
      <path d="M54 78L34 44M106 78l20-34" strokeWidth="7" stroke="#42a5f5" />
      <circle cx="32" cy="40" r="6" fill="#ffffff" />
      <circle cx="80" cy="50" r="22" fill="#ffffff" />
      <path d="M57 48c-3-32 49-32 46 0-9-2-17-7-23-13-5 7-13 12-23 13z" fill={INK} />
      <path d="M70 50c2-3 5-3 7 0M84 50c2-3 5-3 7 0" />
      <path d="M73 58c3 8 11 8 14 0z" fill="#ef5350" />
      {/* The cup. */}
      <path d="M116 8h22v12c0 16-22 16-22 0z" fill="#ffd54f" />
      <path d="M116 11h-7c0 9 3 11 8 12M138 11h7c0 9-3 11-8 12M127 32v6M119 40h16" />
      <path d="M18 16l5 7M54 8l2 8M96 8l-2 8M150 56l-7 3" stroke="#ef6c00" />
    </>
  ),
  chill: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      {/* Bottles in a bucket of ice. */}
      <g transform="rotate(-10 66 44)">
        <path d="M58 66V36c0-6 4-8 4-14V10h8v12c0 6 4 8 4 14v30z" fill="#81c784" />
        <path d="M58 44h16v12H58z" fill="#ffffff" />
      </g>
      <g transform="rotate(10 94 44)">
        <path d="M86 66V36c0-6 4-8 4-14V10h8v12c0 6 4 8 4 14v30z" fill="#ffb74d" />
        <path d="M86 44h16v12H86z" fill="#ffffff" />
      </g>
      <path
        d="M46 62l10-10 12 8-6 10zM72 64l8-12 12 6-4 12zM96 62l12-8 8 10-10 8z"
        fill="#ffffff"
      />
      <path d="M40 64h80l-10 38H50z" fill="#90a4ae" />
      <path d="M46 78h68" stroke="#ffffff" />
      <path
        d="M22 26v16M15 30l14 8M29 30l-14 8M138 40v16M131 44l14 8M145 44l-14 8"
        stroke="#0288d1"
      />
    </>
  )
};

type Unit32PictureProps = {
  picture: Unit32Content['picture'];
};

/** A winter night, then playing, practicing, winning, chilling. */
export function Unit32Picture({ picture }: Unit32PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <WinterNight />
        <Caption>{picture.skyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.skyNote]} />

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
