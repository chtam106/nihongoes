import { afterEach, describe, expect, it } from 'vitest';
import { FLASHCARD_COLLECTIONS_KEY } from '@/constants/flashcards/collections.ts';
import {
  EMPTY_ACCOUNT_DATA,
  fingerprint,
  mergeAccountData,
  parseAccountData,
  planSync,
  readLocalAccountData,
  parseRemoteCollection,
  reconcileCards,
  reconcileCollections,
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
    expect(parseAccountData(null)).toEqual({
      ...EMPTY_ACCOUNT_DATA,
      legacyCards: null,
      legacyCollections: null
    });
    expect(parseAccountData([1])).toEqual({
      ...EMPTY_ACCOUNT_DATA,
      legacyCards: null,
      legacyCollections: null
    });
  });

  it('reads the collections an older row still holds, also at the top level', () => {
    const store = {
      overrides: [
        {
          id: 'mine',
          name: 'Verbs',
          cards: []
        }
      ],
      hidden: []
    };

    expect(parseAccountData({ store }).legacyCollections?.[0]?.id).toBe('mine');
    expect(
      parseAccountData({
        ...store,
        reviews: {}
      }).legacyCollections?.[0]?.id
    ).toBe('mine');
    expect(parseAccountData({ settings: {} }).legacyCollections).toBeNull();
  });
});

describe('mergeAccountData', () => {
  it('joins the collection order and keeps the newer setting', () => {
    const key = 'NIHONGOES_FLASHCARD_AUTO_SPEAK';
    const local = parseAccountData({
      collectionOrder: ['a', 'b'],
      settings: {
        [key]: {
          value: 'true',
          at: 2_000
        }
      }
    });
    const remote = parseAccountData({
      collectionOrder: ['c', 'b'],
      settings: {
        [key]: {
          value: 'false',
          at: 1_000
        }
      }
    });
    const merged = mergeAccountData(local, remote);

    expect(merged.collectionOrder).toEqual(['a', 'b', 'c']);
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
      JSON.stringify({
        overrides: [
          {
            id: 'other',
            name: 'Other',
            cards: []
          }
        ],
        hidden: []
      })
    );
    window.localStorage.setItem(key, 'true');

    writeLocalAccountData(EMPTY_ACCOUNT_DATA, {
      collections: [
        {
          id: 'mine',
          name: 'Mine',
          cards: []
        }
      ]
    });

    const local = readLocalAccountData();
    expect(local.collectionOrder).toEqual(['mine']);
    expect(window.localStorage.getItem(key)).toBeNull();
  });
});

