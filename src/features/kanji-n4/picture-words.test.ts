import { describe, expect, it } from 'vitest';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { wordSpeech } from '@/features/kanji-n5/picture-readings.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';

const KANJI = /\p{Script=Han}/gu;

/** The words of the drawings: every `word` of a picture. Signs and speech bubbles have other names. */
function pictureWords(value: unknown, field = ''): string[] {
  if (typeof value === 'string') {
    return field === 'word' ? [value] : [];
  }

  return value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, item]) => pictureWords(item, key))
    : [];
}

describe('the words in the opening pictures of Kanji N4', () => {
  it.each(kanjiN4Units.map(({ number }) => number))(
    'has furigana in Unit %i on every kanji but those of earlier units',
    async (number) => {
      const known = [
        ...kanjiN5Units.map(({ kanji }) => kanji),
        ...kanjiN4Units
          .filter((unit) => unit.number < number && unit.firstNumber !== undefined)
          .map(({ kanji = '' }) => kanji)
      ].join('');
      const isNew = (char: string) => !known.includes(char);
      const content = await import(`./unit-${number}/content.ts`);
      const words = pictureWords(content[`getUnit${number}Content`]('vi').picture);

      expect(words.length).toBeGreaterThan(0);

      for (const word of words) {
        const bare = word.replace(/\{[^}]*\}/g, '').match(KANJI) ?? [];
        const marked = [...word.matchAll(/\{([^|]*)\|/g)].map(([, base]) => base);

        expect(bare.filter(isNew), rubyPlain(word)).toEqual([]);
        expect(
          marked.filter((base) => ![...base].some(isNew)),
          rubyPlain(word)
        ).toEqual([]);
        expect(wordSpeech(word), rubyPlain(word)).not.toMatch(/\p{Script=Han}/u);
      }
    }
  );
});
