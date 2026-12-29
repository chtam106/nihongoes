import type { Bilingual } from '@/i18n/bilingual.ts';

/** What the pictures show, by folder (`unit-7`, or `people` for the portraits), then by file name. */
export type PictureAlts<T = Bilingual> = Record<string, Record<string, T>>;
