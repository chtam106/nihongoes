'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { storageKey } from '@/constants/site.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/constants/supabase.ts';
import { sanitizeFlashcardStore, type FlashcardStore } from '@/constants/flashcards/collections.ts';
import { newerCard, type ReviewCard } from '@/constants/flashcards/srs.ts';
import {
  fingerprint,
  mergeAccountData,
  parseAccountData,
  parseRemoteCard,
  planSync,
  readLocalAccountData,
  readLocalCards,
  reconcileCards,
  writeLocalAccountData,
  type AccountData,
  type ParsedAccountData,
  type RemoteCard
} from '@/features/account-sync/account-data.ts';
import { onSyncedChange } from '@/utils/sync-events.ts';

/**
 * Account sync (Supabase): while signed in, this browser's flashcard
 * collections and synced settings are kept in one row of `user_data`, and
 * each review card in its own row of `review_cards`. Opening a page checks
 * the account version (a few bytes) and downloads the row only when another
 * device changed it, plus the cards changed since the last sync; a change
 * here is sent a few seconds later, the changed cards only. Nothing is loaded
 * for a learner who never signed in.
 */

const SUPABASE_KEY = SUPABASE_PUBLISHABLE_KEY;
const TABLE = 'user_data';
const CARD_TABLE = 'review_cards';
/** Rows per request (the Supabase API returns at most 1000). */
const CARD_PAGE = 1000;
const CARD_PUSH_CHUNK = 500;
/** Cards are fetched from a little before the last one seen, so a write that committed late is not missed. */
const CARD_OVERLAP_MS = 5 * 60_000;
const PUSH_DELAY_MS = 4000;
const RECHECK_MS = 60_000;
const MAX_ATTEMPTS = 3;

/**
 * Per browser: which account it last matched, at which version, the
 * fingerprint of the row data it then held (`blob`; a different one now means
 * a change here), and the newest card change it has seen (`cardsAt`).
 * `dirty` is the change flag of states written before `blob`.
 */
const SYNC_STATE_KEY = storageKey('ACCOUNT_SYNC');
/** Per browser: the collections the account held at the last sync, the base of a merge. */
const SYNC_BASE_KEY = storageKey('ACCOUNT_SYNC_BASE');
/** Per browser: the fingerprint of each review card the account holds, as of the last sync. */
const SYNC_CARDS_KEY = storageKey('ACCOUNT_SYNC_CARDS');

type SyncState = {
  userId: string;
  version: number;
  blob: string | null;
  dirty: boolean;
  cardsAt: string | null;
  at: number;
};

export type AccountSyncStatus =
  | 'unconfigured'
  | 'loading'
  | 'signed-out'
  | 'signing-in'
  | 'idle'
  | 'syncing'
  | 'error';

export type AccountSyncSnapshot = {
  status: AccountSyncStatus;
  email: string | null;
  /** The Google profile picture, when the account has one. */
  avatar: string | null;
};

let snapshot: AccountSyncSnapshot = {
  status: SUPABASE_URL && SUPABASE_KEY ? 'loading' : 'unconfigured',
  email: null,
  avatar: null
};
const listeners = new Set<() => void>();

function setSnapshot(next: Partial<AccountSyncSnapshot>) {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((listener) => listener());
}

export function subscribeAccountSync(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function getAccountSyncSnapshot() {
  return snapshot;
}

const SERVER_SNAPSHOT: AccountSyncSnapshot = {
  status: 'loading',
  email: null,
  avatar: null
};

export function getServerAccountSyncSnapshot() {
  return SERVER_SNAPSHOT;
}

function readSyncState(): SyncState | null {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SYNC_STATE_KEY) ?? 'null');

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    const record = parsed as Record<string, unknown>;

    return typeof record.userId === 'string' && typeof record.version === 'number'
      ? {
          userId: record.userId,
          version: record.version,
          blob: typeof record.blob === 'string' ? record.blob : null,
          dirty: record.dirty === true,
          cardsAt: typeof record.cardsAt === 'string' ? record.cardsAt : null,
          at: typeof record.at === 'number' ? record.at : 0
        }
      : null;
  } catch {
    return null;
  }
}

function writeSyncState(state: SyncState | null) {
  try {
    if (state) {
      window.localStorage.setItem(SYNC_STATE_KEY, JSON.stringify(state));
    } else {
      window.localStorage.removeItem(SYNC_STATE_KEY);
    }
  } catch {
    // Best effort: the next sync starts over from the account.
  }
}

type KnownCards = { userId: string; known: Record<string, string> };

