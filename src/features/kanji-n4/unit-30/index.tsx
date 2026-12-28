'use client';

import { unit30Strokes } from '@/constants/kanji-n4/strokes/unit-30.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit30Content } from './content.ts';
import { Unit30Picture } from './picture.tsx';

type Unit30Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit30Content;
};

/** Unit 30 of Kanji N4. */
export function Unit30({ unit, content }: Unit30Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit30Strokes}
      content={content}
      picture={<Unit30Picture picture={content.picture} />}
    />
  );
}
