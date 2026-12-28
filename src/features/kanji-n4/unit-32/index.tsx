'use client';

import { unit32Strokes } from '@/constants/kanji-n4/strokes/unit-32.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit32Content } from './content.ts';
import { Unit32Picture } from './picture.tsx';

type Unit32Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit32Content;
};

/** Unit 32 of Kanji N4. */
export function Unit32({ unit, content }: Unit32Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit32Strokes}
      content={content}
      picture={<Unit32Picture picture={content.picture} />}
    />
  );
}
