import { describe, expect, it } from 'vitest';
import {
  COMMON_RADICAL_NUMBERS,
  getRadicalStrokeIndex,
  groupRadicalsByStrokes,
  RADICAL_COUNT,
  radicalsIn,
  radicalsInStrokeOrder
} from '@/constants/kanji/index.ts';
import {
  DEFAULT_RADICAL_QUIZ_POOL,
  DEFAULT_RADICAL_QUIZ_RANGE,
  radicalQuizDistractors,
  radicalQuizFromOptions,
  radicalQuizPrompts,
  radicalQuizToAfterFrom,
  radicalQuizToOptions,
  radicalsForQuizPool,
  radicalsForQuizRange,
  sanitizeRadicalQuizPool,
  sanitizeRadicalQuizRange
} from './radical-quiz-pool.ts';

describe('radical quiz range options', () => {
  it('steps from and to by 10 and keeps the full list as the default', () => {
    expect(radicalQuizFromOptions()).toEqual(expect.arrayContaining([1, 11, 201, 211]));
    expect(radicalQuizFromOptions().at(-1)).toBe(211);
    expect(radicalQuizToOptions()).toContain(10);
    expect(radicalQuizToOptions()).toContain(210);
    expect(radicalQuizToOptions().at(-1)).toBe(RADICAL_COUNT);
    expect(DEFAULT_RADICAL_QUIZ_RANGE).toEqual({
      from: 1,
      to: RADICAL_COUNT
    });
  });
});

describe('radicalQuizToAfterFrom', () => {
  it('moves to forward by one block of 10, and clamps the last block', () => {
    expect(radicalQuizToAfterFrom(1)).toBe(10);
    expect(radicalQuizToAfterFrom(11)).toBe(20);
    expect(radicalQuizToAfterFrom(201)).toBe(210);
    expect(radicalQuizToAfterFrom(211)).toBe(RADICAL_COUNT);
  });
});

describe('sanitizeRadicalQuizRange', () => {
  it('keeps a valid range and falls back otherwise', () => {
    expect(
      sanitizeRadicalQuizRange({
        from: 11,
        to: 20
      })
    ).toEqual({
      from: 11,
      to: 20
    });
    expect(
      sanitizeRadicalQuizRange({
        from: 1,
        to: RADICAL_COUNT
      })
    ).toEqual(DEFAULT_RADICAL_QUIZ_RANGE);
    expect(
      sanitizeRadicalQuizRange({
        from: 20,
        to: 10
      })
    ).toEqual(DEFAULT_RADICAL_QUIZ_RANGE);
    expect(
      sanitizeRadicalQuizRange({
        from: 15,
        to: 20
      })
    ).toEqual(DEFAULT_RADICAL_QUIZ_RANGE);
    expect(sanitizeRadicalQuizRange(10)).toEqual(DEFAULT_RADICAL_QUIZ_RANGE);
  });
});

describe('getRadicalStrokeIndex', () => {
  it('labels cards by stroke-order position, not Kangxi number', () => {
    const ordered = radicalsInStrokeOrder('vi');

    expect(getRadicalStrokeIndex(ordered[79]!)).toBe(80);
    expect(ordered[79]!.char).toBe('毋');
    expect(getRadicalStrokeIndex(80)).toBe(80);
    expect(getRadicalStrokeIndex(81)).toBe(81);
  });
});

describe('radicalsForQuizRange', () => {
  it('matches the default radicals-page order (flatten stroke groups)', () => {
    const pageOrder = groupRadicalsByStrokes('vi').flatMap((group) => group.items);

    expect(pageOrder.map((radical) => radical.number)).toEqual(
      radicalsInStrokeOrder('vi').map((radical) => radical.number)
    );

    const pool = radicalsForQuizRange(
      {
        from: 71,
        to: 80
      },
      'vi'
    );

    expect(pool).toEqual(pageOrder.slice(70, 80));
    expect(pool.map((radical) => radical.char)).toContain('毋');
    expect(pool.at(-1)?.char).toBe('毋');
  });

  it('uses every radical for the default range', () => {
    expect(radicalsForQuizRange(DEFAULT_RADICAL_QUIZ_RANGE, 'vi')).toHaveLength(RADICAL_COUNT);
  });
});

