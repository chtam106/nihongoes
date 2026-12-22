'use client';

import PauseCircleOutlined from '@mui/icons-material/PauseCircleOutlined';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import { Box, Button, Typography } from '@mui/material';
import { AudioTransport } from '@/components/audio-transport';
import { HintText } from '@/components/hint-text';
import type { MockMondai, MockQuestion, MockSection } from '@/types/mock-test.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  listeningLines,
  listeningTapeLines,
  tapeSegmentStarts
} from '@/constants/mock-tests/tape.ts';
import { useDialoguePlayer, usePreloadLines } from '@/utils/dialogue-player.ts';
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
  usePreloadLines(lines, canSpeak);
  const at = player.index ?? player.last;
  const status: ListeningTapeStatus =
    at === null ? 'ready' : player.status === 'idle' ? 'done' : player.status;
  /** The part the tape is in: the last start at or before the current line. */
  const part = at === null ? -1 : starts.findLastIndex((lineIndex) => lineIndex <= at);
  /**
   * How much of the tape has played, 0 to 1: each part an equal share, filled by time within it
   * (each line's clip and the pause after it), read live from the player; null before the start.
   */
  const playedShare = () => {
    const position = player.position();

    if (position === null) {
      return null;
    }

    const now = starts.findLastIndex((lineIndex) => lineIndex <= Math.floor(position));
    const start = starts[Math.max(now, 0)];
    const end = starts[now + 1] ?? lines.length;

    return (Math.max(now, 0) + (position - start) / (end - start)) / starts.length;
  };

  return {
    canSpeak,
    status,
    current: at === null ? null : labels[at],
    /** The part being played (0-based, -1 before the start) and how many there are. */
    part,
    parts: starts.length,
    playedShare,
    hasPrevious: part > 0,
    hasNext: part >= 0 && part < starts.length - 1,
    toggle: player.toggle,
    replay: () => player.playFrom(starts[Math.max(part, 0)]),
    previous: () => player.playFrom(starts[Math.max(part - 1, 0)]),
    next: () => player.playFrom(starts[Math.min(part + 1, starts.length - 1)])
  };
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
  const progress = () =>
    done ? 100 : (tape.playedShare() ?? Math.max(tape.part, 0) / tape.parts) * 100;

  return (
    <AudioTransport
      playing={playing}
      main={{ label: mainLabel, onClick: tape.toggle }}
      previous={{
        label: t('mockTest.tapePrevious'),
        onClick: tape.previous,
        disabled: !tape.hasPrevious
      }}
      next={{ label: t('mockTest.tapeNext'), onClick: tape.next, disabled: !tape.hasNext }}
      replay={{ label: t('mockTest.tapeReplay'), onClick: tape.replay, disabled: ready }}
      progress={progress}
      status={
        <>
          {ready && t('mockTest.tapeReady')}
          {done && t('mockTest.tapeDone')}
          {!ready && !done && tape.current === null && t('mockTest.tapeInstruction')}
          {!ready && !done && tape.current !== null && (
            <Box component="span" lang="ja">
              {tape.current}
            </Box>
          )}
        </>
      }
    />
  );
}
