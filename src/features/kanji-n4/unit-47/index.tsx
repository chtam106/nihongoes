'use client';

import { unit47Strokes } from '@/constants/kanji-n4/strokes/unit-47.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit47Content } from './content.ts';
import { Unit47Picture } from './picture.tsx';

type Unit47Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit47Content;
};

/** Unit 47 of Kanji N4. */
export function Unit47({ unit, content }: Unit47Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit47Strokes}
      content={content}
      picture={<Unit47Picture picture={content.picture} />}
    />
  );
}
