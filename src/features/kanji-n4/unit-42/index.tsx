'use client';

import { unit42Strokes } from '@/constants/kanji-n4/strokes/unit-42.ts';
import { UnitSheets, type SheetUnit } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit42Content } from './content.ts';
import { Unit42Picture } from './picture.tsx';

type Unit42Props = {
  unit: SheetUnit;
  /** The page in one language, picked by the server page. */
  content: Unit42Content;
};

/** Unit 42 of Kanji N4. */
export function Unit42({ unit, content }: Unit42Props) {
  return (
    <UnitSheets
      unit={unit}
      strokes={unit42Strokes}
      content={content}
      picture={<Unit42Picture picture={content.picture} />}
    />
  );
}
