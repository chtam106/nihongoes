import { unit34Strokes } from '@/constants/kanji-n4/strokes/unit-34.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit34Content } from './content.ts';

checkN4Unit(34, getUnit34Content, unit34Strokes);
