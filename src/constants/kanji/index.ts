import {
  COMMON_RADICAL_MIN_KANJI,
  COMMON_RADICAL_NUMBERS,
  commonRadicalsInStrokeOrder,
  confusableRadicalsOf,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  getRadicalStrokeIndex,
  groupRadicalsByStrokes,
  isCommonRadical,
  RADICAL_COUNT,
  radicalLooksLike,
  radicalsIn,
  radicalsInStrokeOrder,
  type Radical,
  type RadicalConfusables,
  type RadicalStrokeGroup
} from './radicals.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { KanjiComponent, KanjiEntry } from './types.ts';

export * from './types.ts';
export {
  COMMON_RADICAL_MIN_KANJI,
  COMMON_RADICAL_NUMBERS,
  commonRadicalsInStrokeOrder,
  confusableRadicalsOf,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  isCommonRadical,
  RADICAL_COUNT,
  radicalLooksLike,
  radicalsIn,
  radicalsInStrokeOrder,
  groupRadicalsByStrokes,
  getRadicalStrokeIndex
};
export type { Radical, RadicalConfusables, RadicalStrokeGroup };
export { kanjiTrackMetaIn, type KanjiTrackMeta, type KanjiTrackSlug } from './track-meta.ts';
export type { KanjiTrack } from './tracks.ts';

export const KANJI_BASE_PATH = '/kanji';

/** Show the On/Kun reading rows on kanji cards and the readings explainer (set false to hide them). */
export const KANJI_SHOW_ON_KUN_READINGS = true;

/** Show the non-radical parts row and its lesson legend. */
export const KANJI_SHOW_COMPONENTS = false;

export const KANJI_RADICALS_PATH = `${KANJI_BASE_PATH}/radicals`;

export const KANJI_RADICALS_QUIZ_PATH = `${KANJI_RADICALS_PATH}/quiz`;

/** The radical with this Kangxi number (1-214). */
export function getRadicalByNumber(number: number, locale: Locale): Radical | undefined {
  const radicals = radicalsIn(locale);

  return radicals[number - 1]?.number === number
    ? radicals[number - 1]
    : radicals.find((radical) => radical.number === number);
}

/**
 * The radical a kanji part stands for: the main radical by its Kangxi number,
 * any other part by its glyph (阝 alone cannot tell 邑 from 阜).
 */
export function getPartRadical(part: KanjiComponent, locale: Locale): Radical | undefined {
  return part.role === 'radical'
    ? getRadicalByNumber(part.radical, locale)
    : getRadicalByChar(part.char, locale);
}

/** Find a radical by its standalone character or any of its combining variants. */
export function getRadicalByChar(char: string, locale: Locale): Radical | undefined {
  return radicalsIn(locale).find(
    (radical) => radical.char === char || radical.variants?.includes(char)
  );
}

/**
 * Render a `Hán-Việt - nghĩa` Vietnamese meaning as `[Hán-Việt] nghĩa` (with the
 * Hán-Việt reading capitalized). Strings without the ` - ` separator (e.g. any
 * English meaning) are returned unchanged.
 */
export function formatKanjiMeaning(value: string): string {
  const separator = ' - ';
  const index = value.indexOf(separator);

  if (index === -1) {
    return value;
  }

  const hanViet = value.slice(0, index).trim();
  const rest = value.slice(index + separator.length).trim();

  if (!hanViet || !rest) {
    return value;
  }

  const capitalized = hanViet.charAt(0).toUpperCase() + hanViet.slice(1);

  return `[${capitalized}] ${rest}`;
}

/** A kun reading for display: okurigana after the dot goes in brackets (`ひと.つ` -> `ひと（つ）`). */
export function formatKunReading(reading: string): string {
  const [base, okurigana] = reading.split('.');

  return okurigana ? `${base}（${okurigana}）` : base;
}

/**
 * Kun readings for display: a bare stem is left out when a reading with okurigana
 * starts with it (`ひと` next to `ひと.つ` shows only `ひと（つ）`), so the card does
 * not repeat the stem while the data keeps every reading.
 */
export function formatKunReadings(kunyomi: string[]): string[] {
  const withOkurigana = new Set(
    kunyomi.filter((reading) => reading.includes('.')).map((reading) => reading.split('.')[0])
  );

  return kunyomi
    .filter((reading) => reading.includes('.') || !withOkurigana.has(reading))
    .map(formatKunReading);
}

/** Capitalize a Hán-Việt reading for display (`nhất nguyệt` -> `Nhất nguyệt`). */
export function capitalizeHanViet(hanViet: string): string {
  return hanViet.charAt(0).toUpperCase() + hanViet.slice(1);
}

/**
 * Split a `Hán-Việt - nghĩa` kanji meaning into its Hán-Việt (capitalized) and
 * the meaning after it. A string without the ` - ` separator has no Hán-Việt.
 */
export function splitKanjiMeaning(value: string): { hanViet: string | null; meaning: string } {
  const separator = ' - ';
  const index = value.indexOf(separator);
  const hanViet = index === -1 ? '' : value.slice(0, index).trim();
  const rest = index === -1 ? '' : value.slice(index + separator.length).trim();

  if (!hanViet || !rest) {
    return {
      hanViet: null,
      meaning: value
    };
  }

  return {
    hanViet: capitalizeHanViet(hanViet),
    meaning: rest
  };
}

/**
 * `[Thất] bảy (số 7)`: a Vietnamese word meaning with the Hán-Việt in front, capitalized like
 * `formatKanjiMeaning`. Used for a word that is one kanji, which shows no kanji list (per the
 * user's choice). Without a Hán-Việt the meaning is returned unchanged.
 */
export function formatExampleMeaning(meaning: string, hanViet: string | undefined): string {
  return hanViet ? `[${capitalizeHanViet(hanViet)}] ${meaning}` : meaning;
}

/** True for a word that is a single kanji (七, 店): it shows its Hán-Việt with the meaning instead of a kanji list. */
export function isSingleKanjiWord(word: string | undefined): boolean {
  return Boolean(word && /^\p{Script=Han}$/u.test(word));
}

/**
 * How a kanji is read as a word on its own (本: ほん), from its example that is the kanji alone;
 * null when it is no such word (学), so there is nothing to read aloud.
 */
export function standaloneKanjiReading({
  char,
  examples
}: Pick<KanjiEntry, 'char' | 'examples'>): string | null {
  const word = examples.find(({ parts }) => parts.length === 1 && parts[0]!.text === char);

  return word?.parts[0]!.reading ?? null;
}

export function kanjiTrackPath(trackSlug: string): string {
  return `${KANJI_BASE_PATH}/${trackSlug}`;
}

export function kanjiLessonPath(trackSlug: string, id: string): string {
  return `${kanjiTrackPath(trackSlug)}/${id}`;
}

export function kanjiQuizPath(trackSlug: string, id: string): string {
  return `${kanjiLessonPath(trackSlug, id)}/quiz`;
}

export function kanjiWritingPath(trackSlug: string, id: string): string {
  return `${kanjiLessonPath(trackSlug, id)}/writing`;
}
