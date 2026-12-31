import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { createGrammarSession } from './grammar-quiz.ts';

const course = getCourse('n5', 'vi');
const lesson = course.lessons[0]!;

type QuizPoint = {
  subpoint?: boolean;
  clozes?: unknown[];
};

/**
 * The parts of one split grammar point (`parts` in the data, `subpoint` once built), as runs of
 * the lesson's points. They sit together on one page, so they share the old point's three
 * questions and get no new ones (per the user's choice): each part may have fewer than three.
 */
function splitGroups<T extends QuizPoint>(points: T[]): T[][] {
  const groups: T[][] = [];

  points.forEach((point, index) => {
    if (point.subpoint) {
      groups[groups.length - 1].push(point);
    } else if (points[index + 1]?.subpoint) {
      groups.push([point]);
    }
  });

  return groups;
}

describe('createGrammarSession', () => {
  it('builds well-formed questions with the answer among the options', () => {
    const session = createGrammarSession(lesson);

    for (let i = 0; i < session.total; i += 1) {
      const question = session.next();
      const ids = question.options.map((option) => option.id);

      expect(ids).toContain(question.correctId);
      expect(question.options.some((option) => option.label === question.answer)).toBe(true);
      expect(question.options.length).toBeGreaterThan(1);
    }
  });

  it('attaches ruby to kanji option labels such as 何 and 歳', () => {
    const session = createGrammarSession(lesson);
    const kanjiOptions: { label: string; ruby?: { base: string }[] }[] = [];

    for (let i = 0; i < session.total; i += 1) {
      const question = session.next();

      for (const option of question.options) {
        if (option.label === '何' || option.label === '歳') {
          kanjiOptions.push(option);
        }
      }
    }

    expect(kanjiOptions.length).toBeGreaterThan(0);
    expect(
      kanjiOptions.every((option) => option.ruby?.some((segment) => segment.base === option.label))
    ).toBe(true);
  });

  it('attaches furigana to written verb choices such as 行きません', () => {
    const lesson5 = getCourse('n5', 'vi').lessons.find((item) => item.id === 'lesson-5')!;
    const session = createGrammarSession(lesson5);
    const ikimasen: { ruby?: { base: string; reading: string }[] }[] = [];

    for (let i = 0; i < session.total; i += 1) {
      const question = session.next();

      for (const option of question.options) {
        if (option.label === '行きません') {
          ikimasen.push(option);
        }
      }
    }

    expect(ikimasen.length).toBeGreaterThan(0);
    expect(
      ikimasen.every((option) =>
        option.ruby?.some((segment) => segment.base === '行' && segment.reading === 'い')
      )
    ).toBe(true);
  });

  it('covers every kanji in a choice label with ruby', () => {
    const kanji = /[\u4e00-\u9fff]/;
    const missing: { lesson: string; label: string; uncovered: string[] }[] = [];

    for (const level of ['n5', 'n4'] as const) {
      for (const item of getCourse(level, 'vi').lessons) {
        if (item.grammar.length === 0) {
          continue;
        }

        const session = createGrammarSession(item);

        for (let i = 0; i < session.total; i += 1) {
          const question = session.next();

          for (const option of question.options) {
            const chars = [...option.label].filter((char) => kanji.test(char));

            if (chars.length === 0) {
              continue;
            }

            const uncovered = chars.filter((char) => {
              const ranges: [number, number][] = [];
              let cursor = 0;

              for (const segment of option.ruby ?? []) {
                const at = option.label.indexOf(segment.base, cursor);

                if (at < 0) {
                  return true;
                }

                ranges.push([at, at + segment.base.length]);
                cursor = at + segment.base.length;
              }

              const index = option.label.indexOf(char);

              return !ranges.some(([start, end]) => index >= start && index < end);
            });

            if (uncovered.length > 0) {
              missing.push({
                lesson: `${level}/${item.id}`,
                label: option.label,
                uncovered
              });
            }
          }
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it('covers every kanji in the cloze sentence around the blank', () => {
    const kanji = /[\u4e00-\u9fff]/;
    const missing: { lesson: string; text: string }[] = [];

    const uncoveredKanji = (text: string, ruby?: { base: string }[]) => {
      const covered = new Set<number>();
      let cursor = 0;

      for (const segment of ruby ?? []) {
        const at = text.indexOf(segment.base, cursor);

        if (at < 0) {
          continue;
        }

        for (let index = at; index < at + segment.base.length; index += 1) {
          covered.add(index);
        }

        cursor = at + segment.base.length;
      }

      return [...text].filter((char, index) => kanji.test(char) && !covered.has(index));
    };

    for (const level of ['n5', 'n4'] as const) {
      for (const item of getCourse(level, 'vi').lessons) {
        if (item.grammar.length === 0) {
          continue;
        }

        const session = createGrammarSession(item);

        for (let i = 0; i < session.total; i += 1) {
          const question = session.next();

          for (const part of [question.before, question.after]) {
            const ruby = part === question.before ? question.beforeRuby : question.afterRuby;
            const uncovered = uncoveredKanji(part, ruby);

            if (uncovered.length > 0) {
              missing.push({
                lesson: `${level}/${item.id}`,
                text: `${part} missing ${uncovered.join('')}`
              });
            }
          }
        }
      }
    }

    expect(missing).toEqual([]);
  });
});

describe('written grammar quiz questions (clozes)', () => {
  const lessonsWithClozes = (['n5', 'n4'] as const).flatMap((level) =>
    getCourse(level, 'vi')
      .lessons.filter((item) => item.grammar.some((point) => point.clozes))
      .map((item) => ({ item }))
  );

  it('gives every grammar point of such a lesson exactly three questions', () => {
    expect(lessonsWithClozes.length).toBeGreaterThan(0);
    for (const { item } of lessonsWithClozes) {
      for (const point of item.grammar) {
        const label = `${item.id} ${point.pattern}`;
        const count = point.clozes?.length ?? 0;

        if (point.reference) {
          expect(count, `${label}: a reference point has no questions`).toBe(0);
        } else if (splitGroups(item.grammar).some((group) => group.includes(point))) {
          expect(count, `${label}: shares the old point's three`).toBeLessThanOrEqual(3);
        } else {
          expect(count, label).toBe(3);
        }
      }
    }
  });

  it('keeps the three questions of each split point', () => {
    for (const { item } of lessonsWithClozes) {
      for (const group of splitGroups(item.grammar)) {
        const total = group.reduce((sum, point) => sum + (point.clozes?.length ?? 0), 0);
        const label = `${item.id} ${group[0].pattern} and its parts`;

        expect(total, label).toBeGreaterThan(0);
        expect(total, label).toBeLessThanOrEqual(3);
      }
    }
  });

  it('offers three distinct wrong choices, none equal to the answer', () => {
    for (const { item } of lessonsWithClozes) {
      for (const point of item.grammar) {
        for (const cloze of point.clozes ?? []) {
          const label = `${item.id} ${cloze.before}[${cloze.answer}]${cloze.after}`;

          expect(cloze.distractors.length, label).toBe(3);
          expect(new Set([cloze.answer, ...cloze.distractors]).size, label).toBe(4);
          expect(cloze.meaning, label).toBeTruthy();
        }
      }
    }
  });

  it('asks every written question once, with the answer among four choices', () => {
    for (const { item } of lessonsWithClozes) {
      const session = createGrammarSession(item);
      const expected = item.grammar.reduce((sum, point) => sum + (point.clozes?.length ?? 0), 0);

      expect(session.total).toBe(expected);
      const seen = new Set<string>();
      for (let index = 0; index < session.total; index += 1) {
        const question = session.next();
        seen.add(question.fullText + question.answer);
        expect(question.options).toHaveLength(4);
        expect(question.options.filter((option) => option.id === question.correctId)).toHaveLength(
          1
        );
        expect(question.options.find((option) => option.id === question.correctId)!.label).toBe(
          question.answer
        );
      }
      expect(seen.size).toBe(expected);
    }
  });
});
