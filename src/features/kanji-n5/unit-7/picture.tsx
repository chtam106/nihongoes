'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  LINE_SX,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import type { ShopSign, Unit7Content } from './content.ts';

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  gridTemplateRows: '1fr auto'
} as const;

/** A table with a cat on it and a dog under it, in a box of 220 x 200. */
const TABLE = (
  <>
    <path d="M4 192h212" stroke="#b0bec5" />
    <path d="M10 94h200v12H10z" fill="#ffcc80" />
    <path d="M24 106v86M196 106v86" strokeWidth="6" />
    <path
      d="M84 94c-4-24 4-36 22-38V34l10 9h14l10-9v26c-2 8-8 11-14 12 10 6 12 14 11 22z"
      fill="#ffe0b2"
    />
    <path d="M84 92c-20 2-26-14-14-22" />
    <path d="M117 54h.1M131 54h.1" strokeWidth="5" />
    <path d="M121 62l3 3 3-3" strokeWidth="2" />
    <path
      d="M72 192v-28c0-10 6-14 16-14h30c4-12 12-16 24-14 12 1 16 9 22 11 2 10-6 14-16 13-4 6-6 8-6 14v18h-12v-16H86v16z"
      fill="#d7ccc8"
    />
    <path d="M126 138c-10 2-12 14-6 22" fill="#a1887f" />
    <path d="M73 162c-10-2-14-10-12-18" />
    <path d="M144 148h.1M163 148h.1" strokeWidth="5" />
  </>
);

/** A father, a mother and a child side by side, one box of 80 x 120 each. */
const FAMILY: ReactNode[] = [
  <g key="father">
    <path d="M14 118V84q0-18 18-18h16q18 0 18 18v34" fill="#90caf9" />
    <path d="M32 66l8 10 8-10M40 76v28" />
    <circle cx="40" cy="42" r="22" fill="#ffe0b2" />
    <path d="M18 38c2-26 42-26 44 0-8-2-12-6-14-10-8 6-20 9-30 10z" fill="#5d4037" />
    <path d="M27 43h10v7H27zM43 43h10v7H43zM37 45h6" strokeWidth="2" />
    <path d="M34 57q6 4 12 0" strokeWidth="2" />
  </g>,
  <g key="mother">
    <path d="M17 46c-4 18-3 26 0 32h46c3-6 4-14 0-32" fill="#6d4c41" />
    <path d="M14 118V84q0-16 18-16h16q18 0 18 16v34" fill="#f8bbd0" />
    <circle cx="40" cy="44" r="22" fill="#ffe0b2" />
    <path d="M18 46c-2-32 46-32 44 0-10-3-16-9-18-16-6 9-16 14-26 16z" fill="#6d4c41" />
    <path d="M32 47h.1M48 47h.1" strokeWidth="5" />
    <path d="M34 56q6 5 12 0" strokeWidth="2" />
  </g>,
  <g key="child">
    <path d="M22 118v-12q0-12 12-12h12q12 0 12 12v12" fill="#fff59d" />
    <circle cx="40" cy="74" r="20" fill="#ffe0b2" />
    <path d="M20 72c2-24 38-24 40 0-14 0-26-3-30-8-2 4-6 7-10 8z" fill="#5d4037" />
    <path d="M33 78h.1M47 78h.1" strokeWidth="5" />
    <path d="M35 86q5 4 10 0" strokeWidth="2" />
  </g>
];

