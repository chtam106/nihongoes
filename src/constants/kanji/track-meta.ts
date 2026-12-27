import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';

/** The slug of every kanji track. Keep in sync with `trackMeta` below. */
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
export type KanjiTrackMeta<T = string> = {
  slug: KanjiTrackSlug;
  name: T;
  intro: T;
};

const trackMeta: KanjiTrackMeta<Bilingual>[] = [
  {
    slug: 'grade-1',
    name: {
      vi: 'Kanji lớp 1',
      en: 'Grade 1 kanji'
    },
    intro: {
      vi: '80 chữ kanji được dạy ở lớp 1 tại Nhật: con số, thiên nhiên, cơ thể và những điều cơ bản hằng ngày.',
      en: 'The 80 kanji taught in first grade in Japan: numbers, nature, the body, and other everyday basics.'
    }
  },
  {
    slug: 'grade-2',
    name: {
      vi: 'Kanji lớp 2',
      en: 'Grade 2 kanji'
    },
    intro: {
      vi: '160 chữ kanji được dạy ở lớp 2 tại Nhật: thời gian, gia đình, phương hướng, động từ và nhiều hơn nữa.',
      en: 'The 160 kanji taught in second grade in Japan: time, family, directions, verbs, and more.'
    }
  },
  {
    slug: 'grade-3',
    name: {
      vi: 'Kanji lớp 3',
      en: 'Grade 3 kanji'
    },
    intro: {
      vi: '200 chữ kanji được dạy ở lớp 3 tại Nhật: cảm xúc, học tập, xã hội, đi lại và nhiều hơn nữa.',
      en: 'The 200 kanji taught in third grade in Japan: feelings, study, society, travel, and more.'
    }
  },
  {
    slug: 'grade-4',
    name: {
      vi: 'Kanji lớp 4',
      en: 'Grade 4 kanji'
    },
    intro: {
      vi: '202 chữ kanji được dạy ở lớp 4 tại Nhật: cảm xúc, xã hội, thiên nhiên và nhiều khái niệm trừu tượng hơn.',
      en: 'The 202 kanji taught in fourth grade in Japan: feelings, society, nature, and more abstract ideas.'
    }
  },
  {
    slug: 'grade-5',
    name: {
      vi: 'Kanji lớp 5',
      en: 'Grade 5 kanji'
    },
    intro: {
      vi: '193 chữ kanji được dạy ở lớp 5 tại Nhật: cảm xúc, xã hội, khoa học và nhiều khái niệm trừu tượng.',
      en: 'The 193 kanji taught in fifth grade in Japan: feelings, society, science, and many abstract concepts.'
    }
  },
  {
    slug: 'grade-6',
    name: {
      vi: 'Kanji lớp 6',
      en: 'Grade 6 kanji'
    },
    intro: {
      vi: '191 chữ kanji được dạy ở lớp 6 tại Nhật: cơ thể, tâm tính, xã hội, chính trị và nhiều khái niệm trừu tượng.',
      en: 'The 191 kanji taught in sixth grade in Japan: the body, character, society, government, and many abstract ideas.'
    }
  },
  {
    slug: 'kanken-4',
    name: {
      vi: 'Kanji Kanken ４級',
      en: 'Kanji Kanken Level 4'
    },
    intro: {
      vi: '313 chữ jōyō trung học đầu tiên (Kỳ thi năng lực Kanji cấp ４級, tương đương lớp 7), học sau 1026 chữ tiểu học. Vì Nhật không ấn định lớp cố định cho nhóm này, chúng theo lộ trình Kanken thông dụng: học tập, xã hội, cơ thể và các khái niệm trừu tượng.',
      en: 'The first 313 secondary-school jōyō kanji (Kanken Level 4, about 7th grade), studied after the 1,026 elementary kanji. Japan does not assign these to a fixed school grade, so they follow the common Kanken order: study, society, the body and abstract ideas.'
    }
  },
  {
    slug: 'kanken-3',
    name: {
      vi: 'Kanji Kanken ３級',
      en: 'Kanji Kanken Level 3'
    },
    intro: {
      vi: '284 chữ jōyō trung học của Kỳ thi năng lực Kanji cấp ３級 (tương đương tốt nghiệp THCS), học sau Kanken ４級.',
      en: '284 secondary-school jōyō kanji of Kanken Level 3 (about junior high graduation level), studied after Kanken Level 4.'
    }
  },
  {
    slug: 'kanken-pre-2',
    name: {
      vi: 'Kanji Kanken 準２級',
      en: 'Kanji Kanken Pre-2'
    },
    intro: {
      vi: '328 chữ jōyō của Kỳ thi năng lực Kanji cấp 準２級 (tương đương trình độ THPT), học sau Kanken ３級.',
      en: '328 jōyō kanji of Kanken Pre-2 (about high school level), studied after Kanken Level 3.'
    }
  },
  {
    slug: 'kanken-2',
    name: {
      vi: 'Kanji Kanken ２級',
      en: 'Kanji Kanken Level 2'
    },
    intro: {
      vi: '185 chữ jōyō cuối cùng của Kỳ thi năng lực Kanji cấp ２級 (trọn bộ 2136 chữ jōyō), học sau Kanken 準２級.',
      en: 'The last 185 jōyō kanji, of Kanken Level 2 (completing all 2,136 jōyō kanji), studied after Kanken Pre-2.'
    }
  }
];

/** Every track, in learning order, in one language. */
export function kanjiTrackMetaIn(locale: Locale): KanjiTrackMeta[] {
  return inLocale(trackMeta, locale);
}

export const KANJI_TRACK_SLUGS: readonly KanjiTrackSlug[] = trackMeta.map((track) => track.slug);
