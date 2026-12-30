import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { TranslationTree } from '@/types/i18n.ts';
import { account } from './account.ts';
import { common } from './common.ts';
import { credits } from './credits.ts';
import { errorBoundary } from './error-boundary.ts';
import { seo } from './seo.ts';
import { nav } from './nav.ts';
import { home } from './home.ts';
import { notFound } from './not-found.ts';
import { alphabet } from './alphabet.ts';
import { chart } from './chart.ts';
import { exercise } from './exercise.ts';
import { kanji } from './kanji.ts';
import { kanjiN4 } from './kanji-n4.ts';
import { kanjiN5 } from './kanji-n5.ts';
import { settings } from './settings.ts';
import { course } from './course.ts';
import { flashcards } from './flashcards.ts';
import { privacy } from './privacy.ts';
import { verbPractice } from './verb-practice.ts';
import { particlePractice } from './particle-practice.ts';
import { mockTest } from './mock-test.ts';
import { listening } from './listening.ts';
import { guides } from './guides.ts';

/** The UI texts in both languages, composed from one file per namespace (page/feature). */
const messages = {
  account,
  common,
  credits,
  errorBoundary,
  settings,
  seo,
  nav,
  home,
  notFound,
  alphabet,
  chart,
  exercise,
  kanji,
  kanjiN5,
  kanjiN4,
  course,
  flashcards,
  privacy,
  verbPractice,
  particlePractice,
  mockTest,
  listening,
  guides
} satisfies TranslationTree<Bilingual>;

/** The UI texts of one language, as next-intl reads them. */
export function messagesIn(locale: Locale): TranslationTree {
  return inLocale(messages, locale);
}
