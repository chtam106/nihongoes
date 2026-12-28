import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FLASHCARD_COLLECTIONS_KEY } from '@/constants/flashcards/collections.ts';

type Row = Record<string, unknown> & { updated_at: string };

/** A tiny in-memory Supabase: the tables, and the few query calls the sync makes. */
const db = vi.hoisted(() => ({
  tables: {} as Record<string, Row[]>,
  clock: 0,
  offline: false,
  upserts: [] as { table: string; rows: Record<string, unknown>[] }[]
}));

vi.mock('@/constants/supabase.ts', () => ({
  SUPABASE_URL: 'https://test.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'test'
}));

vi.mock('@supabase/supabase-js', () => {
  // An hour apart, so the overlap of a delta read does not hide a missed row.
  const now = () => new Date(Date.UTC(2026, 0, 1) + (db.clock += 1) * 3_600_000).toISOString();
  const keyOf = (table: string) => (table === 'review_cards' ? 'card_id' : 'collection_id');

  function from(table: string) {
    if (db.offline) {
      throw new Error('offline');
    }

    const filters: ((row: Row) => boolean)[] = [];
    const matching = () => (db.tables[table] ??= []).filter((row) => filters.every((f) => f(row)));
    let run = () => ({
      data: matching() as unknown,
      error: null as { code: string } | null
    });
    const query = {
      select: () => query,
      order: () => query,
      range: () => query,
      returns: () => query,
      eq: (column: string, value: unknown) => {
        filters.push((row) => row[column] === value);
        return query;
      },
      gt: (column: string, value: string) => {
        filters.push((row) => String(row[column]) > value);
        return query;
      },
      maybeSingle: () =>
        Promise.resolve({
          data: matching()[0] ?? null,
          error: null
        }),
      insert: (row: Record<string, unknown>) => {
        run = () => {
          (db.tables[table] ??= []).push({
            ...structuredClone(row),
            updated_at: now()
          });
          return {
            data: null,
            error: null
          };
        };
        return query;
      },
      update: (patch: Record<string, unknown>) => {
        run = () => {
          const rows = matching();
          rows.forEach((row) => Object.assign(row, structuredClone(patch)));
          return {
            data: rows,
            error: null
          };
        };
        return query;
      },
      upsert: (rows: Record<string, unknown>[]) => {
        run = () => {
          const key = keyOf(table);
          const all = (db.tables[table] ??= []);
          db.upserts.push({
            table,
            rows
          });
          const written = rows.map((row) => {
            const next = {
              ...structuredClone(row),
              updated_at: now()
            };
            const at = all.findIndex((old) => old[key] === row[key]);
            all.splice(at < 0 ? all.length : at, at < 0 ? 0 : 1, next);
            return next;
          });
          return {
            data: written,
            error: null
          };
        };
        return query;
      },
      then: (resolve: (value: unknown) => void) => {
        resolve(run());
      }
    };

    return query;
  }

  let notify: (event: string, value: unknown) => void = () => {};
  const session = {
    user: {
      id: 'user-1',
      email: 'a@example.com',
      user_metadata: {}
    }
  };

  return {
    createClient: () => ({
      from,
      auth: {
        onAuthStateChange: (callback: (event: string, value: unknown) => void) => {
          notify = callback;
          callback('SIGNED_IN', session);
        },
        signOut: () => {
          notify('SIGNED_OUT', null);
          return Promise.resolve({ error: null });
        },
        getSession: () => Promise.resolve({ data: { session } })
      }
    })
  };
});

const set = (id: string, ...cards: string[]) => ({
  id,
  name: id.toUpperCase(),
  cards: cards.map((card) => ({
    id: card,
    type: 'vocab'
  }))
});

/** Loads the site anew on the browser whose storage is `storage`, and syncs. */
async function openSite(storage: Record<string, string>, change?: () => void) {
  window.localStorage.clear();
  Object.entries(storage).forEach(([key, value]) => window.localStorage.setItem(key, value));
  window.localStorage.setItem('sb-test-auth-token', '{}');
  change?.();
  vi.resetModules();
  const sync = await import('@/features/account-sync/account-sync.ts');
  sync.startAccountSync();
  await vi.waitFor(() => expect(sync.getAccountSyncSnapshot().status).toBe('idle'));

  return sync;
}

