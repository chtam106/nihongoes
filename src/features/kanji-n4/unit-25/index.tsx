'use client';

import { unit25Strokes } from '@/constants/kanji-n4/strokes/unit-25.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit25Content } from './content.ts';
import { Unit25Picture } from './picture.tsx';

type Unit25Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit25Content;
};

/** Unit 25 of Kanji N4. */
export function Unit25({ unit, content }: Unit25Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit25Strokes}
      content={content}
      picture={<Unit25Picture picture={content.picture} />}
    />
  );
}
