/**
 * Kanji N5: kanji units that follow the N5 course lessons, laid out like a
 * workbook. This data is on its own (per the user's choice): it imports nothing
 * from `src/constants/kanji`, and nothing there reads it.
 */
export const KANJI_N5_PATH = '/kanji-n5';

export type KanjiN5Unit = {
  id: string;
  number: number;
  /** The kanji taught, in order. */
  kanji: string;
  /** Number of the first kanji in the whole series. */
  firstNumber: number;
  /** The N5 lesson to finish before this unit. */
  afterLesson: number;
};

/** Units that have a page. The content of a unit is written in its own route folder. */
export const kanjiN5Units: readonly KanjiN5Unit[] = [
  {
    id: 'unit-1',
    number: 1,
    kanji: '日月火水木金土山川田',
    firstNumber: 1,
    afterLesson: 5
  }
];

export function kanjiN5UnitPath(id: string): string {
  return `${KANJI_N5_PATH}/${id}`;
}

export function getKanjiN5Unit(id: string): KanjiN5Unit | undefined {
  return kanjiN5Units.find((unit) => unit.id === id);
}

export const KANJI_N5_SITEMAP_PATHS: string[] = [
  KANJI_N5_PATH,
  ...kanjiN5Units.map((unit) => kanjiN5UnitPath(unit.id))
];
