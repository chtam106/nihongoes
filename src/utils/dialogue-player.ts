import { useEffect, useState } from 'react';
import { cancelSpeech, pauseSpeech, resumeSpeech, speakJapanese } from '@/utils/speech.ts';
import { setVoicevoxPlaybackRate } from '@/utils/voicevox-audio.ts';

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

  const publish = () => onChange({ status, index, last });

  const clearTimer = () => {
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

    const gap =
      lines[lineIndex].pauseAfterMs ??
      (next.speaker === lines[lineIndex].speaker
        ? DIALOGUE_LINE_PAUSE_MS
        : DIALOGUE_SPEAKER_PAUSE_MS);

    timer = setTimeout(() => {
      timer = null;
      playLine(lineIndex + 1);
    }, gap / rate);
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

  return { ...state, toggle: player.toggle, playFrom: player.playFrom };
}
