import type { ViText } from './types.ts';

/** The slug of every kanji track. Keep in sync with `KANJI_TRACK_META` below. */
export type KanjiTrackSlug =
  | 'grade-1'
  | 'grade-2'
  | 'grade-3'
  | 'grade-4'
  | 'grade-5'
  | 'grade-6'
  | 'kanken-4'
  | 'kanken-3'
  | 'kanken-pre-2'
  | 'kanken-2';

/**
 * Lightweight metadata for a kanji track (slug + display text) WITHOUT the heavy
 * lesson arrays. Client code (e.g. the nav drawer) imports this so it never pulls
 * the full kanji dataset (`lessons.ts`) into the client bundle. The full track
 * (metadata + lessons) is built server-side in `tracks.ts`.
 */
export type KanjiTrackMeta = {
  slug: KanjiTrackSlug;
  name: ViText;
  intro: ViText;
};

export const KANJI_TRACK_META: KanjiTrackMeta[] = [
  {
    slug: 'grade-1',
    name: { vi: 'Kanji lớp 1' },
    intro: {
      vi: '80 chữ kanji được dạy ở lớp 1 tại Nhật: con số, thiên nhiên, cơ thể và những điều cơ bản hằng ngày.'
    }
  },
  {
    slug: 'grade-2',
    name: { vi: 'Kanji lớp 2' },
    intro: {
      vi: '160 chữ kanji được dạy ở lớp 2 tại Nhật: thời gian, gia đình, phương hướng, động từ và nhiều hơn nữa.'
    }
  },
  {
    slug: 'grade-3',
    name: { vi: 'Kanji lớp 3' },
    intro: {
      vi: '200 chữ kanji được dạy ở lớp 3 tại Nhật: cảm xúc, học tập, xã hội, đi lại và nhiều hơn nữa.'
    }
  },
  {
    slug: 'grade-4',
    name: { vi: 'Kanji lớp 4' },
    intro: {
      vi: '202 chữ kanji được dạy ở lớp 4 tại Nhật: cảm xúc, xã hội, thiên nhiên và nhiều khái niệm trừu tượng hơn.'
    }
  },
  {
    slug: 'grade-5',
    name: { vi: 'Kanji lớp 5' },
    intro: {
      vi: '193 chữ kanji được dạy ở lớp 5 tại Nhật: cảm xúc, xã hội, khoa học và nhiều khái niệm trừu tượng.'
    }
  },
  {
    slug: 'grade-6',
    name: { vi: 'Kanji lớp 6' },
    intro: {
      vi: '191 chữ kanji được dạy ở lớp 6 tại Nhật: cơ thể, tâm tính, xã hội, chính trị và nhiều khái niệm trừu tượng.'
    }
  },
  {
    slug: 'kanken-4',
    name: { vi: 'Kanji Kanken 4級' },
    intro: {
      vi: '313 chữ jōyō trung học đầu tiên (Kỳ thi năng lực Kanji cấp 4級, tương đương lớp 7), học sau 1026 chữ tiểu học. Vì Nhật không ấn định lớp cố định cho nhóm này, chúng theo lộ trình Kanken thông dụng: học tập, xã hội, cơ thể và các khái niệm trừu tượng.'
    }
  },
  {
    slug: 'kanken-3',
    name: { vi: 'Kanji Kanken 3級' },
    intro: {
      vi: '284 chữ jōyō trung học của Kỳ thi năng lực Kanji cấp 3級 (tương đương tốt nghiệp THCS), học sau Kanken 4級.'
    }
  },
  {
    slug: 'kanken-pre-2',
    name: { vi: 'Kanji Kanken 準2級' },
    intro: {
      vi: '328 chữ jōyō của Kỳ thi năng lực Kanji cấp 準2級 (tương đương trình độ THPT), học sau Kanken 3級.'
    }
  },
  {
    slug: 'kanken-2',
    name: { vi: 'Kanji Kanken 2級' },
    intro: {
      vi: '185 chữ jōyō cuối cùng của Kỳ thi năng lực Kanji cấp 2級 (trọn bộ 2136 chữ jōyō), học sau Kanken 準2級.'
    }
  }
];
