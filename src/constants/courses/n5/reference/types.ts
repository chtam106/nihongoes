import type { GrammarExample, RubyText } from '@/types/course.ts';

export type ReferenceArticle<T = string> = {
  id: string;
  title: T;
  intro?: T;
  paragraphs: T[];
  subsections?: ReferenceArticleSubsection<T>[];
  examples?: GrammarExample<T>[];
};

export type ReferenceArticleSubsection<T = string> = {
  title: T;
  paragraphs: T[];
  examples?: GrammarExample<T>[];
};

export type ReferenceTableCell<T = string> = {
  ja?: RubyText;
  meaning?: T;
  speech?: string;
  text?: T;
  /** A row label; a plain string when it is only a number. */
  label?: T | string;
  /** i18n key under `course.*` for a row label (e.g. question rows). */
  labelKey?: string;
};

export type ReferenceTableSection<T = string> = {
  id: string;
  title: T;
  intro?: T;
  columns: T[];
  rows: ReferenceTableCell<T>[][];
  /** When true, first cell in each row is a row label (number, ?, etc.). */
  rowLabelColumn?: boolean;
};

export type VerbMasuRow = {
  surface: string;
  reading: string;
  te: string;
  dict: string;
  /** Read aloud in place of `surface`, whose clip another verb written the same already has. */
  speech?: string;
  context?: string;
};

export type VerbNaiRow<T = string> = {
  naiStem: string;
  nai: string;
  ta: string;
  meaning: T;
  lesson: number;
};

export type N5ReferenceContent<T = string> = {
  title: T;
  intro: T;
  columns: ReferenceArticle<T>[];
  appendix: ReferenceTableSection<T>[];
  verbs: {
    group1: { masu: VerbMasuRow[]; nai: VerbNaiRow<T>[] };
    group2: { masu: VerbMasuRow[]; nai: VerbNaiRow<T>[] };
    group3: { masu: VerbMasuRow[]; nai: VerbNaiRow<T>[] };
  };
};