describe('mock test results on the account', () => {
  const path = '/mock-test/n5/test-1';
  const result = (total: number, at: number) => ({
    total,
    max: 180,
    passed: true,
    at
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('travel in their own field, not in the settings', () => {
    writeLocalAccountData(parseAccountData({ mockResults: { [path]: result(100, 1) } }));

    const local = readLocalAccountData();
    expect(local.mockResults).toEqual({ [path]: result(100, 1) });
    expect(local.settings).toEqual({});
  });

  it('keep the attempt finished last when both sides changed', () => {
    const merged = mergeAccountData(
      parseAccountData({ mockResults: { [path]: result(100, 1) } }),
      parseAccountData({ mockResults: { [path]: result(120, 2) } })
    );

    expect(merged.mockResults[path].total).toBe(120);
  });
});

describe('parseAccountData with review cards', () => {
  it('reads the cards an older row still holds, and its new-card count', () => {
    const parsed = parseAccountData({
      reviews: {
        cards: {
          '1:0': {
            due: 10,
            interval: 3,
            ease: 2.5,
            reps: 1,
            lapses: 0,
            last: 7
          }
        },
        newDay: 7,
        newCount: 4
      }
    });

    expect(Object.keys(parsed.legacyCards ?? {})).toEqual(['1:0']);
    expect(parsed.reviewMeta).toEqual({
      newDay: 7,
      newCount: 4
    });
  });

  it('has no legacy cards once the row keeps only the count', () => {
    const parsed = parseAccountData({
      reviewMeta: {
        newDay: 9,
        newCount: 2
      }
    });

    expect(parsed.legacyCards).toBeNull();
    expect(parsed.reviewMeta).toEqual({
      newDay: 9,
      newCount: 2
    });
  });
});

describe('reconcileCollections', () => {
  const set = (id: string, ...cards: string[]) => ({
    id,
    name: id,
    cards: cards.map((card) => ({
      id: card,
      type: 'vocab' as const
    }))
  });

  it('sends only the collection changed here', () => {
    const base = [set('a', '1:0'), set('b')];
    const result = reconcileCollections([set('a', '1:0'), set('b', '1:1')], base, base);

    expect(result.push).toEqual([
      {
        id: 'b',
        collection: set('b', '1:1')
      }
    ]);
  });

  it('takes a change and a deletion made elsewhere, sending nothing', () => {
    const base = [set('a', '1:0'), set('b')];
    const result = reconcileCollections(base, base, [set('a', '1:2')]);

    expect(result).toEqual({
      collections: [set('a', '1:2')],
      push: []
    });
  });

  it('sends a deletion made here', () => {
    const base = [set('a')];

    expect(reconcileCollections([], base, base)).toEqual({
      collections: [],
      push: [
        {
          id: 'a',
          collection: null
        }
      ]
    });
  });

  it('joins the cards when both sides changed a collection', () => {
    const result = reconcileCollections(
      [set('a', '1:0', '1:1')],
      [set('a', '1:0')],
      [set('a', '1:0', '1:2')]
    );

    expect(result.collections).toEqual([set('a', '1:0', '1:1', '1:2')]);
    expect(result.push).toHaveLength(1);
  });

  it('skips a row it cannot read instead of taking it for a deletion', () => {
    expect(
      parseRemoteCollection({
        collection_id: 'a',
        collection: { cards: [] }
      })
    ).toBeNull();
    expect(
      parseRemoteCollection({
        collection_id: 'a',
        collection: null
      })
    ).toEqual({
      id: 'a',
      collection: null
    });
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
    const result = reconcileCards(
      {
        a: card(1),
        b: card(2)
      },
      {},
      []
    );

    expect(result.push.map((entry) => entry.id).sort()).toEqual(['a', 'b']);
  });

  it('sends only the card changed here', () => {
    const known = {
      a: fingerprint(card(1)),
      b: fingerprint(card(2))
    };
    const result = reconcileCards(
      {
        a: card(1),
        b: card(5)
      },
      known,
      []
    );

    expect(result.push).toEqual([
      {
        id: 'b',
        card: card(5)
      }
    ]);
  });

  it('takes a card changed on the account and sends nothing back', () => {
    const known = { a: fingerprint(card(1)) };
    const result = reconcileCards({ a: card(1) }, known, [
      {
        id: 'a',
        card: card(4)
      }
    ]);

    expect(result.cards.a).toEqual(card(4));
    expect(result.known.a).toBe(fingerprint(card(4)));
    expect(result.push).toEqual([]);
  });

  it('keeps the copy reviewed last when both sides changed a card', () => {
    const known = { a: fingerprint(card(1)) };
    const result = reconcileCards({ a: card(6) }, known, [
      {
        id: 'a',
        card: card(4)
      }
    ]);

    expect(result.cards.a).toEqual(card(6));
    expect(result.push).toEqual([
      {
        id: 'a',
        card: card(6)
      }
    ]);
  });

  it('sends a removal made here and applies one made elsewhere', () => {
    const known = {
      a: fingerprint(card(1)),
      b: fingerprint(card(2))
    };
    const result = reconcileCards({ b: card(2) }, known, [
      {
        id: 'b',
        card: null
      }
    ]);

    expect(result.push).toEqual([
      {
        id: 'a',
        card: null
      }
    ]);
    expect(result.cards).toEqual({});
    expect(result.known).toEqual({ a: known.a });
  });

  it('replaces this browser with the account on a sign-in', () => {
    const result = reconcileCards({}, {}, [
      {
        id: 'z',
        card: card(3)
      }
    ]);

    expect(result.cards).toEqual({ z: card(3) });
    expect(result.push).toEqual([]);
  });
});
