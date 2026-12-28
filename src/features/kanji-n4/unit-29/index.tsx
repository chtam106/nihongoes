'use client';

import { unit29Strokes } from '@/constants/kanji-n4/strokes/unit-29.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit29Content } from './content.ts';
import { Unit29Picture } from './picture.tsx';

type Unit29Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit29Content;
};

/** Unit 29 of Kanji N4. */
export function Unit29({ unit, content }: Unit29Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit29Strokes}
      content={content}
      picture={<Unit29Picture picture={content.picture} />}
    />
  );
}
