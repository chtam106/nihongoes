'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { SpeakingPerson } from '@/features/kanji-n5/speaking-person.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import type { Unit5Content } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

/** A station with its sign, a train on the bridge behind it, a bicycle and a car on the road. */
function StreetScene() {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 360 214" sx={SVG_SX}>
      <path d="M0 0h360v150H0z" fill="#e1f5fe" stroke="none" />
      <path
        d="M196 26c2-10 16-10 19-2 8-3 14 8 5 11h-26c-8 0-7-9 2-9zM30 24c2-9 14-9 17-2 7-2 12 7 4 10H29c-7 0-6-8 1-8z"
        fill="#ffffff"
        stroke="none"
      />
      {/* The bridge and the train. */}
      <path d="M180 104h180v10H180z" fill="#cfd8dc" />
      <path d="M214 114h12v36h-12zM276 114h12v36h-12zM338 114h12v36h-12z" fill="#eceff1" />
      <path d="M190 98V68q0-10 10-10h70v40z" fill="#ffffff" />
      <path d="M273 98V58h87v40z" fill="#ffffff" />
      <path d="M190 84h80v7h-80zM273 84h87v7h-87z" fill="#66bb6a" stroke="none" />
      <path d="M190 98V68q0-10 10-10h70v40zM273 98V58h87v40z" />
      <path
        d="M196 66h12v13h-12zM214 66h12v13h-12zM250 66h12v13h-12zM281 66h12v13h-12zM317 66h12v13h-12zM335 66h12v13h-12z"
        fill="#b3e5fc"
      />
      <path d="M232 64h12v34h-12zM299 64h12v34h-12z" fill="#eceff1" />
      <path
        d="M200 101h.1M216 101h.1M246 101h.1M262 101h.1M284 101h.1M300 101h.1M330 101h.1M348 101h.1"
        strokeWidth="6"
      />
      {/* The station. */}
      <path d="M14 150V74h160v76z" fill="#fff3e0" />
      <path d="M6 74l18-24h140l18 24z" fill="#ef9a9a" />
      <path d="M40 82h108v27H40z" fill="#ffffff" />
      <text x="94" y="102.5" fill={INK} stroke="none" fontSize="19" textAnchor="middle" lang="ja">
        さくら駅
      </text>
      <path d="M72 150v-32h44v32M94 118v32" fill="#b3e5fc" />
      <path d="M26 118h32v18H26zM130 118h32v18h-32z" fill="#b3e5fc" />
      {/* The road. */}
      <path d="M0 150h360v64H0z" fill="#cfd8dc" stroke="none" />
      <path d="M0 150h360" />
      <path d="M12 206h28M72 206h28M132 206h28M192 206h28M252 206h28M312 206h28" stroke="#ffffff" />
      {/* The bicycle and its rider. */}
      <circle cx="74" cy="184" r="13" fill="#eceff1" />
      <circle cx="118" cy="184" r="13" fill="#eceff1" />
      <path d="M74 184l12-20h24l8 20M86 164l9 20h-21M95 184l15-20M110 164l-2-8h8M81 162h10" />
      <path d="M95 184l7-11-13-8 6-22 10 12 9 2" strokeWidth="4.5" stroke="#5c6bc0" />
      <circle cx="98" cy="135" r="7.5" fill="#ffe0b2" />
      <path d="M90 134c0-11 16-11 16-1-6 0-9-2-11-3-1 2-3 3-5 4z" fill={INK} />
      {/* The car. */}
      <path
        d="M212 186v-12q0-7 8-8l12-2 12-15q3-4 8-4h28q5 0 9 4l12 14 14 3q7 2 7 9v11z"
        fill="#90caf9"
      />
      <path d="M241 163l9-11h13v11zM269 152h11q3 0 5 2l8 9h-24z" fill="#ffffff" />
      <circle cx="238" cy="187" r="9.5" fill={INK} />
      <circle cx="298" cy="187" r="9.5" fill={INK} />
      <path d="M238 187h.1M298 187h.1" stroke="#ffffff" strokeWidth="6" />
    </Box>
  );
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/** Empty places before the first day: May 2026 starts on a Friday. */
const FIRST_DAY = 5;
const DAYS = 31;
const TODAY = 13;

type MayCalendarProps = {
  /** Read by a screen reader in place of the calendar. */
  label: string;
};

/** The calendar of the first task, with today in a circle. */
export function MayCalendar({ label }: MayCalendarProps) {
  return (
    <Box
      role="img"
      aria-label={label}
      lang="ja"
      sx={{
        width: '100%',
        maxWidth: 340,
        ...DRAWING_CARD_SX,
        textAlign: 'center'
      }}
    >
      <Box
        sx={{
          bgcolor: '#f8bbd0',
          py: 0.5,
          fontSize: '1.125rem'
        }}
      >
        ２０２６年５月
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          px: 1,
          py: 0.5
        }}
      >
        {WEEKDAYS.map((day) => (
          <Box key={day} sx={{ lineHeight: '32px' }}>
            {day}
          </Box>
        ))}
        {Array.from({ length: DAYS }, (_, index) => (
          <Box
            key={index}
            sx={{
              gridColumnStart: index === 0 ? FIRST_DAY + 1 : undefined,
              width: 32,
              mx: 'auto',
              lineHeight: '28px',
              border: 2,
              borderRadius: '50%',
              borderColor: index + 1 === TODAY ? '#d32f2f' : 'transparent'
            }}
          >
            {index + 1}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

type Unit5PictureProps = {
  picture: Unit5Content['picture'];
};

/** A street in front of a station, three years in a row, and someone asked when they came. */
export function Unit5Picture({ picture }: Unit5PictureProps) {
  const { scene, years } = picture;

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
            width: '100%',
            maxWidth: 640,
            mx: 'auto',
            ...DRAWING_CARD_SX
          }}
        >
          <StreetScene />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(4, 1fr)'
              },
              borderTop: 1,
              borderColor: INK,
              textAlign: 'center',
              py: 1,
              rowGap: 1
            }}
          >
            {scene.map(({ kanji, meaning }) => (
              <Box key={kanji}>
                <Box
                  lang="ja"
                  sx={{
                    fontSize: '1.5rem',
                    lineHeight: 1.4
                  }}
                >
                  {kanji}
                </Box>
                {meaning}
              </Box>
            ))}
          </Box>
        </Box>
        <Caption>{picture.sceneCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.openingNote]} />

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
            maxWidth: 520,
            mx: 'auto'
          }}
        >
          {years.map(({ kanji, year, meaning, now }) => (
            <Box
              key={kanji}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box
                lang="ja"
                sx={{
                  bgcolor: now ? '#f8bbd0' : '#eceff1',
                  py: 0.5,
                  whiteSpace: 'nowrap'
                }}
              >
                {year}
              </Box>
              <Box
                lang="ja"
                sx={{
                  fontSize: '1.75rem',
                  lineHeight: 1.6
                }}
              >
                {kanji}
              </Box>
              <Box sx={{ pb: 1 }}>{meaning}</Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.yearsCaption}</Caption>
      </Box>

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
          <SpeakingPerson text="いつ日本へ行きますか？" color="#f8bbd0" />
          <SpeakingPerson text="来年行きます。" color="#90caf9" />
        </Box>
      </Box>
    </Box>
  );
}
