import { getLesson } from '@/constants/courses/index.ts';
import { courseLevelOf } from '@/constants/courses/lesson-helpers.ts';
import { grammarPointAnchor, lessonPath } from '@/constants/courses/levels.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { GrammarExample, GrammarPoint, RubySegment } from '@/types/course.ts';
import { localizeGrammarPattern } from '@/utils/grammar-pattern.ts';
import { rubyParts, rubyPlain } from '@/utils/ruby-text.ts';

// Links from a guide to the lessons. Read on the server only: this file brings the course data in.

/** The page of a JLPT lesson, by its number (unique across the courses). */
export function lessonHref(lessonNumber: number): string {
  return lessonPath(courseLevelOf(lessonNumber), `lesson-${lessonNumber}`);
}

export type GrammarPointLink = {
  /** The pattern as the lesson's card shows it, with the furigana of its kanji. */
  label: string;
  ruby?: RubySegment[];
  /** The lesson page, at that grammar point. */
  href: string;
  point: GrammarPoint;
};

/** A grammar point of a lesson, by its `pattern` in the data. Throws when the lesson has none. */
export function grammarPointLink(
  lessonNumber: number,
  pattern: string,
  locale: Locale
): GrammarPointLink {
  const lesson = getLesson(courseLevelOf(lessonNumber), `lesson-${lessonNumber}`, locale);
  const index = lesson?.grammar.findIndex((point) => point.pattern === pattern) ?? -1;

  if (!lesson || index < 0) {
    throw new Error(`Lesson ${lessonNumber} has no grammar point "${pattern}"`);
  }

  const { jp, ruby } = rubyParts(pattern);

  return {
    label: localizeGrammarPattern(jp, locale),
    ruby,
    href: `${lessonHref(lessonNumber)}#${grammarPointAnchor(lesson.grammar, index)}`,
    point: lesson.grammar[index]
  };
}

/** The text of a sentence as a guide names it: no furigana, no spaces. */
const sentenceKey = (text: string) => rubyPlain(text).replace(/\s/g, '');

/**
 * A sentence of a lesson's grammar point, by its text without furigana, as the lesson page shows
 * and speaks it. Throws when the point has no such sentence.
 */
export function lessonExample(
  lessonNumber: number,
  pattern: string,
  ja: string,
  locale: Locale
): GrammarExample {
  const { point } = grammarPointLink(lessonNumber, pattern, locale);
  const example = [...point.examples, ...(point.answers?.examples ?? [])].find(
    (item) => sentenceKey(item.ja) === sentenceKey(ja)
  );

  if (!example) {
    throw new Error(`Lesson ${lessonNumber}, "${pattern}" has no sentence "${ja}"`);
  }

  return example;
}
