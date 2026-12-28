import type { Locale } from '@/i18n/locale.ts';
import { getUnit23Content } from './unit-23/content.ts';
import { getUnit24Content } from './unit-24/content.ts';
import { getUnit25Content } from './unit-25/content.ts';
import { getUnit26Content } from './unit-26/content.ts';
import { getUnit27Content } from './unit-27/content.ts';
import { getUnit28Content } from './unit-28/content.ts';
import { getUnit29Content } from './unit-29/content.ts';
import { getUnit30Content } from './unit-30/content.ts';
import { getUnit31Content } from './unit-31/content.ts';
import { getUnit32Content } from './unit-32/content.ts';
import { getUnit33Content } from './unit-33/content.ts';
import { getUnit34Content } from './unit-34/content.ts';
import { getUnit35Content } from './unit-35/content.ts';
import { getUnit36Content } from './unit-36/content.ts';
import { getUnit37Content } from './unit-37/content.ts';
import { getUnit38Content } from './unit-38/content.ts';
import { getUnit39Content } from './unit-39/content.ts';
import { getUnit40Content } from './unit-40/content.ts';
import { getUnit41Content } from './unit-41/content.ts';
import { getUnit42Content } from './unit-42/content.ts';
import { getUnit43Content } from './unit-43/content.ts';
import { getUnit44Content } from './unit-44/content.ts';
import { getUnit45Content } from './unit-45/content.ts';
import { getUnit46Content } from './unit-46/content.ts';
import { getUnit47Content } from './unit-47/content.ts';
import { getUnit48Content } from './unit-48/content.ts';
import { getUnit49Content } from './unit-49/content.ts';
import { getUnit50Content } from './unit-50/content.ts';

/** The content of every unit that teaches kanji or words (21 and 22 only sort the kanji of Kanji N5), by unit id. */
export const KANJI_N4_CONTENTS = {
  'unit-23': getUnit23Content,
  'unit-24': getUnit24Content,
  'unit-25': getUnit25Content,
  'unit-26': getUnit26Content,
  'unit-27': getUnit27Content,
  'unit-28': getUnit28Content,
  'unit-29': getUnit29Content,
  'unit-30': getUnit30Content,
  'unit-31': getUnit31Content,
  'unit-32': getUnit32Content,
  'unit-33': getUnit33Content,
  'unit-34': getUnit34Content,
  'unit-35': getUnit35Content,
  'unit-36': getUnit36Content,
  'unit-37': getUnit37Content,
  'unit-38': getUnit38Content,
  'unit-39': getUnit39Content,
  'unit-40': getUnit40Content,
  'unit-41': getUnit41Content,
  'unit-42': getUnit42Content,
  'unit-43': getUnit43Content,
  'unit-44': getUnit44Content,
  'unit-45': getUnit45Content,
  'unit-46': getUnit46Content,
  'unit-47': getUnit47Content,
  'unit-48': getUnit48Content,
  'unit-49': getUnit49Content,
  'unit-50': getUnit50Content
} satisfies Record<string, (locale: Locale) => unknown>;
