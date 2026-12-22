'use client';

import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import SkipNextRounded from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded';
import { type ReactNode, useEffect, useRef } from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

type TransportAction = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

type AudioTransportProps = {
  playing: boolean;
  /** Whether the audio has been started; the progress bar stays hidden (its space kept) until then. */
  started: boolean;
  /** The main button: play, pause, resume or start over. */
  main: TransportAction;
  previous: TransportAction;
  next: TransportAction;
  replay: TransportAction;
  /** Where the audio is (`Câu 3 / 9`, `もんだい2 3ばん`), read out as a status. */
  status: ReactNode;
  /**
   * Share played, 0 to 100, read every frame while playing and written straight to the bar (no
   * re-render), so the bar grows steadily through each line and the pauses after it.
   */
  progress: () => number;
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

/**
 * Audio player controls in one layout from start to end (per the user's choice): previous, the
 * play / pause button, next, replay; then where the audio is, and a thin
 * progress bar under them. Used by the mock test tape and the listening exercises.
 */
/**
 * Keeps the bar's width in step with `progress`: one animation-frame loop for the life of the
 * player reads the latest `progress` and writes the width only when it changed (no re-render).
 */
function useLiveWidth(progress: () => number) {
  const fill = useRef<HTMLDivElement>(null);
  const read = useRef(progress);

  useEffect(() => {
    read.current = progress;
  });

  useEffect(() => {
    let frame = 0;
    let shown = '';
    const tick = () => {
      const width = `${Math.min(100, Math.max(0, read.current())).toFixed(2)}%`;

      if (fill.current && width !== shown) {
        fill.current.style.width = width;
        shown = width;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  return fill;
}

export function AudioTransport({
  playing,
  started,
  main,
  previous,
  next,
  replay,
  status,
  progress,
  extra
}: AudioTransportProps) {
  const fill = useLiveWidth(progress);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <TransportButton action={previous}>
            <SkipPreviousRounded />
          </TransportButton>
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
          <TransportButton action={next}>
            <SkipNextRounded />
          </TransportButton>
          <TransportButton action={replay}>
            <ReplayRounded />
          </TransportButton>
          {extra}
        </Box>
        <Typography variant="body1" role="status" sx={{ fontWeight: 600, minWidth: 0 }}>
          {status}
        </Typography>
      </Box>
      <Box
        aria-hidden
        sx={(theme) => ({
          visibility: started ? 'visible' : 'hidden',
          mt: 1,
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
    </Box>
  );
}
