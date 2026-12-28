import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { RubyText } from '@/utils/ruby-text.ts';
import type { LookupKanji } from './kanji-lookup.tsx';
import type { KanjiQuestion, MeaningQuestion, SentenceQuestion } from './questions.ts';
import type { HintPart } from './sheet.tsx';
import type { UsageLine } from './usage-section.tsx';
import type { BookWord } from './word-card.tsx';
import type { WordGroup } from './word-rows.tsx';

/**
 * What a unit from Unit 4 on is made of. `UnitSheets` lays it out, so a unit folder holds only
 * this content, its opening picture and, if a task needs them, its own figures.
 */
export type UnitContent<T = string> = {
  partA: UnitPart<T>;
  partB: UnitPart<T>;
  /** The `漢字博士` page. */
  tasks: UnitTask<T>[];
  readingQuiz: WordQuestion<T>[];
  /** The wrong choices are kanji that look like the answer or words built from the same kanji. */
  kanjiQuiz: KanjiQuestion<T>[];
  meaningQuiz: MeaningQuestion<T>[];
  lookup: LookupKanji<T>[];
};

export type UnitPart<T = string> = {
  /** The kanji of this page, in the order of the unit. */
  kanji: string;
  groups: WordGroup<T>[];
  /** Summaries under the words. */
  tables?: SummaryTable<T>[];
  /** Kanji that are easy to mix up, under the writing table. */
  lookAlikes: T[];
  usage: UsageLine<T>[][];
};

/** A cell in the language of the page, or Japanese (ruby markup). */
export type SummaryCell<T = string> = T | { ja: RubyText };

export type SummaryTable<T = string> = {
  title: T;
  columns: SummaryCell<T>[];
  /** The first cell of a row is its head. */
  rows: SummaryCell<T>[][];
  notes?: T[];
};

export type UnitTask<T = string> = {
  title: T;
  hint: HintPart<T>[];
  /** Name of a figure over all the questions, drawn by the unit (`renderFigure`). */
  figure?: string;
  questions: TaskQuestion<T>[];
};

export type TaskQuestion<T = string> = {
  /** The prompt, with the word asked between `__`. */
  ja?: string;
  /** Name of a figure that is the prompt, or stands above it. */
  figure?: string;
  choices: string[];
  answer: string;
  /** The whole word with its reading, shown once solved. */
  word: BookWord<T>;
  /** The reason or the translation, shown once solved. */
  why: T;
};

/** A sentence question that shows the whole word once solved. */
export type WordQuestion<T = string> = SentenceQuestion<T> & { word: BookWord<T> };

/** One text in both languages, Vietnamese first. */
export function b(vi: string, en: string): Bilingual {
  return {
    vi,
    en
  };
}

/** A word with its meaning in both languages. */
export function w(word: RubyText, vi: string, en: string): BookWord<Bilingual> {
  return {
    word,
    meaning: b(vi, en)
  };
}

/** `Text. Quên thì xem lại phần 4-A, phần 4-B và phần 4-C.` with a link on each part. */
export function taskHint(vi: string, en: string, ...parts: string[]): HintPart<Bilingual>[] {
  return [
    {
      text: b(`${vi} Quên thì xem lại `, `${en} If you forget, go back to `)
    },
    ...parts.flatMap((part, index) => [
      ...(index > 0 && index < parts.length - 1 ? [{ text: b(', ', ', ') }] : []),
      ...(index > 0 && index === parts.length - 1 ? [{ text: b(' và ', ' and ') }] : []),
      {
        text: b(`phần ${part}`, `section ${part}`),
        to: part.toLowerCase()
      }
    ]),
    {
      text: b('.', '.')
    }
  ];
}

/** A unit in one language. English has no Hán-Việt (per the user's choice). */
export function unitContentIn<C extends UnitContent<Bilingual>>(content: C, locale: Locale) {
  const texts = inLocale(content, locale) as ReturnType<typeof inLocale<C>> & UnitContent;

  return locale === 'vi'
    ? texts
    : {
        ...texts,
        lookup: texts.lookup.map((entry) => ({
          ...entry,
          hanViet: undefined
        }))
      };
}
