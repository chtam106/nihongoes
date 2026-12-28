'use client';

import { unit49Strokes } from '@/constants/kanji-n4/strokes/unit-49.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit49Content } from './content.ts';
import { Unit49Picture } from './picture.tsx';

type Unit49Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit49Content;
};

/** Unit 49 of Kanji N4. */
export function Unit49({ unit, content }: Unit49Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit49Strokes}
      content={content}
      picture={<Unit49Picture picture={content.picture} />}
    />
  );
}
