import { unit27Strokes } from '@/constants/kanji-n4/strokes/unit-27.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit27Content } from './content.ts';

checkN4Unit(27, getUnit27Content, unit27Strokes);
