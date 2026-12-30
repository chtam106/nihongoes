import { describe, expect, it } from 'vitest';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { courseCardLessons, joinCourseCardLessons } from './course-cards.ts';
import { getLightFlashcardDefaults } from './light-defaults.ts';
import { createFlashcardResolver } from './lesson-cards.ts';

const lessons = getAllCourseLessons('en');
const cards = getLightFlashcardDefaults('en').collections.flatMap((collection) =>
  collection.cards.filter(({ type }) => ['vocab', 'phrase', 'grammar'].includes(type))
);
/** What the browser gets: the parts after a trip through JSON. */
const part = (name: 'words' | 'grammar') =>
  JSON.parse(JSON.stringify(courseCardLessons(lessons, name))) as typeof lessons;
const idsOf = (...types: string[]) =>
  cards.filter(({ type }) => types.includes(type)).map(({ id }) => id);

describe('courseCardLessons', () => {
  const whole = createFlashcardResolver([], lessons);

  it.each([
    ['words', ['vocab', 'phrase']],
    ['grammar', ['grammar']]
  ] as const)('makes the same %s cards as the whole course', (name, types) => {
    const ids = idsOf(...types);

    expect(ids.length).toBeGreaterThan(300);
    expect(createFlashcardResolver([], part(name))(ids)).toEqual(whole(ids));
  });

  it('makes every card from the two parts together', () => {
    const ids = cards.map(({ id }) => id);

    expect(
      createFlashcardResolver([], joinCourseCardLessons(part('words'), part('grammar')))(ids)
    ).toEqual(whole(ids));
  });
});
