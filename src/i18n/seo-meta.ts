import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { isCourseLevel } from '@/constants/courses/levels.ts';
import { getCourseSeo, getCourseTextbook, getCourseTextbookName } from '@/constants/courses/seo.ts';
import { kanjiTrackMetaIn } from '@/constants/kanji/track-meta.ts';
import {
  getKanjiN4Unit,
  KANJI_N4_KANJI_COUNT,
  KANJI_N4_PATH,
  kanjiN4Units,
  kanjiN4Description
} from '@/constants/kanji-n4/index.ts';
import {
  getKanjiN5Unit,
  KANJI_N5_KANJI_COUNT,
  KANJI_N5_PATH,
  kanjiN5Units
} from '@/constants/kanji-n5/index.ts';
import { getSeoRouteKey, type SeoRouteKey } from '@/constants/routes.ts';
import { REVIEW_PATH } from '@/constants/courses/levels.ts';
import { SITE_NAME, SITE_URL } from '@/constants/site.ts';
import { pathInLocale, toLocale, type Locale } from '@/i18n/locale.ts';

type SeoText = {
  title: string;
  description: string;
};

/** A search result cuts a description at about this many characters. */
const MAX_DESCRIPTION_LENGTH = 160;

const COURSE_LESSON_PATH =
  /^\/(n5|n4|n3|n2|n1|frontend)\/(lesson-\d+)(?:\/(vocabulary|grammar|reading|writing|sentences))?$/;
const COURSE_EXTRA_PATH = /^\/(n5|n4|n3|n2|n1|frontend)\/(intro|reference)$/;
const LISTENING_PAGE_PATH = /^\/listening\/(n5|n4|n3|n2|n1)\/([^/]+)$/;
const MOCK_TEST_PAGE_PATH = /^\/mock-test\/(n5|n4|n3|n2|n1)\/([^/]+)$/;
const KANJI_PAGE_PATH = /^\/kanji\/([^/]+)(?:\/([^/]+)(?:\/(quiz|writing))?)?$/;

/** The kana charts and exercises: each has its own title and description under `seo.alphabet`. */
const ALPHABET_PAGES: Record<string, string> = {
  '/alphabet/hiragana': 'alphabet.hiragana',
  '/alphabet/katakana': 'alphabet.katakana',
  '/alphabet/combined': 'alphabet.combined',
  '/alphabet/exercise': 'alphabet.exercise',
  '/alphabet/exercise/romaji': 'alphabet.exercise.romaji',
  '/alphabet/exercise/character': 'alphabet.exercise.character',
  '/alphabet/exercise/script-pair': 'alphabet.exercise.scriptPair',
  '/alphabet/exercise/writing': 'alphabet.exercise.writing',
  '/alphabet/exercise/sentence': 'alphabet.exercise.sentence'
};

async function getCourseExtraSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const match = COURSE_EXTRA_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const [, level, page] = match;

  if (!isCourseLevel(level)) {
    return undefined;
  }

  const { getCourse } = await import('@/constants/courses/index.ts');
  const prefix = `JLPT ${getCourse(level, locale).code}`;
  const content =
    page === 'intro' && level === 'n5'
      ? (await import('@/constants/courses/n5/intro.ts')).getN5Intro(locale)
      : page === 'reference' && level === 'n5'
        ? (await import('@/constants/courses/n5/reference/index.ts')).getN5Reference(locale)
        : undefined;

  if (!content) {
    return undefined;
  }

  // The intro on the reference page is one short line; the search result says which charts it has.
  const description =
    page === 'reference'
      ? (
          await getTranslations({
            locale,
            namespace: 'seo'
          })
        )('n5.reference.description')
      : content.intro;

  return {
    title: `${SITE_NAME} | ${prefix} | ${content.title}`,
    description
  };
}

async function getMockTestPageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const match = MOCK_TEST_PAGE_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const { isMockLevel, mockLevelName } = await import('@/constants/mock-tests/paths.ts');
  const { mockTestsIn } = await import('@/constants/mock-tests/index.ts');
  const [, level, testId] = match;

  if (!isMockLevel(level)) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'mockTest'
  });
  const levelTitle = t('levelTitle', { level: mockLevelName(level) });
  const test = mockTestsIn(level, locale).find((item) => item.id === testId);

  if (!test) {
    return undefined;
  }

  return {
    title: `${SITE_NAME} | ${levelTitle} | ${test.title}`,
    description: test.intro
  };
}

