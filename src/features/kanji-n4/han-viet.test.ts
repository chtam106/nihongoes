import { describe, expect, it } from 'vitest';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { wordHanViet } from '@/features/kanji-n5/han-viet.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';

/** Every word card of the content, wherever it is. */
function collect(value: unknown, words: Set<string>) {
  if (typeof value !== 'object' || value === null) {
    return;
  }

  const { word, meaning } = value as Record<string, unknown>;

  if (typeof word === 'string' && typeof meaning === 'string') {
    words.add(rubyPlain(word));
  }

  Object.values(value).forEach((item) => collect(item, words));
}

describe('Hán-Việt of the words of Kanji N4', () => {
  it('names every kanji of every word written in kanji only', async () => {
    const words = new Set<string>();

    for (const { number } of kanjiN4Units) {
      const content = await import(`./unit-${number}/content.ts`);
      collect(content[`getUnit${number}Content`]('vi'), words);
    }

    const missing = [...words]
      .filter((word) => /^[\u3400-\u9fff々]{2,}$/.test(word))
      // A person's name has none.
      .filter((word) => !word.endsWith('様') && !wordHanViet(word));

    expect(missing).toEqual([]);
  });
});
