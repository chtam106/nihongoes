'use client';

import { unit50Strokes } from '@/constants/kanji-n4/strokes/unit-50.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit50Content } from './content.ts';
import { Unit50Picture } from './picture.tsx';

type Unit50Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit50Content;
};

/** Unit 50 of Kanji N4. */
export function Unit50({ unit, content }: Unit50Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit50Strokes}
      content={content}
      picture={<Unit50Picture picture={content.picture} />}
    />
  );
}
