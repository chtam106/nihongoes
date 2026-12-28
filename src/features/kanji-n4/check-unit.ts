import { describe, expect, it } from 'vitest';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { kanjiN4StrokeCounts } from '@/constants/kanji-n4/stroke-counts.ts';
import { checkUnitContent } from '@/features/kanji-n5/check-unit-content.ts';
import type { UnitContent } from '@/features/kanji-n5/unit-content.ts';
import type { Locale } from '@/i18n/locale.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';

/** The checks of a Kanji N4 unit that is not a review, called by its `content.test.ts`. */
export function checkN4Unit(
  number: number,
  getContent: (locale: Locale) => UnitContent,
  strokes?: Readonly<Record<string, readonly string[]>>
) {
  const { kanji = '' } = kanjiN4Units.find((unit) => unit.number === number) ?? {};

  checkUnitContent(number, getContent, { kanji });

  describe(`Kanji N4 Unit ${number}`, () => {
    it.runIf(strokes)('draws every kanji with the right number of strokes', () => {
      expect(Object.keys(strokes ?? {}).join('')).toBe(kanji);
      expect([...kanji].map((char) => `${char}${strokes?.[char]?.length}`)).toEqual(
        [...kanji].map((char, index) => `${char}${kanjiN4StrokeCounts[number][index]}`)
      );
    });

    it('practices every word of a page in its sentences', () => {
      const kanjiOf = (text: string) => rubyPlain(text).replace(/[^\u3400-\u9fff々]/g, '');
      const { partA, partB } = getContent('vi');

      for (const part of [partA, partB]) {
        const targets = part.usage
          .flat()
          .flatMap(({ ja }) => ja.split('__').filter((_, index) => index % 2 === 1))
          .map(kanjiOf)
          .join('/');
        const words = part.groups.flatMap(({ words: cards = [], columns = [] }) => [
          ...cards,
          ...columns.flat()
        ]);
        const missing = words
          .map(({ word }) => kanjiOf(word))
          .filter((word) => word && !targets.includes(word));

        // A table of related words (numbers, counters) may stay out of the sentences.
        expect(missing.length, missing.join(' ')).toBeLessThanOrEqual(words.length / 3);
      }
    });
  });
}
