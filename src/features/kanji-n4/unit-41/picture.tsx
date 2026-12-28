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
import type { Unit41Content } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SKIN = '#ffe0b2';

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

type Occasion = Unit41Content['picture']['occasions'][number]['id'];
type Gift = Unit41Content['picture']['gifts'][number]['id'];

const OCCASIONS: Record<Occasion, ReactNode> = {
  wedding: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      {/* A bride and a groom. */}
      <path d="M42 108c0-24 8-34 20-34s20 10 20 34z" fill="#ffffff" />
      <circle cx="62" cy="50" r="17" fill={SKIN} />
      <path d="M45 52c-3-28 37-28 34 0-6-2-10-6-12-11-6 7-14 10-22 11z" fill="#5d4037" />
      <path d="M46 34c-14 14-14 40-12 60M78 34c5 8 6 18 6 26" stroke="#90a4ae" />
      <path d="M52 32l5-7 5 5 5-5 5 7" fill="#ffd54f" />
      <path d="M56 51v1M69 51v1M58 59c3 3 6 3 9 0" />
      <path d="M84 108c0-24 8-34 20-34s22 10 22 34z" fill="#455a64" />
      <path d="M97 75l8 14 8-14" fill="#ffffff" />
      <path d="M100 79l10 6v-6l-10 6z" fill="#ef5350" />
      <circle cx="105" cy="50" r="17" fill={SKIN} />
      <path d="M88 48c-1-26 35-26 34 0-7-1-12-4-15-8-5 5-11 7-19 8z" fill={INK} />
      <path d="M99 51v1M112 51v1M101 59c3 3 6 3 9 0" />
      <path
        d="M20 22c-6-8-14 2 0 10 14-8 6-18 0-10zM138 26c-5-7-12 2 0 9 12-7 5-16 0-9z"
        fill="#f06292"
      />
      <path d="M12 60l4 3M146 62l4-4" stroke="#f06292" />
      <path d="M6 84h28v20H6z" fill="#ffd54f" />
      <path d="M20 84v20M20 84c-10-12-14 0 0 0 14 0 10-12 0 0z" stroke="#e53935" />
    </>
  ),
  hospital: (
    <>
      <path d="M0 0h160v108H0z" fill="#e3f2fd" stroke="none" />
      <path d="M118 14h26v26h-26z" fill="#ffffff" />
      <path d="M131 19v16M123 27h16" stroke="#e53935" strokeWidth="5" />
      {/* Someone in bed. */}
      <path d="M14 40v62M146 74v28" strokeWidth="4" />
      <path d="M14 84h132v10H14z" fill="#bcaaa4" />
      <path d="M18 64h36v18H18z" fill="#ffffff" />
      <circle cx="42" cy="56" r="14" fill={SKIN} />
      <path d="M28 54c-1-22 30-22 28 0-6-1-9-4-11-7-4 5-10 7-17 7z" fill="#5d4037" />
      <path d="M37 57h4M47 57h4M41 64h6" />
      <path d="M50 84c2-14 14-16 30-16h66v16z" fill="#90caf9" />
      {/* Flowers on the table. */}
      <path d="M92 66V50M84 66l-4-14M100 66l5-14" stroke="#388e3c" />
      <circle cx="92" cy="44" r="7" fill="#f06292" />
      <circle cx="78" cy="48" r="6" fill="#ffd54f" />
      <circle cx="106" cy="48" r="6" fill="#ba68c8" />
      <path d="M80 58h24l-6 20H86z" fill="#fff59d" />
    </>
  ),
  trip: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 84h160v24H0z" fill="#a5d6a7" stroke="none" />
      <path d="M8 84l38-54 38 54z" fill="#90a4ae" />
      <path d="M33 49l13-19 13 19-7 5-6-5-6 5z" fill="#ffffff" />
      {/* A suitcase and a bag of sweets. */}
      <path d="M100 46v-12h20v12" strokeWidth="3" />
      <rect x="84" y="46" width="52" height="46" rx="6" fill="#ffb74d" />
      <path d="M95 46v46M125 46v46" />
      <circle cx="94" cy="96" r="4" fill={INK} />
      <circle cx="126" cy="96" r="4" fill={INK} />
      <path d="M30 70h36v28H30z" fill="#f48fb1" />
      <path d="M40 70c0-12 16-12 16 0" />
      <path d="M36 80h24v10H36z" fill="#ffffff" />
      <path d="M118 20l24-8-6 9 6 6z" fill="#ffffff" />
    </>
  )
};

