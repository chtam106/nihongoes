import { unit41Strokes } from '@/constants/kanji-n4/strokes/unit-41.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit41Content } from './content.ts';

checkN4Unit(41, getUnit41Content, unit41Strokes);
