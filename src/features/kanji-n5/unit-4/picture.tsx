'use client';

import { Fragment } from 'react';
import { Box } from '@mui/material';
import { ClockFace } from '@/features/kanji-n5/clock-face.tsx';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { PICTURE_LINES } from '@/features/kanji-n5/picture-lines.ts';
import { SpeakingPerson } from '@/features/kanji-n5/speaking-person.tsx';
import { Caption, DrawingCard, FIGURE_SX, INK } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit4Content } from './content.ts';

/** The same house under the morning, noon and evening sky. */
const SKIES: Record<string, string> = {
  朝: 'morning',
  昼: 'noon',
  晩: 'evening'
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
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {scenes.map(({ word, meaning }) => (
            <DrawingCard key={word} word={word} meaning={meaning}>
              <UnitImage unit={4} name={SKIES[rubyPlain(word)]} />
            </DrawingCard>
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
            py: 2,
            // The days and the hours stay side by side on the narrowest phones.
            '@media (max-width: 359px)': {
              columnGap: 1,
              px: 1,
              '& [lang=ja]': { fontSize: '1rem' }
            }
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
          <SpeakingPerson line={PICTURE_LINES[4][0]} />
          <ClockFace hour={3} minute={30} label={`${picture.clockLabel} 3:30`} />
          <SpeakingPerson line={PICTURE_LINES[4][1]} />
        </Box>
      </Box>
    </Box>
  );
}