function readKnownCards(id: string): Record<string, string> | null {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SYNC_CARDS_KEY) ?? 'null');

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    const record = parsed as Partial<KnownCards>;

    if (record.userId !== id || !record.known || typeof record.known !== 'object') {
      return null;
    }

    return Object.fromEntries(
      Object.entries(record.known).filter(([, value]) => typeof value === 'string')
    );
  } catch {
    return null;
  }
}

function writeKnownCards(value: KnownCards | null) {
  try {
    if (value) {
      window.localStorage.setItem(SYNC_CARDS_KEY, JSON.stringify(value));
    } else {
      window.localStorage.removeItem(SYNC_CARDS_KEY);
    }
  } catch {
    // Best effort: the next sync compares every card with the account again.
  }
}

function readSyncBase(id: string): FlashcardStore | null {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SYNC_BASE_KEY) ?? 'null');

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    const record = parsed as { userId?: unknown; store?: unknown };

    return record.userId === id ? sanitizeFlashcardStore(record.store) : null;
  } catch {
    return null;
  }
}

function writeSyncBase(value: { userId: string; store: FlashcardStore } | null) {
  try {
    if (value) {
      window.localStorage.setItem(SYNC_BASE_KEY, JSON.stringify(value));
    } else {
      window.localStorage.removeItem(SYNC_BASE_KEY);
    }
  } catch {
    // Best effort: the next merge joins the collections instead.
  }
}

/** Supabase keeps its session under `sb-<project ref>-auth-token`. */
function hasStoredSession() {
  try {
    const ref = new URL(SUPABASE_URL).hostname.split('.')[0];

    return window.localStorage.getItem(`sb-${ref}-auth-token`) != null;
  } catch {
    return false;
  }
}

let clientPromise: Promise<SupabaseClient> | null = null;

function loadClient() {
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { flowType: 'pkce', persistSession: true, detectSessionInUrl: true }
    })
  );

  return clientPromise;
}

/** Bumped on every local change, so a sync can tell whether one happened while it ran. */
let changeSeq = 0;
let userId: string | null = null;
let running: Promise<void> | null = null;
let rerun = false;
let pushTimer: ReturnType<typeof setTimeout> | null = null;
let lastCheck = 0;

function markDirty() {
  changeSeq += 1;

  if (!userId) {
    return;
  }

  if (pushTimer) {
    clearTimeout(pushTimer);
  }

  pushTimer = setTimeout(() => {
    pushTimer = null;
    void syncNow();
  }, PUSH_DELAY_MS);
}

async function readRemoteVersion(client: SupabaseClient, id: string): Promise<number | null> {
  const { data, error } = await client
    .from(TABLE)
    .select('version')
    .eq('user_id', id)
    .maybeSingle<{ version: number }>();

  if (error) {
    throw error;
  }

  return data?.version ?? null;
}

async function readRemoteData(client: SupabaseClient, id: string) {
  const { data, error } = await client
    .from(TABLE)
    .select('data, version')
    .eq('user_id', id)
    .maybeSingle<{ data: unknown; version: number }>();

  if (error) {
    throw error;
  }

  return data ? { data: parseAccountData(data.data), version: data.version } : null;
}

function laterOf(left: string | null, right: string | null) {
  if (!left || !right) {
    return left ?? right;
  }

  return Date.parse(right) > Date.parse(left) ? right : left;
}

/** The account's review cards changed after `since` (all of them when null), and the newest change seen. */
async function readRemoteCards(client: SupabaseClient, id: string, since: string | null) {
  const cards: RemoteCard[] = [];
  let newest: string | null = null;
  const after = since ? new Date(Date.parse(since) - CARD_OVERLAP_MS).toISOString() : null;

  for (let from = 0; ; from += CARD_PAGE) {
    let query = client.from(CARD_TABLE).select('card_id, card, updated_at').eq('user_id', id);

    if (after) {
      query = query.gt('updated_at', after);
    }

    const { data, error } = await query
      .order('updated_at')
      .order('card_id')
      .range(from, from + CARD_PAGE - 1)
      .returns<{ card_id: string; card: unknown; updated_at: string }[]>();

    if (error) {
      throw error;
    }

    for (const row of data) {
      const card = parseRemoteCard(row);

      if (card) {
        cards.push(card);
      }

      newest = laterOf(newest, row.updated_at);
    }

    if (data.length < CARD_PAGE) {
      return { cards, newest };
    }
  }
}

