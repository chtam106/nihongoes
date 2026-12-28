import {
  collectKanjiSpeech,
  type KanjiContent,
  type KanjiSpeech
} from '@/features/kanji-n5/spoken-texts.ts';
import { KANJI_N4_CONTENTS } from './contents.ts';
import { getUnit21Content } from './unit-21/content.ts';
import { getUnit22Content } from './unit-22/content.ts';

/** Units 21 to 50, in order. */
const CONTENTS: KanjiContent[] = [
  getUnit21Content,
  getUnit22Content,
  ...Object.values(KANJI_N4_CONTENTS)
];

/** Everything the Kanji N4 units read aloud, collected like the Kanji N5 ones. No picture has a speaking person. */
export const collectKanjiN4Speech = (from?: number, to?: number): KanjiSpeech =>
  collectKanjiSpeech(CONTENTS, 21, {}, from, to);
