'use client';

import { unit34Strokes } from '@/constants/kanji-n4/strokes/unit-34.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit34Content } from './content.ts';
import { Unit34Picture } from './picture.tsx';

type Unit34Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit34Content;
};

/** Unit 34 of Kanji N4. */
export function Unit34({ unit, content }: Unit34Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit34Strokes}
      content={content}
      picture={<Unit34Picture picture={content.picture} />}
    />
  );
}
