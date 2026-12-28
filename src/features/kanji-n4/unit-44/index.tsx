'use client';

import { unit44Strokes } from '@/constants/kanji-n4/strokes/unit-44.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit44Content } from './content.ts';
import { Unit44Picture } from './picture.tsx';

type Unit44Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit44Content;
};

/** Unit 44 of Kanji N4. */
export function Unit44({ unit, content }: Unit44Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit44Strokes}
      content={content}
      picture={<Unit44Picture picture={content.picture} />}
    />
  );
}
