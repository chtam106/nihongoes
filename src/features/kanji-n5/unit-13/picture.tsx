'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { Caption, DRAWING_CARD_SX, DRAWING_SX, INK } from '@/features/kanji-n5/drawing.tsx';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { Unit13Content, Unit13Scene } from './content.ts';

/** A cord, a lamp and a table with a vase, the same room by light and in the dark. */
const ROOM = (
  <>
    <path d="M80 0v18" />
    <path d="M62 36l8-18h20l8 18z" />
    <path d="M44 82h72M54 82v18M106 82v18" />
    <path d="M73 82c-5-12 2-14 2-20h10c0 6 7 8 2 20z" />
  </>
);

const TREE = (
  <>
    <path d="M72 102c4-10 4-20 2-32h12c-2 12-2 22 2 32z" fill="#a1887f" />
    <path
      d="M80 8c18-2 30 8 32 20 14 4 16 24 2 32-8 14-58 14-68 0-14-8-12-28 2-32 2-12 14-22 32-20z"
      fill="#a5d6a7"
    />
  </>
);

const MANY_APPLES = [
  [60, 34],
  [80, 24],
  [100, 34],
  [50, 50],
  [70, 48],
  [90, 48],
  [110, 50],
  [62, 62],
  [82, 62],
  [100, 62]
];

const FEW_APPLES = [
  [66, 34],
  [96, 52]
];

type ApplesProps = {
  places: number[][];
};

function Apples({ places }: ApplesProps) {
  return places.map(([x, y]) => (
    <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="#ef5350" strokeWidth="2" />
  ));
}

/** One apple, fresh for good and rotten for bad: a sunny and a rainy sky read as the weather. */
const APPLE =
  'M80 36c-10-8-40-8-42 20-1 22 16 44 30 44 5 0 8-3 12-3s7 3 12 3c14 0 31-22 30-44-2-28-32-28-42-20z';

