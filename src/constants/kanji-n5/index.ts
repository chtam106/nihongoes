import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';

/**
 * Kanji N5: kanji units that follow the N5 course lessons, laid out like a
 * workbook. This data is on its own (per the user's choice): it imports nothing
 * from `src/constants/kanji`, and nothing there reads it.
 */
export const KANJI_N5_PATH = '/kanji-n5';

export type KanjiN5Unit<T = string> = {
  id: string;
  number: number;
  /** What the unit is about, shown after its number: `Bài 1: Các thứ trong tuần`. */
  title: T;
  /** The kanji taught, in order. */
  kanji: string;
  /** Number of the first kanji in the whole series. */
  firstNumber: number;
  /** The N5 lesson to finish before this unit. */
  afterLesson: number;
};

/** Units that have a page. The content of a unit is written in `src/features/kanji-n5/unit-N/`. */
export const kanjiN5Units: readonly KanjiN5Unit<Bilingual>[] = [
  {
    id: 'unit-1',
    number: 1,
    title: {
      vi: 'Các thứ trong tuần',
      en: 'Days of the week'
    },
    kanji: '日月火水木金土山川田',
    firstNumber: 1,
    afterLesson: 5
  },
  {
    id: 'unit-2',
    number: 2,
    title: {
      vi: 'Số đếm, ngày tháng và giá tiền',
      en: 'Numbers, dates and prices'
    },
    kanji: '一二三四五六七八九十百千万円',
    firstNumber: 11,
    afterLesson: 5
  },
  {
    id: 'unit-3',
    number: 3,
    title: {
      vi: 'Nghề nghiệp, đất nước và con người',
      en: 'Jobs, countries and people'
    },
    kanji: '学生先会社員医者本中国人',
    firstNumber: 25,
    afterLesson: 5
  }
];

/** The units with their titles in one language. */
export function kanjiN5UnitsIn(locale: Locale): readonly KanjiN5Unit[] {
  return inLocale(kanjiN5Units, locale);
}

export function kanjiN5UnitPath(id: string): string {
  return `${KANJI_N5_PATH}/${id}`;
}

/** A unit by its id, with its title in one language. */
export function getKanjiN5Unit(id: string, locale: Locale): KanjiN5Unit | undefined {
  return kanjiN5UnitsIn(locale).find((unit) => unit.id === id);
}

export const KANJI_N5_SITEMAP_PATHS: string[] = [
  KANJI_N5_PATH,
  ...kanjiN5Units.map((unit) => kanjiN5UnitPath(unit.id))
];
