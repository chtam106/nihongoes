import { rubyPlain } from '@/utils/ruby-text.ts';
import { useEffect, useState } from 'react';
import type { SpeechVoice } from '@/constants/voicevox.ts';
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

/** The silences between lines, in ms at normal speed. */
export type DialoguePauses = {
  /** Between two lines of the same speaker. */
  line: number;
  /** Before another speaker answers. */
  speaker: number;
};

/** The listening exercises and the mock tape: paced like the real test. */
export const DEFAULT_DIALOGUE_PAUSES: DialoguePauses = {
  line: DIALOGUE_LINE_PAUSE_MS,
  speaker: DIALOGUE_SPEAKER_PAUSE_MS
};

/** A lesson conversation: the answers come quicker, as in talk (per the user's choice). */
export const CONVERSATION_PAUSES: DialoguePauses = {
  line: 250,
  speaker: 500
};

export type DialoguePlayLine = {
  /** The text exactly as the line's own speak button passes it, so the same clip plays. */
  text: string;
  voice?: SpeechVoice;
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
  /** The reading got to its end by itself (not stopped by other speech or reading turned off). */
  ended: boolean;
};

/** Where a reading is in time, in seconds at normal speed, the pauses between lines included. */
export type AudioTimes = {
  elapsed: number;
  total: number;
  /** Every clip's length is known (until then the total holds guesses). */
  exact: boolean;
};

/**
 * The line a moment falls on and how far into it, in seconds: past the clip's own length it is in
 * the pause after that line.
 */
export function locateTime(
  starts: readonly number[],
  seconds: number
): { index: number; offset: number } {
  const index = Math.max(
    0,
    starts.findLastIndex((start) => start <= seconds)
  );

  return {
    index,
    offset: Math.max(0, seconds - (starts[index] ?? 0))
  };
}

/** The guessed length of a line with no clip length yet (or read by Web Speech). */
const guessSeconds = (text: string) => 0.5 + text.length * 0.16;

const IDLE: DialoguePlayerState = {
  status: 'idle',
  index: null,
  last: null,
  ended: false
};

/**
 * Reads a dialogue line by line with a pause between lines. Any other speech (a line's own speak
 * button, another dialogue) or turning reading off stops it.
 */
