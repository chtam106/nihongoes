import type { ViText, GrammarExample, RubyText } from '@/types/course.ts';

export type ReferenceArticle = {
  id: string;
  title: ViText;
  intro?: ViText;
  paragraphs: ViText[];
  subsections?: ReferenceArticleSubsection[];
  examples?: GrammarExample[];
};

export type ReferenceArticleSubsection = {
  title: ViText;
  paragraphs: ViText[];
  examples?: GrammarExample[];
};

export type ReferenceTableCell = {
  ja?: RubyText;
  meaning?: ViText;
  speech?: string;
  text?: ViText;
  label?: string;
  /** i18n key under `course.*` for a row label (e.g. question rows). */
  labelKey?: string;
};

export type ReferenceTableSection = {
  id: string;
  title: ViText;
  intro?: ViText;
  columns: ViText[];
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
  meaning: ViText;
  lesson: number;
};

export type N5ReferenceContent = {
  title: ViText;
  intro: ViText;
  columns: ReferenceArticle[];
  appendix: ReferenceTableSection[];
  verbs: {
    group1: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
    group2: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
    group3: { masu: VerbMasuRow[]; nai: VerbNaiRow[] };
  };
};
