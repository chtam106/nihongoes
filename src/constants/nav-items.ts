import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined';
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import CloudSyncOutlinedIcon from '@mui/icons-material/CloudSyncOutlined';
import StyleOutlinedIcon from '@mui/icons-material/StyleOutlined';
import EventRepeatOutlinedIcon from '@mui/icons-material/EventRepeatOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material';
import {
  COURSE_LEVELS,
  courseIntroPath,
  coursePath,
  courseReferencePath,
  lessonPath
} from '@/constants/courses/levels.ts';
import { n5Intro } from '@/constants/courses/n5/intro.ts';
import { COURSE_SUMMARIES } from '@/constants/courses/summaries.ts';
import type { Bilingual, CourseLevel } from '@/constants/courses/types.ts';
import {
  KANJI_TRACK_META,
  kanjiTrackPath,
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH
} from '@/constants/kanji/index.ts';
import { routes } from '@/constants/routes.ts';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { LISTENING_PATH } from '@/constants/listening/paths.ts';

export type NavItem = {
  labelKey?: 'nav.hiragana' | 'nav.katakana' | 'nav.combined' | 'nav.exercise';
  label?: Bilingual;
  path: string;
  icon?: ComponentType<SvgIconProps>;
  symbol?: string;
};

/** The daily review drawer group: its row opens the review hub, its children the review pages. */
export const REVIEW_NAV_GROUP_PATH = routes.review;

export type NavGroup = {
  labelKey?: 'nav.home' | 'nav.alphabet';
  label?: Bilingual;
  /** The group's page, or only its key when `toggleOnly`. */
  path: string;
  /** The parent row only opens and closes its children: it is not a link. */
  toggleOnly?: boolean;
  icon?: ComponentType<SvgIconProps>;
  courseLevel?: CourseLevel;
  children: NavItem[];
};

function formatLessonNavLabel(number: number, title: Bilingual): Bilingual {
  return {
    en: `${number}. ${title.en}`,
    vi: `${number}. ${title.vi}`
  };
}

const courseSummaryByLevel = Object.fromEntries(
  COURSE_SUMMARIES.map((summary) => [summary.level, summary])
) as Record<CourseLevel, (typeof COURSE_SUMMARIES)[number]>;

const kanjiGroup: NavGroup = {
  label: { en: 'Kanji', vi: 'Kanji' },
  path: KANJI_BASE_PATH,
  icon: BrushOutlinedIcon,
  children: [
    {
      label: { en: 'Radicals', vi: 'Bộ thủ' },
      path: KANJI_RADICALS_PATH
    },
    ...KANJI_TRACK_META.map((track) => ({
      label: track.name,
      path: kanjiTrackPath(track.slug)
    }))
  ]
};

const courseGroups: NavGroup[] = COURSE_LEVELS.map((level) => ({
  label: courseSummaryByLevel[level].name,
  path: coursePath(level),
  icon: HistoryEduOutlinedIcon,
  courseLevel: level,
  children: []
}));

const courseLessonLoaders: Record<
  CourseLevel,
  () => Promise<Array<{ id: string; number: number; title: Bilingual }>>
> = {
  n5: () => import('@/constants/courses/n5/index.ts').then(({ n5Course }) => n5Course.lessons),
  n4: () => import('@/constants/courses/n4/index.ts').then(({ n4Course }) => n4Course.lessons)
};