function createDialoguePlayer(onChange: (state: DialoguePlayerState) => void) {
  let lines: DialoguePlayLine[] = [];
  let pauses: DialoguePauses = DEFAULT_DIALOGUE_PAUSES;
  let status: DialoguePlayerStatus = 'idle';
  let index: number | null = null;
  let last: number | null = null;
  let ended = false;
  /** Where other speech stopped the reading, in seconds: the clock stays there. */
  let stoppedAt = 0;
  /** Bumped per line started, so the end of a line skipped away from is ignored. */
  let generation = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  /** How resume goes on: play the paused clip on, read the line again, or wait out the pause. */
  let resumeBy: 'clip' | 'line' | 'gap' = 'line';
  /** How much of the pause after the line was over when paused in it, in seconds at normal speed. */
  let pausedGap = 0;
  /** Playback speed: the clips play at it and the pauses between lines shrink or grow with it. */
  let rate = 1;
  /** When the pause after the current line began (performance.now), null while a line is read. */
  let gapStartedAt: number | null = null;
  /** When the current line began (performance.now), the clock of a line with no clip position. */
  let lineStartedAt = 0;

  /** The pause after line `lineIndex` in ms at normal speed (0 after the last line). */
  const gapAfter = (lineIndex: number) => {
    const line = lines[lineIndex];
    const next = lines[lineIndex + 1];

    if (!line || !next) {
      return 0;
    }

    return line.pauseAfterMs ?? (next.speaker === line.speaker ? pauses.line : pauses.speaker);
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
      const clip = known ?? guessSeconds(rubyPlain(line.text));

      if (known === undefined) {
        exact = false;
      }

      starts.push(total);
      clips.push(clip);
      total += clip + gapAfter(lineIndex) / 1000;
    });

    timeline = {
      lines,
      version,
      starts,
      clips,
      total,
      exact
    };

    return timeline;
  };

  const publish = () =>
    onChange({
      status,
      index,
      last,
      ended
    });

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
      stoppedAt = readTimes().elapsed;
      reset();
    }
  };

  /** How much of the pause after the current line is over, in seconds at normal speed. */
  const gapPassed = () =>
    index === null || gapStartedAt === null
      ? 0
      : Math.min(((performance.now() - gapStartedAt) * rate) / 1000, gapAfter(index) / 1000);

  /** Waits out the pause after a line, `skip` seconds of it already over, then reads the next. */
  const startGap = (lineIndex: number, skip = 0) => {
    gapStartedAt = performance.now() - (skip * 1000) / rate;
    timer = setTimeout(
      () => {
        timer = null;
        playLine(lineIndex + 1);
      },
      Math.max(0, gapAfter(lineIndex) - skip * 1000) / rate
    );
  };

  const playLine = (lineIndex: number, startAt = 0) => {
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
    ended = false;
    lineStartedAt = performance.now();
    publish();
    // Fetch the next clip now, so it starts right after the pause instead of after a download.
    const next = lines[lineIndex + 1];

    if (next?.voice !== undefined) {
      preloadVoicevoxAudio(next.text, next.voice);
    }

    speakJapanese(line.text, line.voice, {
      rate,
      startAt,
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
      ended = true;
      reset();

      return;
    }

    startGap(lineIndex);
  };

  /** Where the reading is in time, see `times` below. */
  const readTimes = (): AudioTimes => {
    const { starts, clips, total, exact } = readTimeline();

    if (index === null) {
      return {
        elapsed: ended ? total : last === null ? 0 : Math.min(stoppedAt, total),
        total,
        exact
      };
    }

    const line = lines[index];

    if (!line) {
      return {
        elapsed: total,
        total,
        exact
      };
    }

    const inPausedGap = status === 'paused' && resumeBy === 'gap';

    // In the pause after the line: the line itself is over.
    if (gapStartedAt !== null || inPausedGap) {
      return {
        elapsed: starts[index] + clips[index] + (inPausedGap ? pausedGap : gapPassed()),
        total,
        exact
      };
    }

    const position =
      line.voice === undefined ? undefined : voicevoxPlaybackMs(line.text, line.voice);
    // Web Speech and a fallback clip have no position: go by the clock, so the bar keeps moving.
    const clock = status === 'playing' ? (performance.now() - lineStartedAt) * rate : 0;
    const played = (position ?? clock) / 1000;

    return {
      elapsed: starts[index] + Math.min(played, clips[index]),
      total,
      exact
    };
  };

  /** How much of the current line is over, 0 to 1 (1 in the pause after it). */
  const readLineProgress = (): number => {
    if (index === null) {
      return 0;
    }

    const { starts, clips } = readTimeline();
    const clip = clips[index] ?? 0;

    return clip > 0 ? Math.min(1, Math.max(0, (readTimes().elapsed - starts[index]) / clip)) : 0;
  };

  return {
    setLines(next: DialoguePlayLine[]) {
      lines = next;
    },

    setPauses(next: DialoguePauses) {
      pauses = next;
    },

    /**
     * Changes the speed, also of the line being read now (a Web Speech line keeps its own). The time
     * played stays; the rest of a pause between lines goes by at the new speed.
     */
    setRate(next: number) {
      const passed = gapPassed();
      const now = performance.now();

      lineStartedAt = now - ((now - lineStartedAt) * rate) / next;
      rate = next;

      if (timer !== null && index !== null) {
        clearTimer();
        startGap(index, passed);
      }

      if (status !== 'idle') {
        setVoicevoxPlaybackRate(next);
      }
    },

    /** Play from the start, pause, or go on from where it paused. */
    toggle() {
      if (status === 'playing') {
        if (timer !== null) {
          pausedGap = gapPassed();
          clearTimer();
          resumeBy = 'gap';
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

        if (resumeBy === 'gap') {
          status = 'playing';
          publish();
          startGap(index, pausedGap);

          return;
        }

        playLine(index);

        return;
      }

      playLine(0);
    },

    /** Read on from a given line (a tape's previous / next / replay), whatever the state. */
    playFrom(lineIndex: number) {
      playLine(Math.max(0, Math.min(lineIndex, lines.length - 1)));
    },

    /**
     * Read on from a moment, in seconds at normal speed (a click on the progress bar, 5 seconds
     * back or forward), whatever the state. A moment in the pause after a line waits out the rest
     * of that pause.
     */
    seek(seconds: number) {
      const { starts, clips, total } = readTimeline();
      const { index: lineIndex, offset } = locateTime(
        starts,
        Math.max(0, Math.min(seconds, total))
      );

      if (offset < clips[lineIndex]) {
        playLine(lineIndex, offset);

        return;
      }

      // The very end: hear the last moment of the last line rather than nothing.
      if (lineIndex >= lines.length - 1) {
        playLine(lineIndex, Math.max(0, clips[lineIndex] - 1));

        return;
      }

      clearTimer();
      // Stops the line being read, whose end must not start another pause.
      cancelSpeech(interrupt);
      generation++;
      status = 'playing';
      index = lineIndex;
      last = lineIndex;
      ended = false;
      publish();
      startGap(lineIndex, offset - clips[lineIndex]);
    },

    /**
     * Where the reading is in time, read live (React state can lag a frame behind a line change):
     * 0 before the start, the total once it has ended, else the place where other speech stopped it.
     * It runs on through the pauses and answer times; a Web Speech line has no position, so it goes
     * by the clock and its guessed length.
     */
    times: readTimes,

    lineProgress: readLineProgress,

    /** Stops and goes back to the state before the first play (a drill taken again). */
    rewind() {
      if (status !== 'idle') {
        cancelSpeech();
      }

      last = null;
      ended = false;
      reset();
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
  lines: readonly { text: string; voice?: SpeechVoice }[],
  enabled = true
) {
  const key = linesKey(lines);

  useEffect(() => {
    if (enabled) {
      preloadLines(key);
    }
  }, [key, enabled]);
}

/** The lines as one string, so an effect reruns only when a text or voice changes. */
const linesKey = (lines: readonly { text: string; voice?: SpeechVoice }[]) =>
  lines.map((line) => `${line.voice ?? ''}:${line.text}`).join('\n');

function preloadLines(key: string) {
  for (const line of key.split('\n')) {
    const split = line.indexOf(':');
    const voice = line.slice(0, split);

    if (voice) {
      // A VOICEVOX speaker id is a number, a Google voice a name.
      preloadVoicevoxAudio(
        line.slice(split + 1),
        Number.isNaN(Number(voice)) ? (voice as SpeechVoice) : Number(voice)
      );
    }
  }
}

/** Read-all control for one dialogue: its state and the play / pause / resume toggle. */
export function useDialoguePlayer(
  lines: DialoguePlayLine[],
  rate = 1,
  pauses: DialoguePauses = DEFAULT_DIALOGUE_PAUSES
) {
  const [state, setState] = useState<DialoguePlayerState>(IDLE);
  const [player] = useState(() => createDialoguePlayer(setState));

  useEffect(() => {
    player.setLines(lines);
    player.setPauses(pauses);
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
    seek: player.seek,
    rewind: player.rewind,
    times: player.times,
    lineProgress: player.lineProgress
  };
}
