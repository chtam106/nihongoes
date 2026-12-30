'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { PICTURE_LINES } from '@/features/kanji-n5/picture-lines.ts';
import { SpeakingPerson } from '@/features/kanji-n5/speaking-person.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DrawingCard,
  FIGURE_SX,
  WordUnder
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import { fullWidth } from '@/features/kanji-n5/unit-parts.tsx';
import { useCurrentYear } from '@/utils/use-current-year.ts';
import type { Unit5Content } from './content.ts';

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
  const currentYear = useCurrentYear();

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
          <UnitImage unit={5} name="street" size={[352, 198]} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(4, 1fr)'
              },
              textAlign: 'center',
              py: 1,
              rowGap: 1
            }}
          >
            {scene.map((item) => (
              <WordUnder key={item.word} {...item} />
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
          {years.map(({ word, fromNow, meaning }) => (
            <DrawingCard key={word} word={word} meaning={meaning}>
              <Box
                lang="ja"
                sx={{
                  bgcolor: fromNow === 0 ? '#f8bbd0' : '#eceff1',
                  pt: 0.5,
                  pb: 0.5,
                  whiteSpace: 'nowrap'
                }}
              >
                {`${fullWidth(currentYear + fromNow)}年`}
              </Box>
            </DrawingCard>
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
          <SpeakingPerson line={PICTURE_LINES[5][0]} />
          <SpeakingPerson line={PICTURE_LINES[5][1]} />
        </Box>
      </Box>
    </Box>
  );
}
