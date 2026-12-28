'use client';

import { Fragment, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  INK,
  LINE_SX,
  PictureWord,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import type { PicturePair, Unit6Content } from './content.ts';

const SHIRT_COLORS = {
  blue: '#64b5f6',
  white: '#ffffff',
  red: '#ef5350',
  black: '#263238'
} as const;

type ShirtColor = keyof typeof SHIRT_COLORS;

type ShirtProps = {
  color: ShirtColor;
};

/** A shirt with a collar and buttons, drawn in a 100 x 92 box. */
function Shirt({ color }: ShirtProps) {
  const line = color === 'black' ? '#b0bec5' : INK;

  return (
    <>
      <path
        d="M36 12L12 24 4 50l15 5 5-13v42h52V42l5 13 15-5-8-26-24-12z"
        fill={SHIRT_COLORS[color]}
      />
      <path d="M36 12l14 14 14-14-5-4H41z" fill={SHIRT_COLORS[color]} stroke={line} />
      <path d="M50 26v58M24 42l2-10M76 42l-2-10" stroke={line} strokeWidth="2" />
      <path d="M55 38h.1M55 52h.1M55 66h.1" stroke={line} strokeWidth="4" />
    </>
  );
}

const HANDBAG = (
  <>
    <path d="M22 60c0-26 36-26 36 0" />
    <path d="M12 58h56l6 42H6z" fill="#f8bbd0" />
    <path d="M12 58h56l1 10H11z" fill="#f48fb1" />
    <path d="M35 68h10v8H35z" fill="#ffd54f" />
  </>
);

const TOTE = (
  <>
    <path d="M27 62V48q0-6 6-6h14q6 0 6 6v14" />
    <path d="M12 58h56v42H12z" fill="#fff3e0" />
  </>
);

type PriceTagProps = {
  price: string;
};

function PriceTag({ price }: PriceTagProps) {
  return (
    <>
      <path d="M4 8h72v22H4z" fill="#fffde7" />
      <text x="40" y="25" fill={INK} stroke="none" fontSize="15" textAnchor="middle" lang="ja">
        {price}
      </text>
    </>
  );
}

/** The two drawings of a pair, each in a box of 80 x 110. */
const PAIRS: Record<PicturePair['id'], [ReactNode, ReactNode]> = {
  price: [
    <Fragment key="left">
      {HANDBAG}
      <PriceTag price="¥98,000" />
    </Fragment>,
    <Fragment key="right">
      {TOTE}
      <PriceTag price="¥500" />
    </Fragment>
  ],
  size: [
    <Fragment key="left">
      <path d="M4 40h54v48q0 12-12 12H16q-12 0-12-12z" fill="#ffcc80" />
      <path d="M58 52h8q10 0 10 12t-10 12h-8" />
      <path d="M20 28c-5-6 5-8 0-15M40 28c-5-6 5-8 0-15" stroke="#90a4ae" />
    </Fragment>,
    <Fragment key="right">
      <path d="M27 76h22v18q0 6-6 6H33q-6 0-6-6z" fill="#ffcc80" />
      <path d="M49 81h4q5 0 5 5t-5 5h-4" />
      <path d="M38 69c-3-4 3-5 0-9" stroke="#90a4ae" />
    </Fragment>
  ],
  age: [
    <Fragment key="left">
      <path d="M12 58h56v42H12z" fill="#ffffff" />
      <path d="M4 58l36-32 36 32z" fill="#ef9a9a" />
      <path d="M20 72h14v14H20z" fill="#b3e5fc" />
      <path d="M45 100V72h14v28" fill="#a5d6a7" />
      <path d="M12 12v12M6 18h12M68 8v12M62 14h12" stroke="#ffb300" />
    </Fragment>,
    <Fragment key="right">
      <path d="M12 58h56v42H12z" fill="#d7ccc8" />
      <path d="M4 58l36-32 36 32z" fill="#a1887f" />
      <path d="M44 38l12 4-3 9-12-3z" fill="#efebe9" />
      <path d="M20 72h14v14H20zM20 72l14 14M34 72L20 86" fill="#90a4ae" />
      <path d="M45 100V72h14v28" fill="#8d6e63" />
      <path d="M12 66l8-1M68 62l-6 5 4 6-5 5M12 92l7-2 2 5" strokeWidth="2" />
    </Fragment>
  ]
};

type TaskFigureProps = {
  /** `shirt-red`, `boxes-small`... */
  name: string;
};

/** A shirt of one color, or a big and a small box with an arrow at one of them. */
export function TaskFigure({ name }: TaskFigureProps) {
  const [thing, detail] = name.split('-');

  return (
    <>
      {thing === 'shirt' && (
        <Box
          component="svg"
          aria-hidden
          viewBox="0 0 100 92"
          sx={[
            LINE_SX,
            {
              width: 104,
              mb: 1
            }
          ]}
        >
          <Shirt color={detail as ShirtColor} />
        </Box>
      )}
      {thing === 'boxes' && (
        <Box
          component="svg"
          aria-hidden
          viewBox="0 0 190 112"
          sx={[
            LINE_SX,
            {
              width: 190,
              mb: 1
            }
          ]}
        >
          <path d="M8 46h78v62H8z" fill="#ffcc80" />
          <path d="M8 46l12-14h78L86 46zM86 46l12-14v62l-12 14z" fill="#ffe0b2" />
          <path d="M47 46v16" />
          <path d="M136 84h26v24h-26z" fill="#ffcc80" />
          <path d="M136 84l6-7h26l-6 7zM162 84l6-7v24l-6 7z" fill="#ffe0b2" />
          <path
            d={detail === 'big' ? 'M53 3v18M45 14l8 9 8-9' : 'M152 48v18M144 59l8 9 8-9'}
            stroke="#d32f2f"
            strokeWidth="4"
          />
        </Box>
      )}
    </>
  );
}

const SHIRT_ORDER: ShirtColor[] = ['blue', 'white', 'red', 'black'];

type Unit6PictureProps = {
  picture: Unit6Content['picture'];
};

/** Three pairs of opposites, four shirts, and the price board of a coffee stand. */
export function Unit6Picture({ picture }: Unit6PictureProps) {
  const { pairs, shirts, menu } = picture;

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
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(3, 1fr)'
            },
            gap: 2,
            width: '100%',
            maxWidth: {
              xs: 320,
              sm: 720
            },
            mx: 'auto'
          }}
        >
          {pairs.map(({ id, left, right }) => (
            <Box
              key={id}
              sx={[
                DRAWING_CARD_SX,
                {
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  textAlign: 'center',
                  px: 1,
                  pt: 1.5,
                  pb: 1
                }
              ]}
            >
              {PAIRS[id].map((drawing, index) => (
                <Box
                  key={index}
                  component="svg"
                  aria-hidden
                  viewBox="0 0 80 104"
                  sx={[
                    LINE_SX,
                    {
                      width: 84,
                      mx: 'auto',
                      mb: 0.5
                    }
                  ]}
                >
                  {drawing}
                </Box>
              ))}
              <WordUnder {...left} />
              <WordUnder {...right} />
            </Box>
          ))}
        </Box>
        <Caption>{picture.pairsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={[
            DRAWING_CARD_SX,
            {
              width: '100%',
              maxWidth: {
                xs: 320,
                sm: 560
              },
              mx: 'auto',
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(4, 1fr)'
              },
              rowGap: 2,
              textAlign: 'center',
              px: 1,
              py: 2
            }
          ]}
        >
          {shirts.map((shirt, index) => (
            <div key={shirt.word}>
              <Box
                component="svg"
                aria-hidden
                viewBox="0 0 100 92"
                sx={[
                  LINE_SX,
                  {
                    width: 92,
                    mx: 'auto',
                    mb: 0.5
                  }
                ]}
              >
                <Shirt color={SHIRT_ORDER[index]} />
              </Box>
              <WordUnder {...shirt} />
            </div>
          ))}
        </Box>
        <Caption>{picture.shirtsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto auto auto',
            alignItems: 'baseline',
            justifyContent: 'center',
            columnGap: 3,
            rowGap: 0.5,
            width: '100%',
            maxWidth: 420,
            mx: 'auto',
            border: 4,
            borderColor: '#8d6e63',
            borderRadius: 2,
            bgcolor: '#fffdf5',
            color: INK,
            px: 2,
            py: 2
          }}
        >
          <Box
            lang="ja"
            sx={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              fontSize: '1.375rem'
            }}
          >
            コーヒー
          </Box>
          {menu.map(({ size, price, meaning }) => (
            <Fragment key={size}>
              <SpeakingBox word={size} meaning={meaning}>
                <PictureWord word={size} />
              </SpeakingBox>
              <Box
                lang="ja"
                sx={{
                  fontSize: '1.25rem',
                  whiteSpace: 'nowrap'
                }}
              >
                {price}
              </Box>
              <div>{meaning}</div>
            </Fragment>
          ))}
        </Box>
        <Caption>{picture.menuCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.menuNote]} />
    </Box>
  );
}
