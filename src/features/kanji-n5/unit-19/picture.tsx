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
import type { Relative, Unit19Content, Unit19Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type Look = {
  color: string;
  /** Behind the face: long hair, plaits. */
  back?: ReactNode;
  /** Over the face: the fringe, glasses, a cap. */
  front: ReactNode;
  /** The two youngest are drawn smaller. */
  small?: boolean;
};

const LOOKS: Record<Relative['id'], Look> = {
  father: {
    color: '#90a4ae',
    front: (
      <>
        <path d="M20 32c-1-22 41-22 40 0-4-1-6-5-7-9-8 3-18 3-26 0-1 4-3 8-7 9z" fill={INK} />
        <circle cx="33" cy="35" r="5" />
        <circle cx="47" cy="35" r="5" />
        <path d="M38 35h4M35 46c3-3 7-3 10 0z" fill={INK} />
      </>
    )
  },
  mother: {
    color: '#ce93d8',
    back: <path d="M19 52c-6-44 48-44 42 0z" fill="#6d4c41" />,
    front: (
      <>
        <path d="M22 33c1-18 35-18 36 0-9 0-15-4-18-9-4 5-10 9-18 9z" fill="#6d4c41" />
        <circle cx="40" cy="12" r="7" fill="#6d4c41" />
        <path d="M34 36v1M46 36v1M35 44c3 3 7 3 10 0" />
      </>
    )
  },
  olderBrother: {
    color: '#81c784',
    front: (
      <>
        <path
          d="M20 33c0-24 42-24 40 0-3-1-5-4-6-8l-6 3-3-5-7 6-4-4-7 6c-2 1-5 2-7 2z"
          fill={INK}
        />
        <path d="M34 36v1M46 36v1M35 44c3 3 7 3 10 0" />
      </>
    )
  },
  olderSister: {
    color: '#f48fb1',
    back: <path d="M18 64c-4-14 0-24 2-34 4-20 36-20 40 0 2 10 6 20 2 34z" fill="#4e342e" />,
    front: (
      <>
        <path d="M22 34c1-19 35-19 36 0-4-2-7-6-8-11-8 6-18 9-28 11z" fill="#4e342e" />
        <path d="M34 36v1M46 36v1M35 44c3 3 7 3 10 0" />
      </>
    )
  },
  me: {
    color: '#ffb74d',
    front: (
      <>
        <path d="M20 34c-1-25 41-25 40 0-9-1-15-5-19-10-5 6-12 10-21 10z" fill={INK} />
        <path d="M34 36v1M46 36v1M34 43c4 4 8 4 12 0" />
      </>
    )
  },
  youngerBrother: {
    color: '#64b5f6',
    small: true,
    front: (
      <>
        <path d="M21 30c0-22 38-22 38 0z" fill="#ef5350" />
        <path d="M21 30h47c0-4-4-6-9-6" fill="#ef5350" />
        <path d="M34 37v1M46 37v1M35 45c3 3 7 3 10 0" />
      </>
    )
  },
  youngerSister: {
    color: '#fff176',
    small: true,
    back: (
      <path
        d="M22 34c-12-2-14 10-10 20 6 0 12-6 12-14zM58 34c12-2 14 10 10 20-6 0-12-6-12-14z"
        fill="#6d4c41"
      />
    ),
    front: (
      <>
        <path d="M21 34c0-24 38-24 38 0-8-1-15-4-19-10-4 6-11 9-19 10z" fill="#6d4c41" />
        <path d="M34 37v1M46 37v1M35 45c3 3 7 3 10 0" />
      </>
    )
  }
};

type PersonProps = {
  person: Relative;
};

/** One of the family with the word and its meaning below. */
function Person({ person }: PersonProps) {
  const { color, back, front, small } = LOOKS[person.id];

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        component="svg"
        aria-hidden
        viewBox="0 0 80 82"
        sx={{
          ...SVG_SX,
          maxWidth: 88,
          mx: 'auto'
        }}
      >
        <g transform={small ? 'translate(7 14.5) scale(.82)' : undefined}>
          {back}
          <path d="M14 82c0-18 8-26 26-26s26 8 26 26z" fill={color} />
          <circle cx="40" cy="36" r="19" fill="#ffffff" />
          {front}
        </g>
      </Box>
      <Box
        lang="ja"
        sx={{
          mt: 0.5,
          fontSize: {
            xs: '1.125rem',
            sm: '1.375rem'
          },
          lineHeight: 1.5,
          whiteSpace: 'nowrap'
        }}
      >
        {person.ja}
      </Box>
      <Box
        sx={{
          lineHeight: 1.3,
          // Two long English words side by side stay apart on a phone.
          letterSpacing: {
            xs: '-0.03em',
            sm: 'normal'
          }
        }}
      >
        {person.meaning}
      </Box>
    </Box>
  );
}

const LINE = `2px solid ${INK}`;

type FamilyTreeProps = {
  parents: Relative[];
  siblings: Relative[];
};

