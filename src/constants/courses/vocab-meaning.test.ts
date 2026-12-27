import { describe, expect, it } from 'vitest';

import { getAllCourseLessons } from '@/constants/courses';
import { parseRubyText } from '@/utils/ruby-text';

describe('vocab meanings', () => {
  it('hold no furigana markup, which the page would show as braces', () => {
    const withMarkup = getAllCourseLessons('vi').flatMap(({ lesson }) =>
      [...lesson.vocab, ...(lesson.phrases ?? [])]
        .filter((item) => /[{|}]/.test(item.meaning))
        .map((item) => `${lesson.id}: ${item.word}`)
    );

    expect(withMarkup).toEqual([]);
  });
});

describe('reference tables', () => {
  it('hold texts the page can draw (a stray | or brace crashes it)', () => {
    for (const { lesson } of getAllCourseLessons('vi')) {
      for (const block of lesson.reference ?? []) {
        const notes =
          block.kind === 'vocab' ? (block.compare?.rows ?? []).map((row) => row.note) : [];

        for (const text of [block.intro, ...notes]) {
          expect(() => parseRubyText(text ?? '')).not.toThrow();
        }
      }
    }
  });
});
