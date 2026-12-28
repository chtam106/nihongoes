import { unit44Strokes } from '@/constants/kanji-n4/strokes/unit-44.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit44Content } from './content.ts';

checkN4Unit(44, getUnit44Content, unit44Strokes);
