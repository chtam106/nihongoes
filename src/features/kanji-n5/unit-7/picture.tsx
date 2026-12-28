'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  PictureWord,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit7Content } from './content.ts';

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  gridTemplateRows: '1fr auto'
} as const;

const FAMILY = ['father', 'mother', 'child'];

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
          <Box sx={{ gridRow: 'span 2' }}>
            <UnitImage unit={7} name="table" size={[220, 220]} />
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
              <UnitImage
                unit={7}
                name={FAMILY[index]}
                size={[80, 120]}
                maxWidth={88}
                style={{ marginBottom: 4 }}
              />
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
            <SpeakingBox key={id} word={word} meaning={meaning} sx={[DRAWING_CARD_SX, { pb: 1 }]}>
              <PictureWord
                word={word}
                sx={{
                  minHeight: 0,
                  bgcolor: '#2e7d32',
                  color: '#ffffff',
                  py: 0.5
                }}
              />
              <UnitImage
                unit={7}
                name={id}
                size={[112, 84]}
                maxWidth={120}
                style={{ marginBlock: 8 }}
              />
              {meaning}
            </SpeakingBox>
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