const GIFTS: Record<Gift, ReactNode> = {
  book: (
    <>
      <path
        d="M12 20c14-6 32-6 44 2 12-8 30-8 44-2v58c-14-5-32-5-44 3-12-8-30-8-44-3z"
        fill="#ffffff"
      />
      <path d="M56 22v59" />
      <circle cx="30" cy="34" r="6" fill="#ffd54f" />
      <path d="M18 66l12-18 8 10 5-6 8 15c-10-4-22-4-33-1z" fill="#a5d6a7" />
      <path d="M66 40h24M66 50h24M66 60h16" stroke="#90a4ae" />
      <path
        d="M12 78c14-5 32-5 44 3 12-8 30-8 44-3v7c-14-5-32-5-44 3-12-8-30-8-44-3z"
        fill="#ef9a9a"
      />
    </>
  ),
  postcard: (
    <>
      <path d="M22 14l76 12-10 60-76-12z" fill="#fff9c4" />
      <path d="M14 24h84v58H14z" fill="#ffffff" />
      <path d="M20 30h72v46H20z" fill="#b3e5fc" />
      <circle cx="80" cy="41" r="6" fill="#ff8a65" />
      <path d="M20 72l24-30 24 30z" fill="#7986cb" />
      <path d="M37 51l7-9 7 9-4 3-3-3-3 3z" fill="#ffffff" />
      <path d="M20 68c12-5 20 3 32 0s26-5 40 0v8H20z" fill="#4fc3f7" />
    </>
  ),
  gloves: (
    <>
      <path
        d="M18 64V40c0-4 6-4 6 0V26c0-5 7-5 7 0v-3c0-5 7-5 7 0v4c0-5 7-5 7 0v25l6-9c3-4 8-1 6 3L46 64z"
        fill="#ef5350"
      />
      <path d="M18 64h28v14H18z" fill="#ffcdd2" />
      <path
        d="M94 64V40c0-4-6-4-6 0V26c0-5-7-5-7 0v-3c0-5-7-5-7 0v4c0-5-7-5-7 0v25l-6-9c-3-4-8-1-6 3l11 18z"
        fill="#ef5350"
      />
      <path d="M66 64h28v14H66z" fill="#ffcdd2" />
      <path d="M25 64v14M32 64v14M39 64v14M73 64v14M80 64v14M87 64v14" />
    </>
  ),
  socks: (
    <>
      <path d="M22 16h24v38l-2 8c-3 12-14 20-26 20-10 0-10-13-2-16 5-2 6-6 6-10z" fill="#64b5f6" />
      <path d="M22 16h24v10H22z" fill="#ffffff" />
      <path d="M22 36h24M22 46h24" stroke="#ffffff" strokeWidth="4" />
      <path d="M70 16h24v38l-2 8c-3 12-14 20-26 20-10 0-10-13-2-16 5-2 6-6 6-10z" fill="#64b5f6" />
      <path d="M70 16h24v10H70z" fill="#ffffff" />
      <path d="M70 36h24M70 46h24" stroke="#ffffff" strokeWidth="4" />
    </>
  )
};

type PersonProps = {
  x: number;
  /** Where the middle of the face is: a child is lower. */
  y: number;
  clothes: string;
  name: string;
  children: ReactNode;
};

