'use client';

import { unit41Strokes } from '@/constants/kanji-n4/strokes/unit-41.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit41Content } from './content.ts';
import { Unit41Picture } from './picture.tsx';

type Unit41Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit41Content;
};

/** Unit 41 of Kanji N4. */
export function Unit41({ unit, content }: Unit41Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit41Strokes}
      content={content}
      picture={<Unit41Picture picture={content.picture} />}
    />
  );
}
