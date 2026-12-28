import type { Locale } from '@/i18n/locale.ts';
import { getUnit1Content } from './unit-1/content.ts';
import { getUnit2Content } from './unit-2/content.ts';
import { getUnit3Content } from './unit-3/content.ts';
import { getUnit4Content } from './unit-4/content.ts';
import { getUnit5Content } from './unit-5/content.ts';
import { getUnit6Content } from './unit-6/content.ts';
import { getUnit7Content } from './unit-7/content.ts';
import { getUnit8Content } from './unit-8/content.ts';
import { getUnit9Content } from './unit-9/content.ts';
import { getUnit10Content } from './unit-10/content.ts';
import { getUnit11Content } from './unit-11/content.ts';
import { getUnit12Content } from './unit-12/content.ts';
import { getUnit13Content } from './unit-13/content.ts';
import { getUnit14Content } from './unit-14/content.ts';
import { getUnit15Content } from './unit-15/content.ts';
import { getUnit16Content } from './unit-16/content.ts';
import { getUnit17Content } from './unit-17/content.ts';
import { getUnit18Content } from './unit-18/content.ts';
import { getUnit19Content } from './unit-19/content.ts';
import { getUnit20Content } from './unit-20/content.ts';

/** The content of every unit, by unit id. */
export const KANJI_N5_CONTENTS = {
  'unit-1': getUnit1Content,
  'unit-2': getUnit2Content,
  'unit-3': getUnit3Content,
  'unit-4': getUnit4Content,
  'unit-5': getUnit5Content,
  'unit-6': getUnit6Content,
  'unit-7': getUnit7Content,
  'unit-8': getUnit8Content,
  'unit-9': getUnit9Content,
  'unit-10': getUnit10Content,
  'unit-11': getUnit11Content,
  'unit-12': getUnit12Content,
  'unit-13': getUnit13Content,
  'unit-14': getUnit14Content,
  'unit-15': getUnit15Content,
  'unit-16': getUnit16Content,
  'unit-17': getUnit17Content,
  'unit-18': getUnit18Content,
  'unit-19': getUnit19Content,
  'unit-20': getUnit20Content
} satisfies Record<string, (locale: Locale) => unknown>;
