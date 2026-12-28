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
import type { Unit24Content, Unit24Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type WritingProps = {
  x: number;
  y: number;
  size?: number;
  color?: string;
  children: string;
};

/** Writing on the drawing, centered on `x`. */
function Writing({ x, y, size = 18, color = INK, children }: WritingProps) {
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

/** A test sheet on a desk: the exam, a question, an answer. */
function ExamSheet() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 360 230"
      sx={{
        ...SVG_SX,
        maxWidth: 520,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h360v230H0z" fill="#d7ccc8" stroke="none" />
      <path d="M0 76h360M0 154h360" stroke="#bcaaa4" />
      <path d="M52 14h226v202H52z" fill="#ffffff" />
      <Writing x={165} y={46} size={26}>
        試験
      </Writing>
      <path d="M66 58h198" />
      {/* The question: two apples and one more. */}
      <path d="M66 70h54v28H66z" fill="#bbdefb" />
      <Writing x={93} y={91}>
        問題
      </Writing>
      <g fill="#ef5350">
        <circle cx="108" cy="122" r="13" />
        <circle cx="142" cy="122" r="13" />
        <circle cx="204" cy="122" r="13" />
      </g>
      <path
        d="M108 109c0-4 2-6 5-7M142 109c0-4 2-6 5-7M204 109c0-4 2-6 5-7"
        stroke="#558b2f"
        strokeWidth="3"
      />
      <Writing x={173} y={130} size={24}>
        ＋
      </Writing>
      <Writing x={240} y={130} size={24}>
        ＝
      </Writing>
      <path d="M66 154h54v28H66z" fill="#c8e6c9" />
      <Writing x={93} y={175}>
        答え
      </Writing>
      <path d="M134 154h56v46h-56z" fill="#ffffff" />
      <Writing x={162} y={187} size={30} color="#1565c0">
        ３
      </Writing>
      {/* The red circle a teacher in Japan draws around a right answer. */}
      <path
        d="M176 146c-26-8-54 8-52 32 2 22 34 32 56 20 20-12 18-42-10-52"
        stroke="#e53935"
        strokeWidth="3"
      />
      <path d="M296 40h14v126l-7 18-7-18z" fill="#ffd54f" />
      <path d="M296 40V28h14v12z" fill="#f48fb1" />
      <path d="M296 166h14l-7 18z" fill="#ffe0b2" />
      <path d="M322 96h26v44h-26z" fill="#ffffff" />
      <path d="M322 96h26v18h-26z" fill="#64b5f6" />
    </Box>
  );
}

const SCENES: Record<Unit24Scene['id'], ReactNode> = {
  ear: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M62 56C48 34 48 6 60 6s16 24 14 46z" fill="#ffffff" />
      <path d="M98 56c14-22 14-50 2-50S84 30 86 52z" fill="#ffffff" />
      <path
        d="M62 44c-6-14-6-28-2-30 5 0 7 14 6 28zM98 44c6-14 6-28 2-30-5 0-7 14-6 28z"
        fill="#f48fb1"
        stroke="none"
      />
      <path d="M80 48c-22 0-34 14-34 30s14 24 34 24 34-8 34-24-12-30-34-30z" fill="#ffffff" />
      <path d="M67 72v.1M93 72v.1" strokeWidth="6" />
      <path d="M76 80h8l-4 5z" fill="#f48fb1" />
      <path d="M80 85v4M80 89q-5 5-9 1M80 89q5 5 9 1" />
      <path d="M56 82l-18-4M56 87l-18 3M104 82l18-4M104 87l18 3" strokeWidth="1.5" />
    </>
  ),
  errand: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      {/* A calendar with one day circled. */}
      <path d="M34 18h92v80H34z" fill="#ffffff" />
      <path d="M34 18h92v18H34z" fill="#ef9a9a" />
      <path d="M52 10v14M108 10v14" strokeWidth="4" />
      <path d="M34 56h92M34 77h92M57 36v62M80 36v62M103 36v62" stroke="#b0bec5" />
      <path d="M34 18h92v80H34z" />
      <circle cx="91.5" cy="66.5" r="13" stroke="#e53935" strokeWidth="3.5" />
      <path d="M86 66l4 5 8-9" stroke="#e53935" strokeWidth="3" />
    </>
  ),
  start: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 74h160v34H0z" fill="#ffccbc" stroke="none" />
      <path d="M0 74h160" />
      <path d="M96 74L82 108" stroke="#ffffff" strokeWidth="6" />
      {/* A runner on the line, and the starter with a flag. */}
      <path d="M52 62L34 78l-14-2M52 62l16 14-4 18" strokeWidth="9" />
      <path d="M52 62L34 78l-14-2M52 62l16 14-4 18" stroke="#ffe0b2" strokeWidth="5" />
      <path d="M46 64l16-26 10 5-9 25z" fill="#64b5f6" />
      <path d="M66 44l14 12 10-7M62 44L46 46l-6 10" strokeWidth="8" />
      <path d="M66 44l14 12 10-7M62 44L46 46l-6 10" stroke="#ffe0b2" strokeWidth="4" />
      <circle cx="74" cy="28" r="10" fill="#ffe0b2" />
      <path d="M64 27c0-15 20-14 20-3-7 1-12 0-14-2-1 3-3 5-6 5z" fill="#6d4c41" />
      <path d="M79 28v.1" strokeWidth="3" />
      <path d="M126 92V70M138 92V70" strokeWidth="6" />
      <path d="M120 74V52c0-10 24-10 24 0v22z" fill="#a5d6a7" />
      <path d="M124 50L116 16" strokeWidth="3" />
      <path d="M116 16l-24 4 5 16 23-4z" fill="#ef5350" />
      <circle cx="132" cy="34" r="10" fill="#ffe0b2" />
      <path d="M122 32c1-13 20-13 20 0z" fill="#ffffff" />
      <path d="M128 36v.1" strokeWidth="3" />
    </>
  ),
  collect: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      {/* An open stamp album. */}
      <path
        d="M80 22C64 12 34 12 14 18v74c20-6 50-6 66 4 16-10 46-10 66-4V18c-20-6-50-6-66 4z"
        fill="#fffde7"
      />
      <path d="M80 22v74" />
      <g strokeDasharray="2.5 2.5">
        <path d="M24 26h20v24H24z" fill="#bbdefb" />
        <path d="M51 27h20v24H51z" fill="#f8bbd0" />
        <path d="M24 59h20v24H24z" fill="#c8e6c9" />
        <path d="M51 60h20v24H51z" fill="#ffe0b2" />
        <path d="M89 27h20v24H89z" fill="#fff59d" />
        <path d="M116 26h20v24h-20z" fill="#c8e6c9" />
        <path d="M89 60h20v24H89z" fill="#bbdefb" />
      </g>
      <path d="M27 45l7-11 7 11z" fill="#90a4ae" />
      <circle cx="61" cy="39" r="5" fill="#ef5350" />
      <path d="M34 79V66M29 71l5-5 5 5" />
      <path d="M56 72c3-6 8-6 10 0-2 6-7 6-10 0z" fill="#64b5f6" />
      <circle cx="99" cy="39" r="5" fill="#ffb74d" />
      <path d="M121 40h10M126 34v12" />
      <path d="M93 74q6-8 12 0" />
    </>
  ),
  research: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#bcaaa4" />
      {/* A microscope, and two flasks. */}
      <path d="M34 92v-6c0-4 3-6 7-6h40c4 0 7 2 7 6v6z" fill="#78909c" />
      <path d="M74 80c18-12 18-40-2-50" strokeWidth="12" />
      <path d="M74 80c18-12 18-40-2-50" stroke="#90a4ae" strokeWidth="8" />
      <path d="M36 66h36v7H36z" fill="#78909c" />
      <path d="M46 62h18" stroke="#26c6da" strokeWidth="4" />
      <path d="M44 14l16-7 21 42-16 8z" fill="#ffffff" />
      <path d="M41 9l16-7 4 8-16 8z" fill="#546e7a" />
      <path d="M108 40h14v18l14 26c2 5 0 8-4 8h-34c-4 0-6-3-4-8l14-26z" fill="#ffffff" />
      <path d="M101 72h28l7 13c2 4 0 7-4 7h-34c-4 0-6-3-4-7z" fill="#ce93d8" />
      <path d="M105 40h20" strokeWidth="4" />
      <path d="M112 82v.1M121 78v.1" stroke="#ffffff" strokeWidth="5" />
    </>
  ),
  count: (
    <>
      <path d="M0 0h160v108H0z" fill="#f1f8e9" stroke="none" />
      <path d="M0 58h160v50H0z" fill="#cfd8dc" stroke="none" />
      <path d="M6 100V50M80 100V50M154 100V50" stroke="#ffffff" strokeWidth="4" />
      {/* Two cars seen from the front, side by side. */}
      <g>
        <path d="M16 90v10h11V90zM59 90v10h11V90z" fill="#455a64" />
        <path d="M22 60l7-21h28l7 21z" fill="#e1f5fe" />
        <path d="M14 66c0-5 3-7 8-7h42c5 0 8 2 8 7v25H14z" fill="#ef5350" />
        <circle cx="24" cy="73" r="5" fill="#fff59d" />
        <circle cx="62" cy="73" r="5" fill="#fff59d" />
        <path d="M34 82h18M34 75h18" />
      </g>
      <g transform="translate(74 0)">
        <path d="M16 90v10h11V90zM59 90v10h11V90z" fill="#455a64" />
        <path d="M22 60l7-21h28l7 21z" fill="#e1f5fe" />
        <path d="M14 66c0-5 3-7 8-7h42c5 0 8 2 8 7v25H14z" fill="#64b5f6" />
        <circle cx="24" cy="73" r="5" fill="#fff59d" />
        <circle cx="62" cy="73" r="5" fill="#fff59d" />
        <path d="M34 82h18M34 75h18" />
      </g>
    </>
  )
};

type Unit24PictureProps = {
  picture: Unit24Content['picture'];
};

/** The opening of Unit 24: a test sheet, then six words. */
export function Unit24Picture({ picture }: Unit24PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box>
        <Box component="figure" sx={FIGURE_SX}>
          <ExamSheet />
          <Caption>{picture.examCaption}</Caption>
        </Box>
        <SheetNote lines={[picture.examNote]} />
      </Box>
      <Box component="figure" sx={FIGURE_SX}>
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
    </Box>
  );
}
