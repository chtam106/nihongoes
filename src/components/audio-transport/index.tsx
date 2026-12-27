'use client';

import Forward5Rounded from '@mui/icons-material/Forward5Rounded';
import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import Replay5Rounded from '@mui/icons-material/Replay5Rounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import SkipNextRounded from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded';
import SubtitlesOutlined from '@mui/icons-material/SubtitlesOutlined';
import { type PointerEvent, type ReactNode, useEffect, useRef } from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';
import { type AudioCaption, CaptionTicker } from '@/components/caption-ticker';
import { useTranslation } from '@/i18n/use-translation.ts';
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
  /** Play on from a moment, in seconds: a click on the bar, or 5 seconds back or forward. */
  onSeek: (seconds: number) => void;
  /** An extra control after replay (the speed button). */
  extra?: ReactNode;
  /** Opens the transcript in the page, shown below `md` only (from `md`, `aside` has the line). */
  transcript?: TransportAction;
  /** Fills the rest of the button row from `md` (the listening line being read). */
  aside?: ReactNode;
  /** What the instruction being read says, on one sliding row: beside the buttons from `md`, under them on a phone. */
  caption?: AudioCaption;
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

/** How far the back and forward buttons jump, in seconds (per the user's choice). */
const SKIP_SECONDS = 5;

/** The clock of a total that is not known yet. */
const UNKNOWN_TIME = '-:--';

/** The bar's width for a time played. */
const fillWidth = (elapsed: number, total: number) =>
  `${(total > 0 ? Math.min(1, elapsed / total) * 100 : 0).toFixed(2)}%`;

/** Puts the bar at a width at once, with no glide (per the user's choice). */
function placeAtOnce(bar: HTMLElement, width: string) {
  bar.style.transition = 'none';
  bar.style.width = width;
  // Applies the width before the transition is back, else the bar would still glide to it.
  void bar.offsetWidth;
  bar.style.transition = '';
}

/** A change of more than this many seconds is a jump (another part, a replay), not playing on. */
const GLIDE_SECONDS = 1.5;

/**
 * Keeps the bar and its clocks in step with `times`: one animation-frame loop for the life of the
 * player reads the latest times and writes only what changed (no re-render).
 */
