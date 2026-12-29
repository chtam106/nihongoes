'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { DRAWING_CARD_SX, Caption, DrawingCard, FIGURE_SX } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { SeasonKanji, Unit18Content } from './content.ts';

const SEASONS: Record<SeasonKanji, string> = {
  春: 'spring',
  夏: 'summer',
  秋: 'autumn',
  冬: 'winter'
};

type SeasonSceneProps = {
  season: SeasonKanji;
  /** With its own border and size, as the prompt of a question. */
  framed?: boolean;
};

/** A season as a small landscape. */
export function SeasonScene({ season, framed }: SeasonSceneProps) {
  const picture = <UnitImage unit={18} name={SEASONS[season]} />;

  if (!framed) {
    return picture;
  }

  return (
    <Box
      sx={{
        ...DRAWING_CARD_SX,
        width: 176
      }}
    >
      {picture}
    </Box>
  );
}

type SceneCardProps = {
  ja: string;
  meaning: string;
  children: ReactNode;
};

/** A small scene with its word and meaning below. */
function SceneCard({ ja, meaning, children }: SceneCardProps) {
  return (
    <DrawingCard
      word={ja}
      meaning={meaning}
      wordSx={{
        fontSize: {
          xs: '1.125rem',
          sm: '1.375rem'
        }
      }}
    >
      {children}
    </DrawingCard>
  );
}

const GRID_SX = {
  display: 'grid',
  gap: {
    xs: 1,
    sm: 2
  },
  width: '100%',
  maxWidth: 640,
  mx: 'auto'
} as const;

type Unit18PictureProps = {
  picture: Unit18Content['picture'];
};

/** The four seasons, then getting on a bus, driving and a hospital. */
export function Unit18Picture({ picture }: Unit18PictureProps) {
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
            ...GRID_SX,
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
          }}
        >
          {picture.seasons.map(({ kanji: season, ja, meaning }) => (
            <SceneCard key={season} ja={ja} meaning={meaning}>
              <SeasonScene season={season} />
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.seasonsCaption}</Caption>
      </Box>

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...GRID_SX,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            }
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <SceneCard key={id} ja={ja} meaning={meaning}>
              <UnitImage unit={18} name={id} />
            </SceneCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.openingNote]} />
    </Box>
  );
}