/** `openSite`, returning what the browser then holds. */
async function openOn(storage: Record<string, string>, change?: () => void) {
  await openSite(storage, change);

  return { ...window.localStorage } as Record<string, string>;
}

const save = (...collections: ReturnType<typeof set>[]) =>
  window.localStorage.setItem(
    FLASHCARD_COLLECTIONS_KEY,
    JSON.stringify({
      overrides: collections,
      hidden: []
    })
  );

const held = (storage: Record<string, string>) =>
  (
    JSON.parse(storage[FLASHCARD_COLLECTIONS_KEY] ?? '{"overrides":[]}') as {
      overrides: ReturnType<typeof set>[];
    }
  ).overrides;

const pushed = () =>
  db.upserts
    .filter((entry) => entry.table === 'flashcard_collections')
    .flatMap((entry) => entry.rows.map((row) => row.collection_id));

const oldRow = (...collections: ReturnType<typeof set>[]) => {
  db.tables.user_data = [
    {
      user_id: 'user-1',
      version: 5,
      updated_at: '',
      data: {
        store: {
          overrides: collections,
          hidden: []
        },
        settings: {},
        reviewMeta: {}
      }
    }
  ];
};

const oldState = (...collections: ReturnType<typeof set>[]) => ({
  NIHONGOES_ACCOUNT_SYNC: JSON.stringify({
    userId: 'user-1',
    version: 5,
    blob: 'old',
    cardsAt: new Date(0).toISOString(),
    at: 1
  }),
  NIHONGOES_ACCOUNT_SYNC_CARDS: JSON.stringify({
    userId: 'user-1',
    known: {}
  }),
  NIHONGOES_ACCOUNT_SYNC_BASE: JSON.stringify({
    userId: 'user-1',
    store: {
      overrides: collections,
      hidden: []
    }
  })
});

beforeEach(() => {
  db.tables = {};
  db.clock = 0;
  db.offline = false;
  db.upserts = [];
});

afterEach(() => {
  window.localStorage.clear();
});

describe('account sync of the collections', () => {
  it('sends only the changed collection, and another device takes it', async () => {
    let phone = await openOn({}, () => save(set('a', '1:0'), set('b')));
    let laptop = await openOn({});
    expect(held(laptop)).toEqual([set('a', '1:0'), set('b')]);

    db.upserts = [];
    phone = await openOn(phone, () => save(set('a', '1:0'), set('b', '1:1')));
    expect(pushed()).toEqual(['b']);

    db.upserts = [];
    laptop = await openOn(laptop);
    expect(held(laptop)).toEqual(held(phone));
    expect(pushed()).toEqual([]);
  });

  it('keeps a deletion deleted and the order of the account', async () => {
    const phone = await openOn({}, () => save(set('c'), set('a'), set('b')));
    const laptop = await openOn({});
    await openOn(phone, () => save(set('c'), set('b')));

    expect(held(await openOn(laptop)).map((entry) => entry.id)).toEqual(['c', 'b']);
  });

  it('replaces what the browser held on a sign-in to an account with data', async () => {
    await openOn({}, () => save(set('a')));

    expect(held(await openOn({}, () => save(set('other'))))).toEqual([set('a')]);
    expect(pushed()).toEqual(['a']);
  });

  it('moves the collections of an older row to their own table', async () => {
    oldRow(set('a', '1:0'), set('b'));
    // `b` was edited here since the last sync.
    const phone = await openOn(oldState(set('a', '1:0'), set('b')), () =>
      save(set('a', '1:0'), set('b', '1:1'))
    );

    expect(held(phone)).toEqual([set('a', '1:0'), set('b', '1:1')]);
    expect(pushed().sort()).toEqual(['a', 'b']);
    expect(db.tables.user_data[0].data).not.toHaveProperty('store');
    expect(held(await openOn({}))).toEqual(held(phone));
  });

  it('keeps an edit another old device made before it met the new table', async () => {
    oldRow(set('a'), set('b'));
    await openOn({});
    const laptop = await openOn(oldState(set('a'), set('b')), () =>
      save(set('a', '1:0'), set('b'), set('new'))
    );

    expect(held(laptop)).toEqual([set('a', '1:0'), set('b'), set('new')]);
    expect(held(await openOn({}))).toEqual(held(laptop));
  });
});

