import GrassOutlinedIcon from '@mui/icons-material/GrassOutlined';
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import StyleOutlinedIcon from '@mui/icons-material/StyleOutlined';
import EventRepeatOutlinedIcon from '@mui/icons-material/EventRepeatOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material';
import {
  courseIntroPath,
  coursePath,
  courseReferencePath,
  lessonPath,
  vocabularyPath
} from '@/constants/courses/levels.ts';
import { courseSummariesIn } from '@/constants/courses/summaries.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { KANJI_RADICALS_PATH } from '@/constants/kanji/index.ts';
import { kanjiN4UnitPath, kanjiN4UnitsIn } from '@/constants/kanji-n4/index.ts';
import { kanjiN5UnitPath, kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { routes } from '@/constants/routes.ts';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import type { Lesson } from '@/types/course.ts';
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import { perLocale, type Locale } from '@/i18n/locale.ts';
import { LISTENING_PATH } from '@/constants/listening/paths.ts';

export type NavItem = {
  labelKey?: 'nav.hiragana' | 'nav.katakana' | 'nav.combined' | 'nav.exercise';
  label?: string;
  path: string;
  icon?: ComponentType<SvgIconProps>;
  symbol?: string;
};

/** The daily review drawer group: its row opens the review hub, its children the review pages. */
export const REVIEW_NAV_GROUP_PATH = routes.review;

export type NavGroup = {
  labelKey?: 'nav.home' | 'nav.alphabet';
  label?: string;
  /** The group's page, or only its key when `toggleOnly`. */
  path: string;
  /** The parent row only opens and closes its children: it is not a link. */
  toggleOnly?: boolean;
  /** The icon, or the glyph (`日`), of its card on the home page. */
  icon?: ComponentType<SvgIconProps>;
  symbol?: string;
  courseLevel?: CourseLevel;
  children: NavItem[];
};

function formatLessonNavLabel(number: number, title: string): string {
  return `${number}. ${title}`;
}

/** The labels that are not messages, in each language. */
const LABELS = {
  en: {
    radicals: 'Radicals',
    review: 'Daily review',
    vocabulary: 'Vocabulary',
    grammar: 'Grammar',
    listening: 'Listening practice',
    mockTests: 'JLPT mock tests',
    practice: 'Practice',
    te: 'て form verbs',
    nai: 'ない form verbs',
    dictionary: 'Dictionary form verbs',
    particles: 'Particles',
    vocabularyIndex: 'All vocabulary and phrases',
    intro: 'Getting started',
    reference: 'Reference'
  },
  vi: {
    radicals: 'Bộ thủ',
    review: 'Ôn tập hằng ngày',
    vocabulary: 'Từ vựng',
    grammar: 'Ngữ pháp',
    listening: 'Luyện nghe',
    mockTests: 'Thi thử JLPT',
    practice: 'Luyện tập',
    te: 'Chia thể て',
    nai: 'Chia thể ない',
    dictionary: 'Chia thể nguyên dạng',
    particles: 'Trợ từ',
    vocabularyIndex: 'Tổng hợp từ vựng và mẫu câu',
    intro: 'Mở đầu',
    reference: 'Tham khảo'
  }
} as const satisfies Record<Locale, Record<string, string>>;

const radicalsGroup = (locale: Locale): NavGroup => ({
  label: LABELS[locale].radicals,
  path: KANJI_RADICALS_PATH,
  symbol: '部',
  children: []
});

const kanjiN5Group = (locale: Locale): NavGroup => ({
  label: 'Kanji N5',
  path: routes.kanjiN5,
  symbol: '日',
  children: kanjiN5UnitsIn(locale).map((unit) => ({
    label: formatLessonNavLabel(unit.number, unit.title),
    path: kanjiN5UnitPath(unit.id)
  }))
});

const kanjiN4Group = (locale: Locale): NavGroup => ({
  label: 'Kanji N4',
  path: routes.kanjiN4,
  symbol: '休',
  children: kanjiN4UnitsIn(locale).map((unit) => ({
    label: formatLessonNavLabel(unit.number, unit.title),
    path: kanjiN4UnitPath(unit.id)
  }))
});

/** The courses grow from a sprout to a tree, like their cards on the home page. */
const COURSE_ICONS: Record<CourseLevel, ComponentType<SvgIconProps>> = {
  n5: GrassOutlinedIcon,
  n4: ParkOutlinedIcon
};

const courseGroups = (locale: Locale): NavGroup[] =>
  courseSummariesIn(locale).map(({ level, name }) => ({
    label: name,
    path: coursePath(level),
    icon: COURSE_ICONS[level],
    courseLevel: level,
    children: []
  }));

const courseLessonLoaders: Record<
  CourseLevel,
  () => Promise<Array<Pick<Lesson<Bilingual>, 'id' | 'number' | 'title'>>>
> = {
  n5: () => import('@/constants/courses/n5/index.ts').then(({ n5Course }) => n5Course.lessons),
  n4: () => import('@/constants/courses/n4/index.ts').then(({ n4Course }) => n4Course.lessons)
};

// Order: home, the daily review, learning (alphabet, courses, radicals, Kanji N5 and N4), tools, then sync.
/** The menu of each language. */
export const navGroupsIn = perLocale((locale): NavGroup[] => [
  {
    labelKey: 'nav.home',
    path: routes.home,
    icon: HomeOutlinedIcon,
    children: []
  },
  {
    label: LABELS[locale].review,
    path: REVIEW_NAV_GROUP_PATH,
    icon: EventRepeatOutlinedIcon,
    children: [
      {
        label: LABELS[locale].vocabulary,
        path: routes.reviewVocabulary
      },
      {
        label: LABELS[locale].grammar,
        path: routes.reviewGrammar
      },
      {
        label: 'Kanji',
        path: routes.reviewKanji
      },
      {
        label: LABELS[locale].radicals,
        path: routes.reviewRadicals
      },
      {
        label: 'Katakana',
        path: routes.reviewKatakana
      },
      {
        label: 'Hiragana',
        path: routes.reviewHiragana
      }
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
  ...courseGroups(locale),
  radicalsGroup(locale),
  kanjiN5Group(locale),
  kanjiN4Group(locale),
  {
    label: LABELS[locale].listening,
    path: LISTENING_PATH,
    icon: HeadphonesOutlinedIcon,
    children: []
  },
  {
    label: LABELS[locale].mockTests,
    path: MOCK_TEST_PATH,
    icon: AssignmentOutlinedIcon,
    children: []
  },
  {
    label: LABELS[locale].practice,
    path: '/practice',
    toggleOnly: true,
    icon: ReplayOutlinedIcon,
    children: [
      {
        label: LABELS[locale].te,
        path: routes.practice.verbs.te,
        symbol: 'て'
      },
      {
        label: LABELS[locale].nai,
        path: routes.practice.verbs.nai,
        symbol: 'な'
      },
      {
        label: LABELS[locale].dictionary,
        path: routes.practice.verbs.dictionary,
        symbol: 'る'
      },
      {
        label: LABELS[locale].particles,
        path: routes.practice.particles,
        symbol: 'は'
      }
    ]
  },
  {
    label: LABELS[locale].vocabularyIndex,
    path: vocabularyPath('n5'),
    icon: MenuBookOutlinedIcon,
    children: []
  },
  {
    label: 'Flashcards',
    path: routes.flashcards,
    icon: StyleOutlinedIcon,
    children: []
  }
]);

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

/** The lessons of a level for the menu, in the language of the page. */
export async function loadCourseLessonNavItems(
  level: CourseLevel,
  locale: Locale
): Promise<NavItem[]> {
  const lessons = inLocale(await courseLessonLoaders[level](), locale);

  const items = lessons.map((lesson) => ({
    label: formatLessonNavLabel(lesson.number, lesson.title),
    path: lessonPath(level, lesson.id)
  }));

  if (level === 'n5') {
    items.unshift({
      label: LABELS[locale].intro,
      path: courseIntroPath(level)
    });
    items.push({
      label: LABELS[locale].reference,
      path: courseReferencePath(level)
    });
  }

  return items;
}
