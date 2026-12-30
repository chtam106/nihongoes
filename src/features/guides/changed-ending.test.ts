import { describe, expect, it } from 'vitest';
import { splitChangedEnding } from './changed-ending.ts';

describe('splitChangedEnding', () => {
  it('keeps the part shared with the base form', () => {
    expect(splitChangedEnding('{書|か}かない', '{書|か}きます')).toEqual(['{書|か}', 'かない']);
    expect(splitChangedEnding('{食|た}べられる', '{食|た}べます')).toEqual(['{食|た}べ', 'られる']);
  });

  it('marks the whole form when nothing is shared', () => {
    expect(splitChangedEnding('できる', 'します')).toEqual(['', 'できる']);
  });

  it('counts a kanji read another way as changed', () => {
    expect(splitChangedEnding('{来|こ}ない', '{来|き}ます')).toEqual(['', '{来|こ}ない']);
  });

  it('marks nothing in the base form itself', () => {
    expect(splitChangedEnding('{書|か}きます', '{書|か}きます')).toEqual(['{書|か}きます', '']);
  });
});
