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
import type { Unit42Content } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SKIN = '#ffe0b2';

type Picture = Unit42Content['picture'];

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

/** The little drawing of each section of the paper, on a 80 x 56 box. */
const SECTION_DRAWINGS: Record<Picture['sections'][number]['id'], ReactNode> = {
  politics: (
    <>
      <path d="M6 52h68v-8H6zM14 44V26h52v18zM10 26h60L40 12zM40 12V3" fill="#ffffff" />
      <path d="M41 3h12v6H41z" fill="#ef9a9a" />
      <path d="M22 26v18M31 26v18M40 26v18M49 26v18M58 26v18" />
    </>
  ),
  law: (
    <>
      <path d="M40 6v42M26 52h28M16 14h48M16 14L6 34M16 14l10 20M64 14L54 34M64 14l10 20" />
      <path d="M4 34h24c-2 9-22 9-24 0zM52 34h24c-2 9-22 9-24 0z" fill="#ffd54f" />
    </>
  ),
  society: (
    <>
      <path d="M8 52V22h18v30zM30 52V10h20v42zM54 52V28h18v24z" fill="#90caf9" />
      <path d="M13 29h8M13 37h8M35 18h10M35 26h10M35 34h10M59 35h8M59 43h8" />
      <path d="M2 52h76" />
    </>
  ),
  education: (
    <>
      <path d="M8 6h64v36H8z" fill="#81c784" />
      <path d="M18 16h22M18 24h34M18 32h16" stroke="#ffffff" />
      <path d="M4 42h72M16 42v10M64 42v10" />
    </>
  ),
  culture: (
    <>
      <path d="M40 50L8 24C22 4 58 4 72 24z" fill="#f48fb1" />
      <path d="M40 50L20 13M40 50L33 9M40 50L47 9M40 50l20-37" />
      <circle cx="40" cy="50" r="3" fill="#ffd54f" />
    </>
  )
};

const SECTION_PLACES = [
  {
    x: 20,
    y: 62,
    w: 200
  },
  {
    x: 232,
    y: 62,
    w: 108
  },
  {
    x: 352,
    y: 62,
    w: 108
  },
  {
    x: 20,
    y: 172,
    w: 200
  },
  {
    x: 232,
    y: 172,
    w: 228
  }
];

type NewspaperProps = {
  sections: Picture['sections'];
};

/** The front page of a newspaper with the name of each section over its column. */
function Newspaper({ sections }: NewspaperProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 290"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2,
        bgcolor: '#fafafa'
      }}
    >
      <Sign x={240} y={36} size={28}>
        新聞
      </Sign>
      <path d="M20 26h160M300 26h160M20 32h160M300 32h160" stroke="#90a4ae" />
      <path d="M20 48h440" strokeWidth="3" />
      {sections.map(({ id, ja }, index) => {
        const { x, y, w } = SECTION_PLACES[index];
        const lines = w > 150 ? w - 96 : 0;

        return (
          <g key={id} transform={`translate(${x} ${y})`}>
            <Sign x={w > 150 ? 44 : w / 2} y={26} size={26}>
              {ja}
            </Sign>
            <g transform={`translate(${w > 150 ? 4 : w / 2 - 40} 38)`}>{SECTION_DRAWINGS[id]}</g>
            {lines > 0 && (
              <path
                d={`M96 14h${lines}M96 26h${lines}M96 38h${lines}M96 50h${lines}M96 62h${lines}M96 74h${lines}M96 86h${lines * 0.6}`}
                stroke="#b0bec5"
              />
            )}
          </g>
        );
      })}
      <path d="M226 58v220M346 58v102M20 166h440" stroke="#90a4ae" />
    </Box>
  );
}

const PEOPLE: Record<Picture['people'][number]['id'], ReactNode> = {
  parents: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M18 108c0-24 8-34 32-34s32 10 32 34z" fill="#64b5f6" />
      <circle cx="50" cy="48" r="23" fill={SKIN} />
      <path d="M26 46c-2-32 50-32 48 0-6-1-10-5-12-10-9 4-17 4-24 0-2 5-6 9-12 10z" fill={INK} />
      <path d="M42 49v2M58 49v2M43 59c5 4 9 4 14 0" />
      <path d="M78 108c0-24 8-34 32-34s32 10 32 34z" fill="#f48fb1" />
      <path d="M86 74c-12-22-8-52 24-52s36 30 24 52z" fill="#5d4037" />
      <circle cx="110" cy="50" r="22" fill={SKIN} />
      <path d="M88 46c2-22 42-22 44 0-10-1-17-6-21-12-5 6-13 11-23 12z" fill="#5d4037" />
      <path d="M102 50v2M118 50v2M103 60c5 4 9 4 14 0" />
    </>
  ),
  musician: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      <path d="M30 98c0-22 6-36 20-36s18 10 18 22l-4 14z" fill="#455a64" />
      <circle cx="52" cy="42" r="18" fill={SKIN} />
      <path d="M34 42c-3-28 38-28 36 0-4-1-7-4-9-8-8 5-17 8-27 8z" fill={INK} />
      <path d="M59 44v2M53 52c2 3 5 3 8 1" />
      <path d="M58 72l26 2" strokeWidth="7" stroke={SKIN} />
      <path d="M58 68l26 3M58 76l26 2" />
      {/* An upright piano seen from the side. */}
      <path d="M80 80h20V40h40v66H92V88H80z" fill="#8d6e63" />
      <path d="M80 74h20v6H80z" fill="#ffffff" />
      <path d="M22 98h36M28 98v10M52 98v10" strokeWidth="3" />
      <path d="M100 26V10l14-3v16" />
      <ellipse cx="96" cy="26" rx="5" ry="4" fill={INK} />
      <ellipse cx="110" cy="23" rx="5" ry="4" fill={INK} />
      <path d="M134 28V12c2 5 8 5 8 11" />
      <ellipse cx="130" cy="28" rx="5" ry="4" fill={INK} />
    </>
  ),
  green: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 80c40-12 110-12 160 0v28H0z" fill="#aed581" />
      <path d="M34 90V54h8v36zM110 94V56h10v38z" fill="#8d6e63" />
      <path
        d="M38 12c-16 0-20 14-15 21-12 4-9 25 7 24h20c15 0 16-20 5-24 5-9-3-21-17-21z"
        fill="#66bb6a"
      />
      <path
        d="M115 8c-20 0-25 17-19 26-14 5-10 28 8 27h24c18 0 19-22 6-27 5-11-3-26-19-26z"
        fill="#43a047"
      />
      <path d="M66 96c-6-16 26-16 22 0zM136 100c-4-12 20-12 18 0z" fill="#81c784" />
    </>
  )
};

