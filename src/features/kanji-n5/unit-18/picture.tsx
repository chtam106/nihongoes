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
import type { SeasonKanji, Unit18Content, Unit18Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SEASONS: Record<SeasonKanji, ReactNode> = {
  春: (
    <>
      <path d="M0 0h160v84H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 84h160v24H0z" fill="#aed581" />
      {/* A cherry tree and its petals. */}
      <path d="M76 90c4-14 2-24-10-34l8-4 8 12 8-14 8 4c-10 12-12 22-6 36z" fill="#8d6e63" />
      <path
        d="M34 48c-12-2-14-18-2-22 0-12 16-16 22-8 6-12 26-12 32-1 10-6 24 0 23 12 13 3 12 20-1 22-3 9-16 11-22 4-7 8-20 7-25 0-8 7-23 4-27-7z"
        fill="#f8bbd0"
      />
      <path
        d="M46 32h.1M62 24h.1M82 26h.1M98 36h.1M54 46h.1M76 44h.1M92 50h.1"
        stroke="#ec407a"
        strokeWidth="6"
      />
      <path
        d="M20 66h.1M34 76h.1M118 66h.1M132 52h.1M142 74h.1M108 80h.1M50 98h.1M124 96h.1M24 94h.1"
        stroke="#f48fb1"
        strokeWidth="6"
      />
    </>
  ),
  夏: (
    <>
      <path d="M0 0h160v52H0z" fill="#b3e5fc" stroke="none" />
      <circle cx="126" cy="24" r="12" fill="#ffd54f" />
      <path d="M126 6V3M126 45v-3M108 24h-3M147 24h-3M113 11l-2-2M139 37l2 2M139 11l2-2M113 37l-2 2" />
      <path d="M0 52h160v32H0z" fill="#4fc3f7" />
      <path
        d="M84 62c4-3 8-3 12 0s8 3 12 0M126 70c4-3 8-3 12 0s8 3 12 0M100 78c4-3 8-3 12 0"
        stroke="#ffffff"
      />
      <path d="M0 80c40-10 90 6 160 2v26H0z" fill="#ffe0b2" />
      {/* A parasol, a mat and a ball on the beach. */}
      <path d="M48 100L38 34" strokeWidth="3" />
      <path d="M8 48c2-26 50-36 62-10z" fill="#ef5350" />
      <path d="M24 45c0-14 6-22 14-25 10 3 16 9 17 20z" fill="#ffffff" />
      <path d="M58 94h46l8 9H62z" fill="#81c784" />
      <circle cx="132" cy="94" r="9" fill="#ffffff" />
      <path d="M124 90c5 3 11 3 16 0M132 85c-3 6-3 12 0 18" />
    </>
  ),
  秋: (
    <>
      <path d="M0 0h160v84H0z" fill="#fff3e0" stroke="none" />
      <path d="M0 84l36-42 26 26 30-40 68 56z" fill="#ffcc80" />
      <path d="M0 84h160v24H0z" fill="#dce775" />
      {/* Two trees with red and yellow leaves, some already on the ground. */}
      <path d="M44 94V62M116 94V60" strokeWidth="5" stroke="#6d4c41" />
      <path d="M44 74c-20 2-28-14-18-24 0-16 34-18 36-2 12 8 2 26-18 26z" fill="#ff7043" />
      <path d="M116 72c-20 2-28-14-18-24 0-16 34-18 36-2 12 8 2 26-18 26z" fill="#ffca28" />
      <path
        d="M16 98c2-6 8-7 12-5-1 5-7 8-12 5zM58 97c2-6 8-7 12-5-1 5-7 8-12 5zM74 66c1-6 7-8 11-6 0 5-6 9-11 6zM90 92c2-6 8-7 12-5-1 5-7 8-12 5z"
        fill="#ff7043"
        stroke="none"
      />
      <path
        d="M30 104c2-6 8-7 12-5-1 5-7 8-12 5zM126 101c2-6 8-7 12-5-1 5-7 8-12 5zM143 68c1-6 7-8 11-6 0 5-6 9-11 6z"
        fill="#ffa000"
        stroke="none"
      />
    </>
  ),
  冬: (
    <>
      <path d="M0 0h160v80H0z" fill="#90a4ae" stroke="none" />
      <path d="M0 80c40-8 110-8 160 0v28H0z" fill="#ffffff" />
      {/* A snowman and a tree covered with snow. */}
      <circle cx="58" cy="78" r="22" fill="#ffffff" />
      <circle cx="58" cy="44" r="16" fill="#ffffff" />
      <path d="M46 30l3-18h18l3 18zM40 30h36" fill="#5c6bc0" />
      <path d="M52 42h.1M64 42h.1M58 72h.1M58 82h.1" strokeWidth="4.5" />
      <path d="M58 47l9 3-9 2z" fill="#ff8a65" />
      <path d="M42 55c10 6 22 6 32 0v7c-10 5-22 5-32 0z" fill="#ef5350" />
      <path d="M37 70L22 58M80 70l14-12" strokeWidth="2.5" />
      <path d="M122 92V80" strokeWidth="6" stroke="#6d4c41" />
      <path d="M122 28l-14 20h7l-12 17h8l-12 17h46l-12-17h8l-12-17h7z" fill="#a5d6a7" />
      <path d="M122 28l-9 13 5-2 4 4 4-4 5 2z" fill="#ffffff" />
      <path
        d="M14 16h.1M30 32h.1M24 80h.1M86 18h.1M98 36h.1M146 14h.1M150 46h.1M12 50h.1M90 62h.1M144 74h.1M108 12h.1"
        stroke="#ffffff"
        strokeWidth="5"
      />
    </>
  )
};

type SeasonSceneProps = {
  season: SeasonKanji;
  /** With its own border and size, as the prompt of a question. */
  framed?: boolean;
};

/** A season as a small landscape. */
export function SeasonScene({ season, framed }: SeasonSceneProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 160 108"
      sx={{
        ...SVG_SX,
        ...(framed && {
          width: 176,
          border: 1,
          borderColor: INK,
          borderRadius: 2
        })
      }}
    >
      {SEASONS[season]}
    </Box>
  );
}

