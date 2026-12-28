'use client';

import { Fragment, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { ClockFace } from '@/features/kanji-n5/clock-face.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { SpeakingPerson } from '@/features/kanji-n5/speaking-person.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import type { DayScene, Unit4Content } from './content.ts';

const HOUSE = <path d="M36 84V60h40v24zM30 62l26-22 26 22z" fill="#ffffff" />;

/** The same house under the morning, noon and evening sky. */
const SKIES: Record<DayScene['kanji'], ReactNode> = {
  朝: (
    <>
      <path d="M0 0h160v84H0z" fill="#ffe0b2" stroke="none" />
      <circle cx="122" cy="84" r="17" fill="#ffb74d" />
      <path d="M122 60v-9M101 68l-7-7M143 68l7-7" />
      <path d="M0 84h160v24H0z" fill="#c5e1a5" />
      {HOUSE}
    </>
  ),
  昼: (
    <>
      <path d="M0 0h160v84H0z" fill="#b3e5fc" stroke="none" />
      <circle cx="116" cy="25" r="12" fill="#ffd54f" />
      <path d="M116 7V4M116 46v-3M95 25h3M134 25h3M101 10l2 2M129 38l2 2M131 10l-2 2M103 38l-2 2" />
      <path d="M0 84h160v24H0z" fill="#c5e1a5" />
      {HOUSE}
    </>
  ),
  晩: (
    <>
      <path d="M0 0h160v84H0z" fill="#5c6bc0" stroke="none" />
      <path d="M124 10a15 15 0 1 0 8 26a17 17 0 0 1-8-26z" fill="#fff59d" />
      <path d="M18 18h.1M44 12h.1M78 22h.1M96 10h.1M146 54h.1M20 46h.1" stroke="#ffffff" />
      <path d="M0 84h160v24H0z" fill="#7e9a5f" />
      {HOUSE}
      <path d="M49 66h14v10H49z" fill="#ffd54f" />
    </>
  )
};

type Unit4PictureProps = {
  picture: Unit4Content['picture'];
};

/** Morning, noon and evening, a sign with opening hours, and someone asking the time. */
export function Unit4Picture({ picture }: Unit4PictureProps) {
  const { scenes, board } = picture;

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
          {scenes.map(({ kanji, meaning }) => (
            <Box
              key={kanji}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SKIES[kanji]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  fontSize: '1.75rem',
                  lineHeight: 1.5
                }}
              >
                {kanji}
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
        <Caption>{picture.scenesCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto auto',
            justifyContent: 'center',
            columnGap: {
              xs: 2,
              sm: 4
            },
            width: '100%',
            maxWidth: 520,
            mx: 'auto',
            border: 3,
            borderColor: '#5d4037',
            borderRadius: 2,
            bgcolor: '#fffdf5',
            color: INK,
            px: {
              xs: 1.5,
              sm: 3
            },
            py: 2
          }}
        >
          {board.map(({ days, hours, meaning }, index) => (
            <Fragment key={days}>
              <Box
                lang="ja"
                sx={{
                  fontSize: '1.25rem',
                  whiteSpace: 'nowrap',
                  mt: index ? 1.5 : 0
                }}
              >
                {days}
              </Box>
              <Box
                lang="ja"
                sx={{
                  fontSize: '1.25rem',
                  whiteSpace: 'nowrap',
                  mt: index ? 1.5 : 0
                }}
              >
                {hours}
              </Box>
              <Box sx={{ gridColumn: '1 / -1' }}>{meaning}</Box>
            </Fragment>
          ))}
        </Box>
        <Caption>{picture.boardCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.openingNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3
          }}
        >
          <SpeakingPerson text="今、何時ですか？" color="#f8bbd0" />
          <ClockFace hour={3} minute={30} label={`${picture.clockLabel} 3:30`} />
          <SpeakingPerson text="３時半です。" color="#90caf9" />
        </Box>
      </Box>
    </Box>
  );
}
