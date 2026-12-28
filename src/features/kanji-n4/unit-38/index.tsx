'use client';

import { unit38Strokes } from '@/constants/kanji-n4/strokes/unit-38.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit38Content } from './content.ts';
import { Unit38Picture } from './picture.tsx';

type Unit38Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit38Content;
};

/** Unit 38 of Kanji N4. */
export function Unit38({ unit, content }: Unit38Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit38Strokes}
      content={content}
      picture={<Unit38Picture picture={content.picture} />}
    />
  );
}
