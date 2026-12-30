import { useState } from 'react';
import { storageKey } from '@/constants/site.ts';
import { readPersistedValue, usePersistentState } from '@/utils/use-persistent-state.ts';

export type UserPreferences = {
  showScrollToTop: boolean;
  showSectionNav: boolean;
  showFurigana: boolean;
  /** Furigana in alternating blue / vermillion (default), or in the text color. */
  colorFurigana: boolean;
  /** Hán-Việt names in the Kanji N5 and N4 units (Vietnamese pages only). */
  showHanViet: boolean;
  allowTts: boolean;
  showTranslation: boolean;
  showTranslationsByDefault: boolean;
  showReviewReminder: boolean;
};

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  showScrollToTop: true,
  showSectionNav: true,
  showFurigana: true,
  colorFurigana: true,
  showHanViet: false,
  allowTts: true,
  showTranslation: true,
  showTranslationsByDefault: false,
  showReviewReminder: true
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
    colorFurigana:
      typeof record.colorFurigana === 'boolean'
        ? record.colorFurigana
        : DEFAULT_USER_PREFERENCES.colorFurigana,
    showHanViet:
      typeof record.showHanViet === 'boolean'
        ? record.showHanViet
        : DEFAULT_USER_PREFERENCES.showHanViet,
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
        : DEFAULT_USER_PREFERENCES.showReviewReminder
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

/**
 * Whether the translations here show, for a toggle that starts from the learner's setting and
 * follows it when it changes. Nothing else on the page starts over (audio, answers).
 */
export function useTranslationShown() {
  const [{ showTranslationsByDefault }] = useUserPreferences();
  const [followed, setFollowed] = useState(showTranslationsByDefault);
  const [shown, setShown] = useState(showTranslationsByDefault);

  if (followed !== showTranslationsByDefault) {
    setFollowed(showTranslationsByDefault);
    setShown(showTranslationsByDefault);
  }

  return [shown, setShown] as const;
}
