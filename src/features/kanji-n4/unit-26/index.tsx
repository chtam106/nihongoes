'use client';

import { unit26Strokes } from '@/constants/kanji-n4/strokes/unit-26.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit26Content } from './content.ts';
import { Unit26Picture } from './picture.tsx';

type Unit26Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit26Content;
};

/** Unit 26 of Kanji N4. */
export function Unit26({ unit, content }: Unit26Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit26Strokes}
      content={content}
      picture={<Unit26Picture picture={content.picture} />}
    />
  );
}
