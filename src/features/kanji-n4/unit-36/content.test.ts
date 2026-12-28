import { unit36Strokes } from '@/constants/kanji-n4/strokes/unit-36.ts';
import { checkN4Unit } from '@/features/kanji-n4/check-unit.ts';
import { getUnit36Content } from './content.ts';

checkN4Unit(36, getUnit36Content, unit36Strokes);
