import { useEffect, useState } from 'react';
import { cancelSpeech, pauseSpeech, resumeSpeech, speakJapanese } from '@/utils/speech.ts';
import {
  preloadVoicevoxAudio,
  setVoicevoxPlaybackRate,
  voicevoxClipSeconds,
  voicevoxPlayedShare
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

  /** The pause after line `lineIndex` in real ms (0 after the last line). */
  const gapAfter = (lineIndex: number) => {
    const line = lines[lineIndex];
    const next = lines[lineIndex + 1];

    if (!line || !next) {
      return 0;
    }

    const gap =
      line.pauseAfterMs ??
      (next.speaker === line.speaker ? DIALOGUE_LINE_PAUSE_MS : DIALOGUE_SPEAKER_PAUSE_MS);

    return gap / rate;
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
    timer = setTimeout(() => {
      timer = null;
      playLine(lineIndex + 1);
    }, gapAfter(lineIndex));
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
     * How far through its slot (the line's clip and the pause after it) the current line is, 0 to
     * 1, by time: the progress bar grows through the pauses and answer times too. A line with no
     * clip position (Web Speech) counts its reading as half the slot.
     */
    slotShare(): number {
      if (index === null) {
        return 0;
      }

      const line = lines[index];
      const gapMs = gapAfter(index);
      const seconds =
        line?.voice === undefined ? undefined : voicevoxClipSeconds(line.text, line.voice);
      const clipMs = seconds === undefined ? gapMs || 1 : (seconds * 1000) / rate;
      const slotMs = clipMs + gapMs;

      if (gapStartedAt !== null) {
        return Math.min(1, (clipMs + performance.now() - gapStartedAt) / slotMs);
      }

      const played =
        line?.voice === undefined ? undefined : voicevoxPlayedShare(line.text, line.voice);

      return ((played ?? 0) * clipMs) / slotMs;
    },

    /**
     * Where the reading is, in lines: the current line's index plus how far through its slot it
     * is (`slotShare`), read live (React state can lag a frame behind a line change); null when
     * no line is current.
     */
    position(): number | null {
      return index === null ? null : index + this.slotShare();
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
    slotShare: player.slotShare,
    position: () => player.position()
  };
}
