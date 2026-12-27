import { describe, expect, it } from 'vitest';
import { locateTime } from './dialogue-player.ts';

describe('locateTime', () => {
  // Three lines starting at 0, 4 and 10 seconds.
  const starts = [0, 4, 10];

  it('finds the line a moment falls on and how far into it', () => {
    expect(locateTime(starts, 0)).toEqual({
      index: 0,
      offset: 0
    });
    expect(locateTime(starts, 3.5)).toEqual({
      index: 0,
      offset: 3.5
    });
    expect(locateTime(starts, 4)).toEqual({
      index: 1,
      offset: 0
    });
    expect(locateTime(starts, 12)).toEqual({
      index: 2,
      offset: 2
    });
  });

  it('stays on the first line before the start', () => {
    expect(locateTime(starts, -3)).toEqual({
      index: 0,
      offset: 0
    });
  });
});
