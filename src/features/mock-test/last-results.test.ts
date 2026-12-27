import { afterEach, describe, expect, it } from 'vitest';
import type { MockTestScore } from '@/constants/mock-tests/score.ts';
import { onSyncedChange } from '@/utils/sync-events.ts';
import {
  MOCK_TEST_RESULTS_KEY,
  mergeMockResults,
  readMockResults,
  sanitizeMockResults,
  saveMockResult
} from './last-results.ts';

const PATH = '/mock-test/n5/test-1';

function scoreOf(total: number): MockTestScore {
  return {
    total,
    max: 180,
    passed: total >= 80,
    parts: [
      {
        kind: 'listening',
        correct: 1,
        total: 2,
        score: 30,
        max: 60,
        minimum: 19,
        passed: true
      }
    ]
  };
}

afterEach(() => {
  window.localStorage.clear();
});

describe('mock test last results', () => {
  it('keeps only the latest attempt of each test', () => {
    saveMockResult(PATH, scoreOf(60), 1);
    saveMockResult('/mock-test/n5/test-2', scoreOf(100), 2);
    saveMockResult(PATH, scoreOf(120), 3);

    expect(readMockResults()[PATH]).toEqual({
      total: 120,
      max: 180,
      passed: true,
      at: 3
    });
    expect(readMockResults()['/mock-test/n5/test-2'].total).toBe(100);
  });

  it('tells the account sync about a new result', () => {
    const keys: string[] = [];
    const stop = onSyncedChange((key) => keys.push(key));
    saveMockResult(PATH, scoreOf(60));
    stop();
    expect(keys).toEqual([MOCK_TEST_RESULTS_KEY]);
  });

  it('merges per test by the attempt finished last', () => {
    const result = (total: number, at: number) => ({
      total,
      max: 180,
      passed: false,
      at
    });

    expect(
      mergeMockResults(
        {
          a: result(1, 5),
          b: result(1, 1)
        },
        {
          b: result(2, 3),
          c: result(2, 1)
        }
      )
    ).toEqual({
      a: result(1, 5),
      b: result(2, 3),
      c: result(2, 1)
    });
  });

  it('drops malformed entries', () => {
    expect(
      sanitizeMockResults({
        [PATH]: { total: '60' },
        x: null
      })
    ).toEqual({});
    expect(sanitizeMockResults([])).toEqual({});
  });
});
