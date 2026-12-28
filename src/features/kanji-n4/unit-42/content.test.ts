import { unit42Strokes } from '@/constants/kanji-n4/strokes/unit-42.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit42Content } from './content.ts';

checkN4Unit(42, getUnit42Content, unit42Strokes);