/** The parents above, their five children below from the oldest to the youngest. */
function FamilyTree({ parents, siblings }: FamilyTreeProps) {
  const [father, mother] = parents;

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 640,
        mx: 'auto',
        color: 'text.primary'
      }}
    >
      <Box
        sx={{
          display: 'grid',
          // As wide as the children, so every head has the same size.
          gridTemplateColumns: '20% 20% 20%',
          justifyContent: 'center'
        }}
      >
        <Person person={father} />
        {/* The line between the parents, and the one going down from its middle. */}
        <Box
          aria-hidden
          sx={{
            position: 'relative',
            borderTop: LINE,
            mt: 5,
            mx: -0.5,
            '&::after': {
              content: '""',
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              borderLeft: LINE,
              ml: '-1px'
            }
          }}
        />
        <Person person={mother} />
      </Box>
      <Box
        aria-hidden
        sx={{
          height: 14,
          width: 0,
          mx: 'auto',
          borderLeft: LINE
        }}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          alignItems: 'start'
        }}
      >
        {siblings.map((person, index) => (
          <Box
            key={person.id}
            sx={{
              position: 'relative',
              pt: 2.5,
              // The bar over the children, from the middle of the first to the middle of the last.
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: index === 0 ? 'calc(50% - 1px)' : 0,
                right: index === siblings.length - 1 ? 'calc(50% - 1px)' : 0,
                borderTop: LINE
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 'calc(50% - 1px)',
                height: 16,
                borderLeft: LINE
              }
            }}
          >
            <Person person={person} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

const SCENES: Record<Unit19Scene['id'], ReactNode> = {
  house: (
    <>
      <path d="M0 0h160v88H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 88h160v20H0z" fill="#aed581" />
      <path d="M38 92V50h84v42z" fill="#fff8e1" />
      <path d="M100 30V16h12v22z" fill="#bcaaa4" />
      <path d="M26 54l54-38 54 38z" fill="#e57373" />
      <path d="M72 92V66h18v26M86 80h.1" fill="#a1887f" />
      <path
        d="M46 62h16v14H46zM54 62v14M46 69h16M100 62h14v14h-14zM107 62v14M100 69h14"
        fill="#fff59d"
      />
      <path d="M12 94V80M148 94V80" strokeWidth="4" stroke="#8d6e63" />
      <circle cx="13" cy="72" r="11" fill="#81c784" />
      <circle cx="147" cy="72" r="11" fill="#81c784" />
    </>
  ),
  sea: (
    <>
      <path d="M0 0h160v48H0z" fill="#e1f5fe" stroke="none" />
      <circle cx="32" cy="22" r="10" fill="#ffd54f" />
      <path d="M0 48h160v60H0z" fill="#4fc3f7" />
      <path d="M56 58h54l-9 15H66z" fill="#ffffff" />
      <path d="M84 58V16" />
      <path d="M88 18c14 10 20 22 20 34H88z" fill="#ef9a9a" />
      <path d="M80 24c-10 8-15 18-16 28h16z" fill="#fff59d" />
      <path
        d="M12 66c5-4 9-4 14 0s9 4 14 0M118 70c5-4 9-4 14 0s9 4 14 0M20 90c5-4 9-4 14 0s9 4 14 0M70 94c5-4 9-4 14 0s9 4 14 0M116 92c5-4 9-4 14 0s9 4 14 0"
        stroke="#ffffff"
      />
      <path d="M124 24c3-4 6-4 8 0 2-4 5-4 8 0M140 38c2-3 5-3 7 0 2-3 4-3 6 0" />
    </>
  ),
  watch: (
    <>
      <path d="M0 0h160v108H0z" fill="#f3e5f5" stroke="none" />
      {/* An alarm clock. */}
      <path d="M50 90l-9 11M110 90l9 11" strokeWidth="5" />
      <path d="M44 30c-8-14 10-24 20-14zM116 30c8-14-10-24-20-14z" fill="#ffb74d" />
      <path d="M80 16V8M73 8h14" strokeWidth="3" />
      <circle cx="80" cy="58" r="42" fill="#ffb74d" />
      <circle cx="80" cy="58" r="33" fill="#ffffff" />
      <path d="M80 29v5M80 82v5M51 58h5M104 58h5" />
      <path d="M80 58V38" strokeWidth="3.5" />
      <path d="M80 58l14 8" strokeWidth="4.5" />
      <path d="M80 58h.1" strokeWidth="7" />
      <path d="M24 34c-5 7-6 14-5 22M136 34c5 7 6 14 5 22" />
    </>
  )
};

type Unit19PictureProps = {
  picture: Unit19Content['picture'];
};

/** A family tree, then a house, the sea and a clock. */
export function Unit19Picture({ picture }: Unit19PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <FamilyTree parents={picture.parents} siblings={picture.children} />
        <Caption>{picture.familyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.familyNote]} />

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
                  fontSize: {
                    xs: '1.25rem',
                    sm: '1.5rem'
                  },
                  lineHeight: 1.4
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
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
