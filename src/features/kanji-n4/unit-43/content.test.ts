import { unit43Strokes } from '@/constants/kanji-n4/strokes/unit-43.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit43Content } from './content.ts';

checkN4Unit(43, getUnit43Content, unit43Strokes);
