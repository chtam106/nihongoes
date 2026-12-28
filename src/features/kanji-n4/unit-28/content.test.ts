import { unit28Strokes } from '@/constants/kanji-n4/strokes/unit-28.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit28Content } from './content.ts';

checkN4Unit(28, getUnit28Content, unit28Strokes);
