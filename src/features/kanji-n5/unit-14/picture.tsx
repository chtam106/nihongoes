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
import type { Unit14Content, Unit14Scene } from './content.ts';

type PersonProps = {
  x: number;
  y: number;
  color: string;
};

/** Head and shoulders to the hips; `x`, `y` is the middle of the head. */
function Person({ x, y, color }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-11 42V22c0-14 22-14 22 0v20z" fill={color} />
      <circle r="9.5" fill="#ffffff" />
      <path d="M-9.5-1c0-11 19-11 19 0-6 0-9-1-11-4-2 3-5 4-8 4z" fill={INK} />
    </g>
  );
}

const SCENES: Record<Unit14Scene, ReactNode> = {
  well: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#c5e1a5" stroke="none" />
      <path d="M80 48L60 26M80 48l20-22" strokeWidth="5" stroke="#ef6c00" />
      <path d="M72 44h16v24H72z" fill="#ffb74d" />
      <path d="M74 68L62 80l6 8M86 68l14 8 8-8" strokeWidth="4" />
      <circle cx="80" cy="30" r="11" fill="#ffffff" />
      <path d="M69 28c2-13 20-13 22 0-8 0-11-2-13-5-2 3-5 5-9 5z" fill={INK} />
      <path d="M76 34c2 3 6 3 8 0" strokeWidth="2" />
      <path d="M36 40l-9-4M34 54l-10 2M124 40l9-4M126 54l10 2" stroke="#ffa000" />
    </>
  ),
  kind: (
    <>
      <path d="M0 0h160v108H0z" fill="#cfd8dc" stroke="none" />
      <path d="M16 14l-4 12M34 6l-4 12M146 14l-4 12M130 6l-4 12M12 52l-4 12M150 52l-4 12M22 80l-4 12M142 80l-4 12" />
      <path d="M36 44c4-38 84-38 88 0-10-7-20-7-29 0-9-7-21-7-30 0-9-7-19-7-29 0z" fill="#ef5350" />
      <path d="M80 41v36" />
      <Person x={56} y={62} color="#90caf9" />
      <Person x={104} y={62} color="#f8bbd0" />
      <path d="M66 84l14-7" />
      <path d="M0 105h160" />
    </>
  ),
  handy: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      <rect x="54" y="6" width="52" height="96" rx="8" fill="#ffffff" />
      <path d="M74 12h12" />
      <rect x="61" y="22" width="17" height="17" rx="4" fill="#a5d6a7" />
      <path d="M65 34l3-7 4 5 3-6" strokeWidth="2" />
      <rect x="83" y="22" width="17" height="17" rx="4" fill="#90caf9" />
      <path d="M91.5 26v5l4 2" strokeWidth="2" />
      <rect x="61" y="45" width="17" height="17" rx="4" fill="#ffcc80" />
      <circle cx="69.5" cy="53.5" r="4" strokeWidth="2" />
      <rect x="83" y="45" width="17" height="17" rx="4" fill="#f48fb1" />
      <path d="M89 58V50l7-1v7" strokeWidth="2" />
      <rect x="61" y="68" width="39" height="15" rx="4" fill="#fff59d" />
      <path d="M67 75.5h27" strokeWidth="2" />
      <circle cx="80" cy="93" r="3.5" />
      <path d="M40 36l-9-4M40 54H29M40 72l-9 4M120 36l9-4M120 54h11M120 72l9 4" stroke="#ab47bc" />
    </>
  ),
  famous: (
    <>
      <path d="M0 0h160v108H0z" fill="#b3e5fc" stroke="none" />
      <path d="M8 92L62 24c10-6 26-6 36 0l54 68z" fill="#7986cb" />
      <path d="M44 47l18-23c10-6 26-6 36 0l18 23-10-3-9 8-9-9-9 10-9-9-9 7-7-7z" fill="#ffffff" />
      <path d="M0 92h160v16H0z" fill="#a5d6a7" />
      <path
        d="M22 14l2.5 6 6.5.5-5 4 1.5 6.5-5.5-3.5L16.5 31l1.5-6.5-5-4 6.5-.5zM138 14l2.5 6 6.5.5-5 4 1.5 6.5-5.5-3.5-5.5 3.5 1.5-6.5-5-4 6.5-.5z"
        fill="#ffd54f"
        strokeWidth="1.5"
      />
    </>
  ),
  light: (
    <>
      <path d="M0 0h160v108H0z" fill="#fffde7" stroke="none" />
      <path d="M80 0v14" />
      <path d="M70 14h20v14H70zM70 21h20" fill="#cfd8dc" />
      <path d="M70 28c0 12-15 16-15 34a25 25 0 0 0 50 0c0-18-15-22-15-34z" fill="#ffee58" />
      <path d="M73 34v14l7 8 7-8V34" strokeWidth="2" />
      <path
        d="M40 40l-10-6M36 62H24M42 82l-9 7M120 40l10-6M124 62h12M118 82l9 7"
        stroke="#ffa000"
      />
    </>
  ),
  work: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <Person x={58} y={40} color="#90caf9" />
      <path d="M12 82h136M24 82v26M136 82v26" strokeWidth="4" />
      <path d="M82 78l8-30h40l-8 30z" fill="#ffffff" />
      <path d="M70 80h56" strokeWidth="4" />
      <path d="M22 80V64h16v16M38 68c8 0 8 9 0 9" fill="#ffffff" />
      <path d="M122 14h24v24h-24zM134 26v-7M134 26h5" fill="#ffffff" strokeWidth="2" />
    </>
  )
};

