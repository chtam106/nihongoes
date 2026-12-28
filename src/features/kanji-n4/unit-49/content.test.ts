import { unit49Strokes } from '@/constants/kanji-n4/strokes/unit-49.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit49Content } from './content.ts';

checkN4Unit(49, getUnit49Content, unit49Strokes);
