'use client';

import HeadphonesOutlined from '@mui/icons-material/HeadphonesOutlined';
import PauseCircleOutlined from '@mui/icons-material/PauseCircleOutlined';
import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import SkipNextRounded from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded';
import type { ReactNode } from 'react';
import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { HintText } from '@/components/hint-text';
import type { MockMondai, MockQuestion, MockSection } from '@/types/mock-test.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  listeningLines,
  listeningTapeLines,
  tapeSegmentStarts
} from '@/constants/mock-tests/tape.ts';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';

type ListeningPlayerProps = {
  question: MockQuestion;
  mondai: MockMondai;
};

/** Replays one listening question in the review: the script, the question again, any spoken choices. */
export function ListeningPlayer({ question, mondai }: ListeningPlayerProps) {
  const { t } = useTranslation();
  const canSpeak = useSpeechEnabled();
  const player = useDialoguePlayer(listeningLines(question, mondai));

  if (!canSpeak) {
    return <HintText>{t('mockTest.speechOff')}</HintText>;
  }

  const label =
    player.status === 'playing'
      ? t('mockTest.pauseListening')
      : player.status === 'paused'
        ? t('mockTest.resumeListening')
        : t('mockTest.listen');

  const Icon = player.status === 'playing' ? PauseCircleOutlined : PlayCircleOutlined;

  return (
    <Button
      variant="outlined"
      onClick={player.toggle}
      startIcon={<Icon />}
      sx={{ alignSelf: 'flex-start' }}
    >
      {label}
    </Button>
  );
}

export type ListeningTapeStatus = 'ready' | 'playing' | 'paused' | 'done';

/**
 * The listening paper as one tape: it plays straight through like the real one, and, since this
 * is a practice test, it can be paused, a part heard again, or the previous / next part played
 * (per the user's choice). `current` labels the question being read (`もんだい2 3ばん`, null in an
 * announcement or instruction).
 */
export function useListeningTape(section: MockSection) {
  const canSpeak = useSpeechEnabled();
  const { lines, labels } = listeningTapeLines(section);
  const starts = tapeSegmentStarts(labels);
  const player = useDialoguePlayer(lines);
  const at = player.index ?? player.last;
  const status: ListeningTapeStatus =
    at === null ? 'ready' : player.status === 'idle' ? 'done' : player.status;
  /** The part the tape is in: the last start at or before the current line. */
  const part = at === null ? -1 : starts.findLastIndex((lineIndex) => lineIndex <= at);

  return {
    canSpeak,
    status,
    current: at === null ? null : labels[at],
    /** The part being played (0-based, -1 before the start) and how many there are. */
    part,
    parts: starts.length,
    hasPrevious: part > 0,
    hasNext: part >= 0 && part < starts.length - 1,
    toggle: player.toggle,
    replay: () => player.playFrom(starts[Math.max(part, 0)]),
    previous: () => player.playFrom(starts[Math.max(part - 1, 0)]),
    next: () => player.playFrom(starts[Math.min(part + 1, starts.length - 1)])
  };
}

type TapeButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
};

function TapeButton({ label, onClick, disabled = false, children }: TapeButtonProps) {
  return (
    <Tooltip title={label}>
      <span>
        <IconButton aria-label={label} color="primary" onClick={onClick} disabled={disabled}>
          {children}
        </IconButton>
      </span>
    </Tooltip>
  );
}

type ListeningTapeControlProps = {
  section: MockSection;
};

/**
 * The listening tape's player, in the bottom bar: one layout from the start to the end (the big
 * play / pause button between previous and next, then replay), where the tape is, and a thin bar
 * of the parts played.
 */
export function ListeningTapeControl({ section }: ListeningTapeControlProps) {
  const { t } = useTranslation();
  const tape = useListeningTape(section);

  if (!tape.canSpeak) {
    return (
      <Typography variant="body1" color="error.main">
        {t('mockTest.speechOff')}
      </Typography>
    );
  }

  const playing = tape.status === 'playing';
  const ready = tape.status === 'ready';
  const done = tape.status === 'done';
  const mainLabel = playing
    ? t('mockTest.tapePause')
    : ready
      ? t('mockTest.tapeStart')
      : done
        ? t('mockTest.tapeRestart')
        : t('mockTest.tapeResume');
  const progress = done ? 100 : ((tape.part + 1) / tape.parts) * 100;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <TapeButton
            label={t('mockTest.tapePrevious')}
            onClick={tape.previous}
            disabled={!tape.hasPrevious}
          >
            <SkipPreviousRounded />
          </TapeButton>
          <Tooltip title={mainLabel}>
            <IconButton
              aria-label={mainLabel}
              onClick={tape.toggle}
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
          <TapeButton label={t('mockTest.tapeNext')} onClick={tape.next} disabled={!tape.hasNext}>
            <SkipNextRounded />
          </TapeButton>
          <TapeButton label={t('mockTest.tapeReplay')} onClick={tape.replay} disabled={ready}>
            <ReplayRounded />
          </TapeButton>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
          <HeadphonesOutlined aria-hidden color={playing ? 'primary' : 'disabled'} />
          <Typography variant="body1" role="status" sx={{ fontWeight: 600 }}>
            {ready && t('mockTest.tapeReady')}
            {done && t('mockTest.tapeDone')}
            {!ready && !done && tape.current === null && t('mockTest.tapeInstruction')}
            {!ready && !done && tape.current !== null && (
              <Box component="span" lang="ja">
                {tape.current}
              </Box>
            )}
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
            transition: 'width 300ms ease',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
          }}
        />
      </Box>
    </Box>
  );
}
