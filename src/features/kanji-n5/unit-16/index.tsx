'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit16Content } from './content.ts';
import { Unit16Picture } from './picture.tsx';

type Unit16Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit16Content;
};

/** Unit 16: thinking, saying and knowing. */
export function Unit16({ unit, content }: Unit16Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit16Picture picture={content.picture} />}
    />
  );
}
