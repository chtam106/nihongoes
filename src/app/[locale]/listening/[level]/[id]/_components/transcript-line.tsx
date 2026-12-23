'use client';

import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import {
  DialogueLineLayout,
  dialogueJapaneseTypographySx
} from '@/components/dialogue-line-layout';
import { SpeakerIconColumn, SpeakerIconSpacer } from '@/components/dialogue-speaker-icon';
import { DIALOGUE_SPEAKER_COLORS } from '@/constants/dialogue-speaker-colors.ts';
import { alpha } from '@mui/material/styles';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { ListeningExercise, ListeningLine } from '@/types/listening.ts';
import {
  currentUnitIndex,
  timedLineUnits,
  type MoraTime,
  type TimedUnit
} from '@/utils/kana-timing.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { voicevoxPlaybackMs } from '@/utils/voicevox-audio.ts';

/** Furigana colors of adjacent ruby pieces, as everywhere else (`japanese-text.tsx`). */
const RUBY_COLORS = ['#0072b2', '#d55e00'] as const;

/** The voice is on no timed piece of the line (Web Speech, a fallback clip): mark the whole line. */
const WHOLE_LINE = -2;

type SpokenLine = {
  text: string;
  voice: number;
};

type TranscriptLineProps = {
  exercise: ListeningExercise;
  line: ListeningLine;
  spoken: SpokenLine;
  timings?: MoraTime[];
  /** The player is on this line (playing or paused). */
  active: boolean;
  showTranslation: boolean;
  /** The first line of a turn shows the speaker's icon; the rest of the turn keeps its space. */
  showIcon: boolean;
};

/**
 * The piece of the line the voice is on, read from the clip's position every frame while the line
 * is active; -1 while it is not.
 */
function useSpokenUnit(active: boolean, spoken: SpokenLine, units: readonly TimedUnit[]): number {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    let frame = 0;
    const tick = () => {
      const ms = voicevoxPlaybackMs(spoken.text, spoken.voice);
      const timed = units.some((unit) => unit.startMs !== undefined);

      setCurrent(ms === undefined || !timed ? WHOLE_LINE : currentUnitIndex(units, ms));
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active, spoken, units]);

  return active ? current : -1;
}

/** Ruby color of each piece: blue, or alternating blue / vermillion for adjacent kanji pieces. */
function rubyColors(units: readonly TimedUnit[]): (string | undefined)[] {
  const colors: (string | undefined)[] = [];
  let run = 0;

  units.forEach((unit, index) => {
    if (!unit.reading) {
      run = 0;
      colors.push(undefined);

      return;
    }

    run = units[index - 1]?.reading ? run + 1 : 0;
    colors.push(RUBY_COLORS[run % 2]);
  });

  return colors;
}

type SpokenUnitsProps = {
  units: readonly TimedUnit[];
  /** The piece being said (`useSpokenUnit`). */
  current: number;
  showRuby: boolean;
};

/** The pieces of a line, the one being said in sakura on a light sakura background. */
function SpokenUnits({ units, current, showRuby }: SpokenUnitsProps) {
  const colors = useMemo(() => rubyColors(units), [units]);

  return (
    <>
      {units.map((unit, index) => {
        const said = current === WHOLE_LINE;
        const now = index === current;

        return (
          <Box
            key={index}
            component="span"
            sx={(theme) => ({
              borderRadius: 0.5,
              color: now || said ? 'primary.main' : 'text.primary',
              bgcolor: now ? alpha(theme.palette.primary.main, 0.16) : 'transparent',
              transition: 'color 80ms linear',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
            })}
          >
            {unit.reading && showRuby && (
              <ruby>
                {unit.text}
                <Box component="rt" sx={{ color: colors[index] }}>
                  {unit.reading}
                </Box>
              </ruby>
            )}
            {!(unit.reading && showRuby) && unit.text}
          </Box>
        );
      })}
    </>
  );
}

type TranscriptTickerProps = {
  line: ListeningLine;
  spoken: SpokenLine;
  timings?: MoraTime[];
};

/** How far across the row the piece being said is kept once a long line starts to slide. */
const TICKER_ANCHOR = 0.4;

/**
 * The line being read, on one row beside the player's buttons (from `md`, per the user's choice). A
 * line longer than the row slides left with the voice, so the piece being said is always in view.
 * Give it a `key` per line, so each line starts from its beginning with no slide back.
 */
export function TranscriptTicker({ line, spoken, timings }: TranscriptTickerProps) {
  const [preferences] = useUserPreferences();
  const units = useMemo(() => timedLineUnits(line.ja, timings), [line.ja, timings]);
  const current = useSpokenUnit(true, spoken, units);
  const row = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const piece = text.current?.children[current];

    if (!row.current || !text.current || !(piece instanceof HTMLElement)) {
      return;
    }

    const width = row.current.clientWidth;
    const hidden = Math.max(0, text.current.scrollWidth - width);
    const middle = piece.offsetLeft + piece.offsetWidth / 2;
    const shift = Math.min(hidden, Math.max(0, middle - width * TICKER_ANCHOR));

    text.current.style.transform = `translateX(${-shift}px)`;
  }, [current]);

  return (
    <Box ref={row} sx={{ overflow: 'hidden' }}>
      <Typography
        ref={text}
        component="div"
        variant="body1"
        lang="ja"
        sx={{
          position: 'relative',
          width: 'max-content',
          whiteSpace: 'nowrap',
          transition: 'transform 250ms linear',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
        }}
      >
        <SpokenUnits units={units} current={current} showRuby={preferences.showFurigana} />
      </Typography>
    </Box>
  );
}

/**
 * A transcript line laid out like a lesson dialogue: the speaker's icon in their color (no name),
 * then the line, piece by piece. While it is
 * read, only the piece being said turns sakura, on a light sakura background (per the user's choice).
 * It cannot be played on its own: the exercise is heard straight through (per the user's choice).
 */
/** Memoized: a line change re-renders only the line that stops and the one that starts. */
export const TranscriptLine = memo(function TranscriptLine({
  exercise,
  line,
  spoken,
  timings,
  active,
  showTranslation,
  showIcon
}: TranscriptLineProps) {
  const { locale } = useTranslation();
  const [preferences] = useUserPreferences();
  const units = useMemo(() => timedLineUnits(line.ja, timings), [line.ja, timings]);
  const current = useSpokenUnit(active, spoken, units);
  const speakerIndex = exercise.speakers.findIndex((item) => item.id === line.speakerId);
  const speaker = exercise.speakers[speakerIndex];
  const color = DIALOGUE_SPEAKER_COLORS[Math.max(speakerIndex, 0) % DIALOGUE_SPEAKER_COLORS.length];
  const showRuby = preferences.showFurigana;
  const hasRuby = showRuby && units.some((unit) => unit.reading);

  return (
    <Box sx={{ py: 0.5 }}>
      <DialogueLineLayout
        icon={
          <>
            {showIcon && (
              <SpeakerIconColumn
                color={color}
                label={speaker ? rubyPlain(speaker.name) : ''}
                hasRuby={hasRuby}
              />
            )}
            {!showIcon && <SpeakerIconSpacer />}
          </>
        }
        japanese={
          <Typography variant="body1" lang="ja" sx={dialogueJapaneseTypographySx(hasRuby)}>
            <SpokenUnits units={units} current={current} showRuby={showRuby} />
          </Typography>
        }
        translation={
          showTranslation && (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.35 }}>
              {line.translation[locale]}
            </Typography>
          )
        }
      />
    </Box>
  );
});
