import { describe, expect, it } from 'vitest';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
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
    'has furigana in Unit %i on every kanji',
    async (number) => {
      const content = await import(`./unit-${number}/content.ts`);
      const words = pictureWords(content[`getUnit${number}Content`]('vi').picture);

      expect(words.length).toBeGreaterThan(0);

      for (const word of words) {
        expect(word.replace(/\{[^}]*\}/g, '').match(KANJI) ?? [], rubyPlain(word)).toEqual([]);
        expect(wordSpeech(word), rubyPlain(word)).not.toMatch(/\p{Script=Han}/u);
      }
    }
  );
});
