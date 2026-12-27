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
      vi: 'Khóa học JLPT N5 miễn phí theo giáo trình Minna no Nihongo Sơ cấp I: 25 bài, mỗi bài có từ vựng, ngữ pháp, hội thoại, bài trắc nghiệm và luyện viết câu.',
      en: 'A free JLPT N5 course that follows Minna no Nihongo Elementary I: 25 lessons, each with vocabulary, grammar, a conversation, quizzes and sentence writing.'
    }
  },
  n4: {
    seoTitle: {
      vi: 'Khóa học JLPT N4 - Từ vựng & Ngữ pháp',
      en: 'JLPT N4 Course - Vocabulary & Grammar'
    },
    seoDescription: {
      vi: 'Khóa học JLPT N4 miễn phí theo giáo trình Minna no Nihongo Sơ cấp II: bài 26 đến 50, mỗi bài có từ vựng, ngữ pháp, hội thoại, bài trắc nghiệm và luyện viết câu.',
      en: 'A free JLPT N4 course that follows Minna no Nihongo Elementary II: lessons 26-50, each with vocabulary, grammar, a conversation, quizzes and sentence writing.'
    }
  }
};

/**
 * The textbook a course follows lesson by lesson, with the same lesson numbers. Its short name goes
 * in the meta tags of each lesson page only, never in the text of the page (`seo.md`).
 */
const COURSE_TEXTBOOK: Partial<Record<CourseLevel, string>> = {
  n5: 'Minna no Nihongo',
  n4: 'Minna no Nihongo'
};

/** The full name of that textbook, for a text about the whole course (`seo.md`). */
const COURSE_TEXTBOOK_NAME: Partial<Record<CourseLevel, Bilingual>> = {
  n5: {
    vi: 'Minna no Nihongo Sơ cấp I',
    en: 'Minna no Nihongo Elementary I'
  },
  n4: {
    vi: 'Minna no Nihongo Sơ cấp II',
    en: 'Minna no Nihongo Elementary II'
  }
};

export function getCourseTextbookName(level: CourseLevel, locale: Locale): string | undefined {
  const name = COURSE_TEXTBOOK_NAME[level];

  return name ? inLocale(name, locale) : undefined;
}

export function getCourseTextbook(level: CourseLevel): string | undefined {
  return COURSE_TEXTBOOK[level];
}

export function getCourseSeo(level: CourseLevel, locale: Locale): CourseSeo {
  return inLocale(courseSeoByLevel[level], locale);
}
