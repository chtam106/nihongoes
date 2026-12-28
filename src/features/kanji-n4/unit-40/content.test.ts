import { unit40Strokes } from '@/constants/kanji-n4/strokes/unit-40.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit40Content } from './content.ts';

checkN4Unit(40, getUnit40Content, unit40Strokes);
