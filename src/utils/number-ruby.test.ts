import { describe, expect, it } from 'vitest';
import { shownRuby } from './number-ruby.ts';

describe('shownRuby', () => {
  it('drops the furigana of a number and keeps the unit', () => {
    expect(
      shownRuby([
        { base: '3,000', reading: 'さんぜん' },
        { base: '円', reading: 'えん' },
        { base: '3階', reading: 'さんがい' },
        { base: '10分', reading: 'じゅっぷん' }
      ])
    ).toEqual([
      { base: '円', reading: 'えん' },
      { base: '階', reading: 'がい' },
      { base: '分', reading: 'ぷん' }
    ]);
  });

  it('keeps a reading that cannot be split, a kanji number and Latin letters', () => {
    const kept = [
      { base: '1日', reading: 'ついたち' },
      { base: '三', reading: 'さん' },
      { base: 'CD', reading: 'シーディー' }
    ];

    expect(shownRuby(kept)).toEqual(kept);
  });
});