async function getListeningPageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const match = LISTENING_PAGE_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const { isListeningLevel, listeningLevelName } = await import('@/constants/listening/paths.ts');
  const { listeningExercisesIn } = await import('@/constants/listening/index.ts');
  const [, level, id] = match;
  const exercise = isListeningLevel(level)
    ? listeningExercisesIn(level, locale).find((item) => item.id === id)
    : undefined;

  if (!isListeningLevel(level) || !exercise) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'listening'
  });

  const values = {
    level: listeningLevelName(level),
    kind: t(`kinds.${exercise.kind}`),
    intro: exercise.intro
  };
  // A JLPT question type shows its script only with the results, as the real test has none.
  const extras = exercise.drill ? t('exerciseMetaExtrasDrill') : t('exerciseMetaExtras');
  const full = `${t('exerciseMeta', values)} ${extras}`;

  return {
    title: `${SITE_NAME} | ${t('exerciseMetaTitle', values)} | ${exercise.title}`,
    description: full.length <= MAX_DESCRIPTION_LENGTH ? full : t('exerciseMeta', values)
  };
}

function practiceSeoKey(
  section: string
): 'vocabularyPractice' | 'grammarPractice' | 'readingPractice' | 'sentences' {
  switch (section) {
    case 'vocabulary':
      return 'vocabularyPractice';
    case 'grammar':
      return 'grammarPractice';
    case 'reading':
      return 'readingPractice';
    default:
      return 'sentences';
  }
}

async function getCourseLessonSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const match = COURSE_LESSON_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const [, level, lessonId, section] = match;

  if (!isCourseLevel(level)) {
    return undefined;
  }

  const { getCourse, getLesson } = await import('@/constants/courses/index.ts');
  const lesson = getLesson(level, lessonId, locale);

  if (!lesson) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'course'
  });
  const prefix = `${SITE_NAME} | JLPT ${getCourse(level, locale).code}`;
  const lessonLabel = t('lessonLabel', { number: lesson.number });
  const textbook = getCourseTextbook(level);

  if (section) {
    return {
      title: `${prefix} | ${lessonLabel} | ${t(practiceSeoKey(section))}`,
      // The sentence page is the one practice page that is indexed, so it says what it is.
      description:
        section === 'sentences' && textbook
          ? t('sentencesMetaTextbook', {
              level: `JLPT ${getCourse(level, locale).code}`,
              number: lesson.number,
              textbook
            })
          : lesson.focus
    };
  }

  if (!textbook) {
    return {
      title: `${prefix} | ${lessonLabel}: ${lesson.title}`,
      description: lesson.focus
    };
  }

  // The textbook and its lesson number are how learners search for a lesson. They are named here,
  // in the meta tags, and not in the page (per the user's choice).
  const values = {
    words: lesson.vocab.length,
    points: lesson.grammar.length,
    number: lesson.number,
    textbook
  };
  const full = `${t('lessonMetaTextbook', values)} ${lesson.focus}`;

  return {
    title: `${prefix} | ${textbook} | ${lessonLabel}: ${lesson.title}`,
    description:
      full.length <= MAX_DESCRIPTION_LENGTH
        ? full
        : `${t('lessonMetaTextbookShort', values)} ${lesson.focus}`
  };
}

