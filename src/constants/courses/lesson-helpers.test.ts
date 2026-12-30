import { describe, expect, it } from 'vitest';
import { courseLevelOf, getAllCourseLessons } from './index.ts';

describe('courseLevelOf', () => {
  it('gives every lesson the course it is in', () => {
    for (const { level, lesson } of getAllCourseLessons('vi')) {
      expect(courseLevelOf(lesson.number)).toBe(level);
    }
  });
});
