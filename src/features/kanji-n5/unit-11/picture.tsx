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
import type { PairScene, SmallScene, Unit11Content } from './content.ts';

const HAIR = '#6d4c41';

type PersonProps = {
  /** Center of the head. */
  x: number;
  y: number;
  shirt?: string;
  hair?: string;
};

/** Head and shoulders, 44 wide. */
function Person({ x, y, shirt = '#90caf9', hair = HAIR }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-22 44c0-18 6-26 22-26s22 8 22 26z" fill={shirt} />
      <circle r="15" fill="#ffe0c7" />
      <path d="M-15-1c0-20 30-20 30 0-8 0-13-3-16-7-3 5-8 7-14 7z" fill={hair} />
      <path d="M-5 3v1M5 3v1" />
      <path d="M-4 9q4 3 8 0" />
    </g>
  );
}

const ARROW = '#d84315';

const PAIRS: Record<PairScene['scene'], ReactNode> = {
  lend: (
    <>
      <path d="M0 0h320v116H0z" fill="#fff8e1" stroke="none" />
      <path d="M0 106h320" />
      <Person x={62} y={60} />
      <Person x={258} y={60} shirt="#ffcc80" hair={INK} />
      <path d="M80 88l44-14M240 88l-44-14" strokeWidth="8" stroke="#ffe0c7" />
      <path d="M124 58l36-8 36 8v28l-36-8-36 8z" fill="#a5d6a7" />
      <path d="M160 50v28" />
      <path d="M130 30h54M172 20l14 10-14 10" stroke={ARROW} strokeWidth="4" />
    </>
  ),
  teach: (
    <>
      <path d="M0 0h320v116H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 106h320" />
      <path d="M98 14h110v60H98z" fill="#4e7a5e" />
      <text x="153" y="54" fontSize="28" textAnchor="middle" fill="#ffffff" stroke="none">
        あいう
      </text>
      <Person x={58} y={60} shirt="#b39ddb" />
      <path d="M76 86l26-20" strokeWidth="8" stroke="#ffe0c7" />
      <Person x={262} y={60} shirt="#f48fb1" hair={INK} />
      <path d="M226 96h72v10h-72z" fill="#d7ccc8" />
      <path d="M130 90h70M188 80l14 10-14 10" stroke={ARROW} strokeWidth="4" />
    </>
  )
};

const SCENES: Record<SmallScene['scene'], ReactNode> = {
  send: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 98h160" />
      <path d="M90 26h46v60H90zM106 86h14v12h-14z" fill="#e57373" />
      <path d="M86 26q27-18 54 0z" fill="#e57373" />
      <path d="M98 42h30" strokeWidth="5" />
      <path d="M18 34h54v36H18z" fill="#ffffff" />
      <path d="M18 34l27 20 27-20" />
      <path d="M26 84h44M60 76l12 8-12 8" stroke={ARROW} strokeWidth="4" />
    </>
  ),
  cut: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      <path d="M78 18h66v72H78z" fill="#ffffff" />
      <path d="M144 54h-34" strokeDasharray="5 6" />
      <path d="M110 54H78" stroke="#fff3e0" strokeWidth="5" />
      <path d="M40 66l68-26-6 12-56 24zM40 42l68 26-6-12-56-24z" fill="#cfd8dc" />
      <circle cx="30" cy="36" r="11" stroke="#e57373" strokeWidth="6" />
      <circle cx="30" cy="72" r="11" stroke="#e57373" strokeWidth="6" />
    </>
  ),
  trip: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f7fa" stroke="none" />
      <circle cx="132" cy="24" r="10" fill="#ffd54f" />
      <path d="M8 98l44-66 44 66z" fill="#90a4ae" />
      <path d="M38 53l14-21 14 21-7 6-7-6-7 6z" fill="#ffffff" />
      <path d="M0 98h160" />
      <path d="M94 56h46v42H94z" fill="#ffb74d" />
      <path d="M108 56V44h18v12M104 56v42M130 56v42" />
    </>
  ),
  flower: (
    <>
      <path d="M0 0h160v108H0z" fill="#f1f8e9" stroke="none" />
      <path
        d="M80 58v42M80 88c-20 0-28-8-30-18 18 0 28 6 30 18zM80 94c20 0 28-8 30-18-18 0-28 6-30 18z"
        fill="#81c784"
      />
      <circle cx="80" cy="20" r="12" fill="#ef9a9a" />
      <circle cx="98" cy="33" r="12" fill="#ef9a9a" />
      <circle cx="91" cy="53" r="12" fill="#ef9a9a" />
      <circle cx="69" cy="53" r="12" fill="#ef9a9a" />
      <circle cx="62" cy="33" r="12" fill="#ef9a9a" />
      <circle cx="80" cy="38" r="10" fill="#ffd54f" />
    </>
  )
};

const PANEL_STYLE = {
  ...DRAWING_CARD_SX,
  textAlign: 'center'
} as const;

type SceneWordProps = {
  word: string;
  meaning: string;
};

function SceneWord({ word, meaning }: SceneWordProps) {
  return (
    <Box
      sx={{
        px: 0.5,
        pb: 1
      }}
    >
      <Box
        lang="ja"
        sx={{
          fontSize: {
            xs: '1.25rem',
            sm: '1.5rem'
          },
          lineHeight: 1.5,
          whiteSpace: 'nowrap'
        }}
      >
        {word}
      </Box>
      <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
    </Box>
  );
}

type Unit11PictureProps = {
  picture: Unit11Content['picture'];
};

/** Lending and borrowing, teaching and learning side by side, then four single words. */
export function Unit11Picture({ picture }: Unit11PictureProps) {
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
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 760,
            mx: 'auto'
          }}
        >
          {picture.pairs.map(({ scene, left, right }) => (
            <Box
              key={scene}
              sx={{
                ...PANEL_STYLE,
                gridColumn: 'span 2'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 320 116" sx={DRAWING_SX}>
                {PAIRS[scene]}
              </Box>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
                }}
              >
                <SceneWord {...left} />
                <SceneWord {...right} />
              </Box>
            </Box>
          ))}
          {picture.scenes.map(({ scene, word, meaning }) => (
            <Box key={scene} sx={PANEL_STYLE}>
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[scene]}
              </Box>
              <SceneWord word={word} meaning={meaning} />
            </Box>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
