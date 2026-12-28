'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, FIGURE_SX, INK, WordRow } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit15Content } from './content.ts';

const FRAME_SX = {
  width: '100%',
  mx: 'auto',
  border: 1,
  borderColor: INK,
  borderRadius: 2,
  overflow: 'hidden'
} as const;

type StationMapProps = {
  /** Read by a screen reader in place of the picture. */
  label: string;
};

/** The map of the first task: four places around a station, and an arrow to the north. */
export function StationMap({ label }: StationMapProps) {
  return (
    <Box
      sx={{
        ...FRAME_SX,
        maxWidth: 440,
        mx: 0
      }}
    >
      <UnitImage unit={15} name="map" size={[480, 360]} alt={label} />
    </Box>
  );
}

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  alignContent: 'start'
} as const;

type Unit15PictureProps = {
  picture: Unit15Content['picture'];
};

/** A station with four exits, then the parts of the body beside a restaurant at night. */
export function Unit15Picture({ picture }: Unit15PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <div>
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box
            sx={{
              ...FRAME_SX,
              maxWidth: 520
            }}
          >
            <UnitImage unit={15} name="station" size={[480, 360]} />
          </Box>
          <WordRow words={picture.exits} />
          <Caption>{picture.stationCaption}</Caption>
        </Box>
        <SheetNote lines={[picture.stationNote]} flush />
      </div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))'
          },
          gap: 3,
          width: '100%',
          maxWidth: {
            xs: 360,
            sm: 720
          },
          mx: 'auto'
        }}
      >
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box sx={FRAME_SX}>
            <UnitImage unit={15} name="body" size={[300, 300]} />
          </Box>
          <WordRow words={picture.body} />
          <Caption>{picture.bodyCaption}</Caption>
        </Box>
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box sx={FRAME_SX}>
            <UnitImage unit={15} name="night" size={[300, 300]} />
          </Box>
          <WordRow words={picture.night} />
          <Caption>{picture.nightCaption}</Caption>
        </Box>
      </Box>
    </Box>
  );
}
