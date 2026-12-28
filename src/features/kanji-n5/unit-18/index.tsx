'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { SeasonKanji, Unit18Content } from './content.ts';
import { SeasonScene, Unit18Picture } from './picture.tsx';

type Unit18Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit18Content;
};

/** Unit 18: the seasons, roads and buildings, health and driving. A figure of a task is a season. */
export function Unit18({ unit, content }: Unit18Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit18Picture picture={content.picture} />}
      renderFigure={(season) => <SeasonScene season={season as SeasonKanji} framed />}
    />
  );
}
