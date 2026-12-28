'use client';

import { unit48Strokes } from '@/constants/kanji-n4/strokes/unit-48.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit48Content } from './content.ts';
import { Unit48Picture } from './picture.tsx';

type Unit48Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit48Content;
};

/** Unit 48 of Kanji N4. */
export function Unit48({ unit, content }: Unit48Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit48Strokes}
      content={content}
      picture={<Unit48Picture picture={content.picture} />}
    />
  );
}
