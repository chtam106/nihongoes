import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { buildGrammarClozes, createGrammarSession } from './grammar-quiz.ts';

const course = getCourse('n5');
const lesson = course.lessons[0]!;

describe('buildGrammarClozes', () => {
  it('creates a blank whose answer is a grammar piece from the sentence', () => {
    const clozes = buildGrammarClozes(lesson, 'en');

    expect(clozes.length).toBeGreaterThan(0);
    for (const cloze of clozes) {
      // The blanked answer plus the surrounding text rebuilds the full sentence.
      expect(cloze.before + cloze.answer + cloze.after).toBe(cloze.fullText);
      expect(cloze.answer.length).toBeGreaterThan(0);
    }
  });

  it('blanks the topic particle は somewhere in the lesson', () => {
    const clozes = buildGrammarClozes(lesson, 'en');

    expect(clozes.some((cloze) => cloze.answer === 'は')).toBe(true);
  });

  it('never blanks a grammar piece that sits inside a demonstrative (e.g. の in あの)', () => {
    const clozes = buildGrammarClozes(lesson, 'en');

    const splitsDemonstrative = clozes.some(
      (cloze) => cloze.answer === 'の' && /[こそあど]$/.test(cloze.before)
    );

    expect(splitsDemonstrative).toBe(false);
  });
});

describe('createGrammarSession', () => {
  it('builds well-formed questions with the answer among the options', () => {
    const session = createGrammarSession(lesson, 'en');

    for (let i = 0; i < session.total; i += 1) {
      const question = session.next();
      const ids = question.options.map((option) => option.id);

      expect(ids).toContain(question.correctId);
      expect(question.options.some((option) => option.label === question.answer)).toBe(true);
      expect(question.options.length).toBeGreaterThan(1);
    }
  });

  it('attaches ruby to kanji option labels such as 何 and 歳', () => {
    const session = createGrammarSession(lesson, 'en');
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
    const lesson5 = getCourse('n5').lessons.find((item) => item.id === 'lesson-5')!;
    const session = createGrammarSession(lesson5, 'en');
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

  it('attaches furigana to 来ます and 帰ります in a later lesson that only quotes them', () => {
    // The highlight-based quiz (lessons with no written questions), run on lesson 13 without them.
    const written = getCourse('n5').lessons.find((item) => item.id === 'lesson-13')!;
    const lesson13 = {
      ...written,
      grammar: written.grammar.map((point) => ({ ...point, clozes: undefined }))
    };
    const session = createGrammarSession(lesson13, 'en', 'n5');
    const seen = new Map<string, { base: string; reading: string }[] | undefined>();

    for (let i = 0; i < session.total; i += 1) {
      const question = session.next();

      for (const option of question.options) {
        if (option.label === '来ます' || option.label === '帰ります') {
          seen.set(option.label, option.ruby);
        }
      }
    }

    expect(seen.get('来ます')).toEqual([{ base: '来', reading: 'き' }]);
    expect(seen.get('帰ります')).toEqual([{ base: '帰', reading: 'かえ' }]);
  });

  it('covers every kanji in a choice label with ruby', () => {
    const kanji = /[\u4e00-\u9fff]/;
    const missing: { lesson: string; label: string; uncovered: string[] }[] = [];

    for (const level of ['n5', 'n4'] as const) {
      for (const item of getCourse(level).lessons) {
        if (item.grammar.length === 0) {
          continue;
        }

        const session = createGrammarSession(item, 'en', level);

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
              missing.push({ lesson: `${level}/${item.id}`, label: option.label, uncovered });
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
      for (const item of getCourse(level).lessons) {
        if (item.grammar.length === 0) {
          continue;
        }

        const session = createGrammarSession(item, 'en', level);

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
    getCourse(level)
      .lessons.filter((item) => item.grammar.some((point) => point.clozes))
      .map((item) => ({ item, level }))
  );

  it('gives every grammar point of such a lesson exactly three questions', () => {
    expect(lessonsWithClozes.length).toBeGreaterThan(0);
    for (const { item } of lessonsWithClozes) {
      for (const point of item.grammar) {
        expect(point.clozes?.length, `${item.id} ${point.pattern}`).toBe(3);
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
          expect(cloze.meaning.en && cloze.meaning.vi, label).toBeTruthy();
        }
      }
    }
  });

  it('asks every written question once, with the answer among four choices', () => {
    for (const { item, level } of lessonsWithClozes) {
      const session = createGrammarSession(item, 'vi', level);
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
