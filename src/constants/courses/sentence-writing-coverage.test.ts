import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { auditSentenceWriting } from '@/constants/courses/sentence-writing-coverage.ts';
import { getSentenceWriting } from '@/constants/courses/sentence-writing.ts';

describe.each(['n5', 'n4'] as const)('%s sentence writing', (level) => {
  const lessons = getCourse(level, 'vi').lessons;

  it.each(lessons.map((lesson) => [lesson.id, lesson] as const))(
    '%s covers every grammar point and useful phrase',
    (_id, lesson) => {
      const writing = getSentenceWriting(level, lesson.id, 'vi');

      expect(writing).toBeDefined();
      expect(auditSentenceWriting(lesson, writing)).toEqual([]);
    }
  );
});
