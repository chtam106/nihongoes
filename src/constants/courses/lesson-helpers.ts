import { vocabKanji } from '@/utils/ruby-text.ts';
import type { CourseLevel, Lesson, ReferenceBlock, VocabItem } from './types.ts';

// What a page asks of one lesson, kept apart from the lesson data of `index.ts`.

/** The last lesson of N5: the numbers go on into N4. */
const LAST_N5_LESSON = 25;

/** The course of a lesson, by its number (unique across the JLPT courses). */
export function courseLevelOf(lessonNumber: number): CourseLevel {
  return lessonNumber <= LAST_N5_LESSON ? 'n5' : 'n4';
}

/** Vocabulary items from reference blocks (vocab groups only). */
export function referenceVocabItems(
  reference?: ReferenceBlock[],
  options?: { quizOnly?: boolean }
): VocabItem[] {
  return (reference ?? []).flatMap((block) => {
    if (block.kind !== 'vocab') {
      return [];
    }

    if (options?.quizOnly && block.includeInQuiz === false) {
      return [];
    }

    return block.items;
  });
}

/** The kanji spellings of a lesson's vocab, phrase and reference vocab cards (for their kanji list). */
export function lessonGlossWords(lesson: Lesson): string[] {
  return [
    ...lesson.vocab,
    ...(lesson.phrases ?? []),
    ...referenceVocabItems(lesson.reference)
  ].flatMap((item) => {
    const kanji = vocabKanji(item);
    return kanji ? [kanji] : [];
  });
}

/** True when the lesson has reference vocab eligible for the optional quiz pool. */
export function lessonHasReferenceQuizVocab(lesson: Lesson): boolean {
  return referenceVocabItems(lesson.reference, { quizOnly: true }).length > 0;
}

export function lessonHasReading(lesson: Pick<Lesson<unknown>, 'reading'>): boolean {
  return Boolean(lesson.reading && lesson.reading.length > 0);
}

export function lessonHasGrammar(lesson: Pick<Lesson<unknown>, 'grammar'>): boolean {
  return lesson.grammar.length > 0;
}
