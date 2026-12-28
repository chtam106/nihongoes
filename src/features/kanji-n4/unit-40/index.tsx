'use client';

import { unit40Strokes } from '@/constants/kanji-n4/strokes/unit-40.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit40Content } from './content.ts';
import { Unit40Picture } from './picture.tsx';

type Unit40Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit40Content;
};

/** Unit 40 of Kanji N4. */
export function Unit40({ unit, content }: Unit40Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit40Strokes}
      content={content}
      picture={<Unit40Picture picture={content.picture} />}
    />
  );
}
