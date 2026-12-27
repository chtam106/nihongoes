'use client';

import type { MockTestScore } from '@/constants/mock-tests/score.ts';
import { storageKey } from '@/constants/site.ts';
import {
  readPersistedValue,
  updatePersistedValue,
  usePersistentState
} from '@/utils/use-persistent-state.ts';

/** Synced with the account, in its own field of the row (`AccountData.mockResults`). */
export const MOCK_TEST_RESULTS_KEY = storageKey('MOCK_TEST_RESULTS');

/** The total of the last finished attempt at one test (not its answers). */
export type MockLastResult = {
  total: number;
  max: number;
  passed: boolean;
  /** `Date.now()` when the test was finished. */
  at: number;
};

/** By the test's path (`/mock-test/n5/test-1`). */
export type MockLastResults = Record<string, MockLastResult>;

export const NO_RESULTS: MockLastResults = {};

function isScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function sanitizeMockResults(value: unknown): MockLastResults {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return NO_RESULTS;
  }

  const results: MockLastResults = {};

  for (const [path, entry] of Object.entries(value)) {
    if (typeof entry !== 'object' || entry === null) {
      continue;
    }

    const { total, max, passed, at } = entry as Record<string, unknown>;

    if (isScore(total) && isScore(max) && typeof passed === 'boolean' && isScore(at)) {
      results[path] = {
        total,
        max,
        passed,
        at
      };
    }
  }

  return results;
}

export function readMockResults(): MockLastResults {
  return readPersistedValue(MOCK_TEST_RESULTS_KEY, NO_RESULTS, sanitizeMockResults);
}

/** Per test, the attempt finished last. */
export function mergeMockResults(local: MockLastResults, remote: MockLastResults): MockLastResults {
  const merged: MockLastResults = { ...remote };

  for (const [path, mine] of Object.entries(local)) {
    if (!merged[path] || mine.at > merged[path].at) {
      merged[path] = mine;
    }
  }

  return merged;
}

/** Keeps a finished test's total, in place of the attempt before it. */
export function saveMockResult(path: string, score: MockTestScore, at = Date.now()) {
  updatePersistedValue(MOCK_TEST_RESULTS_KEY, NO_RESULTS, sanitizeMockResults, (previous) => ({
    ...previous,
    [path]: {
      total: score.total,
      max: score.max,
      passed: score.passed,
      at
    }
  }));
}

export function useMockLastResult(path: string): MockLastResult | undefined {
  const [results] = usePersistentState(MOCK_TEST_RESULTS_KEY, NO_RESULTS, sanitizeMockResults);

  return results[path];
}
