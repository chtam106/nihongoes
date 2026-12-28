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
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import type { Unit27Card, Unit27Content } from './content.ts';

type SignProps = {
  x: number;
  y: number;
  children: string;
};

/** Japanese written on the evening sky or the sea, centered on `x`. */
function Sign({ x, y, children }: SignProps) {
  return (
    <text x={x} y={y} lang="ja" textAnchor="middle" fontSize="36" fill="#ffffff" stroke="none">
      {children}
    </text>
  );
}

type FireworkProps = {
  x: number;
  y: number;
  size: number;
  color: string;
};

const RAYS = Array.from({ length: 12 }, (_, index) => index * 30);

/** One burst: twelve rays with a spark at each end. */
function Firework({ x, y, size, color }: FireworkProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} stroke={color} strokeWidth="4">
      {RAYS.map((angle) => (
        <path key={angle} d="M0-12V-34M0-46v.1" transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

/** The sea at night with fireworks and birds, and two people watching from the beach. */
function MainScene() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
      <path d="M0 0h640v300H0z" fill="#303f9f" stroke="none" />
      <Firework x={330} y={66} size={1.15} color="#ffd54f" />
      <Firework x={440} y={100} size={0.8} color="#ff8a80" />
      <Firework x={228} y={104} size={0.75} color="#80deea" />
      <Sign x={540} y={66}>
        花火
      </Sign>
      <path
        d="M56 74c8-12 18-12 24 0 6-12 16-12 24 0M106 104c6-10 14-10 19 0 5-10 13-10 19 0M44 118c5-8 12-8 16 0 4-8 11-8 16 0"
        stroke="#ffffff"
        strokeWidth="4"
      />
      <Sign x={92} y={46}>
        鳥
      </Sign>
      <path d="M0 158h640v110H0z" fill="#0288d1" stroke="none" />
      <path
        d="M0 186c18-18 36-18 48-4 12-14 32-18 48-4 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 48 0 14-14 34-14 64 0"
        stroke="#ffffff"
        strokeWidth="4"
      />
      <Sign x={92} y={230}>
        波
      </Sign>
      <path d="M0 252c100-16 220 12 340-2s200-8 300 2v48H0z" fill="#ffe0b2" />
      {/* Two people seen from behind, sitting on the sand. */}
      <path d="M362 282c0-30 8-42 26-42s26 12 26 42z" fill="#ef5350" />
      <path d="M432 282c0-34 8-46 28-46s28 12 28 46z" fill="#66bb6a" />
      <path d="M372 226c0-22 32-22 32 0v18h-32z" fill="#4e342e" />
      <circle cx="460" cy="220" r="17" fill={INK} />
    </Box>
  );
}

const SCENES: Record<Unit27Card['id'], ReactNode> = {
  sit: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 98h160" />
      <path d="M50 30v68M50 68h40v30" strokeWidth="6" stroke="#8d6e63" />
      <circle cx="72" cy="22" r="13" fill="#ffffff" />
      <path d="M59 20c1-17 26-17 26 0-10 0-14-2-17-5-2 3-5 5-9 5z" fill={INK} />
      <path d="M60 62V46c0-12 24-12 24 0v16z" fill="#64b5f6" />
      <path d="M62 62h40v32M102 94h9" strokeWidth="6" />
      <path d="M78 46l18 10" strokeWidth="5" />
    </>
  ),
  run: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M0 98h160" />
      <circle cx="90" cy="20" r="12" fill="#ffffff" />
      <path d="M78 18c0-16 24-16 24-1-9 0-14-2-16-5-2 4-4 6-8 6z" fill={INK} />
      <path
        d="M84 34L72 62M82 38l18 12 14-10M81 39l-20 6-8 14M72 62l18 12-4 22M72 62L56 80l-22-3"
        strokeWidth="6"
      />
      <path d="M36 30H18M42 44H24M30 58H12" stroke="#ffa000" />
    </>
  ),
  climb: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 108L40 78l24-6 26-34 20-8 22-24 28 34v68z" fill="#81c784" />
      <path d="M118 22l14-16 14 17-8 4-6-5-6 6z" fill="#ffffff" />
      <circle cx="58" cy="26" r="9" fill="#ffffff" />
      <path d="M49 24c0-12 18-12 18 0z" fill="#ef5350" />
      <path d="M54 37l-4 18" strokeWidth="6" />
      <path d="M38 36h10v18H36z" fill="#ffb74d" />
      <path d="M54 40l14 8M50 55l12 6-2 11M50 55l-6 10 2 11" strokeWidth="5" />
      <path d="M70 40l4 26" stroke="#8d6e63" strokeWidth="3.5" />
    </>
  ),
  tool: (
    <>
      <path d="M0 0h160v108H0z" fill="#ede7f6" stroke="none" />
      {/* A hammer, a screwdriver and a pair of scissors. */}
      <path d="M36 38h10v58H36z" fill="#d7a77a" />
      <path d="M22 18h32c8 0 12 6 14 12H54v8H22z" fill="#90a4ae" />
      <path d="M79 14h6v38h-6z" fill="#cfd8dc" />
      <path d="M74 52h16v38c0 8-16 8-16 0z" fill="#ef5350" />
      <path d="M110 14l20 52M138 14l-20 52" strokeWidth="5" stroke="#78909c" />
      <circle cx="113" cy="78" r="11" stroke="#1e88e5" strokeWidth="6" />
      <circle cx="136" cy="78" r="11" stroke="#1e88e5" strokeWidth="6" />
    </>
  )
};

type Unit27PictureProps = {
  picture: Unit27Content['picture'];
};

/** Fireworks, birds and waves seen from the beach, then sitting, running, climbing and tools. */
export function Unit27Picture({ picture }: Unit27PictureProps) {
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
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <MainScene />
        </Box>
        <Caption>{picture.mainCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.mainNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1.5,
              sm: 2
            },
            width: '100%',
            maxWidth: 720,
            mx: 'auto'
          }}
        >
          {picture.cards.map(({ id, ja, meaning }) => (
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
                lang="ja"
                sx={{
                  borderTop: 1,
                  borderColor: INK,
                  pt: 0.5,
                  fontSize: '1.5rem',
                  lineHeight: 1.5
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
        <Caption>{picture.cardsCaption}</Caption>
      </Box>
    </Box>
  );
}
