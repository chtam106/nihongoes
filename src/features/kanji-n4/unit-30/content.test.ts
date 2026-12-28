import { unit30Strokes } from '@/constants/kanji-n4/strokes/unit-30.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit30Content } from './content.ts';

checkN4Unit(30, getUnit30Content, unit30Strokes);
