import { unit50Strokes } from '@/constants/kanji-n4/strokes/unit-50.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit50Content } from './content.ts';

checkN4Unit(50, getUnit50Content, unit50Strokes);
