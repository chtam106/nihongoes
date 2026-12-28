import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import { perLocale } from '@/i18n/locale.ts';
import type { CourseLevel } from './types.ts';
import { COURSE_LEVELS } from './levels.ts';

// Lightweight course metadata (name + subtitle) used by always-loaded surfaces:
// the home page, the nav drawer, etc. It intentionally DUPLICATES the `name` /
// `subtitle` of each `Course` in `<level>/index.ts` instead of deriving from
// them - importing the course objects here would statically pull every level's
// (heavy) lesson data into the main bundle and defeat code-splitting. Keep these
// strings in sync with the matching `Course` objects.

export type CourseSummary<T = string> = {
  level: CourseLevel;
  name: T;
  subtitle: T;
};

const summaryByLevel: Record<CourseLevel, CourseSummary<Bilingual>> = {
  n5: {
    level: 'n5',
    name: {
      vi: 'Khóa học JLPT N5',
      en: 'JLPT N5 Course'
    },
    subtitle: {
      vi: 'Minna no Nihongo Sơ cấp I - bài 1 đến 25.',
      en: 'Minna no Nihongo Elementary I - lessons 1 to 25.'
    }
  },
  n4: {
    level: 'n4',
    name: {
      vi: 'Khóa học JLPT N4',
      en: 'JLPT N4 Course'
    },
    subtitle: {
      vi: 'Minna no Nihongo Sơ cấp II - bài 26 đến 50.',
      en: 'Minna no Nihongo Elementary II - lessons 26 to 50.'
    }
  }
};

export const courseSummariesIn = perLocale((locale) =>
  COURSE_LEVELS.map((level) => inLocale(summaryByLevel[level], locale))
);
