import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from './index.ts';
import { kanjiN5Strokes } from './strokes.ts';

describe('kanji N5 units', () => {
  it('numbers the kanji of the units one after another, with no repeats', () => {
    let next = 1;

    for (const unit of kanjiN5Units) {
      expect(unit.firstNumber, unit.id).toBe(next);
      next += unit.kanji.length;
    }

    const all = kanjiN5Units.flatMap((unit) => [...unit.kanji]);
    expect(new Set(all).size).toBe(all.length);
  });

  it('has the strokes of every kanji', () => {
    const missing = kanjiN5Units.flatMap((unit) =>
      [...unit.kanji].filter((char) => !kanjiN5Strokes[char])
    );
    expect(missing).toEqual([]);
  });

  it('has the right stroke count for unit 1', () => {
    const counts = [...'日月火水木金土山川田'].map((char) => kanjiN5Strokes[char]?.length);
    expect(counts).toEqual([4, 4, 4, 4, 4, 8, 3, 3, 3, 5]);
  });

  it('has the right stroke count for unit 2', () => {
    const counts = [...'一二三四五六七八九十百千万円'].map((char) => kanjiN5Strokes[char]?.length);
    expect(counts).toEqual([1, 2, 3, 5, 4, 4, 2, 2, 2, 2, 6, 3, 3, 4]);
  });

  it('has the right stroke count for unit 3', () => {
    const counts = [...'学生先会社員医者本中国人'].map((char) => kanjiN5Strokes[char]?.length);
    expect(counts).toEqual([8, 5, 6, 6, 7, 10, 7, 8, 5, 4, 8, 2]);
  });

  it('has the right stroke count for unit 4', () => {
    const counts = [...'今朝昼晩時分半午前後休毎何'].map((char) => kanjiN5Strokes[char]?.length);
    expect(counts).toEqual([4, 12, 9, 12, 10, 4, 5, 4, 9, 9, 6, 6, 7]);
  });

  it.each([
    [5, [6, 7, 10, 11, 5, 6, 14, 13, 7, 6, 11]],
    [6, [10, 6, 3, 3, 13, 5, 8, 5, 7, 11]],
    [7, [3, 3, 4, 5, 3, 4, 6, 5, 6, 11, 9, 12, 8]],
    [8, [7, 12, 5, 5, 5, 7, 3, 4]],
    [9, [10, 14, 14, 7, 13, 12, 10, 10, 4, 12]],
    [10, [9, 10, 5, 10, 10, 9, 8, 8, 8, 14]],
    [11, [9, 4, 12, 10, 10, 11, 11, 10, 11, 7]],
    [12, [8, 9, 5, 4, 8, 2, 5, 7, 8, 7]],
    [13, [8, 13, 5, 6, 4, 8, 12, 11, 9, 12, 6]],
    [14, [9, 7, 4, 6, 16, 6, 6, 6, 13, 5, 8]],
    [15, [8, 6, 9, 5, 8, 8, 10, 11, 3, 5, 7, 18]],
    [16, [10, 9, 13, 11, 7, 8, 11, 6, 13, 6, 4]],
    [17, [7, 16, 14, 7, 7, 9, 8, 12, 9, 13, 9]],
    [18, [9, 10, 9, 5, 12, 11, 9, 10, 10, 7, 12, 9]],
    [19, [10, 4, 11, 5, 7, 12, 8, 8, 9, 9]],
    [20, [11, 9, 9, 11, 12, 11, 14, 13, 8, 4, 6]]
  ])('has the right stroke count for unit %i', (number, counts) => {
    const { kanji } = kanjiN5Units[number - 1];
    expect([...kanji].map((char) => kanjiN5Strokes[char]?.length)).toEqual(counts);
  });
});
