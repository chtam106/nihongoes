'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit13Content } from './content.ts';
import { Unit13Picture } from './picture.tsx';

type Unit13Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit13Content;
};

/** Unit 13: opposites such as bright and dark, long and short. */
export function Unit13({ unit, content }: Unit13Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit13Picture picture={content.picture} />}
    />
  );
}
