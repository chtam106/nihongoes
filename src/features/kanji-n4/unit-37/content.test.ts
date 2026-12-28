import { unit37Strokes } from '@/constants/kanji-n4/strokes/unit-37.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit37Content } from './content.ts';

checkN4Unit(37, getUnit37Content, unit37Strokes);
