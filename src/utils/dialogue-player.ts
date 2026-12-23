import { useEffect, useState } from 'react';
import { cancelSpeech, pauseSpeech, resumeSpeech, speakJapanese } from '@/utils/speech.ts';
import {
  preloadVoicevoxAudio,
  setVoicevoxPlaybackRate,
  voicevoxClipLengthsVersion,
  voicevoxClipSeconds,
  voicevoxPlaybackMs
} from '@/utils/voicevox-audio.ts';

/** Silence between two lines of the same speaker. */
export const DIALOGUE_LINE_PAUSE_MS = 500;
/** Silence before another speaker answers. */
export const DIALOGUE_SPEAKER_PAUSE_MS = 1000;

export type DialoguePlayLine = {
  /** The text exactly as the line's own speak button passes it, so the same clip plays. */
  text: string;
  voice?: number;
  /** Who says it: a change of speaker gets the longer pause. */
  speaker: string;
  /** Silence after this line in place of the usual pause (a mock test's answer time). */
  pauseAfterMs?: number;
};

export type DialoguePlayerStatus = 'idle' | 'playing' | 'paused';

export type DialoguePlayerState = {
  status: DialoguePlayerStatus;
  /** The line being read (or paused on). */
  index: number | null;
  /** The last line read, kept once the reading ends (a tape's skip buttons go on from it). */
  last: number | null;
};

/** Where a reading is in time, in seconds at normal speed, the pauses between lines included. */
export type AudioTimes = {
  elapsed: number;
  total: number;
  /** Every clip's length is known (until then the total holds guesses). */
  exact: boolean;
};

/** The guessed length of a line with no clip length yet (or read by Web Speech). */
const guessSeconds = (text: string) => 0.5 + text.length * 0.16;

const IDLE: DialoguePlayerState = { status: 'idle', index: null, last: null };

/**
 * Reads a dialogue line by line with a pause between lines. Any other speech (a line's own speak
 * button, another dialogue) or turning reading off stops it.
 */
