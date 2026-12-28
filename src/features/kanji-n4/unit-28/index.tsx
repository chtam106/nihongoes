'use client';

import { unit28Strokes } from '@/constants/kanji-n4/strokes/unit-28.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit28Content } from './content.ts';
import { Unit28Picture } from './picture.tsx';

type Unit28Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit28Content;
};

/** Unit 28 of Kanji N4. */
export function Unit28({ unit, content }: Unit28Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit28Strokes}
      content={content}
      picture={<Unit28Picture picture={content.picture} />}
    />
  );
}
