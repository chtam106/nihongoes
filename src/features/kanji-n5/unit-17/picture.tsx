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
import type { Unit17Content, Unit17Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type BuildingProps = {
  /** Middle of the building. */
  x: number;
  /** The ground it stands on. */
  y: number;
  width: number;
  label: string;
  color: string;
};

/** A building with its name on the sign, a door and two windows. */
function Building({ x, y, width, label, color }: BuildingProps) {
  const left = x - width / 2;

  return (
    <>
      <path d={`M${left} ${y}v-64h${width}v64z`} fill={color} />
      <path d={`M${left - 5} ${y - 64}h${width + 10}v-8h${-width - 10}z`} fill="#ffffff" />
      <path d={`M${left + 8} ${y - 57}h${width - 16}v24h${16 - width}z`} fill="#ffffff" />
      <text x={x} y={y - 38.5} fill={INK} stroke="none" fontSize="18" textAnchor="middle" lang="ja">
        {label}
      </text>
      <path d={`M${x - 9} ${y}v-24h18v24M${x} ${y - 24}v24`} fill="#b3e5fc" />
      <path
        d={`M${left + 8} ${y - 24}h10v12h-10zM${left + width - 18} ${y - 24}h10v12h-10z`}
        fill="#fff9c4"
      />
    </>
  );
}

type TreeProps = {
  x: number;
  y: number;
};

function Tree({ x, y }: TreeProps) {
  return (
    <>
      <path d={`M${x} ${y}v-14`} strokeWidth="4" stroke="#8d6e63" />
      <circle cx={x} cy={y - 22} r="11" fill="#81c784" />
    </>
  );
}

/** Two crossing roads, a library, a cinema, a bank, a station and the speaker's house. */
function TownMap() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 400 276"
      sx={{
        ...SVG_SX,
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h400v276H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 106h400v26H0zM182 0h26v276h-26z" fill="#cfd8dc" stroke="none" />
      <path
        d="M6 119h18M42 119h18M78 119h18M114 119h18M150 119h18M224 119h18M260 119h18M296 119h18M332 119h18M368 119h18M195 8v16M195 42v16M195 76v16M195 146v16M195 180v16M195 214v16M195 248v16"
        stroke="#ffffff"
      />
      <Building x={80} y={98} width={92} label="図書館" color="#ffe0b2" />
      <Building x={292} y={98} width={92} label="映画館" color="#e1bee7" />
      <Tree x={152} y={98} />
      <Tree x={226} y={98} />
      <Tree x={364} y={98} />
      <Tree x={20} y={98} />
      <g transform="translate(0 24)">
        <Building x={50} y={224} width={72} label="銀行" color="#c5cae9" />
        <Building x={136} y={224} width={58} label="駅" color="#ffccbc" />
        <path d="M0 236h176M0 244h176" stroke="#78909c" />
        <path
          d="M10 233v14M28 233v14M46 233v14M64 233v14M82 233v14M100 233v14M118 233v14M136 233v14M154 233v14M172 233v14"
          stroke="#78909c"
        />
        {/* The speaker in front of the house. */}
        <path d="M318 238v-32h52v32z" fill="#fff9c4" />
        <path d="M310 206l34-24 34 24z" fill="#ef9a9a" />
        <path d="M350 238v-20h12v20z" fill="#b3e5fc" />
        <path d="M326 214h14v11h-14z" fill="#ffffff" />
        <path d="M276 238c0-14 4-19 12-19s12 5 12 19z" fill="#90caf9" />
        <circle cx="288" cy="209" r="10" fill="#ffffff" />
        <path d="M278 208c1-13 19-13 20-1-6 0-9-2-11-4-2 3-5 5-9 5z" fill={INK} />
      </g>
      <path
        d="M236 138h134q8 0 8 8v40q0 8-8 8h-68l-9 16-3-16h-54q-8 0-8-8v-40q0-8 8-8z"
        fill="#ffffff"
      />
      <text fill={INK} stroke="none" fontSize="19" textAnchor="middle" lang="ja">
        <tspan x="303" y="161">
          この町に
        </tspan>
        <tspan x="303" y="184">
          住んでいます。
        </tspan>
      </text>
    </Box>
  );
}

const SCENES: Record<Unit17Scene['id'], ReactNode> = {
  clothes: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      {/* A coat rail, and someone with one arm in the sleeve. */}
      <path d="M14 22h46M20 22v74M54 22v74M12 96h16M46 96h16" />
      <path d="M37 22v5M37 27l-13 9v30h26V36z" fill="#aed581" />
      <path d="M74 108V68q0-14 14-14h20q14 0 14 14v40z" fill="#64b5f6" />
      <path d="M98 54v54M90 54l8 10 8-10" fill="#ffffff" />
      <path d="M98 74h.1M98 88h.1" strokeWidth="4" />
      <path d="M80 60c-10 4-14 16-6 24l18-6M116 60c12-4 22-14 24-28" strokeWidth="9" />
      <path
        d="M80 60c-10 4-14 16-6 24l18-6M116 60c12-4 22-14 24-28"
        stroke="#64b5f6"
        strokeWidth="5.5"
      />
      <circle cx="140" cy="29" r="4.5" fill="#ffffff" />
      <circle cx="93" cy="78" r="4.5" fill="#ffffff" />
      <circle cx="98" cy="36" r="16" fill="#ffffff" />
      <path d="M82 34c2-18 30-18 32 0-9-1-14-4-17-7-3 4-8 7-15 7z" fill={INK} />
      <path d="M92 40v1M104 40v1M94 46c3 2 5 2 8 0" />
    </>
  ),
  music: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8eaf6" stroke="none" />
      {/* Someone with headphones, notes around. */}
      <path d="M46 108c0-26 12-34 34-34s34 8 34 34z" fill="#ffb74d" />
      <circle cx="80" cy="50" r="22" fill="#ffffff" />
      <path d="M58 48c2-26 42-26 44 0-13-1-19-5-23-10-4 5-11 10-21 10z" fill={INK} />
      <path d="M56 50c-2-36 50-36 48 0" strokeWidth="4" />
      <path d="M51 46h8v16h-8zM101 46h8v16h-8z" fill="#e57373" />
      <path d="M69 54c2-2 4-2 6 0M85 54c2-2 4-2 6 0M75 62c3 3 7 3 10 0" />
      <path d="M22 44V20l16-4v24M120 34V12l16 4v22M132 78V60" />
      <path d="M132 60c2 6 9 6 8 13" />
      <circle cx="18" cy="45" r="4.5" fill={INK} />
      <circle cx="34" cy="41" r="4.5" fill={INK} />
      <circle cx="116" cy="35" r="4.5" fill={INK} />
      <circle cx="132" cy="39" r="4.5" fill={INK} />
      <circle cx="128" cy="79" r="4.5" fill={INK} />
    </>
  ),
  bag: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f2f1" stroke="none" />
      <path d="M54 108V70q0-14 14-14h16q14 0 14 14v38z" fill="#81c784" />
      <path d="M92 62c8 4 13 12 14 20" strokeWidth="9" />
      <path d="M92 62c8 4 13 12 14 20" stroke="#81c784" strokeWidth="5.5" />
      <path d="M60 62c-7 6-9 16-8 28" strokeWidth="9" />
      <path d="M60 62c-7 6-9 16-8 28" stroke="#81c784" strokeWidth="5.5" />
      <circle cx="52" cy="93" r="4.5" fill="#ffffff" />
      <circle cx="76" cy="36" r="16" fill="#ffffff" />
      <path d="M60 34c2-18 30-18 32 0-9-1-14-4-17-7-3 4-8 7-15 7z" fill={INK} />
      <path d="M71 40v1M82 40v1M73 46c3 2 5 2 8 0" />
      {/* The bag hangs from the hand. */}
      <path d="M94 88q0-6 6-6h16q6 0 6 6" strokeWidth="3.5" />
      <path d="M84 88h48v18H84z" fill="#a1887f" />
      <path d="M84 95h20M112 95h20M104 92h8v7h-8z" />
      <circle cx="108" cy="82" r="4.5" fill="#ffffff" />
    </>
  )
};

type Unit17PictureProps = {
  picture: Unit17Content['picture'];
};

/** The map of a town, then putting on clothes, music and carrying a bag. */
export function Unit17Picture({ picture }: Unit17PictureProps) {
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
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <TownMap />
        </Box>
        <Caption>{picture.mapCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.mapNote]} />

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
                  px: 0.5,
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
                  px: 0.75,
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