describe('the deleted Jōyō kanji', () => {
  const JOYO = ['kanji:grade-1:一', 'kanji-word:一月:いちがつ'];
  const REVIEWS = 'NIHONGOES_FLASHCARD_REVIEWS';
  const schedule = {
    due: 1,
    interval: 0,
    ease: 2.5,
    reps: 0,
    lapses: 0,
    last: 0
  };
  const cardRow = (card_id: string) => ({
    user_id: 'user-1',
    card_id,
    card: schedule,
    updated_at: '2026-01-01T00:00:00.000Z'
  });
  const collectionRow = ({ id, name, cards }: ReturnType<typeof set>) => ({
    user_id: 'user-1',
    collection_id: id,
    collection: {
      name,
      cards
    },
    updated_at: '2026-01-01T00:00:00.000Z'
  });

  it('is deleted from the account, and nothing else is', async () => {
    db.clock = 24;
    db.tables = {
      user_data: [
        {
          user_id: 'user-1',
          version: 1,
          data: {},
          updated_at: ''
        }
      ],
      review_cards: [...JOYO, 'n5:1:私', 'kanji:学'].map(cardRow),
      flashcard_collections: [
        set('mine', 'n5:1:私', ...JOYO),
        set('default-grade-1-lesson-1', ...JOYO)
      ].map(collectionRow)
    };

    // The first opening takes the account's data, the next one sends what is gone here.
    await openOn(await openOn({}));

    const left = Object.fromEntries(
      db.tables.review_cards.map((row) => [row.card_id, row.card !== null])
    );
    expect(left).toEqual({
      [JOYO[0]]: false,
      [JOYO[1]]: false,
      'n5:1:私': true,
      'kanji:学': true
    });
    expect(
      db.tables.flashcard_collections.map((row) => [row.collection_id, row.collection])
    ).toEqual([
      [
        'mine',
        {
          name: 'MINE',
          cards: set('mine', 'n5:1:私').cards
        }
      ],
      ['default-grade-1-lesson-1', null]
    ]);

    // Settled: a third opening sends nothing.
    const laptop = await openOn(await openOn({}));
    db.upserts = [];
    const again = await openOn(laptop);
    expect(db.upserts).toEqual([]);
    expect(Object.keys((JSON.parse(again[REVIEWS]) as { cards: object }).cards).sort()).toEqual([
      'kanji:学',
      'n5:1:私'
    ]);
  });
});

describe('signing out', () => {
  const SETTING = 'NIHONGOES_FLASHCARD_AUTO_SPEAK';
  const RESULTS = 'NIHONGOES_MOCK_TEST_RESULTS';
  const result = {
    '/mock-test/n5/test-1': {
      total: 90,
      max: 180,
      passed: true,
      at: 1
    }
  };

  it('sends what is not saved yet, then removes the account data here only', async () => {
    const sync = await openSite({}, () => save(set('a')));
    save(set('a'), set('b'));
    window.localStorage.setItem(SETTING, 'true');
    window.localStorage.setItem(RESULTS, JSON.stringify(result));

    expect(await sync.signOut()).toBe(true);
    expect(sync.getAccountSyncSnapshot().status).toBe('signed-out');
    expect(held({ ...window.localStorage } as Record<string, string>)).toEqual([]);
    expect(window.localStorage.getItem(SETTING)).toBeNull();
    expect(window.localStorage.getItem(RESULTS)).toBe('{}');

    const again = await openOn({ ...window.localStorage } as Record<string, string>);
    expect(held(again)).toEqual([set('a'), set('b')]);
    expect(again[SETTING]).toBe('true');
    expect(JSON.parse(again[RESULTS])).toEqual(result);
  });

  it('keeps everything and stays signed in when the last sync fails', async () => {
    const sync = await openSite({}, () => save(set('a')));
    save(set('a'), set('b'));
    db.offline = true;

    expect(await sync.signOut()).toBe(false);
    expect(sync.getAccountSyncSnapshot()).toMatchObject({
      status: 'error',
      email: 'a@example.com'
    });
    expect(held({ ...window.localStorage } as Record<string, string>)).toEqual([
      set('a'),
      set('b')
    ]);
  });
});
