import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { locateTime, useDialoguePlayer, type DialoguePlayLine } from './dialogue-player.ts';
import { cancelSpeech, speakJapanese } from './speech.ts';

/** Every clip lasts 4 seconds; the one loaded, with its place read from the fake clock. */
const CLIP_SECONDS = 4;
const clip = vi.hoisted(() => ({
  text: '',
  rate: 1,
  /** Seconds played before `since`. */
  played: 0,
  /** When it last started moving, null while it stands still. */
  since: null as number | null,
  timer: undefined as ReturnType<typeof setTimeout> | undefined,
  onEnd: undefined as (() => void) | undefined,
  /** The texts played, in order. */
  log: [] as string[]
}));

vi.mock('./kana-audio.ts', () => ({ stopKanaAudio: () => {} }));

vi.mock('./voicevox-audio.ts', () => {
  const position = () =>
    clip.played + (clip.since === null ? 0 : ((performance.now() - clip.since) * clip.rate) / 1000);
  const hold = () => {
    clip.played = position();
    clip.since = null;
    clearTimeout(clip.timer);
  };
  const run = () => {
    clip.since = performance.now();
    clip.timer = setTimeout(
      () => {
        hold();
        clip.onEnd?.();
      },
      ((4 - clip.played) * 1000) / clip.rate
    );
  };

  return {
    isVoicevoxAudioAvailable: () => true,
    preloadVoicevoxAudio: () => {},
    voicevoxClipLengthsVersion: () => 1,
    voicevoxClipSeconds: () => 4,
    voicevoxPlaybackMs: (text: string) => (text === clip.text ? position() * 1000 : undefined),
    stopVoicevoxAudio: hold,
    pauseVoicevoxAudio: () => {
      const playing = clip.since !== null;

      hold();

      return playing;
    },
    resumeVoicevoxAudio: () => {
      run();

      return true;
    },
    setVoicevoxPlaybackRate: (rate: number) => {
      const playing = clip.since !== null;

      hold();
      clip.rate = rate;

      if (playing) {
        run();
      }
    },
    playVoicevoxAudio: (
      text: string,
      _voice: number,
      _onMissing: () => void,
      onEnd: (() => void) | undefined,
      rate: number,
      startAt: number
    ) => {
      hold();
      clip.text = text;
      clip.log.push(text);
      clip.rate = rate;
      clip.played = startAt;
      clip.onEnd = onEnd;
      run();
    }
  };
});

describe('locateTime', () => {
  // Three lines starting at 0, 4 and 10 seconds.
  const starts = [0, 4, 10];

  it('finds the line a moment falls on and how far into it', () => {
    expect(locateTime(starts, 0)).toEqual({
      index: 0,
      offset: 0
    });
    expect(locateTime(starts, 3.5)).toEqual({
      index: 0,
      offset: 3.5
    });
    expect(locateTime(starts, 4)).toEqual({
      index: 1,
      offset: 0
    });
    expect(locateTime(starts, 12)).toEqual({
      index: 2,
      offset: 2
    });
  });

  it('stays on the first line before the start', () => {
    expect(locateTime(starts, -3)).toEqual({
      index: 0,
      offset: 0
    });
  });
});

