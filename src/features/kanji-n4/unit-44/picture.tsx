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
import type { Unit44Content } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SKIN = '#ffe0b2';

type Picture = Unit44Content['picture'];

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

type SceneCardProps = {
  ja: string;
  meaning: string;
  children: ReactNode;
};

/** A drawing with its word and meaning under it. */
function SceneCard({ ja, meaning, children }: SceneCardProps) {
  return (
    <Box
      sx={{
        ...DRAWING_CARD_SX,
        textAlign: 'center'
      }}
    >
      <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={SVG_SX}>
        {children}
      </Box>
      <Box
        lang="ja"
        sx={{
          pt: 1,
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
  );
}

const GRID_SX = {
  display: 'grid',
  gap: {
    xs: 1,
    sm: 2
  },
  width: '100%',
  maxWidth: 640,
  mx: 'auto'
} as const;

/** Someone sitting up in bed, with a line from the head, the hair and the medicine to each word. */
function Patient() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 400 220"
      sx={{
        ...SVG_SX,
        maxWidth: 560,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h400v220H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 190h400v30H0z" fill="#d7ccc8" />
      {/* The bed. */}
      <path d="M70 90v110" strokeWidth="6" />
      <path d="M70 160h210v26H70z" fill="#bcaaa4" />
      <path d="M78 98c0-8 46-8 46 0v62H78z" fill="#ffffff" />
      {/* Long hair behind, body, face, hands on the head. */}
      <path d="M108 128c-14-30-8-84 38-84s52 54 38 84z" fill="#5d4037" />
      <path d="M102 158c0-30 14-40 44-40s44 10 44 40z" fill="#90caf9" />
      <circle cx="146" cy="84" r="32" fill={SKIN} />
      <path d="M113 82c-2-44 68-44 66 0-14-2-26-9-33-19-7 10-19 17-33 19z" fill="#5d4037" />
      <path d="M130 87l10-4M162 87l-10-4M139 102c4-4 10-4 14 0" />
      <path d="M116 142L104 92M176 142l12-50" strokeWidth="11" stroke="#90caf9" />
      <path d="M110 144L98 94M122 140l-11-46M170 140l11-46M182 144l12-50" />
      <circle cx="107" cy="86" r="10" fill={SKIN} />
      <circle cx="185" cy="86" r="10" fill={SKIN} />
      <path d="M128 38l-6-14 10 2-4-14M164 38l8-14-10 2 5-14" stroke="#e53935" />
      <path d="M96 160h184v-8c-40-14-150-14-184 0z" fill="#a5d6a7" />
      {/* The table with medicine and water. */}
      <path d="M304 148h76v8h-76zM312 156v46M372 156v46" fill="#d7a77a" />
      <path d="M314 118h26v30h-26z" fill="#ffffff" />
      <path d="M312 110h30v9h-30z" fill="#ef5350" />
      <path d="M327 126v14M320 133h14" stroke="#e53935" strokeWidth="4" />
      <path d="M352 122h18l-2 26h-14z" fill="#b3e5fc" />
      {/* The words. */}
      <path d="M58 58l62-2M232 66l-54-2M327 80v24" />
      <rect x="14" y="44" width="44" height="34" rx="5" fill="#ffffff" />
      <Sign x={36} y={69} size={24}>
        頭
      </Sign>
      <rect x="232" y="48" width="44" height="34" rx="5" fill="#ffffff" />
      <Sign x={254} y={73} size={24}>
        髪
      </Sign>
      <rect x="305" y="46" width="44" height="34" rx="5" fill="#ffffff" />
      <Sign x={327} y={71} size={24}>
        薬
      </Sign>
    </Box>
  );
}

/** Each pair on a 200 x 90 box: the first word on the left, its opposite on the right. */
const PAIRS: Record<Picture['pairs'][number]['id'], ReactNode> = {
  books: (
    <>
      <path d="M14 34h66l10-10H24z" fill="#ffffff" />
      <path d="M14 34h66v38H14z" fill="#ef9a9a" />
      <path d="M80 34l10-10v38L80 72z" fill="#ffffff" />
      <path d="M84 32v36M87 29v36" stroke="#90a4ae" />
      <path d="M114 64h66l10-10h-66z" fill="#ffffff" />
      <path d="M114 64h66v8h-66z" fill="#90caf9" />
      <path d="M180 64l10-10v8l-10 10z" fill="#ffffff" />
    </>
  ),
  ropes: (
    <>
      <g transform="translate(5 6) scale(0.88)">
        <path d="M10 62c20-40 50 10 80-30" stroke={INK} strokeWidth="20" />
        <path d="M10 62c20-40 50 10 80-30" stroke="#d7a77a" strokeWidth="16" />
        <path d="M20 43l8 13M36 37l4 15M53 37v15M67 32l6 14" />
      </g>
      <path d="M112 62c20-40 50 10 80-30" stroke="#a1662f" strokeWidth="3" />
    </>
  ),
  faces: (
    <>
      <circle cx="50" cy="46" r="32" fill={SKIN} />
      <path d="M34 43l10-5M66 43l-10-5M40 64c4-8 16-8 20 0" />
      <path d="M36 48c-6 8-6 14 0 14s6-6 0-14zM64 48c-6 8-6 14 0 14s6-6 0-14z" fill="#4fc3f7" />
      <circle cx="150" cy="46" r="32" fill={SKIN} />
      <path d="M133 42c3-5 9-5 12 0M155 42c3-5 9-5 12 0" />
      <path d="M136 53h28c-2 18-26 18-28 0z" fill="#ef5350" />
    </>
  )
};

const SCENES: Record<Picture['scenes'][number]['id'], ReactNode> = {
  break: (
    <>
      <path d="M0 0h160v108H0z" fill="#e3f2fd" stroke="none" />
      <path d="M0 88h160v20H0z" fill="#d7ccc8" />
      <path d="M44 88l-6-44 16 8 8-12 10 14 12-10 6 10 10-6-8 40z" fill="#b3e5fc" />
      <path d="M96 58c18-4 20 20-1 22" />
      <path d="M58 52l6 14-8 12M78 52l-4 18" />
      <path
        d="M118 88l8-14 10 14zM22 88l4-10 8 10zM126 60l8-6 2 10zM30 56l-8-4 2 10zM70 26l8-8 4 10z"
        fill="#b3e5fc"
      />
      <path d="M50 30l-5-10M98 32l6-10" stroke="#e53935" />
    </>
  ),
  western: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <ellipse cx="80" cy="60" rx="46" ry="34" fill="#ffffff" />
      <ellipse cx="80" cy="60" rx="34" ry="24" />
      <path d="M58 60c0-14 16-18 28-14s18 10 12 20-40 10-40-6z" fill="#a1662f" />
      <path d="M68 52l8 14M80 50l8 14" />
      <circle cx="100" cy="72" r="5" fill="#66bb6a" />
      <circle cx="92" cy="76" r="5" fill="#66bb6a" />
      <path d="M70 78l12-6 2 6z" fill="#ff8a65" />
      <path d="M18 30v14c0 6 10 6 10 0V30M23 30v64" strokeWidth="3" />
      <path d="M140 94V30c-10 6-10 26 0 32" fill="#cfd8dc" strokeWidth="3" />
    </>
  ),
  quiet: (
    <>
      <path d="M0 0h160v108H0z" fill="#3949ab" stroke="none" />
      <path d="M126 14c-14 2-18 22-4 30-20 4-30-26-10-32 6-1 10 0 14 2z" fill="#fff59d" />
      <path
        d="M22 20v6M19 23h6M56 14v6M53 17h6M78 34v6M75 37h6M144 56v6M141 59h6M30 48v6M27 51h6"
        stroke="#fff59d"
      />
      <path d="M0 88c50-10 110-10 160 0v20H0z" fill="#2e7d32" />
      <path d="M48 92V66h48v26z" fill="#ffe0b2" />
      <path d="M42 66l30-22 30 22z" fill="#8d6e63" />
      <path d="M56 74h12v10H56z" fill="#ffd54f" />
      <path d="M78 74h12v18H78z" fill="#8d6e63" />
    </>
  )
};

type Unit44PictureProps = {
  picture: Picture;
};

/** Someone with a headache, three pairs of opposites, then a broken cup, a meal and a quiet night. */
export function Unit44Picture({ picture }: Unit44PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Patient />
        <Caption>{picture.patientCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.patientNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            maxWidth: {
              xs: 320,
              sm: 640
            }
          }}
        >
          {picture.pairs.map(({ id, left, right, leftMeaning, rightMeaning }) => (
            <Box
              key={id}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 200 90" sx={SVG_SX}>
                {PAIRS[id]}
                <path d="M100 10v72" stroke="#cfd8dc" />
              </Box>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  pb: 1
                }}
              >
                {[
                  {
                    ja: left,
                    meaning: leftMeaning
                  },
                  {
                    ja: right,
                    meaning: rightMeaning
                  }
                ].map(({ ja, meaning }) => (
                  <Box key={ja} sx={{ lineHeight: 1.3 }}>
                    <Box
                      lang="ja"
                      sx={{
                        pt: 0.5,
                        fontSize: '1.25rem',
                        lineHeight: 1.4,
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {ja}
                    </Box>
                    {meaning}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.pairsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <SceneCard key={id} ja={ja} meaning={meaning}>
              {SCENES[id]}
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
