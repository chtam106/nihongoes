import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useCurrentYear } from './use-current-year.ts';

function Year() {
  return <>{useCurrentYear()}</>;
}

describe('useCurrentYear', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('is the year of the reader', () => {
    vi.useFakeTimers({ now: new Date(2027, 0, 1) });

    expect(renderHook(() => useCurrentYear()).result.current).toBe(2027);
  });

  it('is a fixed year in the server HTML, whenever it is built', () => {
    vi.useFakeTimers({ now: new Date(2030, 0, 1) });

    expect(renderToString(<Year />)).toBe('2026');
  });
});
