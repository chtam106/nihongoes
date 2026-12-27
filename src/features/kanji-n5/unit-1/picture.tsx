'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import type { Unit1Labels } from './content.ts';
import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';

const INK = '#37474f';

type PictogramProps = {
  children: ReactNode;
};

function Pictogram({ children }: PictogramProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 48 48"
      sx={{
        width: '100%',
        maxWidth: 44,
        mx: 'auto',
        display: 'block',
        fill: 'none',
        stroke: INK,
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {children}
    </Box>
  );
}

const DAYS: { kanji: string; picture: ReactNode }[] = [
  {
    kanji: '日',
    picture: (
      <>
        <circle cx="24" cy="24" r="9" fill="#ffd54f" />
        <path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M37.5 10.5L34 14M14 34l-3.5 3.5" />
      </>
    )
  },
  {
    kanji: '月',
    picture: <path d="M31 7a18 18 0 1 0 0 34A21 21 0 0 1 31 7z" fill="#fff59d" />
  },
  {
    kanji: '火',
    picture: (
      <>
        <path
          d="M24 5c2 8 12 12 12 24a12 12 0 0 1-24 0c0-6 4-8 5-13 3 2 4 5 4 7 3-4 4-11 3-18z"
          fill="#ffab91"
        />
        <path d="M24 41c-4 0-6-3-6-6 0-4 4-5 6-9 2 4 6 5 6 9 0 3-2 6-6 6z" fill="#ffe082" />
      </>
    )
  },
  {
    kanji: '水',
    picture: (
      <>
        <path d="M24 5c6 9 12 15 12 24a12 12 0 0 1-24 0c0-9 6-15 12-24z" fill="#b3e5fc" />
        <path d="M18 30a6 6 0 0 0 5 6" />
      </>
    )
  },
  {
    kanji: '木',
    picture: (
      <>
        <path d="M21 28h6v15h-6z" fill="#bcaaa4" />
        <path d="M24 5L10 30h28z" fill="#a5d6a7" />
        <path d="M24 30v-8M24 26l4-3" />
      </>
    )
  },
  {
    kanji: '金',
    picture: (
      <>
        <path d="M14 14h12l4 12H10z" fill="#ffe082" transform="translate(4 -3)" />
        <path d="M8 27h12l4 12H4z" fill="#ffd54f" />
        <path d="M28 27h12l4 12H24z" fill="#ffd54f" />
      </>
    )
  },
  {
    kanji: '土',
    picture: (
      <>
        <path d="M5 34c6-6 32-6 38 0v8H5z" fill="#d7ccc8" />
        <path d="M24 30V16M24 20c-7 0-9-4-9-8 6 0 9 3 9 8zM24 18c0-6 4-8 9-8 0 5-3 8-9 8z" />
        <path d="M14 38h2M24 37h2M33 39h2" />
      </>
    )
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
            <Pictogram>{picture}</Pictogram>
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

/** Mountains, a river and a rice field, each with its kanji drawn into it. */
function Landscape({ labels }: LabelsProps) {
  return (
    <Box
      component="svg"
      role="img"
      aria-label={labels.landscape}
      viewBox="0 0 640 300"
      sx={{
        width: '100%',
        maxWidth: 640,
        mx: 'auto',
        display: 'block',
        fill: 'none',
        stroke: INK,
        strokeWidth: 2.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      <path d="M4 172L90 78l88 94z" fill="#dcedc8" />
      <path d="M470 172l86-88 80 88z" fill="#dcedc8" />
      <path d="M110 176L214 40l34 44L300 14l54 72 30-40 108 130z" fill="#c5e1a5" />
      <path d="M4 172h632v122H4z" fill="#f1f8e9" />
      <path d="M326 172c0 40-6 80-26 122h140c-14-42-20-82-22-122z" fill="#b3e5fc" />
      <path
        d="M346 188c1 40-4 66-18 92M371 194v66M396 188c1 34 4 62 10 94"
        stroke="#0277bd"
        strokeWidth="6"
      />
      <path d="M60 196h186v84H60z" fill="#e6ee9c" />
      <path d="M60 238h186M153 196v84" strokeWidth="6" />
      <path
        d="M80 214v8M104 214v8M128 214v8M178 214v8M202 214v8M226 214v8M80 256v8M104 256v8M128 256v8M178 256v8M202 256v8M226 256v8"
        stroke="#7cb342"
      />
      <path d="M300 62v80M250 98v44h100V98" strokeWidth="7" />
      <path d="M520 214h70v56h-70zM510 216l45-34 45 34M546 270v-26h18v26" fill="#ffffff" />
    </Box>
  );
}

type PersonProps = {
  text: RubyText;
  color: string;
};

function Person({ text, color }: PersonProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}
    >
      <Box
        component="svg"
        aria-hidden
        viewBox="0 0 48 72"
        sx={{
          width: 48,
          flexShrink: 0,
          fill: '#ffffff',
          stroke: INK,
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }}
      >
        <path d="M6 70c0-20 6-28 18-28s18 8 18 28z" fill={color} />
        <circle cx="24" cy="24" r="14" />
        <path d="M10 22c2-14 26-14 28 0-8-1-12-3-15-6-3 4-7 6-13 6z" fill={INK} />
        <path d="M19 27v1M29 27v1M20 33c3 2 5 2 8 0" fill="none" />
      </Box>
      <Box
        lang="ja"
        sx={{
          border: 1,
          borderColor: 'text.primary',
          borderRadius: 4,
          px: 2,
          // More room above than below: the furigana takes the top of the line.
          pt: 2.75,
          pb: 1,
          fontSize: '1.125rem'
        }}
      >
        <FuriganaText {...rubyTextParts(text)} />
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
      <Landscape labels={labels} />
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 3
        }}
      >
        <Person text="{山|やま}{田|だ}です。" color="#90caf9" />
        <Person text="{中|なか}{川|がわ}です。" color="#f8bbd0" />
      </Box>
      <SheetNote lines={[labels.surnameNote]} />
    </Box>
  );
}
