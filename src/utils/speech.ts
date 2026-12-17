import {
  useCallback,
  useRef,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent
} from 'react';
import { READING_VOICES, VOICEVOX_VOCAB_SPEAKER } from '@/constants/voicevox.ts';
import { spokenJapanese } from '@/utils/japanese-display.ts';
import { stopKanaAudio } from '@/utils/kana-audio.ts';
import { readUserPreferences, useUserPreferences } from '@/utils/user-preferences.ts';
import {
  isVoicevoxAudioAvailable,
  playVoicevoxAudio,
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

/**
 * Speaks `text`: the VOICEVOX clip in `voice` (a dialogue speaker's voice; else the reading voice
 * picked in settings) when clips are served, else the browser's Japanese voice. A clip missing in
 * another voice falls back to the default voice's clip first.
 */
export function speakJapanese(text: string, voice?: number): void {
  const preferences = typeof window === 'undefined' ? null : readUserPreferences();

  if (!preferences?.allowTts) {
    return;
  }

  stopVoicevoxAudio();

  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }

  if (isVoicevoxAudioAvailable()) {
    const speaker = voice ?? READING_VOICES[preferences.readingVoice];
    const browser = () => speakWithBrowser(text);

    // A text with no clip yet falls back to the default voice, then to the browser voice.
    playVoicevoxAudio(
      text,
      speaker,
      speaker === VOICEVOX_VOCAB_SPEAKER
        ? browser
        : () => playVoicevoxAudio(text, VOICEVOX_VOCAB_SPEAKER, browser)
    );

    return;
  }

  speakWithBrowser(text);
}

function speakWithBrowser(text: string): void {
  if (!isSpeechSupported()) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(spokenJapanese(text));
  utterance.lang = 'ja-JP';
  utterance.rate = BROWSER_RATE;

  const voice = getDefaultJapaneseVoice();

  if (voice) {
    utterance.voice = voice;
  }

  window.speechSynthesis.speak(utterance);
}

export function cancelSpeech(): void {
  stopKanaAudio();
  stopVoicevoxAudio();

  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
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
    originRef.current = { x: event.clientX, y: event.clientY };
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

  return { onPointerDown, onClick };
}
