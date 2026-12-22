import { afterEach, describe, expect, it } from 'vitest';
import { FLASHCARD_COLLECTIONS_KEY } from '@/constants/flashcards/collections.ts';
import {
  EMPTY_ACCOUNT_DATA,
  fingerprint,
  mergeAccountData,
  parseAccountData,
  planSync,
  readLocalAccountData,
  reconcileCards,
  writeLocalAccountData
} from '@/features/account-sync/account-data.ts';

describe('planSync', () => {
  it('sends this browser when the account has no row yet', () => {
    expect(planSync(null, null, true)).toBe('push');
    expect(planSync(3, null, false)).toBe('push');
  });

  it('replaces this browser with the account on a sign-in when the account has data', () => {
    expect(planSync(null, 4, false)).toBe('pull');
    expect(planSync(null, 4, true)).toBe('pull');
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
    expect(parseAccountData(null)).toEqual({ ...EMPTY_ACCOUNT_DATA, legacyCards: null });
    expect(parseAccountData([1])).toEqual({ ...EMPTY_ACCOUNT_DATA, legacyCards: null });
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

describe('writeLocalAccountData', () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it('replaces what this browser held with the account', () => {
    const key = 'NIHONGOES_FLASHCARD_AUTO_SPEAK';
    window.localStorage.setItem(
      FLASHCARD_COLLECTIONS_KEY,
      JSON.stringify({ overrides: [{ id: 'other', name: 'Other', cards: [] }], hidden: [] })
    );
    window.localStorage.setItem(key, 'true');

    writeLocalAccountData(
      parseAccountData({
        store: { overrides: [{ id: 'mine', name: 'Mine', cards: [] }], hidden: [] }
      })
    );

    const local = readLocalAccountData();
    expect(local.store.overrides.map((collection) => collection.id)).toEqual(['mine']);
    expect(window.localStorage.getItem(key)).toBeNull();
  });
});

describe('parseAccountData with review cards', () => {
  it('reads the cards an older row still holds, and its new-card count', () => {
    const parsed = parseAccountData({
      reviews: {
        cards: { '1:0': { due: 10, interval: 3, ease: 2.5, reps: 1, lapses: 0, last: 7 } },
        newDay: 7,
        newCount: 4
      }
    });

    expect(Object.keys(parsed.legacyCards ?? {})).toEqual(['1:0']);
    expect(parsed.reviewMeta).toEqual({ newDay: 7, newCount: 4 });
  });

  it('has no legacy cards once the row keeps only the count', () => {
    const parsed = parseAccountData({ reviewMeta: { newDay: 9, newCount: 2 } });

    expect(parsed.legacyCards).toBeNull();
    expect(parsed.reviewMeta).toEqual({ newDay: 9, newCount: 2 });
  });
});

describe('reconcileCards', () => {
  const card = (last: number, due = last + 3) => ({
    due,
    interval: 3,
    ease: 2.5,
    reps: 1,
    lapses: 0,
    last
  });

  it('sends every card on the first sync with an empty account', () => {
    const result = reconcileCards({ a: card(1), b: card(2) }, {}, []);

    expect(result.push.map((entry) => entry.id).sort()).toEqual(['a', 'b']);
  });

  it('sends only the card changed here', () => {
    const known = { a: fingerprint(card(1)), b: fingerprint(card(2)) };
    const result = reconcileCards({ a: card(1), b: card(5) }, known, []);

    expect(result.push).toEqual([{ id: 'b', card: card(5) }]);
  });

  it('takes a card changed on the account and sends nothing back', () => {
    const known = { a: fingerprint(card(1)) };
    const result = reconcileCards({ a: card(1) }, known, [{ id: 'a', card: card(4) }]);

    expect(result.cards.a).toEqual(card(4));
    expect(result.known.a).toBe(fingerprint(card(4)));
    expect(result.push).toEqual([]);
  });

  it('keeps the copy reviewed last when both sides changed a card', () => {
    const known = { a: fingerprint(card(1)) };
    const result = reconcileCards({ a: card(6) }, known, [{ id: 'a', card: card(4) }]);

    expect(result.cards.a).toEqual(card(6));
    expect(result.push).toEqual([{ id: 'a', card: card(6) }]);
  });

  it('sends a removal made here and applies one made elsewhere', () => {
    const known = { a: fingerprint(card(1)), b: fingerprint(card(2)) };
    const result = reconcileCards({ b: card(2) }, known, [{ id: 'b', card: null }]);

    expect(result.push).toEqual([{ id: 'a', card: null }]);
    expect(result.cards).toEqual({});
    expect(result.known).toEqual({ a: known.a });
  });

  it('replaces this browser with the account on a sign-in', () => {
    const result = reconcileCards({}, {}, [{ id: 'z', card: card(3) }]);

    expect(result.cards).toEqual({ z: card(3) });
    expect(result.push).toEqual([]);
  });
});