async function getKanjiPageSeo(logicalPath: string, locale: Locale): Promise<SeoText | undefined> {
  if (!logicalPath.startsWith('/kanji/')) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'kanji'
  });

  if (logicalPath === '/kanji/radicals') {
    return {
      title: `${SITE_NAME} | ${t('overviewTitle')} | ${t('radicalsTitle')}`,
      description: t('radicalsIntro')
    };
  }

  if (logicalPath === '/kanji/radicals/quiz') {
    return {
      title: `${SITE_NAME} | ${t('overviewTitle')} | ${t('radicalsQuizTitle')}`,
      description: t('radicalsIntro')
    };
  }

  const match = KANJI_PAGE_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const [, trackSlug, lessonId, section] = match;
  const track = kanjiTrackMetaIn(locale).find((item) => item.slug === trackSlug);

  if (!track) {
    return undefined;
  }

  if (!lessonId) {
    return {
      title: `${SITE_NAME} | ${t('overviewTitle')} | ${track.name}`,
      description: track.intro
    };
  }

  const { getKanjiLesson } = await import('@/constants/kanji/tracks.ts');
  const lesson = getKanjiLesson(track.slug, lessonId, locale);

  if (!lesson) {
    return undefined;
  }

  const lessonHeading = `${t('lessonLabel', { number: lesson.number })}: ${lesson.title}`;
  const sectionTitle =
    section === 'quiz' ? t('quizTitle') : section === 'writing' ? t('writing') : undefined;
  const heading = sectionTitle
    ? `${t('lessonLabel', { number: lesson.number })} | ${sectionTitle}`
    : lessonHeading;

  if (section) {
    return {
      title: `${SITE_NAME} | ${track.name} | ${heading}`,
      description: track.intro
    };
  }

  // Each lesson says which kanji it teaches; the track intro was the same on every lesson.
  const values = {
    track: track.name,
    number: lesson.number,
    title: lesson.title,
    count: lesson.kanji.length,
    kanji: lesson.kanji.map((entry) => entry.char).join('')
  };
  const full = `${t('lessonMeta', values)} ${t('lessonMetaCards')}`;

  return {
    title: `${SITE_NAME} | ${track.name} | ${heading}`,
    description: full.length <= MAX_DESCRIPTION_LENGTH ? full : t('lessonMeta', values)
  };
}

async function getKanjiN5PageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  if (logicalPath === KANJI_N5_PATH) {
    const seo = await getTranslations({
      locale,
      namespace: 'seo'
    });
    const counts = {
      count: KANJI_N5_KANJI_COUNT,
      units: kanjiN5Units.length
    };

    return {
      title: `${SITE_NAME} | ${seo('kanjiN5.title', counts)}`,
      description: seo('kanjiN5.description', counts)
    };
  }

  const id = /^\/kanji-n5\/([^/]+)$/.exec(logicalPath)?.[1];
  const unit = id ? getKanjiN5Unit(id, locale) : undefined;

  if (!unit) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'kanjiN5'
  });

  const values = {
    number: unit.number,
    title: unit.title,
    count: unit.kanji.length,
    kanji: unit.kanji
  };
  const short = t('unitMeta', values);
  const full = `${short} ${t('unitMetaAfter', { lesson: unit.afterLesson })}`;

  return {
    title: `${SITE_NAME} | ${t('unitMetaTitle', values)}`,
    description: full.length <= MAX_DESCRIPTION_LENGTH ? full : short
  };
}

async function getKanjiN4PageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const t = await getTranslations({ locale });

  if (logicalPath === KANJI_N4_PATH) {
    const counts = {
      count: KANJI_N4_KANJI_COUNT,
      units: kanjiN4Units.length
    };

    return {
      title: `${SITE_NAME} | ${t('seo.kanjiN4.title', counts)}`,
      description: t('seo.kanjiN4.description', counts)
    };
  }

  const id = /^\/kanji-n4\/([^/]+)$/.exec(logicalPath)?.[1];
  const unit = id ? getKanjiN4Unit(id, locale) : undefined;

  if (!unit) {
    return undefined;
  }

  return {
    title: `${SITE_NAME} | ${t('kanjiN4.unitMetaTitle', {
      number: unit.number,
      title: unit.title
    })}`,
    description: kanjiN4Description(t, unit)
  };
}

async function getAlphabetPageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const key = ALPHABET_PAGES[logicalPath];

  if (!key) {
    return undefined;
  }

  const t = await getTranslations({
    locale,
    namespace: 'seo'
  });

  return {
    title: `${SITE_NAME} | ${t(`${key}.title`)}`,
    description: t(`${key}.description`)
  };
}

const VOCABULARY_PAGE_PATH = /^\/vocabulary\/([^/]+)$/;

/** One vocabulary list a course: its title and description name the course and count its words. */
async function getVocabularyPageSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const level = VOCABULARY_PAGE_PATH.exec(logicalPath)?.[1];

  if (!level || !isCourseLevel(level)) {
    return undefined;
  }

  const { getCourse } = await import('@/constants/courses/index.ts');
  const course = getCourse(level, locale);
  const t = await getTranslations({
    locale,
    namespace: 'course'
  });
  const values = {
    level: `JLPT ${course.code}`,
    textbook: getCourseTextbook(level) ?? '',
    textbookName: getCourseTextbookName(level, locale) ?? '',
    count: course.lessons.reduce(
      (total, lesson) => total + lesson.vocab.length + (lesson.phrases?.length ?? 0),
      0
    ),
    first: course.lessons[0]?.number ?? 0,
    last: course.lessons[course.lessons.length - 1]?.number ?? 0
  };

  return {
    title: `${SITE_NAME} | ${t('vocabIndexMetaTitle', values)}`,
    description: t('vocabIndexMeta', values)
  };
}

