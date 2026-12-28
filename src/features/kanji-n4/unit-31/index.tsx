'use client';

import { unit31Strokes } from '@/constants/kanji-n4/strokes/unit-31.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit31Content } from './content.ts';
import { Unit31Picture } from './picture.tsx';

type Unit31Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit31Content;
};

/** Unit 31 of Kanji N4. */
export function Unit31({ unit, content }: Unit31Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit31Strokes}
      content={content}
      picture={<Unit31Picture picture={content.picture} />}
    />
  );
}