/** What each section of the shop sells, in a box of 110 x 80. */
const GOODS: Record<ShopSign['id'], ReactNode> = {
  meat: (
    <>
      <path d="M8 58h94l-8 16H16z" fill="#eceff1" />
      <path d="M20 56C10 30 34 10 60 16c26 4 38 20 28 40z" fill="#ef9a9a" />
      <path d="M34 48c-2-12 10-20 24-17 12 2 18 8 16 17" stroke="#ffebee" strokeWidth="5" />
      <circle cx="54" cy="44" r="6" fill="#ffffff" />
    </>
  ),
  fish: (
    <>
      <path d="M8 58h94l-8 16H16z" fill="#eceff1" />
      <path d="M12 38c16-24 48-26 66-4l20-14v34L78 42C60 62 28 60 12 38z" fill="#90caf9" />
      <path d="M36 24c6 8 6 20 0 29M52 30q5 7 0 14M64 32q4 6 0 11" strokeWidth="2" />
      <path d="M25 35h.1" strokeWidth="5" />
    </>
  ),
  drinks: (
    <>
      <path d="M8 74h94" />
      <path d="M22 74V34l6-10V12h10v12l6 10v40z" fill="#c8e6c9" />
      <path d="M22 44h22v16H22z" fill="#ffffff" />
      <path d="M56 32h18v42H56z" fill="#ffcc80" />
      <path d="M56 40h18M56 66h18" strokeWidth="2" />
      <path d="M82 34l4-10h8l4 10v40H82zM86 24v-8h8v8" fill="#ffffff" />
    </>
  )
};

type Unit7PictureProps = {
  picture: Unit7Content['picture'];
};

/** A cat on a table and a dog under it, a family of three, and the signs of a supermarket. */
export function Unit7Picture({ picture }: Unit7PictureProps) {
  const [on, under] = picture.places;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(2, 1fr)'
        },
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={COLUMN_FIGURE_SX}>
        <Box
          sx={[
            DRAWING_CARD_SX,
            {
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              alignItems: 'center',
              columnGap: 2,
              width: '100%',
              maxWidth: 340,
              mx: 'auto',
              px: 2,
              py: 1.5
            }
          ]}
        >
          <Box
            component="svg"
            aria-hidden
            viewBox="0 0 220 200"
            sx={[
              LINE_SX,
              {
                width: '100%',
                gridRow: 'span 2'
              }
            ]}
          >
            {TABLE}
          </Box>
          <WordUnder {...on} />
          <WordUnder {...under} />
        </Box>
        <Caption>{picture.roomCaption}</Caption>
      </Box>

      <Box component="figure" sx={COLUMN_FIGURE_SX}>
        <Box
          sx={[
            DRAWING_CARD_SX,
            {
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              alignContent: 'center',
              width: '100%',
              maxWidth: 340,
              mx: 'auto',
              px: 1,
              py: 1.5
            }
          ]}
        >
          {picture.family.map((member, index) => (
            <div key={member.word}>
              <Box
                component="svg"
                aria-hidden
                viewBox="0 0 80 120"
                sx={[
                  LINE_SX,
                  {
                    width: 88,
                    mx: 'auto',
                    mb: 0.5
                  }
                ]}
              >
                {FAMILY[index]}
              </Box>
              <WordUnder {...member} />
            </div>
          ))}
        </Box>
        <Caption>{picture.familyCaption}</Caption>
      </Box>

      <Box
        component="figure"
        sx={[
          COLUMN_FIGURE_SX,
          {
            gridColumn: '1 / -1'
          }
        ]}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 660,
            mx: 'auto'
          }}
        >
          {picture.signs.map(({ id, word, meaning }) => (
            <Box
              key={id}
              sx={[
                DRAWING_CARD_SX,
                {
                  textAlign: 'center',
                  pb: 1
                }
              ]}
            >
              <Box
                lang="ja"
                sx={{
                  bgcolor: '#2e7d32',
                  color: '#ffffff',
                  fontSize: {
                    xs: '1.5rem',
                    sm: '1.75rem'
                  },
                  lineHeight: 1.6
                }}
              >
                {word}
              </Box>
              <Box
                component="svg"
                aria-hidden
                viewBox="0 0 110 80"
                sx={[
                  LINE_SX,
                  {
                    width: '100%',
                    maxWidth: 120,
                    mx: 'auto',
                    my: 1
                  }
                ]}
              >
                {GOODS[id]}
              </Box>
              {meaning}
            </Box>
          ))}
        </Box>
        <Caption>{picture.shopCaption}</Caption>
      </Box>
      <Box sx={{ gridColumn: '1 / -1' }}>
        <SheetNote lines={[picture.shopNote]} />
      </Box>
    </Box>
  );
}
