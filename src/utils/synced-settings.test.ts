import { afterEach, describe, expect, it } from 'vitest';
import { FLASHCARD_AUTO_SPEAK_KEY } from '@/constants/flashcards/collections.ts';
import { REVIEW_POOL_SIZE_KEY } from '@/constants/flashcards/srs.ts';
import {
  mergeSyncedSettings,
  readLocalSettings,
  sanitizeSyncedSettings,
  SETTINGS_CHANGED_KEY,
  writeLocalSettings
} from '@/utils/synced-settings.ts';
import { removeStorageItem, writeStorageItem } from '@/utils/use-persistent-state.ts';

afterEach(() => {
  window.localStorage.clear();
});

describe('synced settings', () => {
  it('records when a synced setting changes, and ignores other keys', () => {
    writeStorageItem(FLASHCARD_AUTO_SPEAK_KEY, 'true');
    writeStorageItem('NIHONGOES_LAST_PAGE', '/n5');

    const settings = readLocalSettings();

    expect(Object.keys(settings)).toEqual([FLASHCARD_AUTO_SPEAK_KEY]);
    expect(settings[FLASHCARD_AUTO_SPEAK_KEY]?.value).toBe('true');
    expect(settings[FLASHCARD_AUTO_SPEAK_KEY]?.at).toBeGreaterThan(0);
  });

  it('keeps a reset setting as null so the reset syncs too', () => {
    writeStorageItem(REVIEW_POOL_SIZE_KEY, '{"vocab":50}');
    removeStorageItem(REVIEW_POOL_SIZE_KEY);

    expect(readLocalSettings()[REVIEW_POOL_SIZE_KEY]?.value).toBeNull();
  });

  it('reads a setting saved before sync with an unknown time', () => {
    window.localStorage.setItem(FLASHCARD_AUTO_SPEAK_KEY, 'true');

    expect(readLocalSettings()).toEqual({
      [FLASHCARD_AUTO_SPEAK_KEY]: {
        value: 'true',
        at: 0
      }
    });
  });

  it('merges by the latest change, this browser winning a tie', () => {
    const merged = mergeSyncedSettings(
      {
        a: {
          value: 'local',
          at: 5
        },
        b: {
          value: 'local',
          at: 1
        },
        c: {
          value: 'local',
          at: 0
        },
        d: {
          value: null,
          at: 0
        }
      },
      {
        a: {
          value: 'drive',
          at: 3
        },
        b: {
          value: 'drive',
          at: 4
        },
        c: {
          value: 'drive',
          at: 0
        },
        d: {
          value: 'drive',
          at: 0
        },
        e: {
          value: 'drive',
          at: 2
        }
      }
    );

    expect(merged).toEqual({
      a: {
        value: 'local',
        at: 5
      },
      b: {
        value: 'drive',
        at: 4
      },
      c: {
        value: 'local',
        at: 0
      },
      d: {
        value: 'drive',
        at: 0
      },
      e: {
        value: 'drive',
        at: 2
      }
    });
  });

  it('drops unknown keys and bad values from the account copy', () => {
    expect(
      sanitizeSyncedSettings({
        [FLASHCARD_AUTO_SPEAK_KEY]: {
          value: 'true',
          at: 'soon'
        },
        [REVIEW_POOL_SIZE_KEY]: {
          value: 50,
          at: 1
        },
        NIHONGOES_VOICE: {
          value: 'x',
          at: 1
        }
      })
    ).toEqual({
      [FLASHCARD_AUTO_SPEAK_KEY]: {
        value: 'true',
        at: 0
      }
    });
  });

  it('writes account settings with their own change time', () => {
    window.localStorage.setItem(REVIEW_POOL_SIZE_KEY, '{"vocab":50}');

    const changed = writeLocalSettings({
      [FLASHCARD_AUTO_SPEAK_KEY]: {
        value: 'true',
        at: 7
      },
      [REVIEW_POOL_SIZE_KEY]: {
        value: null,
        at: 8
      }
    });

    expect(changed).toEqual([FLASHCARD_AUTO_SPEAK_KEY, REVIEW_POOL_SIZE_KEY]);
    expect(window.localStorage.getItem(FLASHCARD_AUTO_SPEAK_KEY)).toBe('true');
    expect(window.localStorage.getItem(REVIEW_POOL_SIZE_KEY)).toBeNull();
    expect(JSON.parse(window.localStorage.getItem(SETTINGS_CHANGED_KEY) ?? '{}')).toEqual({
      [FLASHCARD_AUTO_SPEAK_KEY]: 7,
      [REVIEW_POOL_SIZE_KEY]: 8
    });
  });
});
