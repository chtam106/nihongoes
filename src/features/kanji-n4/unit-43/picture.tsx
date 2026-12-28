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
import type { Unit43Content } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

const SKIN = '#ffe0b2';

type Picture = Unit43Content['picture'];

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

type SeasonId = Picture['seasons'][number]['id'];

const GROUND: Record<SeasonId, { sky: string; ground: string }> = {
  spring: {
    sky: '#fce4ec',
    ground: '#c5e1a5'
  },
  summer: {
    sky: '#b3e5fc',
    ground: '#81c784'
  },
  autumn: {
    sky: '#fff3e0',
    ground: '#d7b98a'
  },
  winter: {
    sky: '#e3f2fd',
    ground: '#ffffff'
  }
};

/** What the tree and the sky look like in each season, over the same trunk. */
const SEASONS: Record<SeasonId, ReactNode> = {
  spring: (
    <>
      <path
        d="M80 8c-22 0-30 16-24 27-16 6-10 28 8 26h34c18 2 24-20 8-26 6-12-4-27-26-27z"
        fill="#f8bbd0"
      />
      <g fill="#f06292" stroke="none">
        <circle cx="68" cy="24" r="4" />
        <circle cx="88" cy="20" r="4" />
        <circle cx="62" cy="46" r="4" />
        <circle cx="80" cy="38" r="4" />
        <circle cx="100" cy="46" r="4" />
        <circle cx="98" cy="31" r="4" />
        <circle cx="30" cy="66" r="3" />
        <circle cx="122" cy="72" r="3" />
      </g>
      <path d="M24 98V86M136 98V86" stroke="#388e3c" />
      <circle cx="24" cy="83" r="5" fill="#ffd54f" />
      <circle cx="136" cy="83" r="5" fill="#ef9a9a" />
    </>
  ),
  summer: (
    <>
      <path
        d="M80 8c-22 0-30 16-24 27-16 6-10 28 8 26h34c18 2 24-20 8-26 6-12-4-27-26-27z"
        fill="#43a047"
      />
      <circle cx="136" cy="24" r="12" fill="#ff7043" />
      <path
        d="M136 5v3M136 40v4M117 24h3M152 24h4M122 10l3 3M147 35l3 3M150 10l-3 3M125 35l-3 3"
        stroke="#ff7043"
      />
      <path d="M28 98V68M28 90c8 0 12-4 13-10-8 0-12 4-13 10z" stroke="#388e3c" fill="#81c784" />
      <path
        d="M28 44l4 7 8-2-2 8 7 4-7 4 2 8-8-2-4 7-4-7-8 2 2-8-7-4 7-4-2-8 8 2z"
        fill="#ffd54f"
      />
      <circle cx="28" cy="61" r="7" fill="#8d6e63" />
    </>
  ),
  autumn: (
    <>
      <path
        d="M80 8c-22 0-30 16-24 27-16 6-10 28 8 26h34c18 2 24-20 8-26 6-12-4-27-26-27z"
        fill="#ff8a65"
      />
      <g fill="#e64a19">
        <path d="M34 54c6-8 12-4 10 4-6 4-10 2-10-4zM120 62c6-8 12-4 10 4-6 4-10 2-10-4zM48 78c6-8 12-4 10 4-6 4-10 2-10-4zM106 82c6-8 12-4 10 4-6 4-10 2-10-4z" />
      </g>
      <path
        d="M22 98c6-8 12-4 10 4-6 4-10 2-10-4zM132 98c6-8 12-4 10 4-6 4-10 2-10-4z"
        fill="#ffb74d"
      />
    </>
  ),
  winter: (
    <>
      <path
        d="M80 62V26M80 48L58 30M80 42l20-18M66 37l-2-15M92 31l12 2"
        strokeWidth="4"
        stroke="#8d6e63"
      />
      <g fill="#ffffff" stroke="#90a4ae">
        <circle cx="26" cy="22" r="4" />
        <circle cx="46" cy="50" r="4" />
        <circle cx="120" cy="52" r="4" />
        <circle cx="140" cy="20" r="4" />
        <circle cx="16" cy="66" r="4" />
        <circle cx="118" cy="12" r="4" />
      </g>
      <circle cx="132" cy="88" r="13" fill="#ffffff" />
      <circle cx="132" cy="68" r="9" fill="#ffffff" />
      <path d="M129 66v1M135 66v1M124 77h16" stroke="#ef5350" />
    </>
  )
};

