'use client';

import { Fragment } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  FIGURE_SX,
  INK,
  PictureWord,
  SpeakingBox,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { PicturePair, Unit6Content } from './content.ts';

/** The two pictures of a pair. */
const PAIRS: Record<PicturePair['id'], [string, string]> = {
  price: ['expensive', 'cheap'],
  size: ['big', 'small'],
  age: ['new', 'old']
};

type TaskFigureProps = {
  /** `shirt-red`, `boxes-small`... */
  name: string;
};

/** A shirt of one color, or a big and a small box with an arrow at one of them. */
export function TaskFigure({ name }: TaskFigureProps) {
  return (
    // Full width, so the frame has its size before the picture loads.
    <Box
      sx={{
        width: '100%',
        mb: 1
      }}
    >
      <UnitImage
        unit={6}
        name={name}
        size={name.startsWith('boxes') ? [192, 108] : [100, 100]}
        maxWidth={name.startsWith('boxes') ? 190 : 104}
        align="start"
      />
    </Box>
  );
}

const SHIRTS = ['shirt-blue', 'shirt-white', 'shirt-red', 'shirt-black'];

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
              {PAIRS[id].map((drawing) => (
                <UnitImage
                  key={drawing}
                  unit={6}
                  name={drawing}
                  size={[78, 104]}
                  maxWidth={84}
                  style={{ marginBottom: 4 }}
                />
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
              <UnitImage
                unit={6}
                name={SHIRTS[index]}
                size={[100, 100]}
                maxWidth={92}
                style={{ marginBottom: 4 }}
              />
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