const SCENES: Record<Unit13Scene, ReactNode> = {
  bright: (
    <>
      <path d="M0 0h160v108H0z" fill="#fffde7" stroke="none" />
      <path d="M62 36L30 108h100L98 36z" fill="#fff59d" stroke="none" />
      <g fill="#ffffff">{ROOM}</g>
      <circle cx="80" cy="39" r="5" fill="#ffca28" />
      <path d="M52 34l-10-5M108 34l10-5M50 46l-11 2M110 46l11 2" stroke="#ffa000" />
    </>
  ),
  dark: (
    <>
      <path d="M0 0h160v108H0z" fill="#455a64" stroke="none" />
      <g fill="#607d8b" stroke="#263238">
        {ROOM}
        <circle cx="80" cy="39" r="5" />
      </g>
    </>
  ),
  many: (
    <>
      {TREE}
      <Apples places={MANY_APPLES} />
    </>
  ),
  few: (
    <>
      {TREE}
      <Apples places={FEW_APPLES} />
    </>
  ),
  long: (
    <>
      <path d="M12 46h16v16H12z" fill="#f48fb1" />
      <path d="M28 46h98v16H28z" fill="#ffd54f" />
      <path d="M126 46l22 8-22 8z" fill="#ffe0b2" />
      <path d="M141 51.5l7 2.5-7 2.5z" fill={INK} />
      <path d="M28 54h98" strokeWidth="1.5" />
    </>
  ),
  short: (
    <>
      <path d="M52 46h16v16H52z" fill="#f48fb1" />
      <path d="M68 46h18v16H68z" fill="#ffd54f" />
      <path d="M86 46l22 8-22 8z" fill="#ffe0b2" />
      <path d="M101 51.5l7 2.5-7 2.5z" fill={INK} />
      <path d="M68 54h18" strokeWidth="1.5" />
    </>
  ),
  heavy: (
    <>
      <path d="M66 40c-10-30 38-30 28 0" strokeWidth="8" />
      <path d="M58 40h44c14 14 18 36 10 54H48c-8-18-4-40 10-54z" fill="#90a4ae" />
      <text
        x="80"
        y="76"
        fill={INK}
        stroke="none"
        fontSize="20"
        fontWeight="700"
        textAnchor="middle"
      >
        50kg
      </text>
      <path d="M20 95h120" />
    </>
  ),
  light: (
    <>
      <path
        d="M48 82C40 50 74 18 122 18c-4 14-10 20-18 24l8 2c-8 14-20 20-30 21l6 4c-12 9-26 12-40 13z"
        fill="#b3e5fc"
      />
      <path d="M34 96C52 68 74 46 104 30" />
      <path d="M20 40c6-4 12-4 18 0M14 54c6-4 12-4 18 0M122 74c6-4 12-4 18 0" strokeWidth="2" />
    </>
  ),
  good: (
    <>
      <path d={APPLE} fill="#ef5350" />
      <path d="M80 34c0-8 2-14 8-20" />
      <path d="M86 24c6-12 18-14 28-10-4 10-16 16-28 10z" fill="#81c784" />
      <path d="M53 52c-3 6-3 13-1 19" stroke="#ffffff" strokeWidth="4" />
      <path d="M128 40v12M122 46h12M30 30v12M24 36h12" stroke="#ffa000" />
    </>
  ),
  bad: (
    <>
      <path d={APPLE} fill="#a1887f" />
      <path d="M80 34c0-8-2-12-8-16" />
      <path d="M52 54c6-8 18-4 16 6s-14 12-18 6c-2-4-1-8 2-12z" fill="#5d4037" stroke="none" />
      <circle cx="98" cy="80" r="7" fill="#5d4037" stroke="none" />
      <circle cx="76" cy="86" r="3.5" fill="#5d4037" stroke="none" />
      <circle cx="100" cy="54" r="7" fill="#4e342e" strokeWidth="2" />
      <path d="M100 54c8 4 12-10 20-6s6 12 12 8" stroke={INK} strokeWidth="10" />
      <path d="M100 54c8 4 12-10 20-6s6 12 12 8" stroke="#c5e1a5" strokeWidth="6" />
      <circle cx="132" cy="55" r="1.5" fill={INK} stroke="none" />
    </>
  ),
  wide: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 46h160v62H0z" fill="#c5e1a5" />
      <path d="M10 46c0-16 14-16 14 0M138 46c0-16 14-16 14 0" fill="#81c784" />
      <circle cx="80" cy="66" r="4.5" fill="#ffffff" strokeWidth="2" />
      <path d="M80 71v11M80 82l-5 9M80 82l5 9M80 75l-8-5M80 75l8-5" strokeWidth="2" />
      <path d="M60 80H18M25 73l-7 7 7 7M100 80h42M135 73l7 7-7 7" stroke="#558b2f" />
    </>
  ),
  narrow: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M0 0h58v108H0zM102 0h58v108h-58z" fill="#d7ccc8" />
      <path
        d="M0 27h58M0 54h58M0 81h58M30 0v27M14 27v27M44 27v27M30 54v27M14 81v27M44 81v27M102 27h58M102 54h58M102 81h58M132 0v27M116 27v27M146 27v27M132 54v27M116 81v27M146 81v27"
        stroke="#a1887f"
        strokeWidth="2"
      />
      <path d="M58 0v108M102 0v108" />
      <circle cx="80" cy="46" r="8" fill="#ffffff" />
      <path d="M80 54v26M80 80l-7 22M80 80l7 22M80 62l-14 8v-12M80 62l14 8v-12" />
    </>
  ),
  early: (
    <>
      <path d="M0 0h160v108H0z" fill="#ffe0b2" stroke="none" />
      <path d="M8 88a26 26 0 0 1 52 0z" fill="#ffb74d" />
      <path d="M34 54v-9M11 64l-6-6M57 64l6-6" />
      <path d="M0 88h160v20H0z" fill="#c5e1a5" />
      <path d="M90 86l-6 8M126 86l6 8" />
      <circle cx="108" cy="58" r="32" fill="#ffffff" />
      <path d="M108 33v5M108 78v5M83 58h5M128 58h5" />
      <path d="M108 58V38" />
      <path d="M108 58l-7 12" strokeWidth="4.5" />
      <circle cx="108" cy="58" r="2.5" fill={INK} />
    </>
  ),
  late: (
    <>
      <path d="M0 0h160v108H0z" fill="#3f51b5" stroke="none" />
      <path d="M44 16a21 21 0 1 0 14 36a18 18 0 0 1-14-36z" fill="#ffe082" />
      <path d="M14 14v8M10 18h8M66 20v6M63 23h6M12 66v6M9 69h6" stroke="#ffe082" strokeWidth="2" />
      <path d="M0 88h160v20H0z" fill="#558b2f" />
      <path d="M90 86l-6 8M126 86l6 8" />
      <circle cx="108" cy="58" r="32" fill="#ffffff" />
      <path d="M108 33v5M108 78v5M83 58h5M128 58h5" />
      <path d="M108 58V38" />
      <path d="M108 58l-12-7" strokeWidth="4.5" />
      <circle cx="108" cy="58" r="2.5" fill={INK} />
    </>
  )
};

type Unit13PictureProps = {
  picture: Unit13Content['picture'];
};

/** Small pictures two by two: bright and dark, many and few, long and short... */
export function Unit13Picture({ picture }: Unit13PictureProps) {
  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        mt: 3,
        display: 'grid',
        gap: 2
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))'
          },
          columnGap: 5,
          rowGap: 2.5,
          width: '100%',
          maxWidth: {
            xs: 400,
            md: 840
          },
          mx: 'auto'
        }}
      >
        {picture.pairs.map((words, pairIndex) => (
          <Box
            key={words[0].scene}
            sx={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 24px minmax(0, 1fr)',
              alignItems: 'center',
              gap: 0.5,
              // The last pair of an odd number sits in the middle, as wide as the others.
              ...(pairIndex === picture.pairs.length - 1 &&
                pairIndex % 2 === 0 && {
                  gridColumn: { md: '1 / -1' },
                  justifySelf: { md: 'center' },
                  width: { md: 'calc(50% - 20px)' }
                })
            }}
          >
            {words.map(({ scene, word, meaning }, index) => (
              <Box
                key={scene}
                sx={{
                  gridColumn: index ? 3 : 1,
                  gridRow: 1,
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
                    // Room for furigana on both cards of a pair, so the two words stay level.
                    height: words.some((item) => item.word.includes('{')) ? '3.75rem' : '2.5rem',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    lineHeight: 1.5
                  }}
                >
                  <span>
                    <FuriganaText {...rubyTextParts(word)} />
                  </span>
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
            <Box
              aria-hidden
              sx={{
                gridColumn: 2,
                gridRow: 1,
                textAlign: 'center',
                fontSize: '1.25rem',
                color: 'text.secondary'
              }}
            >
              ⇔
            </Box>
          </Box>
        ))}
      </Box>
      <Caption>{picture.caption}</Caption>
    </Box>
  );
}