describe('radicalQuizPrompts', () => {
  it('adds each combining variant as its own prompt with the same radical', () => {
    const person = radicalsIn('vi').find((radical) => radical.char === '人');
    const water = radicalsIn('vi').find((radical) => radical.char === '水');

    expect(person?.variants).toEqual(['亻', '𠆢']);
    expect(water?.variants).toEqual(['氵', '氺']);

    const prompts = radicalQuizPrompts([person!, water!]);

    expect(prompts.map((prompt) => prompt.glyph)).toEqual(['人', '亻', '𠆢', '水', '氵', '氺']);
    expect(prompts.filter((prompt) => prompt.radical.char === '人')).toHaveLength(3);
    expect(
      prompts.every(
        (prompt) =>
          prompt.radical.variants?.includes(prompt.glyph) || prompt.glyph === prompt.radical.char
      )
    ).toBe(true);
  });
});

describe('radical quiz pool', () => {
  it('starts on the common radicals and keeps a range stored by an older build', () => {
    expect(sanitizeRadicalQuizPool(null)).toEqual(DEFAULT_RADICAL_QUIZ_POOL);
    expect(DEFAULT_RADICAL_QUIZ_POOL.common).toBe(true);
    expect(
      sanitizeRadicalQuizPool({
        from: 11,
        to: 20
      })
    ).toEqual({
      common: false,
      from: 11,
      to: 20
    });
    expect(
      sanitizeRadicalQuizPool({
        common: true,
        from: 11,
        to: 20
      })
    ).toEqual({
      common: true,
      from: 11,
      to: 20
    });
  });

  it('asks the common radicals in page order, or the range', () => {
    const common = radicalsForQuizPool(DEFAULT_RADICAL_QUIZ_POOL, 'vi');

    expect(common).toHaveLength(COMMON_RADICAL_NUMBERS.length);
    expect(common[0]?.char).toBe('一');
    expect(common.map((radical) => radical.char)).toContain('水');
    expect(
      radicalsForQuizPool(
        {
          common: false,
          from: 1,
          to: 10
        },
        'vi'
      )
    ).toHaveLength(10);
  });
});

describe('radicalQuizDistractors', () => {
  const all = radicalsInStrokeOrder('vi');
  const keep = <T>(items: T[]) => items;
  const reverse = <T>(items: T[]) => [...items].reverse();
  const byChar = (char: string) => all.find((radical) => radical.char === char)!;

  it('never offers the other radical a shared glyph stands for', () => {
    for (const shuffle of [keep, reverse]) {
      for (const owner of ['邑', '阜']) {
        // A pool where the other 阝 radical would be picked first.
        const pool = [byChar('邑'), byChar('阜'), byChar('金'), byChar('門'), byChar('雨')];
        const distractors = radicalQuizDistractors(
          pool,
          {
            radical: byChar(owner),
            glyph: '阝'
          },
          'vi',
          shuffle
        );

        expect(distractors.map((radical) => radical.char).sort()).toEqual(
          ['金', '門', '雨'].sort()
        );
      }
    }
  });

  it('keeps 月 and 肉 apart when the glyph asked is drawn like both', () => {
    const pool = [byChar('月'), byChar('肉'), byChar('日'), byChar('木'), byChar('水')];

    expect(
      radicalQuizDistractors(
        pool,
        {
          radical: byChar('肉'),
          glyph: '⺼'
        },
        'vi',
        keep
      ).map((radical) => radical.char)
    ).not.toContain('月');
    expect(
      radicalQuizDistractors(
        pool,
        {
          radical: byChar('月'),
          glyph: '月'
        },
        'vi',
        keep
      ).map((radical) => radical.char)
    ).not.toContain('肉');
    // 肉 itself is not drawn like 月, so 月 may be a wrong answer for it.
    expect(
      radicalQuizDistractors(
        pool,
        {
          radical: byChar('肉'),
          glyph: '肉'
        },
        'vi',
        keep
      ).map((radical) => radical.char)
    ).toContain('月');
  });

  it('puts an easily confused radical of the pool among the wrong answers', () => {
    const pool = all.slice(0, 50);
    const distractors = radicalQuizDistractors(
      pool,
      {
        radical: byChar('土'),
        glyph: '土'
      },
      'vi',
      reverse
    );

    expect(distractors).toHaveLength(3);
    expect(distractors[0]?.char).toBe('士');
  });
});
