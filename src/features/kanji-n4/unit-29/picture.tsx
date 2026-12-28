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
import type { Unit29Content, Unit29Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type TagProps = {
  x: number;
  number: string;
};

/** The number tied to a thing on the shelf. */
function Tag({ x, number }: TagProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 0h30v18H0z" fill="#fff59d" />
      <text x="15" y="14" textAnchor="middle" fontSize="13" fill={INK} stroke="none">
        {number}
      </text>
    </g>
  );
}

/** Things left on the train, each with its number, behind the counter of a station. */
function Counter() {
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
      <path d="M0 0h480v270H0z" fill="#e3f2fd" stroke="none" />
      <rect x="150" y="10" width="180" height="42" rx="6" fill="#1e88e5" />
      <text
        x="240"
        y="40"
        lang="ja"
        textAnchor="middle"
        fontSize="28"
        fill="#ffffff"
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        忘れ物
      </text>

      {/* The shelves: an umbrella, a hat, a paper bag. */}
      <path d="M22 66h176v124H22z" fill="#ffffff" />
      <path d="M22 134h176v8H22z" fill="#d7a77a" />
      <path
        d="M50 78c-16 3-24 14-26 26 8-6 14-6 20 0 6-6 12-6 18 0 5-5 9-5 14-2-2-12-10-22-26-24z"
        transform="translate(6 4)"
        fill="#ef5350"
      />
      <path d="M56 84v38c0 8 11 8 11 0" />
      <path d="M112 122c0-26 40-26 40 0z" fill="#ffca28" />
      <path d="M100 122h64c0 6-5 8-10 8h-44c-5 0-10-2-10-8z" fill="#ffb300" />
      <path d="M50 156h44v34H50z" fill="#d7b98e" />
      <path d="M60 156c0-11 9-11 9 0M76 156c0-11 9-11 9 0" />
      <path d="M126 164h52v26h-52z" fill="#8d6e63" />
      <path d="M142 164v-7h20v7M126 175h52" />
      <g transform="translate(0 112)">
        <Tag x={28} number="1" />
        <Tag x={166} number="2" />
      </g>
      <g transform="translate(0 168)">
        <Tag x={57} number="3" />
        <Tag x={137} number="4" />
      </g>

      {/* The station employee behind the counter. */}
      <path d="M228 200c0-34 12-48 36-48s36 14 36 48z" fill="#3949ab" />
      <path d="M254 152l10 12 10-12" fill="#ffffff" />
      <path d="M264 164v26" stroke="#ffd54f" />
      <circle cx="264" cy="122" r="26" fill="#ffffff" />
      <path d="M237 112c-2-30 56-30 54 0z" fill="#283593" />
      <path d="M234 112h60c-4 8-56 8-60 0z" fill="#1a237e" />
      <circle cx="264" cy="100" r="4" fill="#ffd54f" />
      <path d="M254 124v2M274 124v2M257 135c4 4 10 4 14 0" />

      {/* The passenger. */}
      <path d="M358 270v-52c0-32 12-46 36-46s36 14 36 46v52z" fill="#f48fb1" />
      <path d="M366 150c-8-52 64-52 56 0 2 14-2 20-6 24h-44c-4-4-8-10-6-24z" fill="#5d4037" />
      <circle cx="392" cy="144" r="24" fill="#ffffff" />
      <path d="M368 140c8-2 20-8 24-18 6 10 14 16 24 18-2-34-46-34-48 0z" fill="#5d4037" />
      <path d="M380 146v2M396 146v2M382 160c4-4 9-4 13 0" />

      <path d="M0 200h344v14H0z" fill="#bcaaa4" />
      <path d="M8 214h328v56H8z" fill="#efebe9" />
      <path d="M362 210l-34-14" strokeWidth="9" stroke="#f48fb1" />
      <circle cx="328" cy="196" r="6" fill="#ffffff" />
    </Box>
  );
}

