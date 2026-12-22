'use client';

import GraphicEqOutlined from '@mui/icons-material/GraphicEqOutlined';
import PauseCircleOutlined from '@mui/icons-material/PauseCircleOutlined';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import ReplayOutlined from '@mui/icons-material/ReplayOutlined';
import SkipNextOutlined from '@mui/icons-material/SkipNextOutlined';
import SkipPreviousOutlined from '@mui/icons-material/SkipPreviousOutlined';
import type { ReactNode } from 'react';
import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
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

/** In the timer bar of the listening paper: start the tape, then where it is and its controls. */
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

  if (tape.status === 'ready') {
    return (
      <Button variant="outlined" startIcon={<PlayCircleOutlined />} onClick={tape.toggle}>
        {t('mockTest.tapeStart')}
      </Button>
    );
  }

  const playing = tape.status === 'playing';
  const toggleLabel = playing
    ? t('mockTest.tapePause')
    : tape.status === 'done'
      ? t('mockTest.tapeRestart')
      : t('mockTest.tapeResume');

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', columnGap: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <TapeButton
          label={t('mockTest.tapePrevious')}
          onClick={tape.previous}
          disabled={!tape.hasPrevious}
        >
          <SkipPreviousOutlined />
        </TapeButton>
        <TapeButton label={toggleLabel} onClick={tape.toggle}>
          {playing && <PauseCircleOutlined />}
          {!playing && <PlayCircleOutlined />}
        </TapeButton>
        <TapeButton label={t('mockTest.tapeReplay')} onClick={tape.replay}>
          <ReplayOutlined />
        </TapeButton>
        <TapeButton label={t('mockTest.tapeNext')} onClick={tape.next} disabled={!tape.hasNext}>
          <SkipNextOutlined />
        </TapeButton>
      </Box>
      <Typography
        variant="body1"
        role="status"
        sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 600 }}
      >
        {playing && <GraphicEqOutlined aria-hidden color="primary" />}
        {tape.status === 'done' && t('mockTest.tapeDone')}
        {tape.status !== 'done' && tape.current === null && t('mockTest.tapeInstruction')}
        {tape.status !== 'done' && tape.current !== null && (
          <Box component="span" lang="ja">
            {tape.current}
          </Box>
        )}
      </Typography>
    </Box>
  );
}
