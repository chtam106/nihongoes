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
import type { Unit46Content, Unit46Scene } from './content.ts';

type FaceProps = {
  x: number;
  y: number;
  /** Color of the hair. */
  hair?: string;
  /** Long hair falls behind the face. */
  long?: boolean;
  children?: ReactNode;
};

/** A face of radius 18 with short or long hair, and a mouth given by the scene. */
function Face({ x, y, hair = INK, long, children }: FaceProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {long && <path d="M-20 24c-4-20-4-48 20-48s24 28 20 48z" fill={hair} />}
      <circle r="18" fill="#ffffff" />
      <path d="M-18-2c1-22 35-22 36 0-11-1-16-4-20-8-4 5-10 8-16 8z" fill={hair} />
      <path d="M-7 4v1M7 4v1" />
      {children ?? <path d="M-5 10c3 3 7 3 10 0" />}
    </g>
  );
}

/** The laundry, the grill, two sisters on a bench, and a delivery man at the gate. */
const GARDEN = (
  <>
    <path d="M0 0h640v300H0z" fill="#e1f5fe" stroke="none" />
    <path d="M0 214h640v86H0z" fill="#c5e1a5" stroke="none" />
    <path d="M0 214h640" />
    <circle cx="44" cy="40" r="20" fill="#ffd54f" />
    <path d="M44 8v6M44 66v6M12 40h6M70 40h6M21 17l5 5M62 58l5 5M67 17l-5 5M26 58l-5 5" />
    {/* Shirts and a towel on the line. */}
    <path d="M16 96v166M168 96v166" strokeWidth="6" />
    <path d="M16 102c50 10 102 10 152 0" />
    <path d="M34 108l14-3c4 6 14 6 18 0l14 4 6 24-12 3-1-8v44H41v-44l-1 8-12-3z" fill="#ef9a9a" />
    <path d="M102 107h48v62h-48z" fill="#ffffff" />
    <path d="M102 120h48M102 156h48" stroke="#64b5f6" />
    {/* The man at the grill. */}
    <path d="M220 262v22M238 262v22" strokeWidth="7" />
    <path d="M206 266v-54c0-20 46-20 46 0v54z" fill="#ffb74d" />
    <Face x={229} y={172} />
    <path d="M246 214l34 10" strokeWidth="7" />
    <path d="M276 216l22 16" strokeWidth="3.5" />
    <path d="M272 238h76l-10 24h-56zM288 262l-8 24M332 262l8 24" fill="#78909c" />
    <path d="M286 234c8-12 28-12 36 0l10-7v14l-10-7c-8 9-28 9-36 0z" fill="#90caf9" />
    <path d="M294 233v.1" strokeWidth="4" />
    <path
      d="M294 214c-6-8 6-12 0-22M312 214c-6-8 6-12 0-22M330 214c-6-8 6-12 0-22"
      stroke="#90a4ae"
    />
    {/* Two sisters talking on a bench. */}
    <path d="M374 246h132M386 246v36M494 246v36" strokeWidth="6" />
    <path d="M392 246v-26c0-22 42-22 42 0v26zM450 246v-26c0-22 42-22 42 0v26z" fill="#f48fb1" />
    <path d="M450 246v-26c0-22 42-22 42 0v26z" fill="#ce93d8" />
    <path d="M400 250v32M424 250v32M460 250v32M484 250v32" strokeWidth="6" />
    <Face x={413} y={178} hair="#6d4c41" long />
    <Face x={471} y={178} hair="#6d4c41">
      <ellipse cy="10" rx="4" ry="3" fill="#ef9a9a" />
    </Face>
    <path
      d="M418 92h76a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10h-14l-6 14-10-14h-46a10 10 0 0 1-10-10v-24a10 10 0 0 1 10-10z"
      fill="#ffffff"
    />
    <path d="M434 114h.1M456 114h.1M478 114h.1" strokeWidth="7" />
    {/* The gate and the parcel. */}
    <path d="M524 150h16v134h-16z" fill="#bcaaa4" />
    <path d="M520 142h24v10h-24z" fill="#d7ccc8" />
    <path d="M580 262v24M600 262v24" strokeWidth="7" />
    <path d="M566 266v-54c0-20 48-20 48 0v54z" fill="#66bb6a" />
    <Face x={590} y={172} />
    <path d="M571 164c0-26 38-26 38 0z" fill="#388e3c" />
    <path d="M571 164h-12" strokeWidth="4" />
    <path d="M550 214h46v36h-46z" fill="#d7a77a" />
    <path d="M573 214v14M556 242h12" />
    <path d="M610 218l-10 22" strokeWidth="7" />
  </>
);

