import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { getN5Intro } from '@/constants/courses/n5/intro.ts';
import { getN5Reference } from '@/constants/courses/n5/reference/index.ts';
import { COURSE_LEVELS } from '@/constants/courses/levels.ts';
import { getVerbFormsGuide } from '@/constants/guides/verb-forms.ts';
import { getSentenceWriting } from '@/constants/courses/sentence-writing.ts';
import { courseSummariesIn } from '@/constants/courses/summaries.ts';
import { radicalsIn } from '@/constants/kanji/index.ts';
import { kanjiTracksIn } from '@/constants/kanji/tracks.ts';
import { LISTENING_LEVELS, listeningExercisesIn } from '@/constants/listening/index.ts';
import { MOCK_LEVELS, mockTestsIn } from '@/constants/mock-tests/index.ts';
import { getUnit1Content } from '@/features/kanji-n5/unit-1/content.ts';
import { getUnit2Content } from '@/features/kanji-n5/unit-2/content.ts';
import { getUnit3Content } from '@/features/kanji-n5/unit-3/content.ts';
import { getUnit4Content } from '@/features/kanji-n5/unit-4/content.ts';
import { getUnit5Content } from '@/features/kanji-n5/unit-5/content.ts';
import { getUnit6Content } from '@/features/kanji-n5/unit-6/content.ts';
import { getUnit7Content } from '@/features/kanji-n5/unit-7/content.ts';
import { getUnit8Content } from '@/features/kanji-n5/unit-8/content.ts';
import { getUnit9Content } from '@/features/kanji-n5/unit-9/content.ts';
import { getUnit10Content } from '@/features/kanji-n5/unit-10/content.ts';
import { getUnit11Content } from '@/features/kanji-n5/unit-11/content.ts';
import { getUnit12Content } from '@/features/kanji-n5/unit-12/content.ts';
import { getUnit13Content } from '@/features/kanji-n5/unit-13/content.ts';
import { getUnit14Content } from '@/features/kanji-n5/unit-14/content.ts';
import { getUnit15Content } from '@/features/kanji-n5/unit-15/content.ts';
import { getUnit16Content } from '@/features/kanji-n5/unit-16/content.ts';
import { getUnit17Content } from '@/features/kanji-n5/unit-17/content.ts';
import { getUnit18Content } from '@/features/kanji-n5/unit-18/content.ts';
import { getUnit19Content } from '@/features/kanji-n5/unit-19/content.ts';
import { getUnit21Content } from '@/features/kanji-n4/unit-21/content.ts';
import { getUnit22Content } from '@/features/kanji-n4/unit-22/content.ts';
import { getUnit23Content } from '@/features/kanji-n4/unit-23/content.ts';
import { getUnit24Content } from '@/features/kanji-n4/unit-24/content.ts';
import { getUnit25Content } from '@/features/kanji-n4/unit-25/content.ts';
import { getUnit26Content } from '@/features/kanji-n4/unit-26/content.ts';
import { getUnit27Content } from '@/features/kanji-n4/unit-27/content.ts';
import { getUnit28Content } from '@/features/kanji-n4/unit-28/content.ts';
import { getUnit29Content } from '@/features/kanji-n4/unit-29/content.ts';
import { getUnit30Content } from '@/features/kanji-n4/unit-30/content.ts';
import { getUnit31Content } from '@/features/kanji-n4/unit-31/content.ts';
import { getUnit32Content } from '@/features/kanji-n4/unit-32/content.ts';
import { getUnit33Content } from '@/features/kanji-n4/unit-33/content.ts';
import { getUnit34Content } from '@/features/kanji-n4/unit-34/content.ts';
import { getUnit35Content } from '@/features/kanji-n4/unit-35/content.ts';
import { getUnit36Content } from '@/features/kanji-n4/unit-36/content.ts';
import { getUnit37Content } from '@/features/kanji-n4/unit-37/content.ts';
import { getUnit38Content } from '@/features/kanji-n4/unit-38/content.ts';
import { getUnit39Content } from '@/features/kanji-n4/unit-39/content.ts';
import { getUnit40Content } from '@/features/kanji-n4/unit-40/content.ts';
import { getUnit41Content } from '@/features/kanji-n4/unit-41/content.ts';
import { getUnit42Content } from '@/features/kanji-n4/unit-42/content.ts';
import { getUnit43Content } from '@/features/kanji-n4/unit-43/content.ts';
import { getUnit44Content } from '@/features/kanji-n4/unit-44/content.ts';
import { getUnit45Content } from '@/features/kanji-n4/unit-45/content.ts';
import { getUnit46Content } from '@/features/kanji-n4/unit-46/content.ts';
import { getUnit47Content } from '@/features/kanji-n4/unit-47/content.ts';
import { getUnit48Content } from '@/features/kanji-n4/unit-48/content.ts';
import { getUnit49Content } from '@/features/kanji-n4/unit-49/content.ts';
import { getUnit50Content } from '@/features/kanji-n4/unit-50/content.ts';
import { getUnit20Content } from '@/features/kanji-n5/unit-20/content.ts';
import type { Locale } from '@/i18n/locale.ts';
import { localizeGrammarPattern } from '@/utils/grammar-pattern.ts';