/** A driver or a passenger behind a window. */
const HEAD = (
  <>
    <circle r="8" fill="#ffffff" />
    <path d="M-8-1c1-10 15-10 16 0-5 0-8-2-9-4-1 2-4 4-7 4z" fill={INK} />
  </>
);

const SCENES: Record<Unit18Scene['id'], ReactNode> = {
  ride: (
    <>
      <path d="M0 0h160v90H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 90h160v18H0z" fill="#cfd8dc" />
      {/* A bus with its door open, and someone stepping in. */}
      <path d="M58 92V26q0-8 8-8h94v74z" fill="#ffb74d" />
      <path d="M102 30h22v24h-22zM132 30h28v24h-28z" fill="#e1f5fe" />
      <path d="M66 28h28v64H66z" fill="#78909c" />
      <path d="M66 78h28" />
      <circle cx="126" cy="94" r="10" fill={INK} />
      <path d="M126 94h.1" stroke="#ffffff" strokeWidth="6" />
      <path d="M34 98l8-24 14 6 14 0" strokeWidth="9" />
      <path d="M34 98l8-24 14 6 14 0" stroke="#5c6bc0" strokeWidth="5.5" />
      <path d="M36 78c-3-20 1-32 13-32s15 14 9 32z" fill="#81c784" />
      <path d="M52 54l18 0" strokeWidth="8.5" />
      <path d="M52 54l18 0" stroke="#81c784" strokeWidth="5" />
      <circle cx="73" cy="54" r="4" fill="#ffffff" />
      <circle cx="50" cy="34" r="12" fill="#ffffff" />
      <path d="M38 34c0-17 24-17 24-2-7 0-10-2-12-5-3 4-7 7-12 7z" fill={INK} />
    </>
  ),
  drive: (
    <>
      <path d="M0 0h160v80H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 80h160v28H0z" fill="#cfd8dc" />
      <path d="M6 100h20M46 100h20M86 100h20M126 100h20" stroke="#ffffff" />
      <path
        d="M20 82V66q0-7 8-8l14-2 16-22q3-4 8-4h34q5 0 9 4l16 21 14 3q7 2 7 9v15z"
        fill="#ef9a9a"
      />
      <path d="M54 55l12-17h16v17zM90 38h10q3 0 5 2l12 15H90z" fill="#ffffff" />
      <g transform="translate(75 49) scale(.8)">{HEAD}</g>
      <path d="M58 57l5-10" strokeWidth="3" />
      <circle cx="48" cy="84" r="11" fill={INK} />
      <circle cx="118" cy="84" r="11" fill={INK} />
      <path d="M48 84h.1M118 84h.1" stroke="#ffffff" strokeWidth="7" />
      <path d="M152 44h-10M156 56h-10" />
    </>
  ),
  hospital: (
    <>
      <path d="M0 0h160v92H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#cfd8dc" />
      <path d="M14 92V22h132v70z" fill="#ffffff" />
      <path d="M14 50h132" />
      <text x="80" y="45" fill={INK} stroke="none" fontSize="25" textAnchor="middle" lang="ja">
        さくら病院
      </text>
      <path d="M68 22V4h24v18z" fill="#ffffff" />
      <path d="M80 7v12M74 13h12" stroke="#e53935" strokeWidth="4" />
      <path
        d="M26 56h14v12H26zM26 74h14v12H26zM120 56h14v12h-14zM120 74h14v12h-14zM54 56h14v10H54zM92 56h14v10H92z"
        fill="#b3e5fc"
      />
      <path d="M62 92V70h36v22M80 70v22" fill="#b3e5fc" />
    </>
  )
};

type SceneCardProps = {
  ja: string;
  meaning: string;
  children: ReactNode;
};

/** A small scene with its word and meaning below. */
function SceneCard({ ja, meaning, children }: SceneCardProps) {
  return (
    <Box
      sx={{
        ...DRAWING_CARD_SX,
        textAlign: 'center'
      }}
    >
      {children}
      <Box
        lang="ja"
        sx={{
          pt: 1,
          fontSize: {
            xs: '1.125rem',
            sm: '1.375rem'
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

type Unit18PictureProps = {
  picture: Unit18Content['picture'];
};

/** The four seasons, then getting on a bus, driving and a hospital. */
export function Unit18Picture({ picture }: Unit18PictureProps) {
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
            ...GRID_SX,
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
          }}
        >
          {picture.seasons.map(({ kanji, meaning }) => (
            <SceneCard key={kanji} ja={kanji} meaning={meaning}>
              <SeasonScene season={kanji} />
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.seasonsCaption}</Caption>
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
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={SVG_SX}>
                {SCENES[id]}
              </Box>
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.openingNote]} />
    </Box>
  );
}