/** Someone in the photo from the waist up, with hair drawn around (0, 0), and the name below. */
function Person({ x, y, clothes, name, children }: PersonProps) {
  return (
    <>
      <g transform={`translate(${x} ${y})`}>
        <path
          d={`M-34 ${150 - y}v-40c0-${y - 30 > 60 ? 30 : 42} 68-${y - 30 > 60 ? 30 : 42} 68 0v40z`}
          fill={clothes}
        />
        <circle r="26" fill={SKIN} />
        {children}
        <path d="M-9 2v2M9 2v2M-7 13c5 4 9 4 14 0" />
      </g>
      <Sign x={x} y={180}>
        {name}
      </Sign>
    </>
  );
}

/** Grandmother, mother, daughter and son side by side in a photo frame. */
function FamilyPhoto() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 400 196"
      sx={{
        ...SVG_SX,
        ...DRAWING_CARD_SX,
        fill: 'none',
        maxWidth: 560,
        mx: 'auto'
      }}
    >
      <path d="M0 0h400v150H0z" fill="#fff3e0" stroke="none" />
      <Person x={58} y={64} clothes="#ce93d8" name="祖母">
        <path d="M-27 0c-5-36 59-36 54 0-6-3-12-9-15-15-10 9-24 13-39 15z" fill="#cfd8dc" />
        <circle cy="-31" r="9" fill="#cfd8dc" />
        <circle cx="-9" cy="3" r="7" />
        <circle cx="9" cy="3" r="7" />
        <path d="M-2 3h4" />
      </Person>
      <Person x={154} y={60} clothes="#81c784" name="わたし">
        <path
          d="M-26 26c-10-26-8-56 26-56s36 30 26 56c-4-10-3-20-5-28-10-2-18-7-22-13-5 7-12 11-20 13-2 8-1 18-5 28z"
          fill="#5d4037"
        />
      </Person>
      <Person x={250} y={82} clothes="#f48fb1" name="娘">
        <path d="M-27 0c-5-36 59-36 54 0-6-3-12-9-15-15-10 9-24 13-39 15z" fill="#4e342e" />
        <path
          d="M-28 -6c-16 2-14 22-8 28 6-6 10-16 8-28zM28-6c16 2 14 22 8 28-6-6-10-16-8-28z"
          fill="#4e342e"
        />
        <circle cx="-28" cy="-5" r="3" fill="#ef5350" />
        <circle cx="28" cy="-5" r="3" fill="#ef5350" />
      </Person>
      <Person x={342} y={88} clothes="#64b5f6" name="息子">
        <path
          d="M-27 -2c-3-34 57-34 54 0-5-1-8-4-9-8l-6 4-5-5-7 5-6-5-6 5-6-4c-1 4-4 7-9 8z"
          fill={INK}
        />
      </Person>
      <path d="M0 150h400" />
    </Box>
  );
}

type SceneCardProps = {
  viewBox: string;
  ja: string;
  meaning: string;
  children: ReactNode;
};

function SceneCard({ viewBox, ja, meaning, children }: SceneCardProps) {
  return (
    <Box
      sx={{
        ...DRAWING_CARD_SX,
        textAlign: 'center'
      }}
    >
      <Box component="svg" aria-hidden viewBox={viewBox} sx={SVG_SX}>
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

type Unit41PictureProps = {
  picture: Unit41Content['picture'];
};

/** Three occasions for a gift, a family photo and four small gifts. */
export function Unit41Picture({ picture }: Unit41PictureProps) {
  const gridSx = {
    display: 'grid',
    gap: {
      xs: 1,
      sm: 2
    },
    width: '100%',
    maxWidth: 640,
    mx: 'auto'
  } as const;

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
            ...gridSx,
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'
          }}
        >
          {picture.occasions.map(({ id, ja, meaning }) => (
            <SceneCard key={id} viewBox="0 0 160 108" ja={ja} meaning={meaning}>
              {OCCASIONS[id]}
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.occasionsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <FamilyPhoto />
        <Caption>{picture.familyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.familyNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...gridSx,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.gifts.map(({ id, ja, meaning }) => (
            <SceneCard key={id} viewBox="0 0 112 96" ja={ja} meaning={meaning}>
              {GIFTS[id]}
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.giftsCaption}</Caption>
      </Box>
    </Box>
  );
}