/** The street with the way down, and the train under it. */
const SUBWAY = (
  <>
    <path d="M0 0h640v150H0z" fill="#e1f5fe" stroke="none" />
    <g fill="#ffffff">
      <path d="M452 150V34h72v116zM532 150V66h84v84z" />
      <path
        d="M464 48h16v14h-16zM496 48h16v14h-16zM464 76h16v14h-16zM496 76h16v14h-16zM464 104h16v14h-16zM496 104h16v14h-16zM546 80h20v16h-20zM582 80h20v16h-20zM546 110h20v16h-20z"
        fill="#fff59d"
        strokeWidth="2"
      />
      <path d="M582 110h20v40h-20z" fill="#bcaaa4" strokeWidth="2" />
    </g>
    <path d="M0 150h640v190H0z" fill="#bcaaa4" stroke="none" />
    <path d="M0 150h96M208 150h432" strokeWidth="4" />
    <path d="M224 194h416v132H224z" fill="#eceff1" />
    <path
      d="M96 150h112v44h16v132H262v-14h-22v-20h-22v-20h-22v-20h-22v-20h-22v-20h-22v-20h-22v-20H96z"
      fill="#eceff1"
      stroke="none"
    />
    <path d="M96 150v22h22v20h22v20h22v20h22v20h22v20h22v20h22v34H640" />
    <path d="M208 150v44h432" />
    <path d="M112 112l104 98" stroke="#78909c" strokeWidth="4" />
    <path d="M88 150V62h128v88" strokeWidth="4" />
    <path d="M76 22h152v44H76z" fill="#1565c0" />
    <text x="152" y="55" fill="#ffffff" stroke="none" fontSize="32" textAnchor="middle" lang="ja">
      地下鉄
    </text>
    <path d="M290 150V56M392 150V56" strokeWidth="4" />
    <path d="M278 32h126v90H278z" fill="#ffffff" />
    <path d="M278 32h126v38H278z" fill="#fff59d" />
    <text x="341" y="62" fill={INK} stroke="none" fontSize="32" textAnchor="middle" lang="ja">
      地図
    </text>
    <path d="M290 84h102M290 106h102M314 74v44M358 74v44" stroke="#90a4ae" />
    <circle cx="336" cy="95" r="5" fill="#ef5350" strokeWidth="2" />
    <Person x={426} y={106} color="#ffcc80" />
    <path d="M336 218h304v92H336c-10 0-14-8-14-20 0-42 4-72 14-72z" fill="#ffffff" />
    <path d="M323 282h317v14H323z" fill="#ef6c00" strokeWidth="2" />
    <path
      d="M334 232h26v34h-29zM376 232h44v34h-44zM484 232h44v34h-44zM592 232h48v34h-48z"
      fill="#b3e5fc"
      strokeWidth="2"
    />
    <path d="M434 228h36v78h-36zM452 228v78M542 228h36v78h-36zM560 228v78" strokeWidth="2" />
    <circle cx="331" cy="275" r="3" fill="#fff59d" strokeWidth="2" />
    <Person x={286} y={282} color="#f8bbd0" />
  </>
);

type Unit14PictureProps = {
  picture: Unit14Content['picture'];
};

/** The way down to the subway, then six words with a small picture each. */
export function Unit14Picture({ picture }: Unit14PictureProps) {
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
            mx: 'auto',
            border: 1,
            borderColor: INK,
            borderRadius: 2,
            overflow: 'hidden'
          }}
        >
          <Box component="svg" aria-hidden viewBox="0 0 640 336" sx={DRAWING_SX}>
            {SUBWAY}
          </Box>
        </Box>
        <Caption>{picture.subwayCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ scene, word, meaning }) => (
            <Box
              key={scene}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[scene]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  borderTop: 1,
                  borderColor: INK,
                  pt: 0.5,
                  fontSize: '1.5rem',
                  lineHeight: 1.5
                }}
              >
                {word}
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