const FLASHCARD_COLLECTION_PATH = /^\/flashcards\/([^/]+)$/;

async function getFlashcardCollectionSeo(
  logicalPath: string,
  locale: Locale
): Promise<SeoText | undefined> {
  const match = FLASHCARD_COLLECTION_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const id = decodeURIComponent(match[1]);
  const { getLightFlashcardDefaults } = await import('@/constants/flashcards/light-defaults.ts');
  const { getKanjiGradeFlashcards } = await import('@/constants/flashcards/kanji-defaults.ts');
  const collection = [
    ...getLightFlashcardDefaults(locale).collections,
    ...getKanjiGradeFlashcards(locale).collections
  ].find((item) => item.id === id);
  const t = await getTranslations({
    locale,
    namespace: 'seo'
  });
  const description = t('flashcards.description');
  const parent = t('flashcards.parent');

  if (!collection) {
    return {
      title: `${SITE_NAME} | ${parent}`,
      description
    };
  }

  return {
    title: `${SITE_NAME} | ${parent} | ${collection.name}`,
    description
  };
}

async function getSeoText(
  routeKey: SeoRouteKey,
  logicalPath: string,
  locale: Locale
): Promise<SeoText> {
  const courseExtraSeo = await getCourseExtraSeo(logicalPath, locale);

  if (courseExtraSeo) {
    return courseExtraSeo;
  }

  const courseLessonSeo = await getCourseLessonSeo(logicalPath, locale);

  if (courseLessonSeo) {
    return courseLessonSeo;
  }

  const listeningPageSeo = await getListeningPageSeo(logicalPath, locale);

  if (listeningPageSeo) {
    return listeningPageSeo;
  }

  const mockTestPageSeo = await getMockTestPageSeo(logicalPath, locale);

  if (mockTestPageSeo) {
    return mockTestPageSeo;
  }

  const kanjiPageSeo = await getKanjiPageSeo(logicalPath, locale);

  if (kanjiPageSeo) {
    return kanjiPageSeo;
  }

  const kanjiN5PageSeo = await getKanjiN5PageSeo(logicalPath, locale);

  if (kanjiN5PageSeo) {
    return kanjiN5PageSeo;
  }

  const kanjiN4PageSeo = await getKanjiN4PageSeo(logicalPath, locale);

  if (kanjiN4PageSeo) {
    return kanjiN4PageSeo;
  }

  const alphabetPageSeo = await getAlphabetPageSeo(logicalPath, locale);

  if (alphabetPageSeo) {
    return alphabetPageSeo;
  }

  const vocabularyPageSeo = await getVocabularyPageSeo(logicalPath, locale);

  if (vocabularyPageSeo) {
    return vocabularyPageSeo;
  }

  const flashcardCollectionSeo = await getFlashcardCollectionSeo(logicalPath, locale);

  if (flashcardCollectionSeo) {
    return flashcardCollectionSeo;
  }

  if (isCourseLevel(routeKey)) {
    const courseSeo = getCourseSeo(routeKey, locale);

    return {
      title: `${SITE_NAME} | ${courseSeo.seoTitle}`,
      description: courseSeo.seoDescription
    };
  }

  const t = await getTranslations({
    locale,
    namespace: 'seo'
  });
  const description = t(`${routeKey}.description`);

  return {
    title: `${SITE_NAME} | ${t(`${routeKey}.title`)}`,
    description
  };
}

/**
 * Pages that only show what one learner keeps in the browser (a flashcard collection, the daily
 * review lists): their HTML is empty for a crawler, so they are kept out of search results and
 * out of the sitemap, and links on them are still followed.
 */
export function isPersonalPage(logicalPath: string) {
  return (
    logicalPath === REVIEW_PATH ||
    logicalPath.startsWith(`${REVIEW_PATH}/`) ||
    FLASHCARD_COLLECTION_PATH.test(logicalPath)
  );
}

