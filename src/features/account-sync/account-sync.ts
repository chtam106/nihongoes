'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { storageKey } from '@/constants/site.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/constants/supabase.ts';
import {
  mergeAccountData,
  parseAccountData,
  planSync,
  readLocalAccountData,
  writeLocalAccountData,
  type AccountData
} from '@/features/account-sync/account-data.ts';
import { onSyncedChange } from '@/utils/sync-events.ts';

/**
 * Account sync (Supabase): while signed in, this browser's flashcard
 * collections, review list and synced settings are kept in one row of
 * `user_data`. Opening a page checks the account version (a few bytes) and
 * downloads the data only when another device changed it; a change here is
 * sent a few seconds later. Nothing is loaded for a learner who never signed in.
 */

const SUPABASE_KEY = SUPABASE_PUBLISHABLE_KEY;
const TABLE = 'user_data';
const PUSH_DELAY_MS = 4000;
const RECHECK_MS = 60_000;
const MAX_ATTEMPTS = 3;

/** Per browser: which account it last matched, at which version, and whether it changed since. */
const SYNC_STATE_KEY = storageKey('ACCOUNT_SYNC');

type SyncState = { userId: string; version: number; dirty: boolean; at: number };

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
          dirty: record.dirty === true,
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
    // Best effort: the next sync merges instead.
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
  const state = readSyncState();

  if (state && !state.dirty) {
    writeSyncState({ ...state, dirty: true });
  }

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
  const synced = state?.userId === id ? state.version : null;
  const dirty = synced == null || state?.dirty === true;
  const remoteVersion = await readRemoteVersion(client, id);
  const plan = planSync(synced, remoteVersion, dirty);

  if (plan === 'nothing') {
    return true;
  }

  let next: AccountData;

  if (plan === 'push') {
    next = readLocalAccountData();
  } else {
    const remote = await readRemoteData(client, id);

    if (!remote || remote.version !== remoteVersion) {
      return false;
    }

    next = plan === 'pull' ? remote.data : mergeAccountData(readLocalAccountData(), remote.data);
  }

  // A change made while the account was being read: start over so it is not lost.
  if (changeSeq !== startSeq) {
    return false;
  }

  if (plan !== 'push') {
    writeLocalAccountData(next);
  }

  const version =
    plan === 'pull' ? remoteVersion : await writeRemote(client, id, next, remoteVersion);

  if (version == null) {
    return false;
  }

  writeSyncState({ userId: id, version, dirty: changeSeq !== startSeq, at: Date.now() });

  return changeSeq === startSeq;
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
      let attempts = 0;
      let done = false;

      while (!done && attempts < MAX_ATTEMPTS && userId === id) {
        attempts += 1;
        done = await syncOnce(client, id);
      }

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
  await client.auth.signOut({ scope: 'local' });
  setSnapshot({ status: 'signed-out', email: null, avatar: null });
}
