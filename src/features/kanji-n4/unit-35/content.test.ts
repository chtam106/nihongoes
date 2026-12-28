import { unit35Strokes } from '@/constants/kanji-n4/strokes/unit-35.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit35Content } from './content.ts';

checkN4Unit(35, getUnit35Content, unit35Strokes);
