import type { Lesson, RubySegment } from '@/constants/courses/index.ts';
import type { Locale } from '@/i18n/translations.ts';
import { parseRubyText } from '@/utils/ruby-text.ts';

export type GrammarOption = {
  id: string;
  label: string;
  ruby?: RubySegment[];
};

export type GrammarQuestion = {
  /** Sentence text before the blank. */
  before: string;
  beforeRuby?: RubySegment[];
  /** Sentence text after the blank. */
  after: string;
  afterRuby?: RubySegment[];
  /** The grammar piece that fills the blank (the correct answer). */
  answer: string;
  answerRuby?: RubySegment[];
  /** The complete sentence reconstructed with the answer (used in tests). */
  fullText: string;
  meaning: string;
  options: GrammarOption[];
  correctId: string;
  /** Index of the grammar point in `lesson.grammar`: its review card. */
  pointIndex: number;
};

export type GrammarSession = {
  next: () => GrammarQuestion;
  total: number;
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

/** The written questions of a lesson, shuffled choices included. */
function authoredQuestions(lesson: Lesson, locale: Locale): GrammarQuestion[] {
  return lesson.grammar.flatMap((point, pointIndex) =>
    (point.clozes ?? []).map((cloze) => {
      const before = parseRubyText(cloze.before);
      const answer = parseRubyText(cloze.answer);
      const after = parseRubyText(cloze.after);
      const options = shuffle([cloze.answer, ...cloze.distractors]).map((markup, index) => {
        const { text, ruby } = parseRubyText(markup);

        return { id: `opt-${index}`, label: text, ruby: ruby.length ? ruby : undefined };
      });

      return {
        before: before.text,
        beforeRuby: before.ruby.length ? before.ruby : undefined,
        after: after.text,
        afterRuby: after.ruby.length ? after.ruby : undefined,
        answer: answer.text,
        answerRuby: answer.ruby.length ? answer.ruby : undefined,
        fullText: before.text + answer.text + after.text,
        meaning: cloze.meaning[locale],
        options,
        correctId: options.find((option) => option.label === answer.text)!.id,
        pointIndex
      };
    })
  );
}

/** One pass through the written questions; the UI finishes after `total` questions. */
export function createGrammarSession(lesson: Lesson, locale: Locale): GrammarSession {
  const questions = authoredQuestions(lesson, locale);
  let order = shuffle(questions);

  return {
    total: questions.length,
    next() {
      if (questions.length === 0) {
        throw new Error(`No grammar clozes for lesson: ${lesson.id}`);
      }

      if (order.length === 0) {
        order = shuffle(questions);
      }

      return order.pop()!;
    }
  };
}
