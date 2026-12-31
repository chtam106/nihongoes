import {
  COURSE_LEVELS,
  coursePath,
  VOCABULARY_PATH,
  FLASHCARDS_PATH,
  REVIEW_GRAMMAR_PATH,
  REVIEW_HIRAGANA_PATH,
  REVIEW_KANJI_PATH,
  REVIEW_KATAKANA_PATH,
  REVIEW_PATH,
  REVIEW_RADICALS_PATH,
  REVIEW_VOCABULARY_PATH
} from '@/constants/courses/levels.ts';
import { KANJI_RADICALS_PATH, KANJI_RADICALS_QUIZ_PATH } from '@/constants/kanji/index.ts';
import { KANJI_N4_PATH } from '@/constants/kanji-n4/index.ts';
import { KANJI_N5_PATH } from '@/constants/kanji-n5/index.ts';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { LISTENING_PATH } from '@/constants/listening/paths.ts';
type RouteNode = string | { readonly [key: string]: RouteNode };

export const routes = {
  home: '/',
  privacy: '/privacy',
  credits: '/credits',
  flashcards: FLASHCARDS_PATH,
  review: REVIEW_PATH,
  reviewVocabulary: REVIEW_VOCABULARY_PATH,
  reviewGrammar: REVIEW_GRAMMAR_PATH,
  reviewKanji: REVIEW_KANJI_PATH,
  reviewRadicals: REVIEW_RADICALS_PATH,
  reviewHiragana: REVIEW_HIRAGANA_PATH,
  reviewKatakana: REVIEW_KATAKANA_PATH,
  practice: {
    verbs: {
      te: '/practice/verbs/te',
      nai: '/practice/verbs/nai',
      dictionary: '/practice/verbs/dictionary'
    },
    particles: '/practice/particles'
  },
  guides: {
    verbForms: '/guides/verb-forms'
  },
  mockTest: MOCK_TEST_PATH,
  listening: LISTENING_PATH,
  n5: {
    index: '/n5',
    intro: '/n5/intro',
    reference: '/n5/reference'
  },
  n4: {
    index: '/n4'
  },
  kanjiN5: KANJI_N5_PATH,
  kanjiN4: KANJI_N4_PATH,
  alphabet: {
    index: '/alphabet',
    hiragana: '/alphabet/hiragana',
    katakana: '/alphabet/katakana',
    combined: '/alphabet/combined',
    exercise: {
      index: '/alphabet/exercise',
      romaji: '/alphabet/exercise/romaji',
      character: '/alphabet/exercise/character',
      scriptPair: '/alphabet/exercise/script-pair',
      writing: '/alphabet/exercise/writing',
      sentence: '/alphabet/exercise/sentence'
    }
  }
} as const satisfies RouteNode;

type RouteEntry = {
  path: string;
  seoKey: string;
};

function buildSeoKey(keyPath: readonly string[]) {
  const joined = keyPath.join('.');

  return joined.endsWith('.index') ? joined.slice(0, -'.index'.length) : joined;
}

function collectRouteEntries(node: RouteNode, keyPath: string[] = []): RouteEntry[] {
  if (typeof node === 'string') {
    return [
      {
        path: node,
        seoKey: buildSeoKey(keyPath)
      }
    ];
  }

  return Object.entries(node).flatMap(([key, value]) =>
    collectRouteEntries(value, [...keyPath, key])
  );
}

export const routeEntries = collectRouteEntries(routes);

export const SITEMAP_PATHS = routeEntries.map((entry) => entry.path);

const pathToSeoKey = Object.fromEntries(routeEntries.map((entry) => [entry.path, entry.seoKey]));

export type SeoRouteKey = (typeof routeEntries)[number]['seoKey'] | 'notFound';

export function getSeoRouteKey(pathname: string): SeoRouteKey {
  if (pathname === routes.n5.intro) {
    return 'n5.intro' as SeoRouteKey;
  }

  if (pathname === routes.n5.reference) {
    return 'n5.reference' as SeoRouteKey;
  }

  for (const level of COURSE_LEVELS) {
    if (pathname === coursePath(level) || pathname.startsWith(`${coursePath(level)}/`)) {
      return level as SeoRouteKey;
    }
  }

  if (pathname === KANJI_RADICALS_PATH || pathname === KANJI_RADICALS_QUIZ_PATH) {
    return 'radicals' as SeoRouteKey;
  }

  if (pathname.startsWith(`${routes.kanjiN5}/`)) {
    return 'kanjiN5' as SeoRouteKey;
  }

  if (pathname.startsWith(`${routes.kanjiN4}/`)) {
    return 'kanjiN4' as SeoRouteKey;
  }

  if (pathname.startsWith(`${routes.mockTest}/`)) {
    return 'mockTest' as SeoRouteKey;
  }

  if (pathname.startsWith(`${routes.listening}/`)) {
    return 'listening' as SeoRouteKey;
  }

  if (pathname.startsWith(`${VOCABULARY_PATH}/`)) {
    return 'vocabulary' as SeoRouteKey;
  }

  if (pathname === routes.flashcards || pathname.startsWith(`${routes.flashcards}/`)) {
    return 'flashcards' as SeoRouteKey;
  }

  return (pathToSeoKey[pathname] as SeoRouteKey | undefined) ?? 'notFound';
}
