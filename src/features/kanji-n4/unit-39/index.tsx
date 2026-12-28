'use client';

import { unit39Strokes } from '@/constants/kanji-n4/strokes/unit-39.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit39Content } from './content.ts';
import { Unit39Picture } from './picture.tsx';

type Unit39Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit39Content;
};

/** Unit 39 of Kanji N4. */
export function Unit39({ unit, content }: Unit39Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit39Strokes}
      content={content}
      picture={<Unit39Picture picture={content.picture} />}
    />
  );
}
