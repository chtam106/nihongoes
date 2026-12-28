import { unit38Strokes } from '@/constants/kanji-n4/strokes/unit-38.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit38Content } from './content.ts';

checkN4Unit(38, getUnit38Content, unit38Strokes);
