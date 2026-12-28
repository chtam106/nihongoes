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
import type { Shop, Unit10Content } from './content.ts';

type ShopDrawing = {
  awning: string;
  /** What stands in the window, inside a box 72 wide and 40 high. */
  window: ReactNode;
};

const DRAWINGS: Record<Shop['sign'], ShopDrawing> = {
  お茶: {
    awning: '#a5d6a7',
    window: (
      <>
        <path d="M12 18h28v10a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" fill="#ffffff" />
        <path d="M12 21c-9-2-9 10 1 9M21 13c-3-4 3-5 0-9M30 13c-3-4 3-5 0-9" />
        <path d="M50 24h14v14H50zM52 24v-5h10v5" fill="#c5e1a5" />
      </>
    )
  },
  酒: {
    awning: '#ce93d8',
    window: (
      <>
        <path d="M11 38V18l4-5V3h6v10l4 5v20z" fill="#81c784" />
        <path d="M11 24h14v8H11z" fill="#ffffff" />
        <path d="M32 38V18l4-5V3h6v10l4 5v20z" fill="#bcaaa4" />
        <path d="M32 24h14v8H32z" fill="#ffffff" />
        <path d="M54 26h12l-2 12h-8z" fill="#e1f5fe" />
      </>
    )
  },
  紙: {
    awning: '#ffcc80',
    window: (
      <>
        <path d="M8 34h34v4H8zM10 29h34v5H10zM8 24h34v5H8z" fill="#ffffff" />
        <path d="M54 6v28a6 3 0 0 0 12 0V6" fill="#f8bbd0" />
        <ellipse cx="60" cy="6" rx="6" ry="3" fill="#ffffff" />
        <path d="M14 18l22-10M36 8l4 3-22 10-5 1z" fill="#ffd54f" />
      </>
    )
  },
  写真: {
    awning: '#90caf9',
    window: (
      <>
        <path d="M6 14h9l4-6h12l4 6h9v24H6z" fill="#b0bec5" />
        <circle cx="25" cy="25" r="8" fill="#e1f5fe" />
        <circle cx="25" cy="25" r="3" />
        <path d="M50 10h18v24H50z" fill="#ffffff" />
        <circle cx="59" cy="18" r="3.5" fill="#ffe0c7" />
        <path d="M53 30c0-8 12-8 12 0z" fill="#ef9a9a" />
      </>
    )
  },
  映画: {
    awning: '#ef9a9a',
    window: (
      <>
        <path d="M4 16h40v22H4z" fill="#ffffff" />
        <path d="M4 16L42 5l2 7L6 23z" fill="#78909c" />
        <path d="M14 13l4 6M24 10l4 6M34 7l4 6" />
        <path d="M52 20h16l-3 18H55z" fill="#ffffff" />
        <path d="M57 20l1 18M63 20l-1 18" stroke="#e57373" />
        <path d="M52 20c-1-6 4-6 5-4 1-5 6-5 7 0 2-2 6-1 4 4z" fill="#fff59d" />
      </>
    )
  },
  英語: {
    awning: '#80cbc4',
    window: (
      <>
        <path d="M8 4h56v28H8z" fill="#5f8a6a" />
        <text x="36" y="25" fontSize="19" textAnchor="middle" fill="#ffffff" stroke="none">
          ABC
        </text>
        <path d="M22 38h28v-6H22z" fill="#d7ccc8" />
      </>
    )
  }
};

type ShopFrontProps = {
  sign: Shop['sign'];
};

/** A shop front: the sign with the kanji, a striped awning, the window and the door. */
function ShopFront({ sign }: ShopFrontProps) {
  const { awning, window } = DRAWINGS[sign];

  return (
    <Box component="svg" role="img" aria-label={sign} viewBox="0 0 160 140" sx={DRAWING_SX}>
      <path d="M0 0h160v140H0z" fill="#e3f2fd" stroke="none" />
      <path d="M0 128h160v12H0z" fill="#cfd8dc" stroke="none" />
      <path d="M12 6h136v122H12z" fill="#fff8e1" />
      <path d="M26 12h108v38H26z" fill="#ffffff" />
      <text x="80" y="42" fontSize="31" textAnchor="middle" fill={INK} stroke="none" lang="ja">
        {sign}
      </text>
      <path
        d="M8 58h144v12a9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0z"
        fill={awning}
      />
      <path d="M22 84h76v40H22z" fill="#ffffff" />
      <g transform="translate(24 83)">{window}</g>
      <path d="M108 84h30v44h-30z" fill="#bcaaa4" />
      <path d="M114 90h18v18h-18z" fill="#e1f5fe" />
      <path d="M114 116h3M4 128h152" />
    </Box>
  );
}

type Unit10PictureProps = {
  picture: Unit10Content['picture'];
};

/** A street of six shops, each with the kanji on its sign. */
export function Unit10Picture({ picture }: Unit10PictureProps) {
  return (
    <>
      <Box
        component="figure"
        sx={{
          ...FIGURE_SX,
          mt: 3
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.shops.map(({ sign, meaning }) => (
            <Box
              key={sign}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <ShopFront sign={sign} />
              <Box
                sx={{
                  px: 0.5,
                  py: 1,
                  lineHeight: 1.3
                }}
              >
                {meaning}
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