/** Letters no English word has. */
const VIETNAMESE = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/iu;

const content = (locale: Locale): [string, unknown][] => [
  ...COURSE_LEVELS.map((level): [string, unknown] => [level, getCourse(level, locale)]),
  ['summaries', courseSummariesIn(locale)],
  ['intro', getN5Intro(locale)],
  ['reference', getN5Reference(locale)],
  ['verb forms guide', getVerbFormsGuide(locale)],
  ...kanjiTracksIn(locale).map((track): [string, unknown] => [track.slug, track]),
  ['radicals', radicalsIn(locale)],
  ...LISTENING_LEVELS.map((level): [string, unknown] => [
    `listening ${level}`,
    listeningExercisesIn(level, locale)
  ]),
  ...MOCK_LEVELS.map((level): [string, unknown] => [
    `mock tests ${level}`,
    mockTestsIn(level, locale)
  ]),
  ['Kanji N5 Unit 1', getUnit1Content(locale)],
  ['Kanji N5 Unit 2', getUnit2Content(locale)],
  ['Kanji N5 Unit 3', getUnit3Content(locale)],
  ['Kanji N5 Unit 4', getUnit4Content(locale)],
  ['Kanji N5 Unit 5', getUnit5Content(locale)],
  ['Kanji N5 Unit 6', getUnit6Content(locale)],
  ['Kanji N5 Unit 7', getUnit7Content(locale)],
  ['Kanji N5 Unit 8', getUnit8Content(locale)],
  ['Kanji N5 Unit 9', getUnit9Content(locale)],
  ['Kanji N5 Unit 10', getUnit10Content(locale)],
  ['Kanji N5 Unit 11', getUnit11Content(locale)],
  ['Kanji N5 Unit 12', getUnit12Content(locale)],
  ['Kanji N5 Unit 13', getUnit13Content(locale)],
  ['Kanji N5 Unit 14', getUnit14Content(locale)],
  ['Kanji N5 Unit 15', getUnit15Content(locale)],
  ['Kanji N5 Unit 16', getUnit16Content(locale)],
  ['Kanji N5 Unit 17', getUnit17Content(locale)],
  ['Kanji N5 Unit 18', getUnit18Content(locale)],
  ['Kanji N5 Unit 19', getUnit19Content(locale)],
  ['Kanji N5 Unit 20', getUnit20Content(locale)],
  ['Kanji N4 Unit 21', getUnit21Content(locale)],
  ['Kanji N4 Unit 22', getUnit22Content(locale)],
  ['Kanji N4 Unit 23', getUnit23Content(locale)],
  ['Kanji N4 Unit 24', getUnit24Content(locale)],
  ['Kanji N4 Unit 25', getUnit25Content(locale)],
  ['Kanji N4 Unit 26', getUnit26Content(locale)],
  ['Kanji N4 Unit 27', getUnit27Content(locale)],
  ['Kanji N4 Unit 28', getUnit28Content(locale)],
  ['Kanji N4 Unit 29', getUnit29Content(locale)],
  ['Kanji N4 Unit 30', getUnit30Content(locale)],
  ['Kanji N4 Unit 31', getUnit31Content(locale)],
  ['Kanji N4 Unit 32', getUnit32Content(locale)],
  ['Kanji N4 Unit 33', getUnit33Content(locale)],
  ['Kanji N4 Unit 34', getUnit34Content(locale)],
  ['Kanji N4 Unit 35', getUnit35Content(locale)],
  ['Kanji N4 Unit 36', getUnit36Content(locale)],
  ['Kanji N4 Unit 37', getUnit37Content(locale)],
  ['Kanji N4 Unit 38', getUnit38Content(locale)],
  ['Kanji N4 Unit 39', getUnit39Content(locale)],
  ['Kanji N4 Unit 40', getUnit40Content(locale)],
  ['Kanji N4 Unit 41', getUnit41Content(locale)],
  ['Kanji N4 Unit 42', getUnit42Content(locale)],
  ['Kanji N4 Unit 43', getUnit43Content(locale)],
  ['Kanji N4 Unit 44', getUnit44Content(locale)],
  ['Kanji N4 Unit 45', getUnit45Content(locale)],
  ['Kanji N4 Unit 46', getUnit46Content(locale)],
  ['Kanji N4 Unit 47', getUnit47Content(locale)],
  ['Kanji N4 Unit 48', getUnit48Content(locale)],
  ['Kanji N4 Unit 49', getUnit49Content(locale)],
  ['Kanji N4 Unit 50', getUnit50Content(locale)]
];

