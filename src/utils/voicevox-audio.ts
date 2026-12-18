import revisions from '@/constants/voicevox-revisions.json';
import { VOICEVOX_AUDIO_BASE_URL, voicevoxAudioPath } from '@/constants/voicevox.ts';

/**
 * Clips remade after they were first uploaded (`v30/abc.m4a` -> 2), written by pnpm voicevox:upload.
 * Clips are cached for a year, so a remade one is asked for as `?v=N`, a URL no cache has yet.
 */
const clipRevisions: Record<string, number> = revisions;

/** The URL of a clip, with `?v=N` once it has been remade. */
export function voicevoxAudioUrl(path: string): string {
  const revision = clipRevisions[path];

  return `${VOICEVOX_AUDIO_BASE_URL}/${path}${revision ? `?v=${revision}` : ''}`;
}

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

/** Pauses the clip playing now, keeping its place; false when no clip is playing. */
export function pauseVoicevoxAudio(): boolean {
  if (!audioElement || audioElement.paused || audioElement.ended) {
    return false;
  }

  audioElement.pause();

  return true;
}

/** How far a resumed clip steps back, so the listener catches the words cut off by the pause. */
export const RESUME_REWIND_SECONDS = 0.5;

/** Plays a paused clip on from RESUME_REWIND_SECONDS before where it stopped (or its start). */
export function resumeVoicevoxAudio(): boolean {
  if (!audioElement || !audioElement.paused || audioElement.ended) {
    return false;
  }

  audioElement.currentTime = Math.max(0, audioElement.currentTime - RESUME_REWIND_SECONDS);
  audioElement.play().catch(() => {});

  return true;
}

/**
 * Plays the pre-generated VOICEVOX clip for `text`, then calls `onEnd`. When there is none (404,
 * decode error), remembers it and calls `onMissing`, so the caller can speak with Web Speech instead.
 */
export function playVoicevoxAudio(
  text: string,
  voice: number,
  onMissing: () => void,
  onEnd?: () => void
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
  audio.onended = () => {
    if (token === playToken) {
      onEnd?.();
    }
  };
  audio.src = voicevoxAudioUrl(path);
  audio.play().catch((error: unknown) => {
    const name = error instanceof DOMException ? error.name : '';

    // AbortError: a newer play or stop took over. NotAllowedError: no user gesture, and Web
    // Speech would be blocked the same way.
    if (name !== 'AbortError' && name !== 'NotAllowedError') {
      fail();
    }
  });
}
