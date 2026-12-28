import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { kanjiN4Units } from './index.ts';

describe('kanji N4 units', () => {
  it('goes from unit 21 to unit 50', () => {
    expect(kanjiN4Units.map(({ number }) => number)).toEqual(
      Array.from({ length: 30 }, (_, index) => index + 21)
    );
  });

  it('numbers the new kanji after those of Kanji N5, with no repeats', () => {
    const known = kanjiN5Units.flatMap(({ kanji }) => [...kanji]);
    let next = known.length + 1;

    for (const { id, kanji, firstNumber } of kanjiN4Units) {
      if (firstNumber !== undefined) {
        expect(firstNumber, id).toBe(next);
        next += [...(kanji ?? '')].length;
      }
    }

    const all = [
      ...known,
      ...kanjiN4Units.filter((unit) => unit.firstNumber).flatMap(({ kanji = '' }) => [...kanji])
    ];
    expect(new Set(all).size).toBe(all.length);
    expect(all).toHaveLength(536);
  });

  it('teaches only known kanji where no kanji is numbered', () => {
    const known = kanjiN5Units.map(({ kanji }) => kanji).join('');

    for (const { kanji = '', firstNumber } of kanjiN4Units) {
      if (firstNumber === undefined) {
        expect([...kanji].filter((char) => !known.includes(char))).toEqual([]);
      }
    }
  });
});
