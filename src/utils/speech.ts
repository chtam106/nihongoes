import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject
} from 'react';
import { clipVoices, READING_VOICE, type SpeechVoice } from '@/constants/voicevox.ts';
import { spokenJapanese } from '@/utils/japanese-display.ts';
import { stopKanaAudio } from '@/utils/kana-audio.ts';
import { readUserPreferences, useUserPreferences } from '@/utils/user-preferences.ts';
import {
  isVoicevoxAudioAvailable,
  pauseVoicevoxAudio,
  playVoicevoxAudio,
  preloadVoicevoxAudio,
  resumeVoicevoxAudio,
  stopVoicevoxAudio
} from '@/utils/voicevox-audio.ts';

/** Web Speech rate for text with no VOICEVOX clip; VOICEVOX clips play at their own speed. */
const BROWSER_RATE = 0.9;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

const subscribeSpeechSupport = () => () => {};

/**
 * Hydration-safe variant of `isSpeechSupported` for use in render. Returns
 * `false` during static pre-rendering and the first client (hydration) render,
 * then the real value on the next render - so speech-dependent UI never causes a
 * server/client HTML mismatch.
 */
export function useSpeechSupported(): boolean {
  return useSyncExternalStore(subscribeSpeechSupport, isSpeechSupported, () => false);
}

/** Browser TTS is available and the user has not disabled it in settings. */
export function useSpeechEnabled(): boolean {
  const supported = useSpeechSupported();
  const [preferences] = useUserPreferences();

  return supported && preferences.allowTts;
}

export function getJapaneseVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) {
    return [];
  }

  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith('ja'))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getDefaultJapaneseVoice(
  voices: SpeechSynthesisVoice[] = getJapaneseVoices()
): SpeechSynthesisVoice | undefined {
  // On macOS the "O-ren" voice sounds the most natural, so prefer it by default.
  const oren = voices.find((voice) => voice.name.toLowerCase().includes('o-ren'));

  return oren ?? voices[0];
}

type SpeakOptions = {
  /** Called once the text has been spoken to the end (not when it is stopped). */
  onEnd?: () => void;
  /** Called when other speech takes over or speech is cancelled (the dialogue player stops). */
  onInterrupt?: () => void;
  /** Playback speed (1: normal), only the listening exercises change it. */
  rate?: number;
  /** Where in the VOICEVOX clip to start, in seconds (Web Speech always starts over). */
  startAt?: number;
};

/** The interrupt callback of whoever speaks now (a dialogue being read through). */
let interruptCurrent: (() => void) | null = null;
/** Bumped whenever browser speech is cancelled, so its late `end` event is ignored. */
let browserToken = 0;

function takeOverSpeech(next: (() => void) | null): void {
  const previous = interruptCurrent;

  interruptCurrent = next;

  if (previous && previous !== next) {
    previous();
  }
}

