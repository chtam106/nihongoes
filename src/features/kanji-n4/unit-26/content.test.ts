import { unit26Strokes } from '@/constants/kanji-n4/strokes/unit-26.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit26Content } from './content.ts';

checkN4Unit(26, getUnit26Content, unit26Strokes);
