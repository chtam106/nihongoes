import type { GrammarExample, RubyText } from '@/types/course.ts';

export type ReferenceArticle = {
  id: string;
  title: string;
  intro?: string;
  paragraphs: string[];
  subsections?: ReferenceArticleSubsection[];
  examples?: GrammarExample[];
};

export type ReferenceArticleSubsection = {
  title: string;
  paragraphs: string[];
  examples?: GrammarExample[];
};

export type ReferenceTableCell = {
  ja?: RubyText;
  meaning?: string;
  speech?: string;
  text?: string;
  label?: string;
  /** i18n key under `course.*` for a row label (e.g. question rows). */
  labelKey?: string;
};

export type ReferenceTableSection = {
  id: string;
  title: string;
  intro?: string;
  columns: string[];
  rows: ReferenceTableCell[][];
  /** When true, first cell in each row is a row label (number, ?, etc.). */
  rowLabelColumn?: boolean;
};

export type VerbMasuRow = {
  surface: string;
  reading: string;
  te: string;
  dict: string;
  context?: string;
};

export type VerbNaiRow = {
  naiStem: string;
  nai: string;
  ta: string;
  meaning: string;
  lesson: number;
};

export type N5ReferenceContent = {
  title: string;
  intro: string;
  columns: ReferenceArticle[];
  appendix: ReferenceTableSection[];
  verbs: {
    group1: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
    group2: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
    group3: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
  };
};