const SCENES: Record<Picture['scenes'][number]['id'], ReactNode> = {
  tickets: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <g transform="rotate(-8 70 40)">
        <rect x="18" y="16" width="100" height="50" rx="4" fill="#ffccbc" />
        <Sign x={68} y={38} size={15}>
          東京 → 大阪
        </Sign>
        <path d="M28 50h40M84 50h24" stroke="#bf360c" />
      </g>
      <g transform="rotate(6 90 72)">
        <rect x="42" y="50" width="100" height="50" rx="4" fill="#ffe0b2" />
        <Sign x={92} y={72} size={15}>
          東京 → 大阪
        </Sign>
        <path d="M52 86h40M108 86h24" stroke="#bf360c" />
      </g>
    </>
  ),
  candle: (
    <>
      <path d="M0 0h160v108H0z" fill="#cfd8dc" stroke="none" />
      <path d="M68 48h24v44H68z" fill="#ffffff" />
      <path d="M68 58c4 8 8 0 8 10s6 6 6-4 6-2 10-8" />
      <path d="M80 48V38" />
      {/* Only smoke is left where the flame was. */}
      <path d="M80 34c-8-8 8-12 0-20M90 28c-6-6 6-9 0-15" stroke="#78909c" />
      <path d="M50 92h60c-2 10-58 10-60 0z" fill="#ffb74d" />
    </>
  ),
  meet: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#cfd8dc" />
      <path d="M56 8h48v22H56z" fill="#ffffff" />
      <Sign x={80} y={25} size={17}>
        出口
      </Sign>
      <path d="M38 80v18M50 80v18M112 80v18M124 80v18" strokeWidth="4" />
      <path d="M30 84V64c0-15 28-15 28 0v20z" fill="#f48fb1" />
      <path d="M56 62l12-20" strokeWidth="6" stroke={SKIN} />
      <circle cx="44" cy="42" r="14" fill={SKIN} />
      <path d="M30 44c-2-24 30-22 28-4-10 0-14-2-18-6-2 5-5 8-10 10z" fill="#5d4037" />
      <path d="M48 43v1M54 43v1M47 49c2 3 5 3 7 0" />
      <path d="M104 84V64c0-15 28-15 28 0v20z" fill="#64b5f6" />
      <circle cx="118" cy="42" r="14" fill={SKIN} />
      <path d="M132 42c2-24-30-22-28-3 8 0 13-2 16-6 2 5 6 8 12 9z" fill={INK} />
      <path d="M108 43v1M114 43v1M108 49c2 3 5 3 7 0" />
      <path d="M130 62l10 14" strokeWidth="3" />
      <path d="M134 76h18v20h-18z" fill="#ffb74d" />
    </>
  )
};

type Unit43PictureProps = {
  picture: Picture;
};

/** One tree in the four seasons, then two tickets, a candle and someone being met. */
export function Unit43Picture({ picture }: Unit43PictureProps) {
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
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            }
          }}
        >
          {picture.seasons.map(({ id, season, ja, meaning }) => (
            <SceneCard key={id} ja={ja} meaning={meaning}>
              <path d="M0 0h160v108H0z" fill={GROUND[id].sky} stroke="none" />
              <path d="M0 90c40-8 120-8 160 0v18H0z" fill={GROUND[id].ground} />
              <path d="M74 92l2-36h9l2 36z" fill="#8d6e63" />
              {SEASONS[id]}
              <circle cx="20" cy="20" r="15" fill="#ffffff" />
              <Sign x={20} y={27} size={20}>
                {season}
              </Sign>
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.seasonsCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.seasonsNote]} />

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