const LESSON_QUIZ_PATH = /^\/(n5|n4|n3|n2|n1|frontend)\/lesson-\d+\/(vocabulary|grammar)$/;
const KANJI_PRACTICE_PATH = /^\/kanji\/[^/]+\/[^/]+\/(quiz|writing)$/;

/**
 * Pages that are only a practice tool for a lesson that has its own page: the vocabulary and
 * grammar quizzes of a course lesson, the quiz and writing pages of a kanji lesson, a mock test
 * (opening one starts its clock). Their questions are drawn in the browser, so the HTML holds no
 * more than a heading, and hundreds of them differ only by a lesson number. The page to find is
 * the lesson or the hub.
 */
export function isPracticeOnlyPage(logicalPath: string) {
  return (
    LESSON_QUIZ_PATH.test(logicalPath) ||
    KANJI_PRACTICE_PATH.test(logicalPath) ||
    MOCK_TEST_PAGE_PATH.test(logicalPath)
  );
}

/** `noindex, follow` and out of the sitemap: one test for both. */
export function isNoindexPage(logicalPath: string) {
  return isPersonalPage(logicalPath) || isPracticeOnlyPage(logicalPath);
}

function buildUrl(logicalPath: string, locale: Locale) {
  return `${SITE_URL}${pathInLocale(logicalPath, locale)}`;
}

/** The same page in each language, for `hreflang`. */
export function languageAlternates(logicalPath: string): Record<string, string> {
  const english = buildUrl(logicalPath, 'en');

  return {
    en: english,
    vi: buildUrl(logicalPath, 'vi'),
    'x-default': english
  };
}

const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  vi: 'vi_VN'
};

const OG_IMAGE = `${SITE_URL}/og-image.png?v=20260626`;

type MetadataParams = Record<string, string>;

/**
 * Factory for a route's `generateMetadata`, so pages don't each repeat the
 * `await params` + `getSeoMetadata` boilerplate. Pass a static
 * logical path, or a function deriving it from the route params. The language is the one of the address.
 *
 * @example export const generateMetadata = createMetadata('/alphabet');
 * @example export const generateMetadata = createMetadata((p) => lessonPath(p.jlptLevel as CourseLevel, p.lessonId));
 */
export function createMetadata(path: string | ((params: MetadataParams) => string)) {
  return async function generateMetadata({
    params
  }: {
    params: Promise<MetadataParams>;
  }): Promise<Metadata> {
    const resolved = await params;
    const logicalPath = typeof path === 'function' ? path(resolved) : path;

    return getSeoMetadata(logicalPath, toLocale(resolved.locale));
  };
}

const TITLE_SEPARATOR = ' | ';

/**
 * The title as it is shown: the page first, its parents after, the site name last
 * (`Bài 5: Bạn đi đâu? | Minna no Nihongo | JLPT N5 | Nihongoes`). A search result cuts a title at
 * about 60 characters, so what is cut is the site name, never the name of the page. The titles
 * above are written site first, the order a reader goes down the site; this turns them round.
 */
export function pageFirstTitle(title: string) {
  const [site, ...parts] = title.split(TITLE_SEPARATOR);

  return [...parts.reverse(), site].join(TITLE_SEPARATOR);
}

/** Compute Next.js `Metadata` for a logical path. */
export async function getSeoMetadata(logicalPath: string, locale: Locale): Promise<Metadata> {
  const routeKey = getSeoRouteKey(logicalPath);
  const written = await getSeoText(routeKey, logicalPath, locale);
  // The home page is the site itself: its name stays in front.
  const text =
    routeKey === 'home'
      ? written
      : {
          ...written,
          title: pageFirstTitle(written.title)
        };
  const canonicalUrl = buildUrl(logicalPath, locale);

  return {
    title: text.title,
    description: text.description,
    applicationName: SITE_NAME,
    robots:
      routeKey === 'notFound' || isNoindexPage(logicalPath)
        ? {
            index: false,
            follow: true
          }
        : {
            index: true,
            follow: true,
            'max-image-preview': 'large'
          },
    alternates: {
      canonical: canonicalUrl,
      languages: languageAlternates(logicalPath)
    },
    openGraph: {
      title: text.title,
      description: text.description,
      url: canonicalUrl,
      type: 'website',
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale],
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: text.title,
      description: text.description,
      images: [OG_IMAGE]
    }
  };
}
