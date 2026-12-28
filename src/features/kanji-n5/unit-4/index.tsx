'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { ClockFace } from '@/features/kanji-n5/clock-face.tsx';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit4Content } from './content.ts';
import { Unit4Picture } from './picture.tsx';

type Unit4Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit4Content;
};

/** Unit 4: the parts of the day and the time. A figure of a task is a time, shown on a clock. */
export function Unit4({ unit, content }: Unit4Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit4Picture picture={content.picture} />}
      renderFigure={(time) => {
        const [hour, minute] = time.split(':').map(Number);

        return (
          <ClockFace hour={hour} minute={minute} label={`${content.picture.clockLabel} ${time}`} />
        );
      }}
    />
  );
}
