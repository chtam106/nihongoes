'use client';

import { unit45Strokes } from '@/constants/kanji-n4/strokes/unit-45.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit45Content } from './content.ts';
import { Unit45Picture } from './picture.tsx';

type Unit45Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit45Content;
};

/** Unit 45 of Kanji N4. */
export function Unit45({ unit, content }: Unit45Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit45Strokes}
      content={content}
      picture={<Unit45Picture picture={content.picture} />}
    />
  );
}
