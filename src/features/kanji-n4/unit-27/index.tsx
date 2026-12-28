'use client';

import { unit27Strokes } from '@/constants/kanji-n4/strokes/unit-27.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit27Content } from './content.ts';
import { Unit27Picture } from './picture.tsx';

type Unit27Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit27Content;
};

/** Unit 27 of Kanji N4. */
export function Unit27({ unit, content }: Unit27Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit27Strokes}
      content={content}
      picture={<Unit27Picture picture={content.picture} />}
    />
  );
}
