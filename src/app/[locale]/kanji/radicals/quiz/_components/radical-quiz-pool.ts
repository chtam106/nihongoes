import { storageKey } from '@/constants/site.ts';
import {
  commonRadicalsInStrokeOrder,
  confusableRadicalsOf,
  RADICAL_COUNT,
  radicalLooksLike,
  radicalsInStrokeOrder,
  type Radical
} from '@/constants/kanji/index.ts';
import type { Locale } from '@/i18n/locale.ts';

/** How far apart the selectable range endpoints are. The last radical is always a "to" option. */
export const RADICAL_QUIZ_POOL_STEP = 10;

export const RADICAL_QUIZ_POOL_STORAGE_KEY = storageKey('RADICAL_QUIZ_POOL');

export type RadicalQuizRange = {
  from: number;
  to: number;
};

/** Start of each block of 10: 1, 11, 21, ... */
export function radicalQuizFromOptions(total = RADICAL_COUNT): number[] {
  const options: number[] = [];

  for (let start = 1; start <= total; start += RADICAL_QUIZ_POOL_STEP) {
    options.push(start);
  }

  return options;
}

/** End of each block of 10: 10, 20, ... then the last radical. */
export function radicalQuizToOptions(total = RADICAL_COUNT): number[] {
  if (total <= 0) {
    return [];
  }

  const options: number[] = [];

  for (let end = RADICAL_QUIZ_POOL_STEP; end < total; end += RADICAL_QUIZ_POOL_STEP) {
    options.push(end);
  }

  options.push(total);

  return options;
}

/**
 * End of the 10-radical block that starts at `from` (1 → 10, 11 → 20).
 * The last block stops on the final radical (211 → 214).
 */
export function radicalQuizToAfterFrom(from: number, total = RADICAL_COUNT): number {
  const preferred = from + RADICAL_QUIZ_POOL_STEP - 1;
  const toOptions = radicalQuizToOptions(total);

  return toOptions.find((option) => option >= preferred) ?? toOptions.at(-1) ?? preferred;
}

export const DEFAULT_RADICAL_QUIZ_RANGE: RadicalQuizRange = {
  from: radicalQuizFromOptions()[0] ?? 1,
  to: RADICAL_COUNT
};

export function sanitizeRadicalQuizRange(value: unknown): RadicalQuizRange {
  const fromOptions = radicalQuizFromOptions();
  const toOptions = radicalQuizToOptions();

  if (!value || typeof value !== 'object') {
    return DEFAULT_RADICAL_QUIZ_RANGE;
  }

  const record = value as Record<string, unknown>;
  const from = record.from;
  const to = record.to;

  if (
    typeof from === 'number' &&
    typeof to === 'number' &&
    fromOptions.includes(from) &&
    toOptions.includes(to) &&
    from <= to
  ) {
    return {
      from,
      to
    };
  }

  return DEFAULT_RADICAL_QUIZ_RANGE;
}

/** What the quiz asks: the common radicals, or a range of the list (kept for when `common` is off). */
export type RadicalQuizPool = RadicalQuizRange & {
  common: boolean;
};

/** A first visit starts on the common radicals, not on all 214. */
export const DEFAULT_RADICAL_QUIZ_POOL: RadicalQuizPool = {
  common: true,
  ...DEFAULT_RADICAL_QUIZ_RANGE
};

/** A range stored before the common radicals existed has no `common`: it stays a range. */
export function sanitizeRadicalQuizPool(value: unknown): RadicalQuizPool {
  if (!value || typeof value !== 'object') {
    return DEFAULT_RADICAL_QUIZ_POOL;
  }

  return {
    common: (value as Record<string, unknown>).common === true,
    ...sanitizeRadicalQuizRange(value)
  };
}

/**
 * Radicals at 1-based positions `from`..`to` in the default stroke-grouped list
 * (same order as the radicals page), not by Kangxi number.
 */
export function radicalsForQuizRange(range: RadicalQuizRange, locale: Locale): Radical[] {
  const { from, to } = sanitizeRadicalQuizRange(range);

  return radicalsInStrokeOrder(locale).slice(from - 1, to);
}

/** The radicals a pool asks, in the order of the radicals page. */
export function radicalsForQuizPool(pool: RadicalQuizPool, locale: Locale): Radical[] {
  return pool.common ? commonRadicalsInStrokeOrder(locale) : radicalsForQuizRange(pool, locale);
}

/** One quiz prompt glyph: the standalone form and each combining variant. */
export type RadicalQuizPrompt = {
  radical: Radical;
  glyph: string;
};

/**
 * Expand a radical pool into quiz prompts: each radical's `char`, plus every
 * `variants` entry (e.g. 人 and 亻 are separate questions with the same meaning).
 */
export function radicalQuizPrompts(pool: Radical[]): RadicalQuizPrompt[] {
  return pool.flatMap((radical) => [
    {
      radical,
      glyph: radical.char
    },
    ...(radical.variants ?? []).map((glyph) => ({
      radical,
      glyph
    }))
  ]);
}

/**
 * The three wrong answers of a prompt, from the same pool. Never a radical that could be taken
 * for the glyph shown (阝 is 邑 and 阜; ⺼ looks like 月): the question must have one answer.
 * Radicals easily confused with the right one come first, so the learner has to look closely.
 */
export function radicalQuizDistractors(
  pool: Radical[],
  { radical, glyph }: RadicalQuizPrompt,
  locale: Locale,
  shuffle: <T>(items: T[]) => T[]
): Radical[] {
  const candidates = pool.filter(
    (item) => item.number !== radical.number && !radicalLooksLike(item, glyph)
  );
  const confusable = new Set(
    confusableRadicalsOf(radical, locale)?.radicals.map((item) => item.number)
  );

  return [
    ...shuffle(candidates.filter((item) => confusable.has(item.number))),
    ...shuffle(candidates.filter((item) => !confusable.has(item.number)))
  ].slice(0, 3);
}
