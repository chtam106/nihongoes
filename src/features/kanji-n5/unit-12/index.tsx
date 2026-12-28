'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit12Content } from './content.ts';
import { Unit12Picture } from './picture.tsx';

type Unit12Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit12Content;
};

/** Unit 12: walking, waiting, going in and out, making and selling. */
export function Unit12({ unit, content }: Unit12Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit12Picture picture={content.picture} />}
    />
  );
}