/** Sends the changed cards (null: off the list); returns the newest change time the server gave them. */
async function writeRemoteCards(client: SupabaseClient, id: string, cards: RemoteCard[]) {
  let newest: string | null = null;

  for (let from = 0; from < cards.length; from += CARD_PUSH_CHUNK) {
    const rows = cards
      .slice(from, from + CARD_PUSH_CHUNK)
      .map((entry) => ({ user_id: id, card_id: entry.id, card: entry.card }));
    const { data, error } = await client
      .from(CARD_TABLE)
      .upsert(rows, { onConflict: 'user_id,card_id' })
      .select('updated_at')
      .returns<{ updated_at: string }[]>();

    if (error) {
      throw error;
    }

    for (const row of data) {
      newest = laterOf(newest, row.updated_at);
    }
  }

  return newest;
}

/** The row data without the cards an older row still holds. */
function rowData({ store, settings, reviewMeta }: ParsedAccountData): AccountData {
  return { store, settings, reviewMeta };
}

/** Per card, the copy reviewed most recently. */
function joinCards(left: Record<string, ReviewCard>, right: Record<string, ReviewCard>) {
  const cards = { ...right };

  for (const [id, card] of Object.entries(left)) {
    const other = cards[id];
    cards[id] = other ? newerCard(card, other) : card;
  }

  return cards;
}

/** Writes the row only if it is still at `from` (null: no row yet). False when another device got there first. */
async function writeRemote(
  client: SupabaseClient,
  id: string,
  data: AccountData,
  from: number | null
): Promise<number | null> {
  if (from == null) {
    const { error } = await client.from(TABLE).insert({ user_id: id, data, version: 1 });

    if (error?.code === '23505') {
      return null;
    }

    if (error) {
      throw error;
    }

    return 1;
  }

  const { data: rows, error } = await client
    .from(TABLE)
    .update({ data, version: from + 1, updated_at: new Date().toISOString() })
    .eq('user_id', id)
    .eq('version', from)
    .select('version');

  if (error) {
    throw error;
  }

  return rows.length > 0 ? from + 1 : null;
}

async function syncOnce(client: SupabaseClient, id: string): Promise<boolean> {
  const startSeq = changeSeq;
  const state = readSyncState();
  const same = state?.userId === id ? state : null;
  const localData = readLocalAccountData();
  const dirty =
    same == null || (same.blob == null ? same.dirty : same.blob !== fingerprint(localData));
  const remoteVersion = await readRemoteVersion(client, id);
  const plan = planSync(same?.version ?? null, remoteVersion, dirty);
  let remote = plan === 'pull' || plan === 'merge' ? await readRemoteData(client, id) : null;

  if ((plan === 'pull' || plan === 'merge') && (!remote || remote.version !== remoteVersion)) {
    return false;
  }

  // Review cards: only those changed since the last sync, or all of them the
  // first time this browser syncs cards with this account.
  const known = same?.cardsAt ? readKnownCards(id) : null;
  const fetched = await readRemoteCards(client, id, known ? (same?.cardsAt ?? null) : null);
  let localCards = readLocalCards();
  let pushAll = false;

  // A sign-in to an account that has data: the account replaces this browser's cards.
  if (!known && same == null && remoteVersion != null) {
    localCards = {};
  }

  // An account row from before `review_cards` holds its cards itself: move them over.
  if (!known && fetched.cards.length === 0 && remoteVersion != null) {
    remote ??= await readRemoteData(client, id);
    const legacy = remote?.data.legacyCards;

    if (legacy) {
      localCards = joinCards(localCards, legacy);
      pushAll = true;
    }
  }

  const cardSync = reconcileCards(localCards, known ?? {}, fetched.cards);
  const pushCards = pushAll
    ? Object.entries(cardSync.cards).map(([cardId, card]) => ({ id: cardId, card }))
    : cardSync.push;

  let next: AccountData = localData;

  if (plan === 'pull' && remote) {
    next = rowData(remote.data);
  } else if (plan === 'merge' && remote) {
    next = mergeAccountData(localData, rowData(remote.data), readSyncBase(id));
  }

  // A change made while the account was being read: start over so it is not lost.
  if (changeSeq !== startSeq) {
    return false;
  }

  writeLocalAccountData(next, cardSync.cards);
  const blob = fingerprint(readLocalAccountData());

  const pushedAt = await writeRemoteCards(client, id, pushCards);
  const knownNext = { ...cardSync.known };

  for (const entry of pushCards) {
    if (entry.card) {
      knownNext[entry.id] = fingerprint(entry.card);
    } else {
      delete knownNext[entry.id];
    }
  }

  writeKnownCards({ userId: id, known: knownNext });
  const cardsAt =
    laterOf(laterOf(same?.cardsAt ?? null, fetched.newest), pushedAt) ?? new Date(0).toISOString();

  // The row is written when this browser changed it, or to drop the cards an older row still holds.
  const writeRow = plan === 'push' || plan === 'merge' || remote?.data.legacyCards != null;
  const version = writeRow ? await writeRemote(client, id, next, remoteVersion) : remoteVersion;

  if (version == null) {
    // The row moved on meanwhile: the cards are sent; keep what is known of them and try again.
    writeSyncState(same ? { ...same, cardsAt, at: Date.now() } : null);
    return false;
  }

  writeSyncState({ userId: id, version, blob, dirty: false, cardsAt, at: Date.now() });
  writeSyncBase({ userId: id, store: next.store });

  return changeSeq === startSeq;
}

