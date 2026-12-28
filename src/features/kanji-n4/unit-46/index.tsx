'use client';

import { unit46Strokes } from '@/constants/kanji-n4/strokes/unit-46.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit46Content } from './content.ts';
import { Unit46Picture } from './picture.tsx';

type Unit46Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit46Content;
};

/** Unit 46 of Kanji N4. */
export function Unit46({ unit, content }: Unit46Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit46Strokes}
      content={content}
      picture={<Unit46Picture picture={content.picture} />}
    />
  );
}
