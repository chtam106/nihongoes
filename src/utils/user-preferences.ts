import { storageKey } from '@/constants/site.ts';
import {
  DEFAULT_DIALOGUE_VOICE_ORDER,
  type DialogueVoiceOrder,
  isReadingVoice,
  legacyVoiceOrder,
  type ReadingVoice,
  sanitizeVoiceOrder
} from '@/constants/voicevox.ts';
import { readPersistedValue, usePersistentState } from '@/utils/use-persistent-state.ts';

export type UserPreferences = {
  showScrollToTop: boolean;
  showSectionNav: boolean;
  showFurigana: boolean;
  /** Furigana in alternating blue / vermillion (default), or in the text color. */
  colorFurigana: boolean;
  allowTts: boolean;
  showTranslation: boolean;
  showTranslationsByDefault: boolean;
  showReviewReminder: boolean;
  /** VOICEVOX voice for words and plain sentences (dialogue lines keep each speaker's voice). */
  readingVoice: ReadingVoice;
  /** Which voice the 1st, 2nd... woman and man of a dialogue get (`DialogueVoiceOrder`). */
  dialogueVoiceOrder: DialogueVoiceOrder;
};

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  showScrollToTop: true,
  showSectionNav: true,
  showFurigana: true,
  colorFurigana: true,
  allowTts: true,
  showTranslation: true,
  showTranslationsByDefault: false,
  showReviewReminder: true,
  readingVoice: 'female2',
  dialogueVoiceOrder: DEFAULT_DIALOGUE_VOICE_ORDER
};

const USER_PREFERENCES_KEY = storageKey('USER_PREFERENCES');

function sanitizeUserPreferences(value: unknown): UserPreferences {
  if (!value || typeof value !== 'object') {
    return DEFAULT_USER_PREFERENCES;
  }

  const record = value as Record<string, unknown>;
  const readingVoice = isReadingVoice(record.readingVoice)
    ? record.readingVoice
    : DEFAULT_USER_PREFERENCES.readingVoice;
  const storedOrder = record.dialogueVoiceOrder as Record<string, unknown> | undefined;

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
    colorFurigana:
      typeof record.colorFurigana === 'boolean'
        ? record.colorFurigana
        : DEFAULT_USER_PREFERENCES.colorFurigana,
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
    readingVoice,
    // Settings saved before the order existed: start it from the old reading and other-gender voices.
    dialogueVoiceOrder:
      storedOrder && typeof storedOrder === 'object'
        ? {
            female: sanitizeVoiceOrder('female', storedOrder.female),
            male: sanitizeVoiceOrder('male', storedOrder.male)
          }
        : legacyVoiceOrder(readingVoice, record.otherVoice)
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

/** The voice order dialogues use, from the settings. */
export function useDialogueVoiceOrder(): DialogueVoiceOrder {
  const [preferences] = useUserPreferences();

  return preferences.dialogueVoiceOrder;
}
