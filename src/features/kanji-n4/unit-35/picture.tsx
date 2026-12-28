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
import type { Unit35Content, Unit35Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type SignProps = {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Sign({ x, y, size = 22, fill = INK, children }: SignProps) {
  return (
    <text
      x={x}
      y={y}
      lang="ja"
      textAnchor="middle"
      fontSize={size}
      fill={fill}
      stroke="none"
      style={{ fontFamily: 'inherit' }}
    >
      {children}
    </text>
  );
}

/** A harbor with a ship on the left, a bridge to an island, a tree in front on the right. */
function Harbor() {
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
      <circle cx="60" cy="38" r="16" fill="#ffd54f" />
      <path
        d="M118 40c-14 0-14-16 0-16 3-13 24-13 27 0 14 0 14 16 0 16zM330 28c-10 0-10-12 0-12 3-10 19-10 21 0 11 0 11 12 0 12z"
        fill="#ffffff"
      />
      <path d="M0 128h480v134H0z" fill="#4fc3f7" />
      <path
        d="M190 176c6-4 11-4 17 0s11 4 17 0M262 196c6-4 11-4 17 0s11 4 17 0M210 222c6-4 11-4 17 0s11 4 17 0M314 160c6-4 11-4 17 0s11 4 17 0"
        stroke="#ffffff"
      />
      {/* The island. */}
      <path
        d="M232 140c14-26 40-24 52-46 10-20 30-26 42-4 8 14 18 12 26 22 8 8 14 16 18 28z"
        fill="#81c784"
      />
      <path d="M226 140h150c-8 10-142 10-150 0z" fill="#ffe0b2" />
      <path d="M340 128v-14h18v14zM338 114l11-9 11 9" fill="#ffffff" />
      <Sign x={306} y={130} size={26}>
        島
      </Sign>
      {/* The bridge from the town to the island. */}
      <path d="M96 118h150v10H96z" fill="#ef9a9a" />
      <path d="M100 118c30-46 112-46 142 0" strokeWidth="4" stroke="#c62828" />
      <path d="M124 118v-20M147 118V88M171 118V84M195 118V88M218 118v-20" stroke="#c62828" />
      <path d="M132 128v26M210 128v24" strokeWidth="6" />
      <rect x="156" y="50" width="30" height="28" rx="4" fill="#ffffff" />
      <Sign x={171} y={72}>
        橋
      </Sign>
      {/* The town and the quay. */}
      <path d="M0 124h104l26 138H0z" fill="#cfd8dc" />
      <path d="M8 84h40v40H8zM52 70h40v54H52z" fill="#ffe0b2" />
      <path d="M4 84l24-16 24 16zM48 70h48" fill="#90a4ae" />
      <path
        d="M20 124v-20h14v20M60 80h8v9h-8zM76 80h8v9h-8zM60 98h8v9h-8zM76 98h8v9h-8z"
        fill="#ffffff"
      />
      <rect x="28" y="150" width="46" height="40" rx="4" fill="#1565c0" />
      <Sign x={51} y={180} size={28} fill="#ffffff">
        港
      </Sign>
      <path d="M51 190v26" strokeWidth="4" />
      <path d="M108 200h16M112 226h16" strokeWidth="5" />
      {/* The ship. */}
      <path d="M150 206h108l-14 34h-84z" fill="#ffffff" />
      <path d="M154 218h99l-9 22h-84z" fill="#e53935" />
      <path d="M170 206v-22h62v22M182 184v-16h34v16" fill="#ffffff" />
      <path d="M192 168v-18h14v18z" fill="#ffb74d" />
      <path d="M180 195h.1M194 195h.1M208 195h.1M222 195h.1" strokeWidth="6" />
      <path d="M150 210l-24-6" />
      {/* The tree in front, with its leaves. */}
      <path d="M356 262c18-26 80-34 124-28v28z" fill="#aed581" />
      <path d="M428 242c6-34 2-60-2-80h14c-2 24 0 50 8 80z" fill="#a1887f" />
      <path
        d="M434 170c-46 6-52-34-24-42-10-28 28-42 40-22 26-8 40 24 22 40 12 22-18 34-38 24z"
        fill="#66bb6a"
      />
      <path
        d="M404 144c8-6 14-4 16 4-8 4-14 2-16-4zM440 120c8-6 14-4 16 4-8 4-14 2-16-4zM446 150c8-6 14-4 16 4-8 4-14 2-16-4z"
        fill="#c5e1a5"
      />
      <path d="M392 196c10-10 22-8 26 6-12 8-22 4-26-6zM392 196l26 6" fill="#66bb6a" />
      <rect x="350" y="180" width="34" height="32" rx="4" fill="#ffffff" />
      <Sign x={367} y={205} size={24}>
        葉
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit35Scene['id'], ReactNode> = {
  marry: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M36 108c0-28 8-38 24-38s22 10 22 38" fill="#455a64" />
      <path d="M53 71l7 12 7-12" fill="#ffffff" />
      <path d="M57 84l-5-3v7l5-3 6 3v-7z" fill="#e53935" />
      <circle cx="60" cy="48" r="19" fill="#ffffff" />
      <path d="M41 46c-1-26 39-26 38 0-8-1-14-4-18-9-4 6-11 9-20 9z" fill={INK} />
      <path d="M54 50v1M67 50v1M57 58c2 2 5 2 7 0" />
      <path d="M94 44c-14 20-12 44-14 64h52c-4-24 0-46-12-64z" fill="#ffffff" />
      <path d="M84 108c2-28 8-38 22-38s18 12 20 38" fill="#ffffff" />
      <circle cx="106" cy="50" r="18" fill="#ffffff" />
      <path d="M88 48c-1-26 37-26 36 0-8 0-14-5-18-11-4 6-10 11-18 11z" fill="#6d4c41" />
      <path d="M94 30c4-8 20-8 24 0" stroke="#f06292" strokeWidth="5" />
      <path d="M100 52v1M112 52v1M103 60c2 2 5 2 7 0" />
      <path d="M94 96l10-12 10 12z" fill="#a5d6a7" />
      <circle cx="98" cy="84" r="5" fill="#f06292" />
      <circle cx="108" cy="82" r="5" fill="#ffd54f" />
      <path d="M82 24c-10-8-8-16-3-16 2 0 3 2 3 4 0-2 1-4 3-4 5 0 7 8-3 16z" fill="#e53935" />
    </>
  ),
  change: (
    <>
      <path d="M0 0h160v108H0z" fill="#fffde7" stroke="none" />
      <path d="M0 94h160v14H0z" fill="#d7ccc8" />
      <path d="M36 94V62h8v32zM116 94V62h8v32z" fill="#a1887f" />
      <path
        d="M40 70c-28 4-34-20-18-26-4-20 20-26 26-14 18-4 24 14 12 24 6 12-8 20-20 16z"
        fill="#66bb6a"
      />
      <path
        d="M120 70c-28 4-34-20-18-26-4-20 20-26 26-14 18-4 24 14 12 24 6 12-8 20-20 16z"
        fill="#ef5350"
      />
      <path d="M68 82h22M82 74l9 8-9 8" strokeWidth="4" />
      <path
        d="M100 90c4-5 9-4 11 1-4 3-9 3-11-1zM130 88c4-5 9-4 11 1-4 3-9 3-11-1z"
        fill="#ef5350"
      />
    </>
  ),
  press: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8eaf6" stroke="none" />
      <rect x="20" y="14" width="66" height="80" rx="6" fill="#cfd8dc" />
      <circle cx="53" cy="54" r="22" fill="#ffffff" />
      <circle cx="53" cy="54" r="15" fill="#e53935" />
      <path d="M30 24h.1M76 24h.1M30 84h.1M76 84h.1" strokeWidth="4" />
      {/* A hand whose finger is on the button. */}
      <path
        d="M58 48h40c4-10 12-14 22-14h22v44h-26c-10 0-16-4-18-10h-4c-6 0-8-6-4-9H58c-7 0-7-11 0-11z"
        fill="#ffffff"
      />
      <path d="M98 48c4 0 6 2 6 6M94 68c6 0 8-2 9-4" />
      <path d="M140 30h20v52h-20z" fill="#81c784" />
      <path d="M36 32l-6-7M70 32l5-7M30 54h-7" stroke="#e53935" />
    </>
  )
};

type Unit35PictureProps = {
  picture: Unit35Content['picture'];
};

/** A harbor with a bridge to an island, then a wedding, a change of color and a button. */
export function Unit35Picture({ picture }: Unit35PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Harbor />
        <Caption>{picture.harborCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.harborNote]} />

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
                    xs: '1.125rem',
                    sm: '1.5rem'
                  },
                  lineHeight: 1.4,
                  whiteSpace: 'nowrap'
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