const SCENES: Record<Unit46Scene, ReactNode> = {
  couple: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M28 108V96c0-24 44-24 44 0v12z" fill="#64b5f6" />
      <path d="M88 108V96c0-24 44-24 44 0v12z" fill="#f48fb1" />
      <Face x={50} y={56} />
      <Face x={110} y={56} hair="#6d4c41" long />
      <path d="M80 34c-16-10-12-24-3-22 2 0 3 2 3 4 0-2 1-4 3-4 9-2 13 12-3 22z" fill="#ef5350" />
    </>
  ),
  graduate: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M44 108V94c0-24 56-24 56 0v14z" fill="#455a64" />
      <Face x={72} y={52} hair="#6d4c41" long />
      <path d="M72 14l40 14-40 14-40-14z" fill="#455a64" />
      <path d="M106 30v18" stroke="#ffa000" />
      <path d="M106 48v6" stroke="#ffa000" strokeWidth="6" />
      <path d="M94 88l32-14 6 13-32 14z" fill="#ffffff" />
      <path d="M110 81l6 13" stroke="#ef5350" strokeWidth="4" />
    </>
  ),
  staff: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M38 108V94c0-24 54-24 54 0v14z" fill="#5c6bc0" />
      <Face x={65} y={52} />
      <path d="M46 44c0-24 38-24 38 0z" fill="#3949ab" />
      <path d="M42 44h46" strokeWidth="4" />
      <path d="M88 90c10-4 16-14 20-24" strokeWidth="7" />
      <path d="M78 84h16v14H78z" fill="#ffd54f" />
      <path d="M112 100V36" strokeWidth="4" />
      <path d="M100 14h48v32h-48z" fill="#1e88e5" />
      <path d="M118 38V21h9c10 0 10 11 0 11h-9" stroke="#ffffff" strokeWidth="4" />
    </>
  ),
  cause: (
    <>
      <path d="M0 0h160v108H0z" fill="#eceff1" stroke="none" />
      <path d="M0 94h160" />
      <path d="M18 94V48l36-28 20 16 10-6v14l6 4v46z" fill="#90a4ae" />
      <path d="M30 94V66h16v28zM60 58h16v16H60z" fill="#455a64" />
      <path d="M40 18c-6-6 6-8 0-16M58 14c-4-5 5-7 0-12" stroke="#90a4ae" />
      <circle cx="110" cy="56" r="24" fill="#ffffff" />
      <path d="M127 73l20 22" strokeWidth="8" />
      <path
        d="M110 74c-16-4-12-18-4-24 0 6 4 6 4 0 0-6 2-8 6-10-1 10 10 14 8 24-1 6-7 10-14 10z"
        fill="#ff8a65"
      />
    </>
  )
};

type WordCellProps = {
  ja: string;
  meaning: string;
};

/** A word and its meaning under a drawing. */
function WordCell({ ja, meaning }: WordCellProps) {
  return (
    <Box
      sx={{
        px: 0.75,
        pt: 0.5,
        pb: 1,
        lineHeight: 1.3
      }}
    >
      <Box
        lang="ja"
        sx={{
          fontSize: {
            xs: '1.25rem',
            sm: '1.5rem'
          },
          lineHeight: 1.5,
          whiteSpace: 'nowrap'
        }}
      >
        {ja}
      </Box>
      {meaning}
    </Box>
  );
}

const FOUR_COLUMNS = {
  display: 'grid',
  gridTemplateColumns: {
    xs: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(4, minmax(0, 1fr))'
  }
} as const;

type Unit46PictureProps = {
  picture: Unit46Content['picture'];
};

/** A garden where four things happen at once, then people and events in four cards. */
export function Unit46Picture({ picture }: Unit46PictureProps) {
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
            ...DRAWING_CARD_SX,
            width: '100%',
            maxWidth: 680,
            mx: 'auto',
            textAlign: 'center'
          }}
        >
          <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
            {GARDEN}
          </Box>
          <Box
            sx={{
              ...FOUR_COLUMNS,
              borderTop: 1,
              borderColor: INK
            }}
          >
            {picture.garden.map(({ ja, meaning }) => (
              <WordCell key={ja} ja={ja} meaning={meaning} />
            ))}
          </Box>
        </Box>
        <Caption>{picture.gardenCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.gardenNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...FOUR_COLUMNS,
            gap: 2,
            width: '100%',
            maxWidth: 720,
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
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[id]}
              </Box>
              <Box
                sx={{
                  borderTop: 1,
                  borderColor: INK
                }}
              >
                <WordCell ja={ja} meaning={meaning} />
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
