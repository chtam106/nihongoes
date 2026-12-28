import { unit33Strokes } from '@/constants/kanji-n4/strokes/unit-33.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit33Content } from './content.ts';

checkN4Unit(33, getUnit33Content, unit33Strokes);
