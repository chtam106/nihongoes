import { unit39Strokes } from '@/constants/kanji-n4/strokes/unit-39.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit39Content } from './content.ts';

checkN4Unit(39, getUnit39Content, unit39Strokes);
