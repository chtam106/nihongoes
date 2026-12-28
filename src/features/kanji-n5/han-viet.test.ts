import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { shownHanViet, wordHanViet } from './han-viet.ts';

type Found = {
  words: Set<string>;
  /** Hán-Việt of a kanji as its unit gives it. */
  names: Map<string, string[]>;
};

/** Every word card and every kanji of the content, wherever it is. */
function collect(value: unknown, found: Found) {
  if (typeof value !== 'object' || value === null) {
    return;
  }

  const { word, meaning, char, hanViet } = value as Record<string, unknown>;

  if (typeof word === 'string' && typeof meaning === 'string') {
    found.words.add(rubyPlain(word));
  }

  if (typeof char === 'string' && typeof hanViet === 'string') {
    found.names.set(char, hanViet.toLowerCase().split(', '));
  }

  Object.values(value).forEach((item) => collect(item, found));
}

describe('Hán-Việt of the words of Kanji N5', async () => {
  const found: Found = {
    words: new Set(),
    names: new Map()
  };

  for (const { number } of kanjiN5Units) {
    const content = await import(`./unit-${number}/content.ts`);
    collect(content[`getUnit${number}Content`]('vi'), found);
  }

  const words = [...found.words].filter((word) => /^[\u3400-\u9fff々]{2,}$/.test(word));

  it('names every kanji of every word written in kanji only', () => {
    expect(words.length).toBeGreaterThan(200);

    for (const word of words) {
      expect(wordHanViet(word)?.split(' '), word).toHaveLength(word.length);
    }
  });

  it('agrees with the names the units give their kanji', () => {
    for (const word of words) {
      wordHanViet(word)
        ?.split(' ')
        .forEach((name, index) => {
          expect(found.names.get(word[index]) ?? [name], word).toContain(name);
        });
    }
  });

  it.each(['行きます', '人', 'お金', 'パン屋'])('has none for %s', (word) => {
    expect(wordHanViet(word)).toBeUndefined();
  });

  it.each([
    ['銀行', 'ngân hàng', undefined],
    ['大使館', 'đại sứ quán', undefined],
    ['銀行員', 'nhân viên ngân hàng', 'ngân hàng viên'],
    ['学生', 'sinh viên, học sinh', undefined],
    ['会社', 'công ty', 'hội xã']
  ])('shows %s only when it adds something', (word, meaning, shown) => {
    expect(shownHanViet(word, meaning)).toBe(shown);
  });

  it('repeats the kanji before 々', () => {
    expect(wordHanViet('{時|とき}{々|どき}')).toBe('thời thời');
  });
});
