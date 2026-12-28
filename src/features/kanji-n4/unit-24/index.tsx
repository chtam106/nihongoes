'use client';

import { unit24Strokes } from '@/constants/kanji-n4/strokes/unit-24.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit24Content } from './content.ts';
import { Unit24Picture } from './picture.tsx';

type Unit24Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit24Content;
};

/** Unit 24 of Kanji N4. */
export function Unit24({ unit, content }: Unit24Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit24Strokes}
      content={content}
      picture={<Unit24Picture picture={content.picture} />}
    />
  );
}