/** English words written with an accent. */
const ACCENTED = /\b(café|fiancée?)(?!\p{L})/giu;
const hasVietnamese = ([, text]: [string, string]) => VIETNAMESE.test(text.replace(ACCENTED, ''));

/** Every text with its place. */
function texts(value: unknown, place: string): [string, string][] {
  if (typeof value === 'string') {
    return [[place, value]];
  }

  if (value === null || typeof value !== 'object') {
    return [];
  }

  return Object.entries(value).flatMap(([key, child]) =>
    texts(
      key === 'pattern' && typeof child === 'string' ? localizeGrammarPattern(child, 'en') : child,
      `${place}.${key}`
    )
  );
}

const show = ([place, text]: [string, string]) => `${place}: ${text.slice(0, 80)}`;

describe('content in English', () => {
  it.each(content('en'))('%s has no Vietnamese', (name, value) => {
    expect(texts(value, name).filter(hasVietnamese).map(show)).toEqual([]);
  });

  it('has no Vietnamese in the sentence-writing prompts', () => {
    const items = COURSE_LEVELS.flatMap((level) =>
      getCourse(level, 'en').lessons.flatMap((lesson) =>
        texts(getSentenceWriting(level, lesson.id, 'en'), lesson.id)
      )
    );

    expect(items.filter(hasVietnamese).map(show)).toEqual([]);
  });

  it('leaves no text empty that Vietnamese has, but Hán-Việt', () => {
    const vietnamese = new Map(content('vi').flatMap(([name, value]) => texts(value, name)));
    const english = new Map(content('en').flatMap(([name, value]) => texts(value, name)));
    const empty = [...vietnamese]
      .filter(([place, text]) => text && !english.get(place) && !/hanViet$/i.test(place))
      .map(([place]) => place);

    expect(empty).toEqual([]);
  });

  it('tells apart the words of a lesson that Vietnamese tells apart', () => {
    const same = COURSE_LEVELS.flatMap((level) => {
      const vietnamese = getCourse(level, 'vi').lessons;

      return getCourse(level, 'en').lessons.flatMap((lesson, index) => {
        const seen = new Map<string, string>();

        return lesson.vocab.flatMap((item, at) => {
          const meaning = vietnamese[index].vocab[at].meaning;
          const other = seen.get(item.meaning);

          seen.set(item.meaning, meaning);

          return other !== undefined && other !== meaning
            ? [`${lesson.id} ${item.word}: ${item.meaning}`]
            : [];
        });
      });
    });

    expect(same).toEqual([]);
  });
});
