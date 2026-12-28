import { unit25Strokes } from '@/constants/kanji-n4/strokes/unit-25.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit25Content } from './content.ts';

checkN4Unit(25, getUnit25Content, unit25Strokes);
