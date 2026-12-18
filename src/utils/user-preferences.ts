import { storageKey } from '@/constants/site.ts';
import {
  isReadingVoice,
  mainDialogueVoices,
  type MainDialogueVoices,
  type ReadingVoice
} from '@/constants/voicevox.ts';
import { readPersistedValue, usePersistentState } from '@/utils/use-persistent-state.ts';

export type UserPreferences = {
  showScrollToTop: boolean;
  showSectionNav: boolean;
  showFurigana: boolean;
  allowTts: boolean;
  showTranslation: boolean;
  showTranslationsByDefault: boolean;
  showReviewReminder: boolean;
  /** VOICEVOX voice for words and plain sentences (dialogue lines keep each speaker's voice). */
  readingVoice: ReadingVoice;
  /**
   * Main voice of the other gender, for dialogues: Nam 1 / Nam 2 while the reading voice is a
   * woman's, Nữ 1 / Nữ 2 while it is a man's (a stored voice of the wrong gender is read as that
   * gender's default, `effectiveOtherVoice`).
   */
  otherVoice: ReadingVoice;
};

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  showScrollToTop: true,
  showSectionNav: true,
  showFurigana: true,
  allowTts: true,
  showTranslation: true,
  showTranslationsByDefault: false,
  showReviewReminder: true,
  readingVoice: 'female2',
  otherVoice: 'male2'
};

const USER_PREFERENCES_KEY = storageKey('USER_PREFERENCES');

function sanitizeUserPreferences(value: unknown): UserPreferences {
  if (!value || typeof value !== 'object') {
    return DEFAULT_USER_PREFERENCES;
  }

  const record = value as Record<string, unknown>;

  return {
    showScrollToTop:
      typeof record.showScrollToTop === 'boolean'
        ? record.showScrollToTop
        : DEFAULT_USER_PREFERENCES.showScrollToTop,
    showSectionNav:
      typeof record.showSectionNav === 'boolean'
        ? record.showSectionNav
        : DEFAULT_USER_PREFERENCES.showSectionNav,
    showFurigana:
      typeof record.showFurigana === 'boolean'
        ? record.showFurigana
        : DEFAULT_USER_PREFERENCES.showFurigana,
    allowTts:
      typeof record.allowTts === 'boolean' ? record.allowTts : DEFAULT_USER_PREFERENCES.allowTts,
    showTranslation:
      typeof record.showTranslation === 'boolean'
        ? record.showTranslation
        : DEFAULT_USER_PREFERENCES.showTranslation,
    showTranslationsByDefault:
      typeof record.showTranslationsByDefault === 'boolean'
        ? record.showTranslationsByDefault
        : DEFAULT_USER_PREFERENCES.showTranslationsByDefault,
    showReviewReminder:
      typeof record.showReviewReminder === 'boolean'
        ? record.showReviewReminder
        : DEFAULT_USER_PREFERENCES.showReviewReminder,
    readingVoice: isReadingVoice(record.readingVoice)
      ? record.readingVoice
      : DEFAULT_USER_PREFERENCES.readingVoice,
    otherVoice: isReadingVoice(record.otherVoice)
      ? record.otherVoice
      : DEFAULT_USER_PREFERENCES.otherVoice
  };
}

export function readUserPreferences(): UserPreferences {
  return readPersistedValue(
    USER_PREFERENCES_KEY,
    DEFAULT_USER_PREFERENCES,
    sanitizeUserPreferences
  );
}

export function useUserPreferences() {
  return usePersistentState(
    USER_PREFERENCES_KEY,
    DEFAULT_USER_PREFERENCES,
    sanitizeUserPreferences
  );
}

/** The female and male main voices dialogues use, from the two voice settings. */
export function useMainDialogueVoices(): MainDialogueVoices {
  const [preferences] = useUserPreferences();

  return mainDialogueVoices(preferences.readingVoice, preferences.otherVoice);
}
