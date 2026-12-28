import { unit45Strokes } from '@/constants/kanji-n4/strokes/unit-45.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit45Content } from './content.ts';

checkN4Unit(45, getUnit45Content, unit45Strokes);