function useLiveTimes(times: () => AudioTimes) {
  const fill = useRef<HTMLDivElement>(null);
  const elapsedClock = useRef<HTMLSpanElement>(null);
  const totalClock = useRef<HTMLSpanElement>(null);
  const read = useRef(times);
  /** Where the pointer holds the bar (0 to 1), null while it is not being dragged. */
  const heldRef = useRef<number | null>(null);
  const shown = useRef('');

  useEffect(() => {
    read.current = times;
  });

  useEffect(() => {
    let frame = 0;
    let before = 0;
    const write = (element: HTMLElement | null, text: string) => {
      if (element && element.textContent !== text) {
        element.textContent = text;
      }
    };
    const tick = () => {
      const { elapsed: played, total, exact } = read.current();
      const elapsed = heldRef.current === null ? played : heldRef.current * total;
      const width = fillWidth(elapsed, total);

      if (fill.current && width !== shown.current) {
        // Back to the start or to another part: go there at once. Only playing on glides.
        if (elapsed < before || elapsed - before > GLIDE_SECONDS) {
          placeAtOnce(fill.current, width);
        } else {
          fill.current.style.width = width;
        }

        shown.current = width;
      }

      before = elapsed;
      write(elapsedClock.current, formatClock(elapsed));
      // Before the start, wait for every clip's length rather than show a guess that changes.
      write(totalClock.current, exact || elapsed > 0 ? formatClock(total) : UNKNOWN_TIME);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  /** Puts the bar at its new place at once after a jump, with no glide (per the user's choice). */
  const jump = () => {
    const bar = fill.current;

    if (!bar) {
      return;
    }

    const { elapsed, total } = times();
    const width = fillWidth(heldRef.current === null ? elapsed : heldRef.current * total, total);

    placeAtOnce(bar, width);
    shown.current = width;
  };

  return {
    fill,
    elapsedClock,
    totalClock,
    heldRef,
    jump
  };
}

/** 13px, an allowed exception to the 16px floor (per the user's choice). */
const CLOCK_SX = {
  minWidth: '2.5em',
  fontSize: '0.8125rem',
  fontVariantNumeric: 'tabular-nums'
} as const;

/** How long a button shows it was pressed. */
const PRESS_MS = 300;

/**
 * Flashes the button being pressed: a fill and a slight shrink that fade by themselves, whether the
 * finger is still down or already up (per the user's choice). Played by script, since a CSS
 * `:active` style lasts only while the button is held.
 */
function flashPress(event: PointerEvent<HTMLElement>) {
  const button = event.target instanceof Element ? event.target.closest('button') : null;

  if (!button || button.disabled) {
    return;
  }

  const fill = getComputedStyle(event.currentTarget).getPropertyValue('--press-fill');
  const pressed = getComputedStyle(button).getPropertyValue('--button-press-bg') || fill;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  button.animate(
    [
      {
        backgroundColor: pressed,
        ...(!still && { transform: 'scale(0.88)' })
      },
      {}
    ],
    {
      duration: PRESS_MS,
      easing: 'ease-out'
    }
  );
}

/** Leaves the press to `flashPress`: no held style from the theme on top of it. */
const pressSx = (theme: Theme) => ({
  '--press-fill': alpha(theme.palette.primary.main, 0.28),
  '&& .MuiButtonBase-root:active': {
    transform: 'none',
    filter: 'none'
  }
});

const PHONE_ONLY_SX = {
  display: {
    xs: 'block',
    md: 'none'
  }
} as const;

/**
 * Audio player controls in one layout from start to end (per the user's choice): previous, the
 * play / pause button between 5 seconds back and forward, next, replay; then where the audio is, and under them a progress bar between
 * the time played and the total, always shown, a click on which plays on from there (per the user's choice). Used by the mock test tape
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
  onSeek,
  extra,
  transcript,
  aside,
  caption
}: AudioTransportProps) {
  const { t } = useTranslation();
  const { fill, elapsedClock, totalClock, heldRef, jump } = useLiveTimes(times);
  const replayButton = replay && (
    <TransportButton action={replay}>
      <ReplayRounded />
    </TransportButton>
  );
  const transcriptButton = transcript && (
    <TransportButton action={transcript}>
      <SubtitlesOutlined />
    </TransportButton>
  );
  const seek = (seconds: number) => {
    onSeek(seconds);
    jump();
  };
  // Two buttons a side leave room to spread them out on a phone, three do not.
  const phoneGap = previous ? 0.5 : 2;
  const sideSx = {
    display: 'flex',
    alignItems: 'center',
    gap: {
      xs: phoneGap,
      md: 0.5
    }
  } as const;
  const skip = (seconds: number) => seek(times().elapsed + seconds);
  /** Moves the bar and the time with the pointer; the audio goes there on release. */
  const holdAt = (event: PointerEvent<HTMLElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();

    if (width > 0) {
      heldRef.current = Math.min(1, Math.max(0, (event.clientX - left) / width));
      jump();
    }
  };
  const release = () => {
    const at = heldRef.current;

    heldRef.current = null;

    if (at !== null) {
      seek(at * times().total);
    }
  };

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          columnGap: 2,
          flexWrap: 'wrap'
        }}
      >
        {/* Below `md` the play button is at the very middle of the bar with as many buttons on each
            side. From `md` the row starts at
            the left, pulled there by the first button's padding (8px) and its icon's own inset, so
            that icon lines up with the time and bar below. */}
        <Box
          onPointerDown={flashPress}
          sx={[
            pressSx,
            {
              display: {
                xs: 'grid',
                md: 'flex'
              },
              gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
              alignItems: 'center',
              gap: {
                xs: phoneGap,
                md: 0.5
              },
              width: {
                xs: '100%',
                md: 'auto'
              },
              ml: {
                xs: 0,
                md: previous ? '-14px' : '-11px'
              }
            }
          ]}
        >
          <Box
            sx={{
              ...sideSx,
              justifyContent: 'flex-end'
            }}
          >
            {replay && <Box sx={PHONE_ONLY_SX}>{replayButton}</Box>}
            {transcript && !replay && <Box sx={PHONE_ONLY_SX}>{transcriptButton}</Box>}
            {previous && (
              <TransportButton action={previous}>
                <SkipPreviousRounded />
              </TransportButton>
            )}
            <TransportButton
              action={{
                label: t('listening.back5'),
                onClick: () => skip(-SKIP_SECONDS)
              }}
            >
              <Replay5Rounded />
            </TransportButton>
          </Box>
          <Tooltip title={main.label}>
            <IconButton
              aria-label={main.label}
              onClick={main.onClick}
              sx={(theme) => ({
                // Without this, touch resets the pressed button to transparent: white on white.
                '--button-rest-bg': theme.palette.primary.main,
                '--button-press-bg': theme.palette.primary.dark,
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
          <Box sx={sideSx}>
            <TransportButton
              action={{
                label: t('listening.forward5'),
                onClick: () => skip(SKIP_SECONDS)
              }}
            >
              <Forward5Rounded />
            </TransportButton>
            {next && (
              <TransportButton action={next}>
                <SkipNextRounded />
              </TransportButton>
            )}
            {replay && (
              <Box
                sx={{
                  display: {
                    xs: 'none',
                    md: 'block'
                  }
                }}
              >
                {replayButton}
              </Box>
            )}
            {extra}
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            minWidth: 0,
            width: {
              xs: '100%',
              md: 'auto'
            }
          }}
        >
          {status !== undefined && (
            <Typography
              variant="body1"
              role="status"
              sx={{
                fontWeight: 600,
                minWidth: 0,
                '&:empty': { display: 'none' }
              }}
            >
              {status}
            </Typography>
          )}
          {transcript && replay && <Box sx={PHONE_ONLY_SX}>{transcriptButton}</Box>}
        </Box>
        {caption && (
          <Box
            sx={{
              flex: {
                xs: '1 0 100%',
                md: '1 1 0'
              },
              minWidth: 0
            }}
          >
            <CaptionTicker key={caption.text} {...caption} />
          </Box>
        )}
        {aside && (
          <Box
            sx={{
              display: {
                xs: 'none',
                md: 'block'
              },
              flex: '1 1 0',
              minWidth: 0
            }}
          >
            {aside}
          </Box>
        )}
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <Typography ref={elapsedClock} component="span" variant="body2" sx={CLOCK_SX}>
          0:00
        </Typography>
        {/* Taller than the bar it holds, so it is easy to hit. Keyboards have the 5 second buttons. */}
        <Box
          aria-hidden
          onPointerDown={(event) => {
            if (event.button === 0) {
              event.currentTarget.setPointerCapture(event.pointerId);
              holdAt(event);
            }
          }}
          onPointerMove={(event) => {
            if (heldRef.current !== null) {
              holdAt(event);
            }
          }}
          onPointerUp={release}
          onPointerCancel={() => {
            heldRef.current = null;
            jump();
          }}
          sx={{
            flex: 1,
            py: 1.25,
            cursor: 'pointer',
            // A sideways drag moves the bar, never the page.
            touchAction: 'none',
            WebkitTapHighlightColor: 'transparent',
            userSelect: 'none'
          }}
        >
          <Box
            sx={(theme) => ({
              height: 4,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.12)
            })}
          >
            <Box
              ref={fill}
              sx={{
                position: 'relative',
                height: '100%',
                width: 0,
                // The knob to hold and drag, at the end of the part played.
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  right: 0,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  transform: 'translate(50%, -50%)'
                },
                bgcolor: 'primary.main',
                borderRadius: 2,
                // The width is set every frame; the transition glides over the short stop while the
                // next clip starts, so the bar never stalls and jumps between lines.
                transition: 'width 400ms linear',
                '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
              }}
            />
          </Box>
        </Box>
        <Typography
          ref={totalClock}
          component="span"
          variant="body2"
          color="text.secondary"
          sx={{
            ...CLOCK_SX,
            textAlign: 'right'
          }}
        >
          {UNKNOWN_TIME}
        </Typography>
      </Box>
    </Box>
  );
}
