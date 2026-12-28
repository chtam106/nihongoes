'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DRAWING_SX, DrawingCard, FIGURE_SX, INK } from '@/features/kanji-n5/drawing.tsx';
import type { StreetSign, Unit12Content } from './content.ts';

const WHITE = '#ffffff';

type SignTextProps = {
  children: string;
  x?: number;
  y: number;
  size?: number;
  color?: string;
};

function SignText({ children, x = 80, y, size = 30, color = INK }: SignTextProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight="bold"
      textAnchor="middle"
      fill={color}
      stroke="none"
    >
      {children}
    </text>
  );
}

const SIGNS: Record<StreetSign['sign'], ReactNode> = {
  in: (
    <>
      <path d="M0 0h160v112H0z" fill="#e3f2fd" stroke="none" />
      <path d="M44 0v14M116 0v14" />
      <path d="M18 14h124v48H18z" fill="#2e7d32" />
      <SignText y={49} color={WHITE}>
        入口
      </SignText>
      <path d="M80 74v26M70 90l10 10 10-10" strokeWidth="4" />
    </>
  ),
  out: (
    <>
      <path d="M0 0h160v112H0z" fill="#fffde7" stroke="none" />
      <path d="M44 0v14M116 0v14" />
      <path d="M18 14h124v48H18z" fill="#fdd835" />
      <SignText y={49}>出口</SignText>
      <path d="M66 88h30M86 78l10 10-10 10" strokeWidth="4" />
    </>
  ),
  stop: (
    <>
      <path d="M0 0h160v112H0z" fill="#eceff1" stroke="none" />
      <path d="M80 84v28" strokeWidth="6" />
      <path d="M16 8h128L80 98z" fill="#d32f2f" />
      <SignText y={35} size={22} color={WHITE}>
        止まれ
      </SignText>
    </>
  ),
  noEntry: (
    <>
      <path d="M0 0h160v112H0z" fill="#fff3e0" stroke="none" />
      <path d="M10 22h140v48H10z" fill={WHITE} />
      <SignText y={57} color="#c62828">
        立入禁止
      </SignText>
      <path d="M26 70v42M134 70v42" />
      <path d="M26 88h108" stroke="#c62828" strokeWidth="6" strokeDasharray="12 12" />
    </>
  ),
  pedestrians: (
    <>
      <path d="M0 0h160v112H0z" fill="#e8f5e9" stroke="none" />
      <path d="M80 92v20" strokeWidth="6" />
      <path d="M22 10h116v82H22z" fill="#1565c0" />
      <SignText y={46} color={WHITE}>
        歩行者
      </SignText>
      <SignText y={80} color={WHITE}>
        専用
      </SignText>
    </>
  ),
  wait: (
    <>
      <path d="M0 0h160v112H0z" fill="#f3e5f5" stroke="none" />
      <path d="M0 98h160" />
      <path d="M20 12h120v72H20z" fill={WHITE} />
      <path d="M80 84v14M58 98h44" strokeWidth="5" />
      <SignText y={44} size={27}>
        お待ち
      </SignText>
      <SignText y={74} size={27}>
        ください
      </SignText>
    </>
  ),
  soldOut: (
    <>
      <path d="M0 0h160v112H0z" fill="#ffebee" stroke="none" />
      <path d="M36 10h26v42H36zM98 10h26v42H98zM42 4h14v6H42zM104 4h14v6h-14z" fill="#81d4fa" />
      <path d="M36 24h26v14H36zM98 24h26v14H98z" fill={WHITE} />
      <path d="M12 62h136v40H12z" fill="#263238" />
      <SignText y={92} size={29} color="#ff8a80">
        売り切れ
      </SignText>
    </>
  ),
  inUse: (
    <>
      <path d="M0 0h160v112H0z" fill="#d7ccc8" stroke="none" />
      <path d="M20 0v112" />
      <path d="M34 20h112v46H34z" fill={WHITE} />
      <SignText x={90} y={54}>
        使用中
      </SignText>
      <circle cx="44" cy="88" r="7" fill="#ffd54f" />
      <path d="M44 88h26" strokeWidth="6" />
    </>
  ),
  handmade: (
    <>
      <path d="M0 0h160v112H0z" fill="#fff8e1" stroke="none" />
      <path d="M22 10h116v44H22z" fill="#8d6e63" />
      <SignText y={43} color={WHITE}>
        手作り
      </SignText>
      <path d="M50 88c0-24 60-24 60 0v10H50z" fill="#ffcc80" />
      <path d="M66 76l6 8M80 73l6 9M94 76l4 7M36 98h88" />
    </>
  )
};

type Unit12PictureProps = {
  picture: Unit12Content['picture'];
};

/** Nine signs and notices as they look in Japan, each with its meaning. */
export function Unit12Picture({ picture }: Unit12PictureProps) {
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
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            // Two in a row on a phone, where a longer sign would break: the ninth stands in the middle.
            '& > :last-child': {
              gridColumn: {
                xs: '1 / -1',
                sm: 'auto'
              },
              justifySelf: {
                xs: 'center',
                sm: 'stretch'
              },
              width: {
                xs: 'calc(50% - 4px)',
                sm: 'auto'
              }
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 680,
            mx: 'auto'
          }}
        >
          {picture.signs.map(({ sign, word, meaning }) => (
            <DrawingCard
              key={sign}
              word={word}
              meaning={meaning}
              wordSx={{
                fontSize: {
                  xs: '1.125rem',
                  sm: '1.375rem'
                }
              }}
            >
              <Box component="svg" aria-hidden lang="ja" viewBox="0 0 160 112" sx={DRAWING_SX}>
                {SIGNS[sign]}
              </Box>
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.caption}</Caption>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