function stopAllAudio(): void {
  stopKanaAudio();
  stopVoicevoxAudio();
  browserToken++;

  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Pauses the speech playing now. A VOICEVOX clip keeps its place (`paused`); browser speech,
 * whose pause is unreliable, is stopped (`stopped`) and has to start that text again.
 */
export function pauseSpeech(): 'paused' | 'stopped' {
  if (pauseVoicevoxAudio()) {
    return 'paused';
  }

  stopAllAudio();

  return 'stopped';
}

/** Plays a clip paused by `pauseSpeech` on from where it stopped. */
export function resumeSpeech(): boolean {
  return resumeVoicevoxAudio();
}

/**
 * Speaks `text`: the clip in `voice` (a dialogue speaker's voice, WORD_VOICE; else the reading
 * voice) when clips are served, else the browser's Japanese voice. A clip missing in one voice falls
 * back to the next of `clipVoices` first.
 */
export function speakJapanese(text: string, voice?: SpeechVoice, options: SpeakOptions = {}): void {
  if (typeof window === 'undefined' || !readUserPreferences().allowTts) {
    return;
  }

  takeOverSpeech(options.onInterrupt ?? null);
  stopAllAudio();

  const { onEnd, rate = 1, startAt = 0 } = options;

  if (isVoicevoxAudioAvailable()) {
    // The jump (`startAt`) is a place in the first clip: another voice reads from the start.
    const play = ([speaker, ...rest]: SpeechVoice[], from: number) => {
      if (speaker === undefined) {
        speakWithBrowser(text, onEnd, rate);

        return;
      }

      playVoicevoxAudio(text, speaker, () => play(rest, 0), onEnd, rate, from);
    };

    play(clipVoices(voice ?? READING_VOICE), startAt);

    return;
  }

  speakWithBrowser(text, onEnd, rate);
}

function speakWithBrowser(text: string, onEnd?: () => void, rate = 1): void {
  if (!isSpeechSupported()) {
    onEnd?.();

    return;
  }

  const token = browserToken;
  const finished = () => {
    if (token === browserToken) {
      onEnd?.();
    }
  };
  const utterance = new SpeechSynthesisUtterance(spokenJapanese(text));

  utterance.onend = finished;
  utterance.onerror = finished;
  utterance.lang = 'ja-JP';
  utterance.rate = BROWSER_RATE * rate;

  const voice = getDefaultJapaneseVoice();

  if (voice) {
    utterance.voice = voice;
  }

  window.speechSynthesis.speak(utterance);
}

export function cancelSpeech(): void {
  takeOverSpeech(null);
  stopAllAudio();
}

const SPEECH_DRAG_THRESHOLD_PX = 5;

type PointerOrigin = { x: number; y: number };

export function hasActiveTextSelection(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const selection = window.getSelection();

  return Boolean(selection && selection.toString().length > 0);
}

function isSpeechDrag(event: MouseEvent, origin: PointerOrigin | null): boolean {
  if (!origin) {
    return false;
  }

  const dx = event.clientX - origin.x;
  const dy = event.clientY - origin.y;

  return Math.hypot(dx, dy) > SPEECH_DRAG_THRESHOLD_PX;
}

/** Ignore clicks that follow text selection or a drag across the surface. */
export function shouldSpeakOnPointerClick(
  event: MouseEvent,
  origin: PointerOrigin | null
): boolean {
  if (hasActiveTextSelection() || isSpeechDrag(event, origin)) {
    return false;
  }

  return true;
}

/** Wire pointer-down + click so speech skips drag-select gestures. */
export function useSpeechClickHandler(onSpeak: () => void) {
  const originRef = useRef<PointerOrigin | null>(null);

  const onPointerDown = useCallback((event: ReactPointerEvent) => {
    originRef.current = {
      x: event.clientX,
      y: event.clientY
    };
  }, []);

  const onClick = useCallback(
    (event: ReactMouseEvent) => {
      const origin = originRef.current;
      originRef.current = null;

      if (!shouldSpeakOnPointerClick(event.nativeEvent, origin)) {
        return;
      }

      onSpeak();
    },
    [onSpeak]
  );

  return {
    onPointerDown,
    onClick
  };
}

/** Shared observer so a lesson page with dozens of speakable elements uses one instance. */
let preloadObserver: IntersectionObserver | null = null;
const preloadCallbacks = new WeakMap<Element, () => void>();

function getPreloadObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }

  if (!preloadObserver) {
    preloadObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        const callback = preloadCallbacks.get(entry.target);

        if (callback) {
          preloadCallbacks.delete(entry.target);
          preloadObserver?.unobserve(entry.target);
          callback();
        }
      }
    });
  }

  return preloadObserver;
}

/**
 * Calls `callback` once, the first time `element` enters the viewport (the shared observer).
 * Returns the cleanup that stops waiting.
 */
export function onFirstView(element: Element, callback: () => void): () => void {
  const observer = getPreloadObserver();

  if (!observer) {
    return () => {};
  }

  preloadCallbacks.set(element, callback);
  observer.observe(element);

  return () => {
    preloadCallbacks.delete(element);
    observer.unobserve(element);
  };
}

/**
 * Preloads the VOICEVOX clip for `text` once the returned ref's element enters the viewport.
 * Re-observes whenever `text`, `voice`, or `allowTts` changes (e.g. next flashcard).
 */
export function usePreloadJapaneseAudio<T extends HTMLElement = HTMLElement>(
  text: string,
  voice?: SpeechVoice
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const canSpeak = useSpeechEnabled();
  const speaker = voice ?? READING_VOICE;

  useEffect(() => {
    const element = ref.current;

    if (!element || !canSpeak || !isVoicevoxAudioAvailable()) {
      return;
    }

    const observer = getPreloadObserver();

    if (!observer) {
      return;
    }

    preloadCallbacks.set(element, () => preloadVoicevoxAudio(text, speaker));
    observer.observe(element);

    return () => {
      preloadCallbacks.delete(element);
      observer.unobserve(element);
    };
  }, [text, speaker, canSpeak]);

  return ref;
}
