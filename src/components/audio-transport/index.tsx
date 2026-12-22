'use client';

import HeadphonesOutlined from '@mui/icons-material/HeadphonesOutlined';
import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import SkipNextRounded from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded';
import type { ReactNode } from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

type TransportAction = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

type AudioTransportProps = {
  playing: boolean;
  /** The main button: play, pause, resume or start over. */
  main: TransportAction;
  previous: TransportAction;
  next: TransportAction;
  replay: TransportAction;
  /** Where the audio is (`Câu 3 / 9`, `もんだい2 3ばん`), read out as a status. */
  status: ReactNode;
  /** Share played, 0 to 100. */
  progress: number;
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
 * play / pause button, next, replay; then a headphones icon with where the audio is, and a thin
 * progress bar under them. Used by the mock test tape and the listening exercises.
 */
export function AudioTransport({
  playing,
  main,
  previous,
  next,
  replay,
  status,
  progress,
  extra
}: AudioTransportProps) {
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
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '&:hover': { bgcolor: 'primary.dark' },
                '@media (hover: none)': { '&:hover': { bgcolor: 'primary.main' } }
              }}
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
          <HeadphonesOutlined aria-hidden color={playing ? 'primary' : 'disabled'} />
          <Typography variant="body1" role="status" sx={{ fontWeight: 600 }}>
            {status}
          </Typography>
        </Box>
      </Box>
      <Box
        aria-hidden
        sx={(theme) => ({
          mt: 1,
          height: 4,
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: alpha(theme.palette.primary.main, 0.12)
        })}
      >
        <Box
          sx={{
            height: '100%',
            width: `${progress}%`,
            bgcolor: 'primary.main',
            borderRadius: 2,
            transition: 'width 250ms linear',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
          }}
        />
      </Box>
    </Box>
  );
}
