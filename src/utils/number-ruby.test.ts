import { describe, expect, it } from 'vitest';
import { shownRuby } from './number-ruby.ts';

describe('shownRuby', () => {
  it('drops the furigana of a plain number and keeps the unit', () => {
    expect(
      shownRuby([
        {
          base: '3,000',
          reading: 'さんぜん'
        },
        {
          base: '円',
          reading: 'えん'
        },
        {
          base: '6',
          reading: 'ろく'
        },
        {
          base: '月',
          reading: 'がつ'
        }
      ])
    ).toEqual([
      {
        base: '円',
        reading: 'えん'
      },
      {
        base: '月',
        reading: 'がつ'
      }
    ]);
  });

  it('keeps the whole reading of a number and its unit, a kanji number and Latin letters', () => {
    const kept = [
      {
        base: '1日',
        reading: 'ついたち'
      },
      {
        base: '２日',
        reading: 'ふつか'
      },
      {
        base: '１',
        reading: 'いっ'
      },
      {
        base: '４',
        reading: 'よっ'
      },
      {
        base: '2日',
        reading: 'ふつか'
      },
      {
        base: '4時',
        reading: 'よじ'
      },
      {
        base: '10分',
        reading: 'じゅっぷん'
      },
      {
        base: '三',
        reading: 'さん'
      },
      {
        base: 'CD',
        reading: 'シーディー'
      }
    ];

    expect(shownRuby(kept)).toEqual(kept);
  });
});
