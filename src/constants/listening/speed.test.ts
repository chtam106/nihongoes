import { describe, expect, it } from 'vitest';
import { formatListeningSpeed, nextListeningSpeed } from './speed.ts';

describe('listening speed', () => {
  it('steps through the speeds and starts over after the fastest', () => {
    expect(nextListeningSpeed(0.75)).toBe(1);
    expect(nextListeningSpeed(1)).toBe(1.25);
    expect(nextListeningSpeed(1.25)).toBe(0.75);
  });

  it('writes a speed as 0.75x', () => {
    expect(formatListeningSpeed(0.75)).toBe('0.75x');
    expect(formatListeningSpeed(1)).toBe('1x');
  });
});
