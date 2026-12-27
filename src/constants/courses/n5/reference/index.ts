import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import { n5ReferenceAppendix } from '@/constants/courses/n5/reference/appendix.ts';
import { n5ReferenceColumns } from '@/constants/courses/n5/reference/columns.ts';
import type { N5ReferenceContent } from '@/constants/courses/n5/reference/types.ts';
import {
  n5VerbGroup1Masu,
  n5VerbGroup1Nai,
  n5VerbGroup2Masu,
  n5VerbGroup2Nai,
  n5VerbGroup3Masu,
  n5VerbGroup3Nai
} from '@/constants/courses/n5/reference/verbs-data.ts';

const n5Reference: N5ReferenceContent<Bilingual> = {
  title: {
    vi: 'Thông tin tham khảo',
    en: 'Reference information'
  },
  intro: {
    vi: 'Bảng tra và ghi chú ngữ pháp cuối sách Minna no Nihongo Sơ cấp I.',
    en: 'Back-matter charts and grammar notes from Minna no Nihongo Elementary I.'
  },
  columns: n5ReferenceColumns,
  appendix: n5ReferenceAppendix,
  verbs: {
    group1: {
      masu: n5VerbGroup1Masu,
      nai: n5VerbGroup1Nai
    },
    group2: {
      masu: n5VerbGroup2Masu,
      nai: n5VerbGroup2Nai
    },
    group3: {
      masu: n5VerbGroup3Masu,
      nai: n5VerbGroup3Nai
    }
  }
};

export function getN5Reference(locale: Locale): N5ReferenceContent {
  return inLocale(n5Reference, locale);
}

export type { N5ReferenceContent } from '@/constants/courses/n5/reference/types.ts';
