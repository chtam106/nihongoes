'use client';

import { unit36Strokes } from '@/constants/kanji-n4/strokes/unit-36.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit36Content } from './content.ts';
import { Unit36Picture } from './picture.tsx';

type Unit36Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit36Content;
};

/** Unit 36 of Kanji N4. */
export function Unit36({ unit, content }: Unit36Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit36Strokes}
      content={content}
      picture={<Unit36Picture picture={content.picture} />}
    />
  );
}
