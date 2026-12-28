import type { ReviewKind } from '@/constants/flashcards/collections.ts';
import { routes } from '@/constants/routes.ts';

/**
 * Review pages in display order (menu, home rows, daily prompt): vocabulary,
 * grammar, kanji, radicals, katakana, hiragana.
 */
export const REVIEW_KINDS: readonly ReviewKind[] = [
  'vocab',
  'grammar',
  'kanji',
  'radical',
  'katakana',
  'hiragana'
];

/** Pages that drill reading a script: the Japanese face is on the front by default. */
export const SCRIPT_REVIEW_KINDS: readonly ReviewKind[] = [
  'kanji',
  'radical',
  'hiragana',
  'katakana'
];

/** The review page of each kind. */
export const REVIEW_KIND_PATHS: Record<ReviewKind, string> = {
  vocab: routes.reviewVocabulary,
  kanji: routes.reviewKanji,
  radical: routes.reviewRadicals,
  grammar: routes.reviewGrammar,
  hiragana: routes.reviewHiragana,
  katakana: routes.reviewKatakana
};

/** The page title (`Ôn từ vựng`, `Ôn kanji`, ...) of each kind. */
export const REVIEW_KIND_TITLE_KEYS: Record<ReviewKind, string> = {
  vocab: 'flashcards.reviewVocabTitle',
  kanji: 'flashcards.reviewKanjiTitle',
  radical: 'flashcards.reviewRadicalTitle',
  grammar: 'flashcards.reviewGrammarTitle',
  hiragana: 'flashcards.reviewHiraganaTitle',
  katakana: 'flashcards.reviewKatakanaTitle'
};

/** The daily prompt button (`Ôn từ vựng (N)`) of each kind. */
/**
 * The import button and dialog title on each page that has the dialog
 * (`Thêm từ vựng vào danh sách ôn tập`, ...). Kana pages start from a ready chart instead.
 */
export const REVIEW_KIND_IMPORT_KEYS: Record<ReviewKind, string> = {
  vocab: 'flashcards.reviewImportVocab',
  kanji: 'flashcards.reviewImportKanji',
  radical: 'flashcards.reviewImportRadical',
  grammar: 'flashcards.reviewImportGrammar',
  hiragana: 'flashcards.reviewImportHiragana',
  katakana: 'flashcards.reviewImportKatakana'
};

/** The import dialog's starting group on each page that has the dialog. */
/**
 * Kinds a lesson import brings along: adding a JLPT lesson on the vocabulary page also
 * adds its grammar, and the other way round.
 */
export const REVIEW_KIND_IMPORT_ALONG: Partial<Record<ReviewKind, readonly ReviewKind[]>> = {
  vocab: ['grammar'],
  grammar: ['vocab']
};

export const REVIEW_KIND_IMPORT_GROUPS: Partial<Record<ReviewKind, string>> = {
  vocab: 'n5',
  kanji: 'kanji-n5',
  radical: 'radicals',
  grammar: 'n5'
};

/**
 * Pages whose whole chart is ready without importing: the built-in collection
 * that holds it. Its cards join the review list only when the learner starts.
 */
export const REVIEW_KIND_CHART_COLLECTIONS: Partial<Record<ReviewKind, string>> = {
  hiragana: 'default-hiragana',
  katakana: 'default-katakana'
};
