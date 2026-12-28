'use client';

import { Box } from '@mui/material';
import { Caption, DrawingCard, FIGURE_SX, INK, PictureWord } from '@/features/kanji-n5/drawing.tsx';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit21Content } from './content.ts';

const LEFT_COLOR = '#ffe0e9';
const RIGHT_COLOR = '#d7efdd';

type SplitKanjiProps = {
  char: string;
  side: 'left' | 'right';
  label: string;
};

/** A kanji on a square whose left or right half is tinted. */
function SplitKanji({ char, side, label }: SplitKanjiProps) {
  const color = side === 'left' ? LEFT_COLOR : RIGHT_COLOR;

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        lang="ja"
        sx={{
          width: 112,
          height: 112,
          mx: 'auto',
          mb: 1,
          display: 'grid',
          placeItems: 'center',
          border: 1,
          borderColor: INK,
          borderRadius: 2,
          color: INK,
          fontSize: '5rem',
          lineHeight: 1,
          background: `linear-gradient(to ${side === 'left' ? 'right' : 'left'}, ${color} 42%, #ffffff 42%)`
        }}
      >
        {char}
      </Box>
      {label}
    </Box>
  );
}

type Unit21PictureProps = {
  picture: Unit21Content['picture'];
};

/** The opening of Unit 21: the two halves of a kanji, then three kanji put together. */
export function Unit21Picture({ picture }: Unit21PictureProps) {
  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gap: 4
        }}
      >
        <Box component="figure" sx={FIGURE_SX}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: {
                xs: 4,
                sm: 8
              }
            }}
          >
            <SplitKanji char="体" side="left" label={picture.left} />
            <SplitKanji char="動" side="right" label={picture.right} />
          </Box>
          <Caption>{picture.sidesCaption}</Caption>
        </Box>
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
                xs: 280,
                sm: 760
              },
              mx: 'auto'
            }}
          >
            {picture.scenes.map(({ id, equation, word, meaning }) => {
              return (
                <DrawingCard key={id} word={word} meaning={meaning}>
                  <UnitImage unit={21} name={id} size={[198, 132]} />
                  <PictureWord
                    word={equation}
                    sx={{
                      minHeight: 0,
                      pt: 1
                    }}
                  />
                </DrawingCard>
              );
            })}
          </Box>
          <Caption>{picture.scenesCaption}</Caption>
        </Box>
      </Box>
      <SheetNote lines={[picture.note]} />
    </>
  );
}
