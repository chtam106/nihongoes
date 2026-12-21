import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type FakeAudio = {
  preload: string;
  src: string;
  paused: boolean;
  ended: boolean;
  currentTime: number;
  load: ReturnType<typeof vi.fn>;
  play: ReturnType<typeof vi.fn>;
  pause: ReturnType<typeof vi.fn>;
  oncanplaythrough: (() => void) | null;
  onabort: (() => void) | null;
  onended: (() => void) | null;
  onerror: (() => void) | null;
};

const createdAudios: FakeAudio[] = [];

function createFakeAudio(): FakeAudio {
  const audio: FakeAudio = {
    preload: '',
    src: '',
    paused: true,
    ended: false,
    currentTime: 0,
    load: vi.fn(),
    play: vi.fn(() => Promise.resolve()),
    pause: vi.fn(() => {
      audio.paused = true;
    }),
    oncanplaythrough: null,
    onabort: null,
    onended: null,
    onerror: null
  };

  createdAudios.push(audio);

  return audio;
}

describe('preloadVoicevoxAudio', () => {
  const originalUrl = process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL;

  beforeEach(() => {
    vi.resetModules();
    createdAudios.length = 0;
    vi.stubGlobal('Audio', vi.fn(createFakeAudio));
  });

  afterEach(() => {
    vi.unstubAllGlobals();

    if (originalUrl === undefined) {
      delete process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL;
    } else {
      process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL = originalUrl;
    }
  });

  it('does nothing when NEXT_PUBLIC_VOICEVOX_AUDIO_URL is unset', async () => {
    delete process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL;
    const { preloadVoicevoxAudio } = await import('@/utils/voicevox-audio.ts');

    preloadVoicevoxAudio('こんにちは', 14);

    expect(createdAudios).toHaveLength(0);
  });

  it('loads each text and voice clip only once per session', async () => {
    process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL = 'https://audio.example.com';
    const { preloadVoicevoxAudio } = await import('@/utils/voicevox-audio.ts');

    preloadVoicevoxAudio('こんにちは', 14);
    preloadVoicevoxAudio('こんにちは', 14);
    // Learner spaces normalize to the same spoken clip path.
    preloadVoicevoxAudio('こん にちは', 14);

    expect(createdAudios).toHaveLength(1);
    expect(createdAudios[0].preload).toBe('auto');
    expect(createdAudios[0].load).toHaveBeenCalledTimes(1);

    preloadVoicevoxAudio('こんにちは', 30);

    expect(createdAudios).toHaveLength(2);
    expect(createdAudios[1].src).toContain('/v30/');
  });

  it('does not preload a clip that was already played or failed to load', async () => {
    process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL = 'https://audio.example.com';
    const { playVoicevoxAudio, preloadVoicevoxAudio } = await import('@/utils/voicevox-audio.ts');

    playVoicevoxAudio('ありがとう', 14, () => {});
    preloadVoicevoxAudio('ありがとう', 14);

    expect(createdAudios).toHaveLength(1);

    preloadVoicevoxAudio('missing-clip', 14);
    createdAudios[1].onerror?.();
    const onMissing = vi.fn();

    playVoicevoxAudio('missing-clip', 14, onMissing);
    preloadVoicevoxAudio('missing-clip', 14);

    expect(onMissing).toHaveBeenCalledTimes(1);
    expect(createdAudios).toHaveLength(2);
  });
});
