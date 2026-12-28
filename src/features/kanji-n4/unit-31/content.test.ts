import { unit31Strokes } from '@/constants/kanji-n4/strokes/unit-31.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit31Content } from './content.ts';

checkN4Unit(31, getUnit31Content, unit31Strokes);
