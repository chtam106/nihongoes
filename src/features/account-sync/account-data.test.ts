import { describe, expect, it } from 'vitest';
import {
  EMPTY_ACCOUNT_DATA,
  mergeAccountData,
  parseAccountData,
  planSync
} from '@/features/account-sync/account-data.ts';

describe('planSync', () => {
  it('sends this browser when the account has no row yet', () => {
    expect(planSync(null, null, true)).toBe('push');
    expect(planSync(3, null, false)).toBe('push');
  });

  it('merges on the first sync of this browser with the account', () => {
    expect(planSync(null, 4, false)).toBe('merge');
  });

  it('does nothing when neither side changed', () => {
    expect(planSync(4, 4, false)).toBe('nothing');
  });

  it('sends a local change when the account did not move', () => {
    expect(planSync(4, 4, true)).toBe('push');
  });

  it('takes the account as it is when only it changed, so removals stay removed', () => {
    expect(planSync(4, 6, false)).toBe('pull');
  });

  it('merges when both changed', () => {
    expect(planSync(4, 6, true)).toBe('merge');
  });
});

describe('parseAccountData', () => {
  it('reads an empty or broken row as empty', () => {
    expect(parseAccountData(null)).toEqual(EMPTY_ACCOUNT_DATA);
    expect(parseAccountData([1])).toEqual(EMPTY_ACCOUNT_DATA);
  });

  it('reads the account shape and a store at the top level', () => {
    const store = { overrides: [{ id: 'mine', name: 'Verbs', cards: [] }], hidden: [] };

    expect(parseAccountData({ store }).store.overrides[0]?.id).toBe('mine');
    expect(parseAccountData({ ...store, reviews: {} }).store.overrides[0]?.id).toBe('mine');
  });
});

describe('mergeAccountData', () => {
  it('joins collections and keeps the newer setting', () => {
    const key = 'NIHONGOES_FLASHCARD_AUTO_SPEAK';
    const local = parseAccountData({
      store: { overrides: [{ id: 'a', name: 'A', cards: [] }], hidden: [] },
      settings: { [key]: { value: 'true', at: 2_000 } }
    });
    const remote = parseAccountData({
      store: { overrides: [{ id: 'b', name: 'B', cards: [] }], hidden: [] },
      settings: { [key]: { value: 'false', at: 1_000 } }
    });
    const merged = mergeAccountData(local, remote);

    expect(merged.store.overrides.map((collection) => collection.id).sort()).toEqual(['a', 'b']);
    expect(merged.settings[key]?.value).toBe('true');
  });
});
