import type { CourseLessonRef } from '@/constants/courses/index.ts';
import { grammarPointAnchor } from '@/constants/courses/levels.ts';
import type { GrammarFlashcardData } from '@/constants/flashcards/card-item.ts';

/** `/n5/lesson-9#grammar-2`, `/n4/lesson-35#grammar-3-2`: the place of a grammar point. */
const POINT_PATH = /^\/(n\d)\/(lesson-\d+)#(grammar-[\d-]+)$/;

/** Whether a path is the place of a grammar point on its lesson page. */
export function isGrammarPointPath(path: string): boolean {
  return POINT_PATH.test(path);
}

/** The grammar point a path names, with what the modal shows about its lesson. */
export function findGrammarPoint(
  lessons: readonly CourseLessonRef[],
  path: string
): GrammarFlashcardData | undefined {
  const match = POINT_PATH.exec(path);

  if (!match) {
    return undefined;
  }

  const [, level, id, anchor] = match;
  const ref = lessons.find((item) => item.level === level && item.lesson.id === id);
  const grammar = ref?.lesson.grammar ?? [];
  const index = grammar.findIndex(
    (_, position) => grammarPointAnchor(grammar, position) === anchor
  );

  return ref && index >= 0
    ? {
        point: grammar[index],
        level: ref.level,
        lessonNumber: ref.lesson.number,
        path
      }
    : undefined;
}