/** One tab syncs at a time: the others wait, then start from what it left. */
const SYNC_LOCK = 'nihongoes-account-sync';

/** Runs `task` while holding the sync lock (Web Locks), or straight away where the browser has none. */
function withSyncLock(task: () => Promise<void>): Promise<void> {
  if (typeof navigator === 'undefined' || !('locks' in navigator)) {
    return task();
  }

  return navigator.locks.request(SYNC_LOCK, task);
}

/** Brings this browser and the account level. Calls made while one runs fold into one more run. */
export function syncNow(): Promise<void> {
  if (running) {
    rerun = true;

    return running;
  }

  const id = userId;

  if (!id) {
    return Promise.resolve();
  }

  running = (async () => {
    setSnapshot({ status: 'syncing' });
    lastCheck = Date.now();

    try {
      const client = await loadClient();

      await withSyncLock(async () => {
        let attempts = 0;
        let done = false;

        while (!done && attempts < MAX_ATTEMPTS && userId === id) {
          attempts += 1;
          done = await syncOnce(client, id);
        }
      });

      if (userId === id) {
        setSnapshot({ status: 'idle' });
      }
    } catch {
      if (userId === id) {
        setSnapshot({ status: 'error' });
      }
    } finally {
      running = null;
    }

    if (rerun) {
      rerun = false;
      await syncNow();
    }
  })();

  return running;
}

let started = false;

/** Mounted once per page load (AppLayout). Loads Supabase only for a signed-in browser or an OAuth return. */
export function startAccountSync() {
  if (started || snapshot.status === 'unconfigured') {
    return;
  }

  started = true;
  onSyncedChange(markDirty);

  const returning = new URLSearchParams(window.location.search).has('code');

  if (!hasStoredSession() && !returning) {
    setSnapshot({ status: 'signed-out' });
    return;
  }

  void connect();
}

let connected = false;

async function connect() {
  if (connected) {
    return;
  }

  connected = true;

  try {
    const client = await loadClient();

    client.auth.onAuthStateChange((event, session) => {
      const user = session?.user;

      if (!user) {
        userId = null;
        setSnapshot({ status: 'signed-out', email: null, avatar: null });
        return;
      }

      const changed = user.id !== userId;
      userId = user.id;
      const picture: unknown = user.user_metadata.avatar_url;
      setSnapshot({
        email: user.email ?? null,
        avatar: typeof picture === 'string' && picture ? picture : null
      });

      if (changed || event === 'SIGNED_IN') {
        // Outside the auth callback: supabase-js must not be awaited inside it.
        setTimeout(() => void syncNow(), 0);
      }
    });

    const { data } = await client.auth.getSession();

    if (!data.session) {
      setSnapshot({ status: 'signed-out', email: null, avatar: null });
    }

    if (new URLSearchParams(window.location.search).has('code')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('code');
      window.history.replaceState(window.history.state, '', url.toString());
    }

    window.addEventListener('visibilitychange', () => {
      if (!userId) {
        return;
      }

      if (document.visibilityState === 'hidden' && pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        void syncNow();
      } else if (document.visibilityState === 'visible' && Date.now() - lastCheck > RECHECK_MS) {
        void syncNow();
      }
    });
  } catch {
    connected = false;
    setSnapshot({ status: 'error' });
  }
}

/** Google sign-in through Supabase; the browser comes back to this page with `?code=`. */
export async function signInWithGoogle() {
  setSnapshot({ status: 'signing-in' });

  try {
    const client = await loadClient();
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo }
    });

    if (error) {
      throw error;
    }
  } catch {
    setSnapshot({ status: 'error' });
  }
}

/** Signs out on this browser. The data stays here and on the account. */
export async function signOut() {
  const client = await loadClient();
  userId = null;
  writeSyncState(null);
  writeKnownCards(null);
  writeSyncBase(null);
  await client.auth.signOut({ scope: 'local' });
  setSnapshot({ status: 'signed-out', email: null, avatar: null });
}