// Order: home, the daily review, learning (alphabet, kanji, courses), tools, then sync.
export const navGroups: NavGroup[] = [
  {
    labelKey: 'nav.home',
    path: routes.home,
    icon: HomeOutlinedIcon,
    children: []
  },
  {
    label: { en: 'Daily review', vi: 'Ôn tập hằng ngày' },
    path: REVIEW_NAV_GROUP_PATH,
    icon: EventRepeatOutlinedIcon,
    children: [
      { label: { en: 'Vocabulary', vi: 'Từ vựng' }, path: routes.reviewVocabulary },
      { label: { en: 'Grammar', vi: 'Ngữ pháp' }, path: routes.reviewGrammar },
      { label: { en: 'Kanji', vi: 'Kanji' }, path: routes.reviewKanji },
      { label: { en: 'Radicals', vi: 'Bộ thủ' }, path: routes.reviewRadicals },
      { label: { en: 'Katakana', vi: 'Katakana' }, path: routes.reviewKatakana },
      { label: { en: 'Hiragana', vi: 'Hiragana' }, path: routes.reviewHiragana }
    ]
  },
  {
    labelKey: 'nav.alphabet',
    path: routes.alphabet.index,
    icon: TranslateOutlinedIcon,
    children: [
      {
        labelKey: 'nav.hiragana',
        path: routes.alphabet.hiragana,
        symbol: 'あ'
      },
      {
        labelKey: 'nav.katakana',
        path: routes.alphabet.katakana,
        symbol: 'ア'
      },
      {
        labelKey: 'nav.combined',
        path: routes.alphabet.combined,
        icon: GridViewOutlinedIcon
      },
      {
        labelKey: 'nav.exercise',
        path: routes.alphabet.exercise.index,
        icon: QuizOutlinedIcon
      }
    ]
  },
  kanjiGroup,
  ...courseGroups,
  {
    label: { en: 'Listening practice', vi: 'Luyện nghe' },
    path: LISTENING_PATH,
    icon: HeadphonesOutlinedIcon,
    children: []
  },
  {
    label: { en: 'JLPT mock tests', vi: 'Thi thử JLPT' },
    path: MOCK_TEST_PATH,
    icon: AssignmentOutlinedIcon,
    children: []
  },
  {
    label: { en: 'Practice', vi: 'Luyện tập' },
    path: '/practice',
    toggleOnly: true,
    icon: ReplayOutlinedIcon,
    children: [
      {
        label: { en: 'て form verbs', vi: 'Chia thể て' },
        path: routes.practice.verbs.te
      },
      {
        label: { en: 'ない form verbs', vi: 'Chia thể ない' },
        path: routes.practice.verbs.nai
      },
      {
        label: { en: 'Dictionary form verbs', vi: 'Chia thể nguyên dạng' },
        path: routes.practice.verbs.dictionary
      },
      {
        label: { en: 'Particles', vi: 'Trợ từ' },
        path: routes.practice.particles
      }
    ]
  },
  {
    label: { en: 'All vocabulary and phrases', vi: 'Tổng hợp từ vựng và mẫu câu' },
    path: routes.vocabulary,
    icon: MenuBookOutlinedIcon,
    children: []
  },
  {
    label: { en: 'Flashcards', vi: 'Flashcards' },
    path: routes.flashcards,
    icon: StyleOutlinedIcon,
    children: []
  },
  {
    label: { en: 'Sync', vi: 'Đồng bộ' },
    path: routes.flashcardDrive,
    icon: CloudSyncOutlinedIcon,
    children: []
  }
];

export function isNavGroupActive(group: NavGroup, pathname: string) {
  if (pathname === group.path) {
    return true;
  }

  if (group.courseLevel) {
    return pathname.startsWith(`${group.path}/`);
  }

  return group.children.some(
    (child) => child.path === pathname || pathname.startsWith(`${child.path}/`)
  );
}

export async function loadCourseLessonNavItems(level: CourseLevel): Promise<NavItem[]> {
  const lessons = await courseLessonLoaders[level]();

  const items = lessons.map((lesson) => ({
    label: formatLessonNavLabel(lesson.number, lesson.title),
    path: lessonPath(level, lesson.id)
  }));

  if (level === 'n5') {
    items.unshift({
      label: n5Intro.title,
      path: courseIntroPath(level)
    });
    items.push({
      label: { en: 'Reference', vi: 'Tham khảo' },
      path: courseReferencePath(level)
    });
  }

  return items;
}
