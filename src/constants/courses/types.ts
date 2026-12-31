import type { Bilingual } from '@/i18n/bilingual.ts';
import type { GrammarPoint, Lesson } from '@/types/course.ts';

// Course domain types are declared in `@/types/course.ts`; re-exported here so
// existing `@/constants/courses` imports keep working.
export * from '@/types/course.ts';

/**
 * Renumbers a composed list of lessons sequentially (1..N), so course content can be
 * split across part files and reordered freely without worrying about `id`/`number`.
 */
export function withSequentialNumbers(
  lessons: Lesson<Bilingual>[],
  start = 1
): Lesson<Bilingual>[] {
  return lessons.map((lesson, index) => ({
    ...lesson,
    number: start + index,
    id: `lesson-${start + index}`,
    grammar: withGrammarParts(lesson.grammar)
  }));
}

/**
 * Lists the `parts` of a split grammar point right after it, each marked `subpoint`, so every page,
 * quiz and card reads one flat list while the data keeps the parts inside their point.
 */
export function withGrammarParts(points: GrammarPoint<Bilingual>[]): GrammarPoint<Bilingual>[] {
  return points.flatMap(({ parts, ...point }) => [
    point,
    ...(parts ?? []).map((part) => {
      if (part.parts) {
        throw new Error(`A part of "${point.pattern}" has parts of its own: "${part.pattern}"`);
      }

      return {
        ...part,
        subpoint: true
      };
    })
  ]);
}
