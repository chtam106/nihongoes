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
import type { Unit48Content, Unit48Scene } from './content.ts';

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

type RestaurantProps = {
  sky: string;
  /** The plate hanging on the door. */
  sign: string;
  signColor: string;
  windowColor: string;
  /** What is going on around the restaurant. */
  children: ReactNode;
};

/** The front of a small restaurant: a wall, a window, a sliding door with its plate. */
function Restaurant({ sky, sign, signColor, windowColor, children }: RestaurantProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 320 230"
      sx={{
        ...SVG_SX,
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <g>
        <path d="M0 0h320v230H0z" fill={sky} stroke="none" />
        <path d="M0 196h320v34H0z" fill="#cfd8dc" />
        <path d="M60 52h200v144H60z" fill="#ffe0b2" />
        <path d="M46 52l18-32h192l18 32z" fill="#8d6e63" />
        <path d="M76 84h56v52H76z" fill={windowColor} />
        <path d="M104 84v52M76 110h56" />
        <path d="M146 74h98v122h-98z" fill="#fff8e1" />
        <path d="M195 74v122" />
        <path d="M176 82l19-8 19 8" />
        <rect x="152" y="82" width="86" height="36" rx="4" fill={signColor} />
        <Sign x={195} y={108} size={24}>
          {sign}
        </Sign>
        {children}
      </g>
    </Box>
  );
}

type PersonProps = {
  x: number;
  y: number;
  color: string;
  /** Arms and what they hold, drawn over the body. */
  children?: ReactNode;
};

/** A standing person, 84 high, drawn from the middle of the head. */
function Person({ x, y, color, children }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-7 46v28M7 46v28" strokeWidth="6" />
      <path d="M-15 50c0-24 3-35 15-35s15 11 15 35z" fill={color} />
      <circle r="14" fill="#ffffff" />
      <path d="M-14-1c1-18 27-18 28 0-8-1-12-3-15-6-3 4-7 6-13 6z" fill={INK} />
      <path d="M-5 3v1M5 3v1M-3 8c2 2 4 2 6 0" />
      {children}
    </g>
  );
}

const SCENES: Record<Unit48Scene['id'], ReactNode> = {
  milk: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 88h160v20H0z" fill="#d7ccc8" />
      <path d="M30 36l10-18h32l10 18z" fill="#90caf9" />
      <path d="M40 18v-8h32v8z" fill="#ffffff" />
      <path d="M30 36h52v62H30z" fill="#ffffff" />
      <path d="M30 80h52v18H30z" fill="#90caf9" />
      <Sign x={56} y={66} size={21}>
        牛乳
      </Sign>
      <path d="M102 52h32l-4 46h-24z" fill="#e1f5fe" />
      <path d="M103 64h30l-3 34h-24z" fill="#ffffff" />
    </>
  ),
  judo: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 84h160v24H0z" fill="#c5e1a5" />
      {/* Two fighters holding each other's sleeves. */}
      <path d="M44 62L30 96M58 62l6 34" stroke={INK} strokeWidth="15" />
      <path d="M44 62L30 96M58 62l6 34" stroke="#ffffff" strokeWidth="11" />
      <path d="M116 62l14 34M102 62l-6 34" stroke={INK} strokeWidth="15" />
      <path d="M116 62l14 34M102 62l-6 34" stroke="#90caf9" strokeWidth="11" />
      <path d="M38 66c-2-18 2-28 14-28s16 10 14 28z" fill="#ffffff" />
      <path d="M122 66c2-18-2-28-14-28s-16 10-14 28z" fill="#90caf9" />
      <path d="M58 46l34-2M102 54l-34 2" stroke={INK} strokeWidth="13" />
      <path d="M58 46l34-2" stroke="#ffffff" strokeWidth="9" />
      <path d="M102 54l-34 2" stroke="#90caf9" strokeWidth="9" />
      <path d="M38 65h28M94 65h28" strokeWidth="6" />
      <circle cx="54" cy="24" r="13" fill="#ffffff" />
      <circle cx="106" cy="24" r="13" fill="#ffffff" />
      <path
        d="M41 23c0-18 26-18 26-3-8 0-12-1-15-3-3 4-7 6-11 6zM119 23c0-18-26-18-26-3 8 0 12-1 15-3 3 4 7 6 11 6z"
        fill={INK}
      />
      <path d="M61 26v1M99 26v1" />
    </>
  ),
  busy: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <circle cx="28" cy="24" r="15" fill="#ffffff" />
      <path d="M28 24V14M28 24l7 4" />
      <path d="M58 88c0-24 6-32 22-32s22 8 22 32z" fill="#64b5f6" />
      <circle cx="80" cy="40" r="17" fill="#ffffff" />
      <path d="M63 39c1-22 33-22 34 0-9-1-15-3-19-7-4 5-9 7-15 7z" fill={INK} />
      <path d="M72 43l5 1M88 43l-5 1M76 51c3-2 5-2 8 0" />
      <path d="M103 26c-3 5-3 8 0 8s3-3 0-8z" fill="#4fc3f7" />
      <path d="M8 86h144v22H8z" fill="#bcaaa4" />
      <path d="M14 80h36v6H14zM17 73h34v7H17zM13 66h36v7H13zM18 59h32v7H18z" fill="#ffffff" />
      <path
        d="M112 80h34v6h-34zM109 73h35v7h-35zM113 66h34v7h-34zM111 59h32v7h-32zM115 52h31v7h-31z"
        fill="#ffffff"
      />
      <path d="M66 78h28v8H66z" fill="#fff59d" />
    </>
  )
};

type Unit48PictureProps = {
  picture: Unit48Content['picture'];
};

/** A restaurant getting ready and then open, and under it milk, judo and a busy person. */
export function Unit48Picture({ picture }: Unit48PictureProps) {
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
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          <Restaurant sky="#fff3e0" sign="準備中" signColor="#ffffff" windowColor="#90a4ae">
            {/* Someone carrying in a box of vegetables. */}
            <Person x={34} y={124} color="#81c784">
              <path d="M6 42h34v20H6z" fill="#d7a77a" />
              <path d="M10 42c0-10 10-10 10 0M22 42c0-12 12-10 12 0" fill="#66bb6a" />
              <path d="M-8 28l16 22" strokeWidth="6" />
            </Person>
            <path d="M270 178h36v22h-36zM274 158h28v20h-28z" fill="#d7a77a" />
          </Restaurant>
          <Restaurant sky="#e3f2fd" sign="営業中" signColor="#fff59d" windowColor="#fff59d">
            <Person x={284} y={126} color="#f48fb1">
              <path d="M-10 28l-16-6" strokeWidth="6" />
            </Person>
            <Person x={32} y={126} color="#64b5f6">
              <path d="M10 28l16-6" strokeWidth="6" />
            </Person>
          </Restaurant>
        </Box>
        <Caption>{picture.shopCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.shopNote]} />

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
