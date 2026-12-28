'use client';

import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit23Content } from './content.ts';
import { Unit23Picture } from './picture.tsx';

type Unit23Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit23Content;
};

/** Unit 23 of Kanji N4. */
export function Unit23({ unit, content }: Unit23Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit23Picture picture={content.picture} />}
    />
  );
}
