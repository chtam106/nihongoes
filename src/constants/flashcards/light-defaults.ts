import { getAlphabetItems } from '@/constants/alphabet-charts.ts';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import {
  flashcardRefsForLesson,
  type ResolvableFlashcard
} from '@/constants/flashcards/catalog.ts';
import {
  lessonCollectionId,
  radicalVariantCardId,
  type DefaultCollection
} from '@/constants/flashcards/collections.ts';
import type { CourseLevel } from '@/types/course.ts';
import {
  formatRadicalMeaning,
  isCommonRadical,
  radicalsInStrokeOrder
} from '@/constants/kanji/index.ts';
import { perLocale, type Locale } from '@/i18n/locale.ts';

export type LightFlashcardDefaults = {
  collections: DefaultCollection[];
  cards: ResolvableFlashcard[];
};

function kanaCards(script: 'hiragana' | 'katakana', mark: 'h' | 'k'): ResolvableFlashcard[] {
  const seen = new Set<string>();
  const cards: ResolvableFlashcard[] = [];

  for (const cell of getAlphabetItems(script, 'all')) {
    if (seen.has(cell.char)) {
      continue;
    }

    seen.add(cell.char);
    cards.push({
      id: `kana:${mark}:${cell.char}`,
      type: 'kana',
      item: {
        kana: cell.char,
        meaning: cell.romaji
      }
    });
  }

  return cards;
}

export const RADICALS_PER_FLASHCARD_COLLECTION = 20;

/** The common radicals (`COMMON_RADICAL_NUMBERS`) in one collection, the first of the radical group. */
export const COMMON_RADICALS_COLLECTION_ID = 'default-radicals-common';

/** The words the built-in collections are named with. */
export const COLLECTION_NAMES: Record<
  Locale,
  { lesson: string; hiragana: string; katakana: string; radicals: string; commonRadicals: string }
> = {
  en: {
    lesson: 'Lesson',
    hiragana: 'Hiragana alphabet',
    katakana: 'Katakana alphabet',
    radicals: 'Kanji radicals',
    commonRadicals: 'Common radicals'
  },
  vi: {
    lesson: 'Bài',
    hiragana: 'Bảng chữ cái Hiragana',
    katakana: 'Bảng chữ cái Katakana',
    radicals: 'Bộ thủ kanji',
    commonRadicals: 'Bộ thủ thông dụng'
  }
};

/**
 * One group per radical in stroke order: its own card, then one card per
 * variant form it takes inside other kanji (人, then 亻), each its own card.
 */
function radicalCardGroups(locale: Locale): ResolvableFlashcard[][] {
  return radicalsInStrokeOrder(locale).map((radical) => {
    const meaning = formatRadicalMeaning(radical);
    const glyphs = [radical.char, ...(radical.variants ?? [])];

    return glyphs.map((glyph, index) => ({
      id: index === 0 ? `radical:${radical.number}` : radicalVariantCardId(radical.number, glyph),
      type: 'radical' as const,
      item: {
        kana: glyph,
        meaning,
        radicalNumber: radical.number,
        ...(index > 0 && { variantOf: radical.char })
      }
    }));
  });
}

/**
 * The common radicals first, the ones to learn before the rest, then blocks of 20 radicals; a
 * radical's variant cards stay with it. A common radical is in both its block and that collection.
 */
function radicalCollections(groups: ResolvableFlashcard[][], locale: Locale): DefaultCollection[] {
  const { radicals, commonRadicals } = COLLECTION_NAMES[locale];
  const collections: DefaultCollection[] = [
    {
      id: COMMON_RADICALS_COLLECTION_ID,
      name: commonRadicals,
      cards: groups
        .filter(([card]) => card && isCommonRadical({ number: card.item.radicalNumber ?? 0 }))
        .flat()
        .map((card) => ({
          id: card.id,
          type: card.type
        }))
    }
  ];

  for (let start = 0; start < groups.length; start += RADICALS_PER_FLASHCARD_COLLECTION) {
    const chunk = groups.slice(start, start + RADICALS_PER_FLASHCARD_COLLECTION).flat();
    const from = start + 1;
    const to = Math.min(start + RADICALS_PER_FLASHCARD_COLLECTION, groups.length);

    collections.push({
      id: `default-radicals-${from}-${to}`,
      name: `${radicals} | ${from}-${to}`,
      cards: chunk.map((card) => ({
        id: card.id,
        type: card.type
      }))
    });
  }

  return collections;
}

function jlptLessonCollections(level: CourseLevel, locale: Locale): DefaultCollection[] {
  const label = level.toUpperCase();

  return getAllCourseLessons(locale)
    .filter((entry) => entry.level === level)
    .map(({ lesson }) => ({
      id: lessonCollectionId(level, lesson.id),
      name: `${label} | ${COLLECTION_NAMES[locale].lesson} ${lesson.number}: ${lesson.title}`,
      cards: flashcardRefsForLesson(lesson)
    }));
}

/**
 * SERVER ONLY. Built-in collections that do not need the kanji lesson dataset: the kana
 * charts, one JLPT collection per lesson (N5, N4), the common radicals, and radicals in blocks of 20.
 */
export const getLightFlashcardDefaults = perLocale((locale): LightFlashcardDefaults => {
  const names = COLLECTION_NAMES[locale];
  const hiragana = kanaCards('hiragana', 'h');
  const katakana = kanaCards('katakana', 'k');
  const radicalGroups = radicalCardGroups(locale);

  return {
    cards: [...hiragana, ...katakana, ...radicalGroups.flat()],
    collections: [
      {
        id: 'default-hiragana',
        name: names.hiragana,
        cards: hiragana.map((card) => ({
          id: card.id,
          type: card.type
        }))
      },
      {
        id: 'default-katakana',
        name: names.katakana,
        cards: katakana.map((card) => ({
          id: card.id,
          type: card.type
        }))
      },
      ...jlptLessonCollections('n5', locale),
      ...jlptLessonCollections('n4', locale),
      ...radicalCollections(radicalGroups, locale)
    ]
  };
});
