'use client';

import { unit43Strokes } from '@/constants/kanji-n4/strokes/unit-43.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit43Content } from './content.ts';
import { Unit43Picture } from './picture.tsx';

type Unit43Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit43Content;
};

/** Unit 43 of Kanji N4. */
export function Unit43({ unit, content }: Unit43Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit43Strokes}
      content={content}
      picture={<Unit43Picture picture={content.picture} />}
    />
  );
}
