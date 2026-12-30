import {
  courseLevelOf,
  getAllCourseLessons,
  type CourseLessonRef
} from '@/constants/courses/index.ts';
import {
  flashcardCardId,
  flashcardCardType,
  grammarCardId,
  type FlashcardCard,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import type { CourseLevel, GrammarExample, Lesson } from '@/types/course.ts';
import { grammarPointAnchor, lessonPath } from '@/constants/courses/levels.ts';
import { rubyParts } from '@/utils/ruby-text.ts';
import {
  vocabFlashcardItem,
  type FlashcardItem,
  type FlashcardLesson,
  type GrammarFlashcardData,
  type ResolvableFlashcard
} from './card-item.ts';

export * from './card-item.ts';

export type FlashcardEntry = {
  id: string;
  type: FlashcardCardType;
  lessonNumber: number;
  item: FlashcardItem;
};

function lessonFlashcards(lesson: Lesson): FlashcardEntry[] {
  const items = [
    ...lesson.vocab.map((item) => ({
      item,
      type: 'vocab' as const
    })),
    ...(lesson.phrases ?? []).map((item) => ({
      item,
      type: 'phrase' as const
    }))
  ];

  const level = courseLevelOf(lesson.number);

  return items.map(({ item, type }) => ({
    id: flashcardCardId(level, lesson.number, item.word),
    type,
    lessonNumber: lesson.number,
    item: vocabFlashcardItem(item)
  }));
}

export type GrammarFlashcardEntry = {
  id: string;
  type: 'grammar';
  lessonNumber: number;
  item: FlashcardItem;
  grammar: GrammarFlashcardData;
};

function sentenceItem(example: GrammarExample): FlashcardItem {
  const { jp, ruby } = rubyParts(example.ja);

  return {
    kana: jp,
    ruby,
    meaning: example.meaning
  };
}

/** One card per grammar card sentence, in point order; each always shows its own sentence. */
function lessonGrammarFlashcards(lesson: Lesson): GrammarFlashcardEntry[] {
  const level = courseLevelOf(lesson.number);

  return lesson.grammar.flatMap((point, index) =>
    (point.flashcardSentences ?? []).map((example) => ({
      id: grammarCardId(level, lesson.number, example.ja),
      type: 'grammar' as const,
      lessonNumber: lesson.number,
      item: sentenceItem(example),
      grammar: {
        point,
        level,
        lessonNumber: lesson.number,
        path: `${lessonPath(level, lesson.id)}#${grammarPointAnchor(index)}`
      }
    }))
  );
}

type CardCatalog = {
  cards: FlashcardEntry[];
  cardsById: Map<string, FlashcardEntry>;
  grammarById: Map<string, GrammarFlashcardEntry>;
};

/** One catalog per list of lessons: the Vietnamese ones and the English ones. */
const catalogs = new WeakMap<readonly CourseLessonRef[], CardCatalog>();

function catalogOf(lessons: readonly CourseLessonRef[]): CardCatalog {
  let catalog = catalogs.get(lessons);

  if (!catalog) {
    const cards = lessons.flatMap(({ lesson }) => lessonFlashcards(lesson));
    const grammar = lessons.flatMap(({ lesson }) => lessonGrammarFlashcards(lesson));

    catalog = {
      cards,
      cardsById: new Map(cards.map((card) => [card.id, card])),
      grammarById: new Map(grammar.map((card) => [card.id, card]))
    };
    catalogs.set(lessons, catalog);
  }

  return catalog;
}

/**
 * Every course vocab and phrase card. Id is `{level}:{lessonNumber}:{word}`, in vocab-then-phrases
 * order. `lessons` gives the language of the meanings: pass `useCourseLessons()` on a page.
 */
export function allFlashcards(
  lessons: readonly CourseLessonRef[] = getAllCourseLessons('vi')
): FlashcardEntry[] {
  return catalogOf(lessons).cards;
}

export function flashcardIdsForLevel(level: CourseLevel): string[] {
  return flashcardRefsForLevel(level).map((card) => card.id);
}

export function flashcardRefsForLevel(level: CourseLevel): FlashcardCard[] {
  return getAllCourseLessons('vi')
    .filter((entry) => entry.level === level)
    .flatMap(({ lesson }) => flashcardRefsForLesson(lesson));
}

/** A lesson's vocab and phrase cards, then one card per grammar card sentence. */
export function flashcardRefsForLesson(lesson: Lesson): FlashcardCard[] {
  return [...lessonFlashcards(lesson), ...lessonGrammarFlashcards(lesson)].map((card) => ({
    id: card.id,
    type: card.type
  }));
}

function flashcardLesson(lessonNumber: number): FlashcardLesson {
  const level = courseLevelOf(lessonNumber);

  return {
    level,
    number: lessonNumber,
    path: lessonPath(level, `lesson-${lessonNumber}`)
  };
}

/**
 * Resolve stored ids to cards. `extra` covers kana, radicals, and kanji, which
 * are not part of the course-vocab catalog. `lessons` gives the language, as in `allFlashcards`.
 */
export function createFlashcardResolver(
  extra: readonly ResolvableFlashcard[],
  lessons: readonly CourseLessonRef[] = getAllCourseLessons('vi')
) {
  const extras = new Map(extra.map((card) => [card.id, card]));
  const { cardsById: vocab, grammarById: grammar } = catalogOf(lessons);

  return (ids: readonly string[]): ResolvableFlashcard[] => {
    const seen = new Set<string>();
    const resolved: ResolvableFlashcard[] = [];

    for (const id of ids) {
      if (seen.has(id)) {
        continue;
      }

      const grammarCard = grammar.get(id);

      if (grammarCard) {
        seen.add(id);
        resolved.push({
          id,
          type: 'grammar',
          item: grammarCard.item,
          grammar: grammarCard.grammar
        });
        continue;
      }

      const course = vocab.get(id);
      const card = course ?? extras.get(id);

      if (!card || !flashcardCardType(id)) {
        continue;
      }

      seen.add(id);
      resolved.push({
        id: card.id,
        type: card.type,
        item: card.item,
        ...(course && { lesson: flashcardLesson(course.lessonNumber) })
      });
    }

    return resolved;
  };
}

/** Resolve stored ids to course-vocab cards, dropping unknown or duplicate ids. */
export function flashcardsByIds(ids: readonly string[]): FlashcardEntry[] {
  return createFlashcardResolver([])(ids).flatMap((card) => {
    const entry = catalogOf(getAllCourseLessons('vi')).cardsById.get(card.id);

    return entry ? [entry] : [];
  });
}

/** The card ids of each grammar point, in sentence order. */
export function grammarCardIdsByPoint(): string[][] {
  return getAllCourseLessons('vi').flatMap(({ level, lesson }) =>
    lesson.grammar.map((point) =>
      (point.flashcardSentences ?? []).map(({ ja }) => grammarCardId(level, lesson.number, ja))
    )
  );
}
