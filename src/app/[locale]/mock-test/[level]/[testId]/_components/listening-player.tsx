'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import PauseCircleOutlined from '@mui/icons-material/PauseCircleOutlined';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import { useMemo, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { AudioTransport } from '@/components/audio-transport';
import { HintText } from '@/components/hint-text';
import { SpeedButton } from '@/components/speed-button';
import { DEFAULT_LISTENING_SPEED, type ListeningSpeed } from '@/constants/listening/speed.ts';
import type { MockMondai, MockQuestion, MockSection, MockTest } from '@/types/mock-test.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  listeningLines,
  listeningTapeLines,
  tapeSegmentStarts
} from '@/constants/mock-tests/tape.ts';
import { useDialoguePlayer, usePreloadLines } from '@/utils/dialogue-player.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';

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

/**
 * Fetches the whole listening tape while the learner works on the papers before it, so the tape
 * never waits on the network once its own clock runs.
 */
export function usePreloadListening(test: MockTest) {
  const locale = usePageLocale();
  const canSpeak = useSpeechEnabled();
  const lines = useMemo(
    () =>
      test.sections
        .filter((section) => section.score === 'listening')
        .flatMap((section) => listeningTapeLines(section, locale).lines),
    [test, locale]
  );

  usePreloadLines(lines, canSpeak);
}

export type ListeningTapeStatus = 'ready' | 'playing' | 'paused' | 'done';

/**
 * The listening paper as one tape: it plays straight through like the real one, and, since this
 * is a practice test, it can be paused, a part heard again, or the previous / next part played
 * (per the user's choice). `current` labels the question being read (`もんだい2 3ばん`, null in an
 * announcement or instruction).
 */
export function useListeningTape(section: MockSection, speed: ListeningSpeed) {
  const locale = usePageLocale();
  const canSpeak = useSpeechEnabled();
  const { lines, labels, translations } = listeningTapeLines(section, locale);
  const starts = tapeSegmentStarts(labels);
  const player = useDialoguePlayer(lines, speed);
  usePreloadLines(lines, canSpeak);
  const at = player.index ?? player.last;
  const status: ListeningTapeStatus =
    at === null ? 'ready' : player.status === 'idle' ? 'done' : player.status;
  /** The part the tape is in: the last start at or before the current line. */
  const part = at === null ? -1 : starts.findLastIndex((lineIndex) => lineIndex <= at);
  return {
    canSpeak,
    status,
    current: at === null ? null : labels[at],
    /** What the announcement, instruction or example answer being read says. */
    translation: at === null ? undefined : translations[at],
    times: player.times,
    lineProgress: player.lineProgress,
    seek: player.seek,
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
 * play / pause button between previous and next, then replay), where the tape is, and a progress
 * bar with the time played and the length of the tape.
 */
export function ListeningTapeControl({ section }: ListeningTapeControlProps) {
  const { t } = useTranslation();
  const [speed, setSpeed] = useState<ListeningSpeed>(DEFAULT_LISTENING_SPEED);
  const [preferences] = useUserPreferences();
  const tape = useListeningTape(section, speed);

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
  const caption = !ready && !done && preferences.showTranslation ? tape.translation : undefined;
  const mainLabel = playing
    ? t('mockTest.tapePause')
    : ready
      ? t('mockTest.tapeStart')
      : done
        ? t('mockTest.tapeRestart')
        : t('mockTest.tapeResume');
  return (
    <AudioTransport
      playing={playing}
      main={{
        label: mainLabel,
        onClick: tape.toggle
      }}
      previous={{
        label: t('mockTest.tapePrevious'),
        onClick: tape.previous,
        disabled: !tape.hasPrevious
      }}
      next={{
        label: t('mockTest.tapeNext'),
        onClick: tape.next,
        disabled: !tape.hasNext
      }}
      replay={{
        label: t('mockTest.tapeReplay'),
        onClick: tape.replay,
        disabled: ready
      }}
      times={tape.times}
      onSeek={tape.seek}
      extra={<SpeedButton speed={speed} onChange={setSpeed} />}
      caption={
        caption && {
          text: caption,
          progress: tape.lineProgress
        }
      }
      status={
        <>
          {!ready && !done && tape.current === null && !caption && t('mockTest.tapeInstruction')}
          {!ready && !done && tape.current !== null && !caption && (
            <Box component="span" lang="ja">
              {tape.current}
            </Box>
          )}
        </>
      }
    />
  );
}
