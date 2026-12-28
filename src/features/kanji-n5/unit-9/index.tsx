'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit9Content } from './content.ts';
import { Unit9Picture } from './picture.tsx';

type Unit9Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit9Content;
};

/** Unit 9: what we do every day. */
export function Unit9({ unit, content }: Unit9Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit9Picture picture={content.picture} />}
    />
  );
}
