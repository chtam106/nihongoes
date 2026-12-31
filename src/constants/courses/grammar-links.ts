import type { Bilingual } from '@/i18n/bilingual.ts';
import { resolveGrammarLinks, type GrammarLinkTarget } from '@/utils/grammar-links.ts';
import type { Course, CourseLevel, GrammarPoint, Lesson } from './types.ts';
import { grammarPointAnchor, lessonPath } from './levels.ts';

type Courses = Record<CourseLevel, Course<Bilingual>>;

/** The page path of the point a link names, or `undefined` when no such lesson or pattern exists. */
export function grammarLinkHref(courses: Courses, target: GrammarLinkTarget): string | undefined {
  const course = courses[target.level as CourseLevel];
  const lesson = course?.lessons.find((item) => item.number === target.lessonNumber);
  const index = lesson?.grammar.findIndex((point) => point.pattern === target.pattern) ?? -1;

  return lesson && index >= 0
    ? `${lessonPath(course.level, lesson.id)}#${grammarPointAnchor(lesson.grammar, index)}`
    : undefined;
}

function withLinks(text: Bilingual, courses: Courses): Bilingual {
  const resolve = (target: GrammarLinkTarget) => grammarLinkHref(courses, target);

  return {
    vi: resolveGrammarLinks(text.vi, resolve),
    en: resolveGrammarLinks(text.en, resolve)
  };
}

function pointWithLinks(point: GrammarPoint<Bilingual>, courses: Courses): GrammarPoint<Bilingual> {
  return {
    ...point,
    explanation: withLinks(point.explanation, courses),
    ...(point.answers && {
      answers: {
        ...point.answers,
        ...(point.answers.explanation && {
          explanation: withLinks(point.answers.explanation, courses)
        })
      }
    })
  };
}

/**
 * Turns every `[label](n5-9: pattern)` in the grammar explanations into a link to that point's
 * place on its lesson page. A target that names no point is left as written: the card then shows
 * its label as plain text, and `grammar-links.test.ts` fails on it.
 */
export function withGrammarLinks(courses: Courses): Courses {
  const lessonWithLinks = (lesson: Lesson<Bilingual>): Lesson<Bilingual> => ({
    ...lesson,
    grammar: lesson.grammar.map((point) => pointWithLinks(point, courses))
  });

  return Object.fromEntries(
    Object.entries(courses).map(([level, course]) => [
      level,
      {
        ...course,
        lessons: course.lessons.map(lessonWithLinks)
      }
    ])
  ) as Courses;
}
