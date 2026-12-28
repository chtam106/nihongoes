'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit8Content } from './content.ts';
import { TaskFigure, Unit8Picture } from './picture.tsx';

type Unit8Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit8Content;
};

/** Unit 8: positions, men and women. The figures of the second task show where a dog is. */
export function Unit8({ unit, content }: Unit8Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit8Picture picture={content.picture} />}
      renderFigure={(name) => <TaskFigure name={name} />}
    />
  );
}
