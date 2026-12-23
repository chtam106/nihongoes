import { storageKey } from '@/constants/site.ts';
import { isSyncedSettingKey } from '@/utils/synced-settings.ts';

/**
 * Tells the account sync that a key it carries changed in this browser (the collections, the review
 * list, the mock test results or a synced setting), so it can save the change to the account a few seconds later.
 */
const SYNCED_DATA_KEYS = new Set<string>([
  storageKey('FLASHCARD_COLLECTIONS'),
  storageKey('FLASHCARD_REVIEWS'),
  storageKey('MOCK_TEST_RESULTS')
]);

type Listener = (key: string) => void;

const listeners = new Set<Listener>();
let muted = 0;

export function isSyncedDataKey(key: string): boolean {
  return SYNCED_DATA_KEYS.has(key) || isSyncedSettingKey(key);
}

/** Called by the storage writers after a key changed. */
export function emitSyncedChange(key: string) {
  if (muted > 0 || !isSyncedDataKey(key)) {
    return;
  }

  listeners.forEach((listener) => listener(key));
}

export function onSyncedChange(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/** Runs `write` without reporting its changes (the sync writing what it just read). */
export function withoutSyncedChanges(write: () => void) {
  muted += 1;

  try {
    write();
  } finally {
    muted -= 1;
  }
}
