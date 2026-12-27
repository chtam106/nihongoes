import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { CourseLevel } from './types.ts';

// SEO title/description per course, used by `page-meta.tsx` (loaded on every
// route). Like `summaries.ts`, this intentionally DUPLICATES the `seoTitle` /
// `seoDescription` of each `Course` in `<level>/index.ts` rather than deriving
// from them, to keep the heavy per-level lesson data out of the main bundle.
// Keep these strings in sync with the matching `Course` objects.

export type CourseSeo<T = string> = {
  seoTitle: T;
  seoDescription: T;
};

const courseSeoByLevel: Record<CourseLevel, CourseSeo<Bilingual>> = {
  n5: {
    seoTitle: {
      vi: 'Khóa học JLPT N5 - Từ vựng & Ngữ pháp',
      en: 'JLPT N5 Course - Vocabulary & Grammar'
    },
    seoDescription: {
      vi: 'Khóa học JLPT N5 miễn phí, có lộ trình. Mỗi bài dạy từ vựng và ngữ pháp tiếng Nhật cốt lõi kèm câu ví dụ và luyện viết câu.',
      en: 'A free, structured JLPT N5 course. Each lesson teaches core Japanese vocabulary and grammar with example sentences and sentence writing practice.'
    }
  },
  n4: {
    seoTitle: {
      vi: 'Khóa học JLPT N4 - Từ vựng & Ngữ pháp',
      en: 'JLPT N4 Course - Vocabulary & Grammar'
    },
    seoDescription: {
      vi: 'Khóa học JLPT N4 theo Minna Sơ cấp II. Bài 26-50 với từ vựng, ngữ pháp và luyện viết câu.',
      en: 'A JLPT N4 course that follows Minna no Nihongo Elementary II. Lessons 26-50 with vocabulary, grammar and sentence writing practice.'
    }
  }
};

export function getCourseSeo(level: CourseLevel, locale: Locale): CourseSeo {
  return inLocale(courseSeoByLevel[level], locale);
}
