import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { grammarPointAnchor, grammarPointCount, grammarPointNumbers } from './levels.ts';
import { withGrammarParts } from './types.ts';

describe('grammar point numbers', () => {
  const points = [{}, {}, { subpoint: true }, { subpoint: true }, {}];

  it('numbers the parts of a split point under one number', () => {
    expect(grammarPointNumbers(points)).toEqual(['1', '2.1', '2.2', '2.3', '3']);
  });

  it('counts a split point once', () => {
    expect(grammarPointCount(points)).toBe(3);
  });

  it('keeps the old anchor on the first part and gives the others their own', () => {
    expect(points.map((_, index) => grammarPointAnchor(points, index))).toEqual([
      'grammar-1',
      'grammar-2',
      'grammar-2-2',
      'grammar-2-3',
      'grammar-3'
    ]);
  });

  it('numbers a lesson with no split point as before', () => {
    expect(grammarPointNumbers([{}, {}])).toEqual(['1', '2']);
  });
});

describe('split grammar points in the data', () => {
  const files = ['n5', 'n4'].flatMap((level) =>
    readdirSync(join('src', 'constants', 'courses', level))
      .filter((name) => /^lessons-\d+\.ts$/.test(name))
      .map((name) => join('src', 'constants', 'courses', level, name))
  );

  it('writes parts inside their point, never a subpoint mark by hand', () => {
    for (const file of files) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/^\s*subpoint:/m);
    }
  });

  it('lists the parts right after their point', () => {
    const [first, second, third] = withGrammarParts([
      {
        pattern: 'A',
        explanation: {
          vi: 'a',
          en: 'a'
        },
        examples: [],
        parts: [
          {
            pattern: 'B',
            explanation: {
              vi: 'b',
              en: 'b'
            },
            examples: []
          }
        ]
      },
      {
        pattern: 'C',
        explanation: {
          vi: 'c',
          en: 'c'
        },
        examples: []
      }
    ]);

    expect([first.pattern, second.pattern, third.pattern]).toEqual(['A', 'B', 'C']);
    expect([first.subpoint, second.subpoint, third.subpoint]).toEqual([undefined, true, undefined]);
    expect(first.parts).toBeUndefined();
  });
});
