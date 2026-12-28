'use client';

import { unit37Strokes } from '@/constants/kanji-n4/strokes/unit-37.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit37Content } from './content.ts';
import { Unit37Picture } from './picture.tsx';

type Unit37Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit37Content;
};

/** Unit 37 of Kanji N4. */
export function Unit37({ unit, content }: Unit37Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit37Strokes}
      content={content}
      picture={<Unit37Picture picture={content.picture} />}
    />
  );
}