function createDialoguePlayer(onChange: (state: DialoguePlayerState) => void) {
  let lines: DialoguePlayLine[] = [];
  let status: DialoguePlayerStatus = 'idle';
  let index: number | null = null;
  let last: number | null = null;
  /** Bumped per line started, so the end of a line skipped away from is ignored. */
  let generation = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  /** How resume goes on: play the paused clip on, read the line again, or start the next one. */
  let resumeBy: 'clip' | 'line' | 'next' = 'line';
  /** Playback speed: the clips play at it and the pauses between lines shrink or grow with it. */
  let rate = 1;
  /** When the pause after the current line began (performance.now), null while a line is read. */
  let gapStartedAt: number | null = null;

  /** The pause after line `lineIndex` in ms at normal speed (0 after the last line). */
  const gapAfter = (lineIndex: number) => {
    const line = lines[lineIndex];
    const next = lines[lineIndex + 1];

    if (!line || !next) {
      return 0;
    }

    return (
      line.pauseAfterMs ??
      (next.speaker === line.speaker ? DIALOGUE_LINE_PAUSE_MS : DIALOGUE_SPEAKER_PAUSE_MS)
    );
  };

  /** Each line's start and clip length, kept until the lines or a known clip length change. */
  let timeline: {
    lines: DialoguePlayLine[];
    version: number;
    starts: number[];
    clips: number[];
    total: number;
    exact: boolean;
  } | null = null;

  const readTimeline = () => {
    const version = voicevoxClipLengthsVersion();

    if (timeline?.lines === lines && timeline.version === version) {
      return timeline;
    }

    const starts: number[] = [];
    const clips: number[] = [];
    let total = 0;
    let exact = true;

    lines.forEach((line, lineIndex) => {
      const known = line.voice === undefined ? null : voicevoxClipSeconds(line.text, line.voice);
      const clip = known ?? guessSeconds(line.text);

      if (known === undefined) {
        exact = false;
      }

      starts.push(total);
      clips.push(clip);
      total += clip + gapAfter(lineIndex) / 1000;
    });

    timeline = { lines, version, starts, clips, total, exact };

    return timeline;
  };

  const publish = () => onChange({ status, index, last });

  const clearTimer = () => {
    gapStartedAt = null;

    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };

  const reset = () => {
    clearTimer();
    status = 'idle';
    index = null;
    publish();
  };

  const interrupt = () => {
    if (status !== 'idle') {
      reset();
    }
  };

  const playLine = (lineIndex: number) => {
    const line = lines[lineIndex];

    if (!line) {
      reset();

      return;
    }

    clearTimer();
    generation++;
    const lineGeneration = generation;

    status = 'playing';
    index = lineIndex;
    last = lineIndex;
    publish();
    // Fetch the next clip now, so it starts right after the pause instead of after a download.
    const next = lines[lineIndex + 1];

    if (next?.voice !== undefined) {
      preloadVoicevoxAudio(next.text, next.voice);
    }

    speakJapanese(line.text, line.voice, {
      rate,
      onInterrupt: interrupt,
      onEnd: () => {
        if (lineGeneration === generation) {
          finishLine(lineIndex);
        }
      }
    });
  };

  const finishLine = (lineIndex: number) => {
    if (status !== 'playing' || index !== lineIndex) {
      return;
    }

    const next = lines[lineIndex + 1];

    if (!next) {
      reset();

      return;
    }

    gapStartedAt = performance.now();
    timer = setTimeout(
      () => {
        timer = null;
        playLine(lineIndex + 1);
      },
      gapAfter(lineIndex) / rate
    );
  };

  return {
    setLines(next: DialoguePlayLine[]) {
      lines = next;
    },

    /** Changes the speed, also of the line being read now (a Web Speech line keeps its own). */
    setRate(next: number) {
      rate = next;

      if (status !== 'idle') {
        setVoicevoxPlaybackRate(next);
      }
    },

    /** Play from the start, pause, or go on from where it paused. */
    toggle() {
      if (status === 'playing') {
        if (timer !== null) {
          clearTimer();
          resumeBy = 'next';
        } else {
          resumeBy = pauseSpeech() === 'paused' ? 'clip' : 'line';
        }

        status = 'paused';
        publish();

        return;
      }

      if (status === 'paused' && index !== null) {
        if (resumeBy === 'clip' && resumeSpeech()) {
          status = 'playing';
          publish();

          return;
        }

        playLine(resumeBy === 'next' ? index + 1 : index);

        return;
      }

      playLine(0);
    },

    /** Read on from a given line (a tape's previous / next / replay), whatever the state. */
    playFrom(lineIndex: number) {
      playLine(Math.max(0, Math.min(lineIndex, lines.length - 1)));
    },

    /**
     * Where the reading is in time, read live (React state can lag a frame behind a line change):
     * 0 before the start, the total once it has ended. It runs on through the pauses and answer
     * times; a Web Speech line has no position, so it stays at its start until it ends.
     */
    times(): AudioTimes {
      const { starts, clips, total, exact } = readTimeline();

      if (index === null) {
        return { elapsed: last === null ? 0 : total, total, exact };
      }

      const line = lines[index];

      if (!line) {
        return { elapsed: total, total, exact };
      }

      if (gapStartedAt !== null) {
        const gap = Math.min(
          ((performance.now() - gapStartedAt) * rate) / 1000,
          gapAfter(index) / 1000
        );

        return { elapsed: starts[index] + clips[index] + gap, total, exact };
      }

      // Paused in the pause after the line: the line itself is over.
      if (status === 'paused' && resumeBy === 'next') {
        return { elapsed: starts[index] + clips[index], total, exact };
      }

      const played =
        line.voice === undefined ? 0 : (voicevoxPlaybackMs(line.text, line.voice) ?? 0) / 1000;

      return { elapsed: starts[index] + Math.min(played, clips[index]), total, exact };
    },

    stop() {
      if (status === 'idle') {
        return;
      }

      clearTimer();
      status = 'idle';
      index = null;
      cancelSpeech();
    }
  };
}

/**
 * Fetches the clip of every line once the page opens (a listening exercise, the mock test tape),
 * so the reading never waits on a download between lines. Each clip is fetched once a session.
 */
export function usePreloadLines(
  lines: readonly { text: string; voice?: number }[],
  enabled = true
) {
  const key = lines.map((line) => `${line.voice ?? ''}:${line.text}`).join('\n');

  useEffect(() => {
    if (!enabled) {
      return;
    }

    for (const line of key.split('\n')) {
      const split = line.indexOf(':');
      const voice = Number(line.slice(0, split));

      if (split > 0 && Number.isFinite(voice)) {
        preloadVoicevoxAudio(line.slice(split + 1), voice);
      }
    }
  }, [key, enabled]);
}

/** Read-all control for one dialogue: its state and the play / pause / resume toggle. */
export function useDialoguePlayer(lines: DialoguePlayLine[], rate = 1) {
  const [state, setState] = useState<DialoguePlayerState>(IDLE);
  const [player] = useState(() => createDialoguePlayer(setState));

  useEffect(() => {
    player.setLines(lines);
  });

  useEffect(() => {
    player.setRate(rate);
  }, [player, rate]);

  // Leaving the page (or the dialogue) stops the reading.
  useEffect(() => () => player.stop(), [player]);

  return {
    ...state,
    toggle: player.toggle,
    playFrom: player.playFrom,
    times: player.times
  };
}
