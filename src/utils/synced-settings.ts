import { storageKey } from '@/constants/site.ts';

/**
 * Settings that travel with the account next to the flashcards: the
 * header settings, the flashcard and review choices, and each exercise's saved
 * options. Page state like the last page and the current lessons stays per
 * browser.
 */
export const SYNCED_SETTING_KEYS = [
  storageKey('USER_PREFERENCES'),
  storageKey('FLASHCARD_COLLECTIONS_FRONT'),
  storageKey('SCRIPT_REVIEW_FRONT'),
  storageKey('FLASHCARD_AUTO_SPEAK'),
  storageKey('FLASHCARD_LAYOUT'),
  storageKey('REVIEW_POOL_SIZE'),
  storageKey('EXERCISE_ROMAJI'),
  storageKey('EXERCISE_CHARACTER'),
  storageKey('EXERCISE_SCRIPT_PAIR'),
  storageKey('EXERCISE_WRITING'),
  storageKey('EXERCISE_SENTENCE'),
  storageKey('EXERCISE_VOCAB'),
  storageKey('SENTENCE_WRITING'),
  storageKey('RADICAL_QUIZ_POOL'),
  storageKey('RADICAL_SORT'),
  storageKey('KANJI_QUIZ_DIRECTION'),
  storageKey('REVIEW_IMPORT_GROUP'),
  storageKey('VOCAB_INDEX')
] as const;

const SYNCED = new Set<string>(SYNCED_SETTING_KEYS);

/** When each synced setting was last changed on this browser: `{ [key]: ms }`. */
export const SETTINGS_CHANGED_KEY = storageKey('SETTINGS_CHANGED');

const MAX_VALUE_LENGTH = 10_000;

/**
 * One synced setting: its raw localStorage string (`null` once it was reset)
 * and when it was set (0 when the time is unknown, e.g. set before sync).
 */
export type SyncedSetting = { value: string | null; at: number };

export type SyncedSettings = Record<string, SyncedSetting>;

export function isSyncedSettingKey(key: string): boolean {
  return SYNCED.has(key);
}

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function readChangedTimes(local: Storage): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(local.getItem(SETTINGS_CHANGED_KEY) ?? '{}');

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([key, at]) => isSyncedSettingKey(key) && typeof at === 'number' && Number.isFinite(at)
      )
    ) as Record<string, number>;
  } catch {
    return {};
  }
}

function writeChangedTimes(local: Storage, times: Record<string, number>) {
  try {
    local.setItem(SETTINGS_CHANGED_KEY, JSON.stringify(times));
  } catch {
    // Persistence is best-effort.
  }
}

/** Note that a synced setting was just changed here, so a merge keeps it. */
export function markSettingChanged(key: string, at = Date.now()) {
  const local = storage();

  if (!local || !isSyncedSettingKey(key)) {
    return;
  }

  writeChangedTimes(local, {
    ...readChangedTimes(local),
    [key]: at
  });
}

/** This browser's synced settings: every key that has a value or a change time. */
export function readLocalSettings(): SyncedSettings {
  const local = storage();

  if (!local) {
    return {};
  }

  const times = readChangedTimes(local);
  const settings: SyncedSettings = {};

  for (const key of SYNCED_SETTING_KEYS) {
    let value: string | null;

    try {
      value = local.getItem(key);
    } catch {
      value = null;
    }

    if (value != null || times[key] != null) {
      settings[key] = {
        value,
        at: times[key] ?? 0
      };
    }
  }

  return settings;
}

/** Keeps only known keys with a string (or null) value and a numeric time. */
export function sanitizeSyncedSettings(value: unknown): SyncedSettings {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const settings: SyncedSettings = {};

  for (const [key, entry] of Object.entries(value)) {
    if (!isSyncedSettingKey(key) || !entry || typeof entry !== 'object') {
      continue;
    }

    const record = entry as Record<string, unknown>;
    const raw: unknown = record.value;
    const at = typeof record.at === 'number' && Number.isFinite(record.at) ? record.at : 0;

    if (raw === null || (typeof raw === 'string' && raw.length <= MAX_VALUE_LENGTH)) {
      settings[key] = {
        value: raw as string | null,
        at
      };
    }
  }

  return settings;
}

/**
 * Per setting, the one changed last wins. On a tie (both unknown) this
 * browser's value wins when it has one.
 */
export function mergeSyncedSettings(local: SyncedSettings, remote: SyncedSettings): SyncedSettings {
  const merged: SyncedSettings = { ...remote };

  for (const [key, mine] of Object.entries(local)) {
    const theirs = remote[key];

    if (
      !theirs ||
      mine.at > theirs.at ||
      (mine.at === theirs.at && (mine.value != null || theirs.value == null))
    ) {
      merged[key] = mine;
    }
  }

  return merged;
}

/**
 * Writes settings into this browser with their own change times, and returns
 * the keys whose value changed so their hooks can re-read them.
 */
export function writeLocalSettings(settings: SyncedSettings): string[] {
  const local = storage();

  if (!local) {
    return [];
  }

  const times = readChangedTimes(local);
  const changed: string[] = [];

  for (const [key, { value, at }] of Object.entries(settings)) {
    if (!isSyncedSettingKey(key)) {
      continue;
    }

    try {
      if (local.getItem(key) !== value) {
        if (value == null) {
          local.removeItem(key);
        } else {
          local.setItem(key, value);
        }

        changed.push(key);
      }
    } catch {
      continue;
    }

    times[key] = at;
  }

  writeChangedTimes(local, times);

  return changed;
}
