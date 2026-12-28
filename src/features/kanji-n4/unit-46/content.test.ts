import { unit46Strokes } from '@/constants/kanji-n4/strokes/unit-46.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit46Content } from './content.ts';

checkN4Unit(46, getUnit46Content, unit46Strokes);