describe('useDialoguePlayer', () => {
  // Line 1: 0 to 4 s, then 10 s to read the choices; line 2: 14 to 18 s.
  const lines: DialoguePlayLine[] = [
    {
      text: 'いち',
      voice: 30,
      speaker: 'a',
      pauseAfterMs: 10_000
    },
    {
      text: 'に',
      voice: 30,
      speaker: 'b'
    }
  ];
  const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
  const open = () =>
    renderHook(({ rate }) => useDialoguePlayer(lines, rate), { initialProps: { rate: 1 } });
  type Player = ReturnType<typeof open>['result'];
  const elapsed = (player: Player) => player.current.times().elapsed;
  const toggle = (player: Player) => act(() => player.current.toggle());

  beforeEach(() => {
    vi.useFakeTimers();
    clip.log.length = 0;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps the time played when the speed changes in a pause, and shares out the rest', () => {
    const { result, rerender } = open();

    toggle(result);
    wait(CLIP_SECONDS * 1000 + 5000);
    expect(elapsed(result)).toBeCloseTo(9);

    rerender({ rate: 1.25 });
    expect(elapsed(result)).toBeCloseTo(9);
    rerender({ rate: 0.75 });
    expect(elapsed(result)).toBeCloseTo(9);
    rerender({ rate: 1.25 });

    // 5 seconds are left, 4 at 1.25x.
    wait(3900);
    expect(clip.log).toEqual(['いち']);
    expect(elapsed(result)).toBeCloseTo(9 + 3.9 * 1.25);
    wait(200);
    expect(clip.log).toEqual(['いち', 'に']);
  });

  it('keeps the time played when the speed changes while a line is read', () => {
    const { result, rerender } = open();

    toggle(result);
    wait(2000);
    rerender({ rate: 0.75 });
    expect(elapsed(result)).toBeCloseTo(2);
    wait(1000);
    expect(elapsed(result)).toBeCloseTo(2.75);
  });

  it('stands still when paused in a pause, then waits out the rest', () => {
    const { result } = open();

    toggle(result);
    wait(CLIP_SECONDS * 1000 + 6000);
    toggle(result);
    expect(result.current.status).toBe('paused');
    wait(60_000);
    expect(elapsed(result)).toBeCloseTo(10);
    expect(clip.log).toEqual(['いち']);

    toggle(result);
    expect(result.current.status).toBe('playing');
    expect(elapsed(result)).toBeCloseTo(10);
    wait(3900);
    expect(clip.log).toEqual(['いち']);
    wait(200);
    expect(clip.log).toEqual(['いち', 'に']);
  });

  it('takes a speed changed while paused in a pause', () => {
    const { result, rerender } = open();

    toggle(result);
    wait(CLIP_SECONDS * 1000 + 5000);
    toggle(result);
    rerender({ rate: 1.25 });
    expect(elapsed(result)).toBeCloseTo(9);
    toggle(result);
    wait(3900);
    expect(clip.log).toEqual(['いち']);
    wait(200);
    expect(clip.log).toEqual(['いち', 'に']);
  });

  it('has ended only after its last line', () => {
    const { result } = open();

    toggle(result);
    wait(17_900);
    expect(result.current.ended).toBe(false);
    wait(200);
    expect(result.current).toMatchObject({
      status: 'idle',
      ended: true
    });
    expect(elapsed(result)).toBeCloseTo(18);
  });

  it('stays where it was when speech is turned off, even on the last line', () => {
    const { result } = open();

    toggle(result);
    wait(1500);
    act(() => cancelSpeech());
    wait(5000);
    expect(result.current).toMatchObject({
      status: 'idle',
      ended: false
    });
    expect(elapsed(result)).toBeCloseTo(1.5);

    act(() => result.current.playFrom(1));
    wait(1000);
    act(() => cancelSpeech());
    expect(result.current.ended).toBe(false);
    expect(elapsed(result)).toBeCloseTo(15);

    // The next press starts from the first line.
    toggle(result);
    expect(result.current.index).toBe(0);
    expect(elapsed(result)).toBeCloseTo(0);
  });

  it('stops in a pause, also one it jumped to, when other speech starts', () => {
    const { result } = open();

    toggle(result);
    act(() => result.current.seek(8));
    wait(1000);
    act(() => speakJapanese('ほか', 30));
    wait(60_000);
    expect(result.current.status).toBe('idle');
    expect(elapsed(result)).toBeCloseTo(9);
    expect(clip.log).toEqual(['いち', 'ほか']);
  });

  it('is as before the first play once rewound', () => {
    const { result } = open();

    toggle(result);
    wait(20_000);
    act(() => result.current.rewind());
    expect(result.current).toMatchObject({
      status: 'idle',
      index: null,
      last: null,
      ended: false
    });
    expect(elapsed(result)).toBe(0);

    toggle(result);
    wait(1000);
    act(() => result.current.rewind());
    wait(60_000);
    expect(result.current.last).toBeNull();
    expect(clip.log).toEqual(['いち', 'に', 'いち']);
  });
});
