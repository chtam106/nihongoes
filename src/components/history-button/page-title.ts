import { isCourseLevel } from '@/constants/courses/levels.ts';
import {
  REVIEW_KINDS,
  REVIEW_KIND_PATHS,
  REVIEW_KIND_TITLE_KEYS
} from '@/constants/flashcards/review-kinds.ts';
import { kanjiTrackMetaIn } from '@/constants/kanji/track-meta.ts';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import {
  LISTENING_IDS,
  isListeningLevel,
  listeningLevelName
} from '@/constants/listening/paths.ts';
import { MOCK_TEST_IDS, isMockLevel } from '@/constants/mock-tests/paths.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { TranslateFn } from '@/i18n/language-context.ts';

const LESSON = /^lesson-(\d+)$/;

/** The path without query or hash: `/n5/lesson-2?x#y` -> `/n5/lesson-2`. */
export function barePath(path: string): string {
  return path.split(/[?#]/)[0] || '/';
}

function trackName(slug: string, locale: Locale): string | undefined {
  return kanjiTrackMetaIn(locale).find((track) => track.slug === slug)?.name;
}

/** Built-in flashcard collection ids: `default-n5-lesson-3`, `default-grade-1-lesson-2`, ... */
function collectionLabel(id: string, t: TranslateFn, locale: Locale): string | undefined {
  const lesson = /^default-(.+)-lesson-(\d+)$/.exec(id);

  if (lesson) {
    const [, owner, number] = lesson;
    const ownerLabel = isCourseLevel(owner)
      ? `JLPT ${owner.toUpperCase()}`
      : trackName(owner, locale);

    return ownerLabel && `${ownerLabel} - ${t('course.lessonLabel', { number })}`;
  }

  if (id === 'default-hiragana') {
    return t('nav.hiragana');
  }

  if (id === 'default-katakana') {
    return t('nav.katakana');
  }

  if (id === 'default-radicals-common') {
    return t('kanji.radicalsCommonName');
  }

  const radicals = /^default-radicals-(\d+)-(\d+)$/.exec(id);

  return radicals ? `${t('nav.pages.radicals')} ${radicals[1]}-${radicals[2]}` : undefined;
}

function lessonPracticeLabel(segment: string, t: TranslateFn): string | undefined {
  switch (segment) {
    case 'vocabulary':
      return t('course.vocabularyPractice');
    case 'grammar':
      return t('course.grammarPractice');
    case 'reading':
      return t('course.readingPractice');
    case 'sentences':
      return t('course.sentenceWritingHeading');
    default:
      return undefined;
  }
}

function courseLabels(segments: string[], t: TranslateFn): string[] {
  const [level, page, practice] = segments;
  const labels = [`JLPT ${level.toUpperCase()}`];
  const lesson = page ? LESSON.exec(page) : null;

  if (page === 'intro') {
    labels.push(t('course.introPageTitle'));
  } else if (page === 'reference') {
    labels.push(t('course.referencePageTitle'));
  } else if (lesson) {
    labels.push(t('course.lessonLabel', { number: lesson[1] }));
    const practiceLabel = practice ? lessonPracticeLabel(practice, t) : undefined;

    if (practiceLabel) {
      labels.push(practiceLabel);
    }
  }

  return labels;
}

function kanjiLabels(segments: string[], t: TranslateFn, locale: Locale): string[] {
  const [, track, page, practice] = segments;

  if (!track) {
    return [t('home.kanjiTitle')];
  }

  if (track === 'radicals') {
    return page === 'quiz' ? [t('kanji.radicalsQuizTitle')] : [t('nav.pages.radicals')];
  }

  const name = trackName(track, locale);

  if (!name) {
    return [t('home.kanjiTitle')];
  }

  const labels = [name];
  const lesson = page ? LESSON.exec(page) : null;

  if (lesson) {
    labels.push(t('course.lessonLabel', { number: lesson[1] }));

    if (practice === 'quiz') {
      labels.push(t('kanji.quizTitle'));
    } else if (practice === 'writing') {
      labels.push(t('kanji.writing'));
    }
  }

  return labels;
}

/** `/kanji-n5/unit-1` -> `Kanji N5 / Bài 1` (`Unit 1` in English). */
function kanjiN5Labels(segments: string[], t: TranslateFn): string[] {
  const unit = kanjiN5Units.find(({ id }) => id === segments[1]);

  return unit
    ? [t('kanjiN5.title'), t('kanjiN5.unitLabel', { number: unit.number })]
    : [t('kanjiN5.title')];
}

/** `/kanji-n4/unit-21` -> `Kanji N4 / Bài 21`. */
function kanjiN4Labels(segments: string[], t: TranslateFn): string[] {
  const unit = kanjiN4Units.find(({ id }) => id === segments[1]);

  return unit
    ? [t('kanjiN4.title'), t('kanjiN5.unitLabel', { number: unit.number })]
    : [t('kanjiN4.title')];
}

const ALPHABET_PAGE_KEYS: Record<string, string> = {
  hiragana: 'nav.hiragana',
  katakana: 'nav.katakana',
  combined: 'nav.combined',
  exercise: 'nav.exercise'
};

const EXERCISE_KEYS: Record<string, string> = {
  romaji: 'nav.pages.romaji',
  character: 'nav.pages.character',
  'script-pair': 'nav.pages.scriptPair',
  writing: 'nav.pages.writing',
  sentence: 'nav.pages.sentence'
};

function alphabetLabels(segments: string[], t: TranslateFn): string[] {
  const [, page, exercise] = segments;
  const labels = [t('nav.alphabet')];
  const pageKey = page ? ALPHABET_PAGE_KEYS[page] : undefined;

  if (pageKey) {
    labels.push(t(pageKey));
  }

  const exerciseKey = page === 'exercise' && exercise ? EXERCISE_KEYS[exercise] : undefined;

  if (exerciseKey) {
    labels.push(t(exerciseKey));
  }

  return labels;
}

function practiceLabels(segments: string[], t: TranslateFn): string[] {
  const [, kind, form] = segments;

  if (kind === 'particles') {
    return [t('particlePractice.title')];
  }

  if (kind === 'verbs' && form === 'te') {
    return [t('verbPractice.teTitle')];
  }

  if (kind === 'verbs' && form === 'nai') {
    return [t('verbPractice.naiTitle')];
  }

  if (kind === 'verbs' && form === 'dictionary') {
    return [t('verbPractice.dictionaryTitle')];
  }

  return [t('nav.pages.practice')];
}

/** `/listening/n5/my-day` -> `Luyện nghe / JLPT N5 / 2`, like the breadcrumb of that page. */
function listeningLabels(segments: string[], t: TranslateFn): string[] {
  const [, level, id] = segments;
  const labels = [t('listening.hubTitle')];

  if (level && id && isListeningLevel(level)) {
    const position = LISTENING_IDS[level].indexOf(id);

    if (position >= 0) {
      labels.push(listeningLevelName(level), String(position + 1));
    }
  }

  return labels;
}

/** `/mock-test/n5/test-1` -> `Thi thử JLPT / N5 / 1`. */
function mockTestLabels(segments: string[], t: TranslateFn): string[] {
  const [, level, id] = segments;
  const labels = [t('mockTest.hubTitle')];

  if (level && id && isMockLevel(level)) {
    const position = MOCK_TEST_IDS[level].indexOf(id);

    if (position >= 0) {
      labels.push(level.toUpperCase(), String(position + 1));
    }
  }

  return labels;
}

function flashcardLabels(segments: string[], t: TranslateFn, locale: Locale): string[] {
  const [, page] = segments;
  const collection = page ? collectionLabel(page, t, locale) : undefined;

  return collection ? [t('flashcards.title'), collection] : [t('flashcards.title')];
}

/**
 * A readable title for a saved page, worked out from its URL alone, as a
 * breadcrumb: `/n5/lesson-2/grammar` -> `JLPT N5 / Bài 2 / Luyện ngữ pháp`.
 * Parts it does not recognise are left out.
 */
export function pageTitleFromPath(path: string, t: TranslateFn, locale: Locale): string {
  const segments = barePath(path).split('/').filter(Boolean);
  const [first] = segments;
  let labels: string[];

  if (!first) {
    labels = [t('nav.home')];
  } else if (isCourseLevel(first)) {
    labels = courseLabels(segments, t);
  } else if (first === 'kanji') {
    labels = kanjiLabels(segments, t, locale);
  } else if (first === 'kanji-n5') {
    labels = kanjiN5Labels(segments, t);
  } else if (first === 'kanji-n4') {
    labels = kanjiN4Labels(segments, t);
  } else if (first === 'alphabet') {
    labels = alphabetLabels(segments, t);
  } else if (first === 'practice') {
    labels = practiceLabels(segments, t);
  } else if (first === 'listening') {
    labels = listeningLabels(segments, t);
  } else if (first === 'mock-test') {
    labels = mockTestLabels(segments, t);
  } else if (first === 'flashcards') {
    labels = flashcardLabels(segments, t, locale);
  } else if (first === 'vocabulary') {
    labels = [
      ...(segments[1] ? [`JLPT ${segments[1].toUpperCase()}`] : []),
      t('course.vocabIndexHeading')
    ];
  } else if (first === 'review') {
    const kind = REVIEW_KINDS.find((item) => REVIEW_KIND_PATHS[item] === `/review/${segments[1]}`);
    labels = [kind ? t(REVIEW_KIND_TITLE_KEYS[kind]) : t('flashcards.reviewTitle')];
  } else if (first === 'credits') {
    labels = [t('nav.pages.credits')];
  } else if (first === 'privacy') {
    labels = [t('nav.pages.privacy')];
  } else {
    labels = [t('nav.home')];
  }

  return labels.join(' / ');
}
