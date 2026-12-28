import { unit32Strokes } from '@/constants/kanji-n4/strokes/unit-32.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit32Content } from './content.ts';

checkN4Unit(32, getUnit32Content, unit32Strokes);
