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
});
