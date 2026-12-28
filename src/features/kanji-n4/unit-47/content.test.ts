import { unit47Strokes } from '@/constants/kanji-n4/strokes/unit-47.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit47Content } from './content.ts';

checkN4Unit(47, getUnit47Content, unit47Strokes);
