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
import type { Unit28Card, Unit28Content } from './content.ts';

type SignProps = {
  x: number;
  y: number;
  children: string;
};

/** Japanese written on a white label, centered on `x`. */
function Sign({ x, y, children }: SignProps) {
  return (
    <>
      <rect x={x - 46} y={y - 32} width="92" height="44" rx="8" fill="#ffffff" />
      <text x={x} y={y + 3} lang="ja" textAnchor="middle" fontSize="34" fill={INK} stroke="none">
        {children}
      </text>
    </>
  );
}

/** A kitchen with a big window over the counter. */
function MainScene() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
      <path d="M0 0h640v300H0z" fill="#fff8e1" stroke="none" />
      <path d="M190 24h420v150H190z" fill="#b3e5fc" />
      <path d="M190 134l80-74 60 52 74-82 88 86 50-40 68 58v40H190z" fill="#a5d6a7" />
      <path d="M382 54l22-24 24 24-12 6-12-8-10 8z" fill="#ffffff" />
      <path d="M190 146c90-16 300-16 420 0v28H190z" fill="#4fc3f7" />
      <path d="M262 160h24M352 164h24M470 160h24" stroke="#ffffff" />
      <path d="M226 174v-34M566 174v-40" stroke="#8d6e63" strokeWidth="6" />
      <circle cx="226" cy="124" r="22" fill="#ef5350" />
      <circle cx="566" cy="116" r="26" fill="#ffca28" />
      <Sign x={520} y={62}>
        景色
      </Sign>
      <path d="M190 24h420v150H190zM330 24v150" strokeWidth="6" stroke="#8d6e63" />
      <path d="M22 24h130v66H22zM87 24v66" fill="#d7a77a" />
      <path d="M78 54v10M96 54v10" />
      <Sign x={87} y={138}>
        台所
      </Sign>
      <path d="M0 204h640v14H0z" fill="#bcaaa4" />
      <path d="M0 218h640v82H0z" fill="#d7a77a" />
      <path d="M130 218v82M270 218v82M410 218v82M540 218v82M112 244v16M252 244v16M428 244v16M558 244v16" />
      {/* A pot on the stove, a cutting board with a tomato, and a tap. */}
      <path d="M42 196h94v8H42z" fill="#546e7a" />
      <path d="M52 166h74v30H52zM40 176h12M126 176h12" fill="#ef5350" />
      <path d="M48 166h82M84 160h10" strokeWidth="4" />
      <path d="M276 196h94v8h-94z" fill="#ffe0b2" />
      <circle cx="308" cy="186" r="11" fill="#ef5350" />
      <path d="M302 178l6 3 6-3M334 192l26-10 6 6-28 8z" fill="#cfd8dc" />
      <path d="M494 204v-28c0-14 26-14 26 0v6" strokeWidth="7" stroke="#78909c" />
    </Box>
  );
}

const SCENES: Record<Unit28Card['id'], ReactNode> = {
  strength: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff3e0" stroke="none" />
      {/* Lifting a barbell. */}
      <path d="M18 24h124" strokeWidth="5" />
      <path d="M22 8h12v32H22zM126 8h12v32h-12zM12 14h10v20H12zM138 14h10v20h-10z" fill="#78909c" />
      <circle cx="80" cy="44" r="13" fill="#ffffff" />
      <path d="M67 42c1-17 25-17 26 0-10 0-14-2-17-5-2 3-5 5-9 5z" fill={INK} />
      <path d="M58 26l-4 26 14 12M102 26l4 26-14 12" strokeWidth="7" />
      <path d="M64 88V68c0-10 32-10 32 0v20z" fill="#ef5350" />
      <path d="M70 88v18M90 88v18" strokeWidth="7" />
    </>
  ),
  fever: (
    <>
      <path d="M0 0h160v108H0z" fill="#ffebee" stroke="none" />
      <path d="M36 108c0-20 12-28 34-28s34 8 34 28z" fill="#90caf9" />
      <circle cx="70" cy="52" r="29" fill="#ffcdd2" />
      <path d="M41 46c-2-36 60-36 58 0-6 0-10-3-12-7H53c-2 4-6 7-12 7z" fill={INK} />
      <path d="M50 36h40v11H50z" fill="#81d4fa" />
      <path d="M55 55c3 3 6 3 9 0M77 55c3 3 6 3 9 0M65 70c3-3 7-3 10 0" />
      <path d="M74 67l34 8" strokeWidth="6" stroke="#ffffff" />
      <path d="M75 64l34 8-1 7-34-8z" fill="#ffffff" />
      <path d="M122 52c-6-8 6-11 0-19M138 52c-6-8 6-11 0-19" stroke="#e53935" strokeWidth="4" />
    </>
  ),
  sleepy: (
    <>
      <path d="M0 0h160v108H0z" fill="#c5cae9" stroke="none" />
      <path d="M32 108c0-20 12-28 34-28s34 8 34 28z" fill="#ffb74d" />
      <circle cx="66" cy="54" r="29" fill="#ffffff" />
      <path d="M37 50c-3-38 61-38 58 0-14-1-22-5-28-12-6 8-16 12-30 12z" fill="#4e342e" />
      <path d="M48 58h10M74 58h10" />
      <ellipse cx="66" cy="70" rx="6" ry="7" fill="#ef9a9a" />
      <path d="M106 46h12l-12 14h12M126 18h16l-16 18h16" />
    </>
  ),
  choose: (
    <>
      <path d="M0 0h160v108H0z" fill="#e0f2f1" stroke="none" />
      {/* Three shirts, a finger on the middle one. */}
      <path d="M14 22l10-6h12l10 6 6 12-9 4v28H17V38l-9-4z" fill="#64b5f6" />
      <path d="M64 22l10-6h12l10 6 6 12-9 4v28H67V38l-9-4z" fill="#ef5350" />
      <path d="M114 22l10-6h12l10 6 6 12-9 4v28h-26V38l-9-4z" fill="#ffd54f" />
      <path d="M76 108V60c0-7 10-7 10 0v20l18 5c5 2 6 6 5 10l-3 13z" fill="#ffffff" />
      <path d="M76 92l-8-8c-6-3-10 3-6 8l12 16" fill="#ffffff" />
    </>
  )
};

type Unit28PictureProps = {
  picture: Unit28Content['picture'];
};

/** A kitchen with a view of autumn mountains, then strength, a fever, being sleepy and choosing. */
export function Unit28Picture({ picture }: Unit28PictureProps) {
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
