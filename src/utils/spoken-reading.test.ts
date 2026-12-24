import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/types/course.ts';
import { engineWord } from '@/utils/spoken-reading.ts';

const LEVELS: CourseLevel[] = ['n5', 'n4'];

describe('engineWord', () => {
  it('leaves out the notes in square brackets', () => {
    expect(engineWord({ word: '{不|ふ}{思|し}{議|ぎ} [な]' })).toEqual({
      text: '不思議',
      expected: 'ふしぎ'
    });
    expect(engineWord({ word: 'カレー[ライス]' })).toEqual({ text: 'カレー', expected: 'カレー' });
    expect(engineWord({ word: '{多|おお}い [{人|ひと}が]' })).toEqual({
      text: '多い',
      expected: 'おおい'
    });
  });

  it('leaves out 〜 and says the speech override when there is one', () => {
    expect(engineWord({ word: '〜{分|ふん}' })).toEqual({ text: '分', expected: 'ふん' });
    expect(engineWord({ word: 'は', speech: 'わ' })).toEqual({ text: 'わ', expected: 'わ' });
  });

  it('sends no bracket or 〜 for any word of the courses', () => {
    const words = LEVELS.flatMap((level) => getCourse(level).lessons).flatMap((lesson) => [
      ...lesson.vocab,
      ...(lesson.phrases ?? []),
      ...(lesson.reference ?? []).flatMap((block) => (block.kind === 'vocab' ? block.items : []))
    ]);
    const wrong = words
      .map(engineWord)
      .filter(({ text, expected }) => !text || /[[\]〜～]/.test(text + expected));

    expect(words.length).toBeGreaterThan(0);
    expect(wrong).toEqual([]);
  });
});
