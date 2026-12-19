import { getAlphabetItems } from '@/constants/alphabet-charts.ts';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import {
  flashcardRefsForLesson,
  type ResolvableFlashcard
} from '@/constants/flashcards/catalog.ts';
import {
  radicalVariantCardId,
  type DefaultCollection
} from '@/constants/flashcards/collections.ts';
import type { CourseLevel } from '@/types/course.ts';
import { formatRadicalMeaning, radicalsInStrokeOrder } from '@/constants/kanji/index.ts';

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
        romaji: cell.romaji,
        meaning: { en: cell.romaji, vi: cell.romaji }
      }
    });
  }

  return cards;
}

export const RADICALS_PER_FLASHCARD_COLLECTION = 20;

/**
 * One group per radical in stroke order: its own card, then one card per
 * variant form it takes inside other kanji (人, then 亻), each its own card.
 */
function radicalCardGroups(): ResolvableFlashcard[][] {
  return radicalsInStrokeOrder().map((radical) => {
    const meaning = {
      en: radical.meaning.en,
      vi: formatRadicalMeaning(radical, 'vi')
    };
    const glyphs = [radical.char, ...(radical.variants ?? [])];

    return glyphs.map((glyph, index) => ({
      id: index === 0 ? `radical:${radical.number}` : radicalVariantCardId(radical.number, glyph),
      type: 'radical' as const,
      item: {
        kana: glyph,
        romaji: radical.hanViet,
        meaning,
        radicalNumber: radical.number,
        ...(index > 0 && { variantOf: radical.char })
      }
    }));
  });
}

/** Blocks of 20 radicals; a radical's variant cards stay in its block. */
function radicalCollections(groups: ResolvableFlashcard[][]): DefaultCollection[] {
  const collections: DefaultCollection[] = [];

  for (let start = 0; start < groups.length; start += RADICALS_PER_FLASHCARD_COLLECTION) {
    const chunk = groups.slice(start, start + RADICALS_PER_FLASHCARD_COLLECTION).flat();
    const from = start + 1;
    const to = Math.min(start + RADICALS_PER_FLASHCARD_COLLECTION, groups.length);

    collections.push({
      id: `default-radicals-${from}-${to}`,
      name: {
        en: `Kanji radicals | ${from}-${to}`,
        vi: `Bộ thủ kanji | ${from}-${to}`
      },
      cards: chunk.map((card) => ({ id: card.id, type: card.type }))
    });
  }

  return collections;
}

function jlptLessonCollections(level: CourseLevel): DefaultCollection[] {
  const label = level.toUpperCase();

  return getAllCourseLessons()
    .filter((entry) => entry.level === level)
    .map(({ lesson }) => ({
      id: `default-${level}-${lesson.id}`,
      name: {
        en: `${label} | Lesson ${lesson.number}: ${lesson.title.en}`,
        vi: `${label} | Bài ${lesson.number}: ${lesson.title.vi}`
      },
      cards: flashcardRefsForLesson(lesson)
    }));
}

let cached: LightFlashcardDefaults | null = null;

/**
 * Built-in collections that do not need the kanji lesson dataset: the kana
 * charts, one JLPT collection per lesson (N5, N4), and radicals in blocks of 20.
 */
export function getLightFlashcardDefaults(): LightFlashcardDefaults {
  if (!cached) {
    const hiragana = kanaCards('hiragana', 'h');
    const katakana = kanaCards('katakana', 'k');
    const radicalGroups = radicalCardGroups();
    const radicals = radicalGroups.flat();

    cached = {
      cards: [...hiragana, ...katakana, ...radicals],
      collections: [
        {
          id: 'default-hiragana',
          name: { en: 'Hiragana alphabet', vi: 'Bảng chữ cái Hiragana' },
          cards: hiragana.map((card) => ({ id: card.id, type: card.type }))
        },
        {
          id: 'default-katakana',
          name: { en: 'Katakana alphabet', vi: 'Bảng chữ cái Katakana' },
          cards: katakana.map((card) => ({ id: card.id, type: card.type }))
        },
        ...jlptLessonCollections('n5'),
        ...jlptLessonCollections('n4'),
        ...radicalCollections(radicalGroups)
      ]
    };
  }

  return cached;
}
