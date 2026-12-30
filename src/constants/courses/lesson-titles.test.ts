import { describe, expect, it } from 'vitest';
import { n4Course } from './n4/index.ts';
import { n5Course } from './n5/index.ts';
import { lessonTitles } from './lesson-titles.ts';

describe('lessonTitles', () => {
  it.each([
    ['n5', n5Course],
    ['n4', n4Course]
  ] as const)('has the names the %s lessons have', (level, course) => {
    expect(lessonTitles[level]).toEqual(
      course.lessons.map(({ id, number, title }) => ({
        id,
        number,
        title
      }))
    );
  });
});
