import type { ViText, CourseLevel } from './types.ts';

// SEO title/description per course, used by `page-meta.tsx` (loaded on every
// route). Like `summaries.ts`, this intentionally DUPLICATES the `seoTitle` /
// `seoDescription` of each `Course` in `<level>/index.ts` rather than deriving
// from them, to keep the heavy per-level lesson data out of the main bundle.
// Keep these strings in sync with the matching `Course` objects.

export type CourseSeo = {
  seoTitle: ViText;
  seoDescription: ViText;
};

const courseSeoByLevel: Record<CourseLevel, CourseSeo> = {
  n5: {
    seoTitle: { vi: 'Khóa học JLPT N5 - Từ vựng & Ngữ pháp' },
    seoDescription: {
      vi: 'Khóa học JLPT N5 miễn phí, có lộ trình. Mỗi bài dạy từ vựng và ngữ pháp tiếng Nhật cốt lõi kèm câu ví dụ và luyện viết câu.'
    }
  },
  n4: {
    seoTitle: { vi: 'Khóa học JLPT N4 - Từ vựng & Ngữ pháp' },
    seoDescription: {
      vi: 'Khóa học JLPT N4 theo Minna Sơ cấp II. Bài 26-50 với từ vựng, ngữ pháp và luyện viết câu.'
    }
  }
};

export function getCourseSeo(level: CourseLevel): CourseSeo {
  return courseSeoByLevel[level];
}
