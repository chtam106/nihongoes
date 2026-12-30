import revisions from '@/constants/voicevox-revisions.json';
import {
  VOICEVOX_AUDIO_BASE_URL,
  voicevoxAudioPath,
  type SpeechVoice
} from '@/constants/voicevox.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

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
/** Clips already requested (preloaded or played) this session, so each clip is fetched once. */
const requestedPaths = new Set<string>();
/** Keeps in-flight preload Audio elements alive until settled so GC does not cancel them. */
const pendingPreloads = new Set<HTMLAudioElement>();
let audioElement: HTMLAudioElement | null = null;
/** Bumped on every play and stop, so a late error from an older clip is ignored. */
let playToken = 0;
/** Where the clip being loaded will start, in seconds, until it is there (null: it is). */
let pendingStart: number | null = null;

/**
 * How far into its clip the voice is, in ms, while the clip of `text` in `voice` is the one loaded
 * (playing, paused or just ended); `undefined` otherwise (another clip, a fallback voice, Web
 * Speech). The listening transcript marks the character being read with it.
 */
export function voicevoxPlaybackMs(text: RubyText, voice: SpeechVoice): number | undefined {
  if (!audioElement) {
    return undefined;
  }

  return audioElement.src.includes(voicevoxAudioPath(text, voice))
    ? (pendingStart ?? audioElement.currentTime) * 1000
    : undefined;
}

/** The length in seconds of each clip loaded (preloaded or played) this session, by path. */
const clipSeconds = new Map<string, number>();
let clipLengthsVersion = 0;

function rememberClipLength(path: string, audio: HTMLAudioElement) {
  if (Number.isFinite(audio.duration) && audio.duration > 0 && !clipSeconds.has(path)) {
    clipSeconds.set(path, audio.duration);
    clipLengthsVersion++;
  }
}

function rememberMissing(path: string) {
  missingPaths.add(path);
  clipLengthsVersion++;
}

/** Changes whenever the length of another clip becomes known, so a computed total can be kept. */
export function voicevoxClipLengthsVersion(): number {
  return clipLengthsVersion;
}

/** The clip's length in seconds; null when there is no clip, undefined while it is not loaded. */
export function voicevoxClipSeconds(text: RubyText, voice: SpeechVoice): number | null | undefined {
  const path = voicevoxAudioPath(text, voice);

  return clipSeconds.get(path) ?? (missingPaths.has(path) ? null : undefined);
}

export function isVoicevoxAudioAvailable(): boolean {
  return VOICEVOX_AUDIO_BASE_URL !== '';
}

/** Sets the speed of the clip loaded now (playing or paused); the next clip takes its own. */
export function setVoicevoxPlaybackRate(rate: number): void {
  if (audioElement) {
    audioElement.defaultPlaybackRate = rate;
    audioElement.playbackRate = rate;
  }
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
 * Warms the browser cache for the VOICEVOX clip of `text` in `voice`. Deduped per session across
 * both preloads and plays, and uses an `<audio>` element so CORS headers are not required.
 */
export function preloadVoicevoxAudio(text: RubyText, voice: SpeechVoice): void {
  if (typeof window === 'undefined' || !isVoicevoxAudioAvailable()) {
    return;
  }

  const path = voicevoxAudioPath(text, voice);

  if (requestedPaths.has(path) || missingPaths.has(path)) {
    return;
  }

  requestedPaths.add(path);

  const audio = new Audio();
  const settle = () => {
    pendingPreloads.delete(audio);
    audio.onloadedmetadata = null;
    audio.oncanplaythrough = null;
    audio.onabort = null;
    audio.onerror = null;
  };

  pendingPreloads.add(audio);
  audio.preload = 'auto';
  audio.onloadedmetadata = () => rememberClipLength(path, audio);
  audio.oncanplaythrough = settle;
  audio.onabort = settle;
  audio.onerror = () => {
    rememberMissing(path);
    settle();
  };
  audio.src = voicevoxAudioUrl(path);
  audio.load();
}

/**
 * Plays the pre-generated VOICEVOX clip for `text`, then calls `onEnd`. When there is none (404,
 * decode error), remembers it and calls `onMissing`, so the caller can speak with Web Speech instead.
 */
export function playVoicevoxAudio(
  text: RubyText,
  voice: SpeechVoice,
  onMissing: () => void,
  onEnd?: () => void,
  /** Playback speed (1: as recorded). The browser keeps the pitch. */
  rate = 1,
  /** Where in the clip to start, in seconds (a jump on the progress bar). */
  startAt = 0
): void {
  const path = voicevoxAudioPath(text, voice);

  stopVoicevoxAudio();

  if (missingPaths.has(path)) {
    onMissing();

    return;
  }

  requestedPaths.add(path);

  pendingStart = startAt;

  const token = playToken;
  const audio = audioElement ?? new Audio();

  audioElement = audio;

  const fail = () => {
    if (token !== playToken) {
      return;
    }

    playToken++;
    rememberMissing(path);
    onMissing();
  };

  audio.onerror = fail;
  audio.onloadedmetadata = () => {
    if (token === playToken) {
      rememberClipLength(path, audio);

      // Only now: a clip has no position to move to before its metadata is loaded.
      if (startAt > 0) {
        audio.currentTime = startAt;
      }

      pendingStart = null;
    }
  };
  audio.onended = () => {
    if (token === playToken) {
      onEnd?.();
    }
  };
  audio.src = voicevoxAudioUrl(path);
  // Set after src: loading a new source resets the speed to defaultPlaybackRate.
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
