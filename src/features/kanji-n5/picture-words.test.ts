import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { wordSpeech } from './picture-readings.ts';

/** The fields of a picture that hold a word of a drawing; boards, notices, prices and coins stay bare. */
const WORD_FIELDS = new Set(['word', 'ja', 'job', 'country']);
const KANJI = /\p{Script=Han}/gu;

/** Every Japanese text of a picture, however deep it sits. */
function pictureWords(value: unknown, field = ''): string[] {
  if (typeof value === 'string') {
    return WORD_FIELDS.has(field) ? [value] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => pictureWords(item, field));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => pictureWords(item, key));
  }
  return [];
}

/** Parts that imitate real use, whose words stay bare: the signs of a shop, the curtains of a bath. */
const AS_IN_LIFE: Record<number, string> = {
  7: 'signs',
  8: 'curtains'
};

async function pictureOf(number: number): Promise<unknown> {
  const content = await import(`./unit-${number}/content.ts`);
  const { picture, people, labels } = content[`getUnit${number}Content`]('vi');

  if (!picture) {
    return {
      people,
      landscape: labels.landscapeWords
    };
  }

  return Object.fromEntries(
    Object.entries(picture).filter(([part]) => part !== AS_IN_LIFE[number])
  );
}

describe('the words in the opening pictures', () => {
  it.each(kanjiN5Units.map(({ number }) => number))(
    'has furigana in Unit %i on every kanji but those of earlier units',
    async (number) => {
      const known = kanjiN5Units
        .slice(0, number - 1)
        .map(({ kanji }) => kanji)
        .join('');
      const isNew = (char: string) => !known.includes(char);
      const words = pictureWords(await pictureOf(number));

      // Unit 2 opens with prices, a notice and coins only.
      expect(words.length > 0).toBe(number !== 2);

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
