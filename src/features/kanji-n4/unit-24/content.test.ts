import { unit24Strokes } from '@/constants/kanji-n4/strokes/unit-24.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit24Content } from './content.ts';

checkN4Unit(24, getUnit24Content, unit24Strokes);
