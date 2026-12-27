import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { isCourseLevel } from '@/constants/courses/levels.ts';
import { getCourseSeo } from '@/constants/courses/seo.ts';
import { KANJI_TRACK_META } from '@/constants/kanji/track-meta.ts';
import { getKanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { getSeoRouteKey, type SeoRouteKey } from '@/constants/routes.ts';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/constants/site.ts';

type SeoText = {
  title: string;
  description: string;
};

const COURSE_LESSON_PATH =
  /^\/(n5|n4|n3|n2|n1|frontend)\/(lesson-\d+)(?:\/(vocabulary|grammar|reading|writing|sentences))?$/;
const COURSE_EXTRA_PATH = /^\/(n5|n4|n3|n2|n1|frontend)\/(intro|reference)$/;
const LISTENING_PAGE_PATH = /^\/listening\/(n5|n4|n3|n2|n1)\/([^/]+)$/;
const MOCK_TEST_PAGE_PATH = /^\/mock-test\/(n5|n4|n3|n2|n1)\/([^/]+)$/;
const KANJI_PAGE_PATH = /^\/kanji\/([^/]+)(?:\/([^/]+)(?:\/(quiz|writing))?)?$/;

type AlphabetPageSeo = {
  titleKey: string;
  descriptionKey: string;
  exercise?: boolean;
};

const ALPHABET_PAGES: Record<string, AlphabetPageSeo> = {
  '/alphabet/hiragana': {
    titleKey: 'nav.hiragana',
    descriptionKey: 'alphabet.hiraganaPageDescription'
  },
  '/alphabet/katakana': {
    titleKey: 'nav.katakana',
    descriptionKey: 'alphabet.katakanaPageDescription'
  },
  '/alphabet/combined': {
    titleKey: 'nav.combined',
    descriptionKey: 'alphabet.combinedPageDescription'
  },
  '/alphabet/exercise': {
    titleKey: 'exercise.title',
    descriptionKey: 'exercise.hubSubtitle'
  },
  '/alphabet/exercise/romaji': {
    titleKey: 'exercise.guessRomaji',
    descriptionKey: 'exercise.romajiDescription',
    exercise: true
  },
  '/alphabet/exercise/character': {
    titleKey: 'exercise.chooseCharacter',
    descriptionKey: 'exercise.characterDescription',
    exercise: true
  },
  '/alphabet/exercise/script-pair': {
    titleKey: 'exercise.scriptPair',
    descriptionKey: 'exercise.scriptPairDescription',
    exercise: true
  },
  '/alphabet/exercise/writing': {
    titleKey: 'exercise.writing',
    descriptionKey: 'exercise.writingDescription',
    exercise: true
  },
  '/alphabet/exercise/sentence': {
    titleKey: 'exercise.sentenceTitle',
    descriptionKey: 'exercise.sentenceDescription',
    exercise: true
  }
};

async function getCourseExtraSeo(logicalPath: string): Promise<SeoText | undefined> {
  const match = COURSE_EXTRA_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const [, level, page] = match;

  if (!isCourseLevel(level)) {
    return undefined;
  }

  const { getCourse } = await import('@/constants/courses/index.ts');
  const prefix = `JLPT ${getCourse(level).code}`;
  const content =
    page === 'intro' && level === 'n5'
      ? (await import('@/constants/courses/n5/intro.ts')).n5Intro
      : page === 'reference' && level === 'n5'
        ? (await import('@/constants/courses/n5/reference/index.ts')).n5Reference
        : undefined;

  if (!content) {
    return undefined;
  }

  return {
    title: `${SITE_NAME} | ${prefix} | ${content.title}`,
    description: content.intro
  };
}

async function getMockTestPageSeo(logicalPath: string): Promise<SeoText | undefined> {
  const match = MOCK_TEST_PAGE_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const { getMockTest, isMockLevel, mockLevelName } =
    await import('@/constants/mock-tests/index.ts');
  const [, level, testId] = match;

  if (!isMockLevel(level)) {
    return undefined;
  }

  const t = await getTranslations('mockTest');
  const levelTitle = t('levelTitle', { level: mockLevelName(level) });
  const test = getMockTest(level, testId);

  if (!test) {
    return undefined;
  }

  return {
    title: `${SITE_NAME} | ${levelTitle} | ${test.title}`,
    description: test.intro
  };
}

async function getListeningPageSeo(logicalPath: string): Promise<SeoText | undefined> {
  const match = LISTENING_PAGE_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const { getListeningExercise, isListeningLevel, listeningLevelName } =
    await import('@/constants/listening/index.ts');
  const [, level, id] = match;
  const exercise = isListeningLevel(level) ? getListeningExercise(level, id) : undefined;

  if (!isListeningLevel(level) || !exercise) {
    return undefined;
  }

  const t = await getTranslations('listening');

  return {
    title: `${SITE_NAME} | ${t('hubTitle')} | ${listeningLevelName(level)} | ${exercise.title}`,
    description: exercise.intro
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

async function getCourseLessonSeo(logicalPath: string): Promise<SeoText | undefined> {
  const match = COURSE_LESSON_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const [, level, lessonId, section] = match;

  if (!isCourseLevel(level)) {
    return undefined;
  }

  const { getCourse, getLesson } = await import('@/constants/courses/index.ts');
  const lesson = getLesson(level, lessonId);

  if (!lesson) {
    return undefined;
  }

  const t = await getTranslations('course');
  const lessonHeading = `${t('lessonLabel', { number: lesson.number })}: ${lesson.title}`;
  const heading = section
    ? `${t('lessonLabel', { number: lesson.number })} | ${t(practiceSeoKey(section))}`
    : lessonHeading;

  return {
    title: `${SITE_NAME} | JLPT ${getCourse(level).code} | ${heading}`,
    description: lesson.focus
  };
}

async function getKanjiPageSeo(logicalPath: string): Promise<SeoText | undefined> {
  if (!logicalPath.startsWith('/kanji/')) {
    return undefined;
  }

  const t = await getTranslations('kanji');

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
  const track = KANJI_TRACK_META.find((item) => item.slug === trackSlug);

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
  const lesson = getKanjiLesson(track.slug, lessonId);

  if (!lesson) {
    return undefined;
  }

  const lessonHeading = `${t('lessonLabel', { number: lesson.number })}: ${lesson.title}`;
  const sectionTitle =
    section === 'quiz' ? t('quizTitle') : section === 'writing' ? t('writing') : undefined;
  const heading = sectionTitle
    ? `${t('lessonLabel', { number: lesson.number })} | ${sectionTitle}`
    : lessonHeading;

  return {
    title: `${SITE_NAME} | ${track.name} | ${heading}`,
    description: track.intro
  };
}

async function getKanjiN5PageSeo(logicalPath: string): Promise<SeoText | undefined> {
  const id = /^\/kanji-n5\/([^/]+)$/.exec(logicalPath)?.[1];
  const unit = id ? getKanjiN5Unit(id) : undefined;

  if (!unit) {
    return undefined;
  }

  const t = await getTranslations('kanjiN5');

  return {
    title: `${SITE_NAME} | ${t('title')} | ${t('unitLabel', { number: unit.number })}: ${unit.kanji}`,
    description: t('intro')
  };
}

async function getAlphabetPageSeo(logicalPath: string): Promise<SeoText | undefined> {
  const page = ALPHABET_PAGES[logicalPath];

  if (!page) {
    return undefined;
  }

  const t = await getTranslations();
  const exercise = page.exercise ? ` | ${t('exercise.title')}` : '';

  return {
    title: `${SITE_NAME} | ${t('alphabet.title')}${exercise} | ${t(page.titleKey)}`,
    description: t(page.descriptionKey)
  };
}

const FLASHCARD_COLLECTION_PATH = /^\/flashcards\/([^/]+)$/;

async function getFlashcardCollectionSeo(logicalPath: string): Promise<SeoText | undefined> {
  const match = FLASHCARD_COLLECTION_PATH.exec(logicalPath);

  if (!match) {
    return undefined;
  }

  const id = decodeURIComponent(match[1]);
  const { getLightFlashcardDefaults } = await import('@/constants/flashcards/light-defaults.ts');
  const { getKanjiGradeFlashcards } = await import('@/constants/flashcards/kanji-defaults.ts');
  const collection = [
    ...getLightFlashcardDefaults().collections,
    ...getKanjiGradeFlashcards().collections
  ].find((item) => item.id === id);
  const t = await getTranslations('seo');
  const description = t('flashcards.description');
  const parent = t('flashcards.title');

  if (!collection) {
    return { title: `${SITE_NAME} | ${parent}`, description };
  }

  return {
    title: `${SITE_NAME} | ${parent} | ${collection.name}`,
    description
  };
}

async function getSeoText(routeKey: SeoRouteKey, logicalPath: string): Promise<SeoText> {
  const courseExtraSeo = await getCourseExtraSeo(logicalPath);

  if (courseExtraSeo) {
    return courseExtraSeo;
  }

  const courseLessonSeo = await getCourseLessonSeo(logicalPath);

  if (courseLessonSeo) {
    return courseLessonSeo;
  }

  const listeningPageSeo = await getListeningPageSeo(logicalPath);

  if (listeningPageSeo) {
    return listeningPageSeo;
  }

  const mockTestPageSeo = await getMockTestPageSeo(logicalPath);

  if (mockTestPageSeo) {
    return mockTestPageSeo;
  }

  const kanjiPageSeo = await getKanjiPageSeo(logicalPath);

  if (kanjiPageSeo) {
    return kanjiPageSeo;
  }

  const kanjiN5PageSeo = await getKanjiN5PageSeo(logicalPath);

  if (kanjiN5PageSeo) {
    return kanjiN5PageSeo;
  }

  const alphabetPageSeo = await getAlphabetPageSeo(logicalPath);

  if (alphabetPageSeo) {
    return alphabetPageSeo;
  }

  const flashcardCollectionSeo = await getFlashcardCollectionSeo(logicalPath);

  if (flashcardCollectionSeo) {
    return flashcardCollectionSeo;
  }

  if (isCourseLevel(routeKey)) {
    const courseSeo = getCourseSeo(routeKey);

    return {
      title: `${SITE_NAME} | ${courseSeo.seoTitle}`,
      description: courseSeo.seoDescription
    };
  }

  const t = await getTranslations('seo');
  const description = t(`${routeKey}.description`);

  if (routeKey === 'home') {
    return { title: `${SITE_NAME} | ${SITE_TAGLINE}`, description };
  }

  return { title: `${SITE_NAME} | ${t(`${routeKey}.title`)}`, description };
}

function buildUrl(logicalPath: string) {
  return `${SITE_URL}${logicalPath}`;
}

const OG_IMAGE = `${SITE_URL}/og-image.png?v=20260626`;

type MetadataParams = Record<string, string>;

/**
 * Factory for a route's `generateMetadata`, so pages don't each repeat the
 * `await params` + `getSeoMetadata` boilerplate. Pass a static
 * logical path, or a function deriving it from the route params.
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

    return getSeoMetadata(logicalPath);
  };
}

/** Compute Next.js `Metadata` for a logical path. */
export async function getSeoMetadata(logicalPath: string): Promise<Metadata> {
  const routeKey = getSeoRouteKey(logicalPath);
  const text = await getSeoText(routeKey, logicalPath);
  const canonicalUrl = buildUrl(logicalPath);

  return {
    title: text.title,
    description: text.description,
    applicationName: SITE_NAME,
    robots:
      routeKey === 'notFound'
        ? { index: false, follow: true }
        : { index: true, follow: true, 'max-image-preview': 'large' },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: text.title,
      description: text.description,
      url: canonicalUrl,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'vi_VN',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }]
    },
    twitter: {
      card: 'summary_large_image',
      title: text.title,
      description: text.description,
      images: [OG_IMAGE]
    }
  };
}