const SCENES: Record<Unit29Scene['id'], ReactNode> = {
  drop: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 90h160v18H0z" fill="#d7ccc8" stroke="none" />
      <path d="M0 90h160" />
      {/* A hand that let go, and the wallet falling. */}
      <path d="M58 0v12c0 6 5 10 11 10h20c7 0 11-4 11-10V0z" fill="#ffffff" />
      <path d="M66 20v12M79 22v14M92 20v12M101 8l10 12" strokeWidth="11" />
      <path d="M66 14v18M79 14v22M92 14v18M97 4l14 16" stroke="#ffffff" strokeWidth="7" />
      <g transform="rotate(16 80 68)">
        <rect x="60" y="56" width="42" height="26" rx="4" fill="#a1887f" />
        <path d="M60 64h42M90 70h12" />
      </g>
      <path d="M50 46v12M112 44v12M42 58v8M120 58v8" stroke="#ef6c00" />
    </>
  ),
  dirty: (
    <>
      <path d="M0 0h160v108H0z" fill="#efebe9" stroke="none" />
      <path
        d="M58 16l-34 18 10 22 14-6v48h64V50l14 6 10-22-34-18c-6 12-38 12-44 0z"
        fill="#ffffff"
      />
      <path d="M62 48c8-6 18 0 16 8s-20 8-22 2c0-4 2-8 6-10z" fill="#8d6e63" stroke="none" />
      <path d="M88 66c8-4 16 2 14 9s-18 7-19 0c0-4 2-7 5-9z" fill="#8d6e63" stroke="none" />
      <circle cx="96" cy="44" r="4" fill="#8d6e63" stroke="none" />
      <circle cx="64" cy="80" r="5" fill="#8d6e63" stroke="none" />
    </>
  ),
  wash: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      <path d="M126 0v20H92c-10 0-16 4-16 14h12c0-3 2-4 6-4h48V0z" fill="#b0bec5" />
      <path d="M78 36v44M84 36v44" stroke="#29b6f6" strokeWidth="4" />
      <path d="M0 66c16-2 34-4 52 0l34 10c8 3 6 11-3 11l-26-2-57 9z" fill="#ffffff" />
      <path d="M160 62c-22-4-38-2-54 6l-22 12c-7 5-2 12 6 10l30-6 40 8z" fill="#ffffff" />
      <circle cx="58" cy="52" r="6" fill="#ffffff" />
      <circle cx="104" cy="50" r="5" fill="#ffffff" />
      <circle cx="116" cy="40" r="4" fill="#ffffff" />
      <path d="M66 98v4M84 96v6M100 98v4" stroke="#29b6f6" strokeWidth="3" />
    </>
  ),
  memorize: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      <path d="M28 108c0-20 12-30 32-30s32 10 32 30" fill="#4db6ac" />
      <circle cx="60" cy="50" r="26" fill="#ffffff" />
      <path d="M33 46c-3-34 57-34 54 0-10-1-20-7-26-15-6 8-16 14-28 15z" fill={INK} />
      <path d="M48 52c3-3 6-3 9 0M66 52c3-3 6-3 9 0M56 64c3 3 7 3 10 0" />
      {/* A word card, held up. */}
      <g transform="rotate(8 122 62)">
        <rect x="100" y="38" width="44" height="50" rx="4" fill="#ffffff" />
        <text
          x="122"
          y="73"
          lang="ja"
          textAnchor="middle"
          fontSize="28"
          fill={INK}
          stroke="none"
          style={{ fontFamily: 'inherit' }}
        >
          番
        </text>
      </g>
      <path d="M94 100l16-12" strokeWidth="7" />
    </>
  )
};

type Unit29PictureProps = {
  picture: Unit29Content['picture'];
};

/** The lost and found counter of a station, then dropping, getting dirty, washing, memorizing. */
export function Unit29Picture({ picture }: Unit29PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Counter />
        <Caption>{picture.counterCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.counterNote]} />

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
