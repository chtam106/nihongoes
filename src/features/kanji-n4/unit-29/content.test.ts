import { unit29Strokes } from '@/constants/kanji-n4/strokes/unit-29.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit29Content } from './content.ts';

checkN4Unit(29, getUnit29Content, unit29Strokes);
