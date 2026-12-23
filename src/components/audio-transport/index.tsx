'use client';

import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import SkipNextRounded from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded';
import { type ReactNode, useEffect, useRef } from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { AudioTimes } from '@/utils/dialogue-player.ts';
import { formatClock } from './clock.ts';

type TransportAction = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

type AudioTransportProps = {
  playing: boolean;
  /** The main button: play, pause, resume or start over. */
  main: TransportAction;
  /** Left out when the audio has no parts to move between (a long listening exercise). */
  previous?: TransportAction;
  next?: TransportAction;
  replay?: TransportAction;
  /** Where the audio is (`もんだい2 3ばん`, the mock test tape), read out as a status. */
  status?: ReactNode;
  /**
   * The time played and the total, read every frame and written straight to the bar and its two
   * clocks (no re-render), so the bar grows steadily through each line and the pauses after it.
   */
  times: () => AudioTimes;
  /** An extra control after replay (the listening speed button). */
  extra?: ReactNode;
};

type TransportButtonProps = {
  action: TransportAction;
  children: ReactNode;
};

function TransportButton({ action, children }: TransportButtonProps) {
  return (
    <Tooltip title={action.label}>
      <span>
        <IconButton
          aria-label={action.label}
          color="primary"
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {children}
        </IconButton>
      </span>
    </Tooltip>
  );
}

/** The clock of a total that is not known yet. */
const UNKNOWN_TIME = '-:--';

/**
 * Keeps the bar and its clocks in step with `times`: one animation-frame loop for the life of the
 * player reads the latest times and writes only what changed (no re-render).
 */
function useLiveTimes(times: () => AudioTimes) {
  const fill = useRef<HTMLDivElement>(null);
  const elapsedClock = useRef<HTMLSpanElement>(null);
  const totalClock = useRef<HTMLSpanElement>(null);
  const read = useRef(times);

  useEffect(() => {
    read.current = times;
  });

  useEffect(() => {
    let frame = 0;
    let shown = '';
    const write = (element: HTMLElement | null, text: string) => {
      if (element && element.textContent !== text) {
        element.textContent = text;
      }
    };
    const tick = () => {
      const { elapsed, total, exact } = read.current();
      const width = `${(total > 0 ? Math.min(1, elapsed / total) * 100 : 0).toFixed(2)}%`;

      if (fill.current && width !== shown) {
        fill.current.style.width = width;
        shown = width;
      }

      write(elapsedClock.current, formatClock(elapsed));
      // Before the start, wait for every clip's length rather than show a guess that changes.
      write(totalClock.current, exact || elapsed > 0 ? formatClock(total) : UNKNOWN_TIME);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  return { fill, elapsedClock, totalClock };
}

/** 13px, an allowed exception to the 16px floor (per the user's choice). */
const CLOCK_SX = {
  minWidth: '2.5em',
  fontSize: '0.8125rem',
  fontVariantNumeric: 'tabular-nums'
} as const;

/**
 * Audio player controls in one layout from start to end (per the user's choice): previous, the
 * play / pause button, next, replay; then where the audio is, and under them a progress bar between
 * the time played and the total, always shown (per the user's choice). Used by the mock test tape
 * and the listening exercises.
 */
export function AudioTransport({
  playing,
  main,
  previous,
  next,
  replay,
  status,
  times,
  extra
}: AudioTransportProps) {
  const { fill, elapsedClock, totalClock } = useLiveTimes(times);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        {/* Pulled left by the button's padding (8px) and the icon's own inset (6px), so the first
            icon lines up with the time and bar below. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: previous ? '-14px' : 0 }}>
          {previous && (
            <TransportButton action={previous}>
              <SkipPreviousRounded />
            </TransportButton>
          )}
          <Tooltip title={main.label}>
            <IconButton
              aria-label={main.label}
              onClick={main.onClick}
              sx={(theme) => ({
                // Without this, touch resets the pressed button to transparent: white on white.
                '--button-rest-bg': theme.palette.primary.main,
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '&:hover': { bgcolor: 'primary.dark' },
                '@media (hover: none)': { '&:hover': { bgcolor: 'primary.main' } }
              })}
            >
              {playing && <PauseRounded />}
              {!playing && <PlayArrowRounded />}
            </IconButton>
          </Tooltip>
          {next && (
            <TransportButton action={next}>
              <SkipNextRounded />
            </TransportButton>
          )}
          {replay && (
            <TransportButton action={replay}>
              <ReplayRounded />
            </TransportButton>
          )}
          {extra}
        </Box>
        {status !== undefined && (
          <Typography variant="body1" role="status" sx={{ fontWeight: 600, minWidth: 0 }}>
            {status}
          </Typography>
        )}
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
        <Typography ref={elapsedClock} component="span" variant="body2" sx={CLOCK_SX}>
          0:00
        </Typography>
        <Box
          aria-hidden
          sx={(theme) => ({
            flex: 1,
            height: 4,
            borderRadius: 2,
            overflow: 'hidden',
            bgcolor: alpha(theme.palette.primary.main, 0.12)
          })}
        >
          <Box
            ref={fill}
            sx={{
              height: '100%',
              width: 0,
              bgcolor: 'primary.main',
              borderRadius: 2,
              // The width is set every frame; the transition glides over the short stop while the
              // next clip starts, so the bar never stalls and jumps between lines.
              transition: 'width 400ms linear',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
            }}
          />
        </Box>
        <Typography
          ref={totalClock}
          component="span"
          variant="body2"
          color="text.secondary"
          sx={{ ...CLOCK_SX, textAlign: 'right' }}
        >
          {UNKNOWN_TIME}
        </Typography>
      </Box>
    </Box>
  );
}
