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
import type { Unit26Card, Unit26Content } from './content.ts';

type SignProps = {
  x: number;
  y: number;
  size: number;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Sign({ x, y, size, children }: SignProps) {
  return (
    <text x={x} y={y} lang="ja" textAnchor="middle" fontSize={size} fill={INK} stroke="none">
      {children}
    </text>
  );
}

type CarProps = {
  x: number;
  y: number;
  color: string;
};

/** A parked car seen from the front. */
function Car({ x, y, color }: CarProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M8 38h10v8H8zM42 38h10v8H42z" fill="#546e7a" />
      <path d="M12 16l6-14h24l6 14z" fill="#e1f5fe" />
      <path d="M4 24a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v14H4z" fill={color} />
      <circle cx="14" cy="27" r="3.5" fill="#fff59d" strokeWidth="2" />
      <circle cx="46" cy="27" r="3.5" fill="#fff59d" strokeWidth="2" />
      <path d="M24 29h12" />
    </g>
  );
}

/** The city hall on the left, the parking lot right beside it. */
function MainScene() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 640 280" sx={DRAWING_SX}>
      <path d="M0 0h640v280H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 214h640v66H0z" fill="#cfd8dc" stroke="none" />
      <path d="M0 214h640" />
      <path d="M36 46h284v168H36z" fill="#ffe0b2" />
      <path d="M26 34h304v14H26z" fill="#bcaaa4" />
      <path d="M178 34V6h34l-6 8 6 8h-34" fill="#81c784" />
      <path d="M96 58h164v44H96z" fill="#ffffff" />
      <Sign x={178} y={93} size={36}>
        市役所
      </Sign>
      <path
        d="M54 118h40v30H54zM108 118h40v30h-40zM208 118h40v30h-40zM262 118h40v30h-40zM54 164h40v30H54zM262 164h40v30h-40z"
        fill="#b3e5fc"
      />
      <path d="M140 160h76v54h-76z" fill="#8d6e63" />
      <path d="M178 160v54" />
      <path d="M352 146h264v68H352z" fill="#eceff1" />
      <path d="M352 214v-60M440 214v-60M528 214v-60M616 214v-60" stroke="#ffffff" strokeWidth="5" />
      <Car x={366} y={164} color="#ef5350" />
      <Car x={542} y={164} color="#42a5f5" />
      <path d="M374 146V40M594 146V40" strokeWidth="4" />
      <rect x="352" y="30" width="264" height="58" rx="6" fill="#1e88e5" />
      <rect x="362" y="38" width="42" height="42" rx="4" fill="#ffffff" />
      <text
        x="383"
        y="72"
        textAnchor="middle"
        fontSize="36"
        fontWeight="700"
        fill="#1e88e5"
        stroke="none"
      >
        P
      </text>
      <text x="508" y="73" lang="ja" textAnchor="middle" fontSize="38" fill="#ffffff" stroke="none">
        駐車場
      </text>
      <path d="M322 246h52M362 236l12 10-12 10" stroke="#e53935" strokeWidth="4" />
      <Sign x={296} y={258} size={34}>
        横
      </Sign>
    </Box>
  );
}

const SCENES: Record<Unit26Card['id'], ReactNode> = {
  hat: (
    <>
      <path d="M0 0h160v108H0z" fill="#fffde7" stroke="none" />
      <ellipse cx="80" cy="74" rx="62" ry="18" fill="#ffcc80" />
      <path d="M44 72c0-34 8-50 36-50s36 16 36 50c-14 8-58 8-72 0z" fill="#ffcc80" />
      <path d="M43 60c16 8 58 8 74 0v13c-16 8-58 8-74 0z" fill="#ef5350" />
    </>
  ),
  pick: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 88h160v20H0z" fill="#c5e1a5" stroke="none" />
      <path d="M0 88h160" />
      {/* An arm reaching down, two fingers around a coin. */}
      <path d="M86 0l-8 24h34l12-24z" fill="#64b5f6" />
      <path
        d="M80 24h28l-2 20c-1 8-5 12-9 18l-6 14c-4 4-9 0-7-5l3-11-9 14c-4 5-11 1-8-5l8-18z"
        fill="#ffe0b2"
      />
      <circle cx="78" cy="78" r="10" fill="#ffd54f" />
      <path d="M78 73v10" />
      <path d="M36 78V38M24 50l12-13 12 13" stroke="#e53935" strokeWidth="4" />
    </>
  ),
  throw: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      <path d="M0 98h160v10H0z" fill="#d1c4e9" stroke="none" />
      <path d="M0 98h160" />
      <path d="M52 52h56l-6 46H58z" fill="#90a4ae" />
      <path d="M46 44h68v9H46z" fill="#b0bec5" />
      <path d="M68 62l3 28M80 62v28M92 62l-3 28" />
      <path d="M68 14l10-6 10 4 6 9-5 10-12 3-10-7z" fill="#ffffff" />
      <path d="M74 16l6 4M86 18l-4 8" strokeWidth="2" />
      <path d="M124 10v26M115 27l9 10 9-10" stroke="#e53935" strokeWidth="4" />
    </>
  ),
  late: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M0 92h160" />
      {/* The bus leaves while someone is still running. */}
      <path d="M92 34h68v50H92z" fill="#66bb6a" />
      <path d="M102 42h22v18h-22zM132 42h28v18h-28z" fill="#e1f5fe" />
      <circle cx="116" cy="85" r="9" fill="#546e7a" />
      <path d="M84 78h-8M84 68h-12" stroke="#90a4ae" />
      <circle cx="50" cy="34" r="10" fill="#ffffff" />
      <path d="M40 32c0-14 20-14 20-1-8 0-12-2-14-4-1 3-3 5-6 5z" fill={INK} />
      <path
        d="M46 46l-8 22M44 50l14 8 8-8M43 51l-13 4-4 10M38 68l12 8-4 14M38 68L26 80l-12-2"
        strokeWidth="5"
      />
      <circle cx="22" cy="20" r="13" fill="#ffffff" />
      <path d="M22 12v8l6 4" />
    </>
  )
};

type Unit26PictureProps = {
  picture: Unit26Content['picture'];
};

/** The city hall with its parking lot beside it, then a hat, picking up, throwing away and being late. */
export function Unit26Picture({ picture }: Unit26PictureProps) {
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
