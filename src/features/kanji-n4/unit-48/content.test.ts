import { unit48Strokes } from '@/constants/kanji-n4/strokes/unit-48.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit48Content } from './content.ts';

checkN4Unit(48, getUnit48Content, unit48Strokes);
