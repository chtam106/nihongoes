'use client';

import { useEffect } from 'react';
import { startAccountSync } from '@/features/account-sync/account-sync.ts';

/** Starts the account sync once per page load (mounted in AppLayout). Renders nothing. */
export function AccountSyncRunner() {
  useEffect(() => {
    startAccountSync();
  }, []);

  return null;
}
