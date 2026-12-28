'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { PICTURE_LINES } from '@/features/kanji-n5/picture-lines.ts';
import { SpeakingPerson } from '@/features/kanji-n5/speaking-person.tsx';
import { WordRow } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit1Labels } from './content.ts';

const DAYS = [
  {
    kanji: '日',
    picture: 'sun'
  },
  {
    kanji: '月',
    picture: 'moon'
  },
  {
    kanji: '火',
    picture: 'fire'
  },
  {
    kanji: '水',
    picture: 'water'
  },
  {
    kanji: '木',
    picture: 'tree'
  },
  {
    kanji: '金',
    picture: 'gold'
  },
  {
    kanji: '土',
    picture: 'soil'
  }
];

/** June: the 1st is a Monday, so one empty cell comes first. */
const CELLS = ['', ...Array.from({ length: 30 }, (_, index) => String(index + 1))];

type LabelsProps = {
  labels: Unit1Labels;
};

function Calendar({ labels }: LabelsProps) {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: 'text.primary',
        p: {
          xs: 1,
          sm: 2
        },
        maxWidth: 520,
        mx: 'auto'
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 1,
          mb: 1
        }}
      >
        <Box
          component="span"
          lang="ja"
          sx={{
            fontSize: '1.5rem',
            fontWeight: 600
          }}
        >
          ６月
        </Box>
        <Box component="span" sx={{ color: 'text.secondary' }}>
          {labels.month}
        </Box>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
          textAlign: 'center',
          rowGap: 0.75
        }}
      >
        {DAYS.map(({ kanji, picture }, index) => (
          <Box
            key={kanji}
            sx={{
              borderBottom: 1,
              borderColor: 'text.primary',
              px: 0.25,
              pb: 0.5
            }}
          >
            <UnitImage unit={1} name={picture} size={[48, 48]} maxWidth={44} />
            <Box
              lang="ja"
              sx={{
                fontSize: '1.5rem',
                lineHeight: 1.4
              }}
            >
              {kanji}
            </Box>
            <Box
              sx={{
                color: 'text.secondary',
                lineHeight: 1.4
              }}
            >
              {labels.days[index]}
            </Box>
          </Box>
        ))}
        {CELLS.map((day, index) => (
          <Box
            key={index}
            sx={{
              fontSize: '1.125rem',
              color: index % 7 === 0 ? 'primary.main' : 'text.primary'
            }}
          >
            {day}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export function Unit1Picture({ labels }: LabelsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        mt: 3
      }}
    >
      <Calendar labels={labels} />
      <SheetNote lines={[labels.weekdayNote]} />
      <div>
        <UnitImage
          unit={1}
          name="landscape"
          size={[640, 360]}
          maxWidth={640}
          alt={labels.landscape}
        />
        <WordRow words={labels.landscapeWords} />
      </div>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 3
        }}
      >
        <SpeakingPerson line={PICTURE_LINES[1][0]} />
        <SpeakingPerson line={PICTURE_LINES[1][1]} />
      </Box>
      <SheetNote lines={[labels.surnameNote]} />
    </Box>
  );
}
