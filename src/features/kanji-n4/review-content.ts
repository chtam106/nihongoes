import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { KanjiQuestion } from '@/features/kanji-n5/questions.ts';
import type { UnitTask, WordQuestion } from '@/features/kanji-n5/unit-content.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';
import type { Locale } from '@/i18n/locale.ts';

/**
 * A unit that teaches no new kanji: it sorts the kanji of Kanji N5 by a part they share.
 * `ReviewSheets` lays it out.
 */
export type ReviewContent<T = string> = {
  pages: ReviewPage<T>[];
  /** The `漢字博士` page. */
  tasks: UnitTask<T>[];
  readingQuiz: WordQuestion<T>[];
  /** The wrong choices share a part with the answer. */
  kanjiQuiz: KanjiQuestion<T>[];
  partQuiz: PartQuestion<T>[];
};

export type ReviewPage<T = string> = {
  /** After the number of the unit: `A` in `21-A`. */
  label: string;
  title: T;
  parts: ReviewPart<T>[];
  usage: UsageLine<T>[][];
};

/** A part of a kanji, with the kanji of Kanji N5 that have it there. */
export type ReviewPart<T = string> = {
  /** The part as it is written at that place: 亻, not 人. */
  glyph: string;
  /** Its name and what it suggests. */
  sense: T;
  kanji: string;
  words: BookWord<T>[];
  notes?: T[];
};

/** One part and what it may suggest. */
export type PartQuestion<T = string> = {
  glyph: string;
  choices: T[];
  answer: T;
  word: BookWord<T>;
  /** What the part has to do with the word, shown once solved. */
  why: T;
};

/** A review unit in one language. */
export function reviewContentIn<C extends ReviewContent<Bilingual>>(content: C, locale: Locale) {
  return inLocale(content, locale);
}
