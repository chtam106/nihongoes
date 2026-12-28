'use client';

import { unit35Strokes } from '@/constants/kanji-n4/strokes/unit-35.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit35Content } from './content.ts';
import { Unit35Picture } from './picture.tsx';

type Unit35Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit35Content;
};

/** Unit 35 of Kanji N4. */
export function Unit35({ unit, content }: Unit35Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit35Strokes}
      content={content}
      picture={<Unit35Picture picture={content.picture} />}
    />
  );
}
