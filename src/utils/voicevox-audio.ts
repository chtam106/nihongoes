import { VOICEVOX_AUDIO_BASE_URL, voicevoxAudioPath } from '@/constants/voicevox.ts';

/** Clips that failed to load this session (not generated yet): go straight to Web Speech. */
const missingPaths = new Set<string>();
let audioElement: HTMLAudioElement | null = null;
/** Bumped on every play and stop, so a late error from an older clip is ignored. */
let playToken = 0;

export function isVoicevoxAudioAvailable(): boolean {
  return VOICEVOX_AUDIO_BASE_URL !== '';
}

export function stopVoicevoxAudio(): void {
  playToken++;
  audioElement?.pause();
}

/**
 * Plays the pre-generated VOICEVOX clip for `text`. When there is none (404, decode error),
 * remembers it and calls `onMissing`, so the caller can speak with Web Speech instead.
 */
export function playVoicevoxAudio(
  text: string,
  rate: number,
  voice: number,
  onMissing: () => void
): void {
  const path = voicevoxAudioPath(text, voice);

  stopVoicevoxAudio();

  if (missingPaths.has(path)) {
    onMissing();

    return;
  }

  const token = playToken;
  const audio = audioElement ?? new Audio();

  audioElement = audio;

  const fail = () => {
    if (token !== playToken) {
      return;
    }

    playToken++;
    missingPaths.add(path);
    onMissing();
  };

  audio.onerror = fail;
  audio.src = `${VOICEVOX_AUDIO_BASE_URL}/${path}`;
  // Loading a new source resets playbackRate to defaultPlaybackRate, so set both.
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  audio.preservesPitch = true;
  audio.play().catch((error: unknown) => {
    const name = error instanceof DOMException ? error.name : '';

    // AbortError: a newer play or stop took over. NotAllowedError: no user gesture, and Web
    // Speech would be blocked the same way.
    if (name !== 'AbortError' && name !== 'NotAllowedError') {
      fail();
    }
  });
}