const ACTIONS: Record<Picture['actions'][number]['id'], ReactNode> = {
  boil: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M50 44h56l10 38H40z" fill="#90a4ae" />
      <path d="M54 44c2-12 46-12 48 0zM78 34v-6M54 50C30 30 40 14 78 14s48 16 24 36" fill="none" />
      <path d="M54 44c2-12 46-12 48 0z" fill="#cfd8dc" />
      <circle cx="78" cy="31" r="4" fill={INK} />
      <path d="M112 66l24-16 6 6-28 24z" fill="#90a4ae" />
      <path d="M144 44c-5-6 5-9 0-16M152 42c-5-6 5-9 0-16" stroke="#4fc3f7" />
      <path d="M36 82h84v6H36z" fill={INK} />
      <path
        d="M50 100c-6-6 2-6 3-11 5 4 7 8 1 12zM76 100c-6-6 2-6 3-11 5 4 7 8 1 12zM102 100c-6-6 2-6 3-11 5 4 7 8 1 12z"
        fill="#ff8a65"
      />
      <path d="M28 104h100" strokeWidth="3" />
    </>
  ),
  wrap: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      <path d="M44 96c-14-28 0-48 36-48s50 20 36 48z" fill="#9575cd" />
      <path
        d="M80 48C66 26 44 20 36 28s14 24 44 20zM80 48c14-22 36-28 44-20s-14 24-44 20z"
        fill="#b39ddb"
      />
      <path d="M70 42h20v14H70z" fill="#7e57c2" />
      <path d="M72 56c-8 12-12 26-12 40M88 56c8 12 12 26 12 40" />
      <circle cx="52" cy="78" r="4" fill="#ffffff" />
      <circle cx="80" cy="78" r="4" fill="#ffffff" />
      <circle cx="108" cy="78" r="4" fill="#ffffff" />
      <path d="M24 98h112" />
    </>
  ),
  pay: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M22 28h80v44H22z" fill="#c5e1a5" />
      <path d="M28 34h68v32H28z" />
      <circle cx="62" cy="50" r="12" fill="#ffffff" />
      <path d="M57 43l5 7 5-7M62 50v8M57 52h10M57 55h10" />
      {/* A hand giving the note. */}
      <path
        d="M160 58l-34-12c-10-3-22 2-34 2-8 0-8 10 0 10h14c-8 2-10 12-2 14l26 6 30-2z"
        fill={SKIN}
      />
      <path d="M146 53l14 5v18l-14 1z" fill="#64b5f6" />
      <circle cx="40" cy="88" r="11" fill="#ffd54f" />
      <circle cx="66" cy="90" r="10" fill="#cfd8dc" />
      <circle cx="40" cy="88" r="3" fill="#ffffff" />
    </>
  ),
  queue: (
    <>
      <path d="M0 0h160v108H0z" fill="#e3f2fd" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#cfd8dc" />
      <path d="M4 30h40v66H4z" fill="#ffe0b2" />
      <path d="M0 24h48l4 14H-2z" fill="#ef5350" />
      <path d="M12 52h22v44H12z" fill="#8d6e63" />
      {[
        {
          x: 66,
          clothes: '#64b5f6',
          hair: INK
        },
        {
          x: 100,
          clothes: '#f48fb1',
          hair: '#5d4037'
        },
        {
          x: 134,
          clothes: '#81c784',
          hair: '#8d6e63'
        }
      ].map(({ x, clothes, hair }) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-6 80v20M6 80v20" strokeWidth="4" />
          <path d="M-12 84V64c0-14 24-14 24 0v20z" fill={clothes} />
          <circle cy="42" r="12" fill={SKIN} />
          <path d="M-7 33c4-8 21-6 19 8 0 8-3 11-6 12 1-8-2-14-13-20z" fill={hair} />
        </g>
      ))}
    </>
  )
};

type Unit42PictureProps = {
  picture: Picture;
};

/** The sections of a newspaper, people and greenery, then four things people do. */
export function Unit42Picture({ picture }: Unit42PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Newspaper sections={picture.sections} />
        <Caption>{picture.paperCaption}</Caption>
      </Box>
      <SheetNote
        lines={[
          `${picture.paperNote} ${picture.sections.map(({ ja, meaning }) => `${ja}: ${meaning}`).join(', ')}.`
        ]}
      />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'
          }}
        >
          {picture.people.map(({ id, ja, meaning }) => (
            <SceneCard key={id} ja={ja} meaning={meaning}>
              {PEOPLE[id]}
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.peopleCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.actions.map(({ id, ja, meaning }) => (
            <SceneCard key={id} ja={ja} meaning={meaning}>
              {ACTIONS[id]}
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.actionsCaption}</Caption>
      </Box>
    </Box>
  );
}
