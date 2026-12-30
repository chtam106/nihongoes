import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { subscribeDayChange } from './day-change.ts';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 31, 23, 58));
});

afterEach(() => vi.useRealTimers());

it('tells at every midnight, and when the reader comes back, until it is stopped', () => {
  const onChange = vi.fn();
  const stop = subscribeDayChange(onChange);

  vi.advanceTimersByTime(60_000);
  expect(onChange).not.toHaveBeenCalled();
  vi.advanceTimersByTime(65_000);
  expect(onChange).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(24 * 60 * 60 * 1000);
  expect(onChange).toHaveBeenCalledTimes(2);

  window.dispatchEvent(new Event('focus'));
  expect(onChange).toHaveBeenCalledTimes(3);

  stop();
  window.dispatchEvent(new Event('focus'));
  vi.advanceTimersByTime(48 * 60 * 60 * 1000);
  expect(onChange).toHaveBeenCalledTimes(3);
});
