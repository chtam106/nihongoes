import type { RubyText } from '@/utils/ruby-text.ts';
import type { BookWord } from './word-card.tsx';

/** A sentence with a word between `__` and the readings to choose from. */
export type SentenceQuestion<T = string> = {
  ja: string;
  meaning: T;
  choices: string[];
  answer: string;
};

/** An empty box with its reading above, and the kanji to choose from. */
export type KanjiQuestion<T = string> = {
  reading: string;
  after: RubyText;
  choices: string[];
  answer: string;
  word: BookWord<T>;
};

/** One kanji and the meanings to choose from. */
export type MeaningQuestion<T = string> = {
  kanji: string;
  choices: T[];
  answer: T;
  word: BookWord<T>;
};
