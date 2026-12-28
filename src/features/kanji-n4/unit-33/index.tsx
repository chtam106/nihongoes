'use client';

import { unit33Strokes } from '@/constants/kanji-n4/strokes/unit-33.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit33Content } from './content.ts';
import { Unit33Picture } from './picture.tsx';

type Unit33Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit33Content;
};

/** Unit 33 of Kanji N4. */
export function Unit33({ unit, content }: Unit33Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit33Strokes}
      content={content}
      picture={<Unit33Picture picture={content.picture} />}
    />
  );
}
