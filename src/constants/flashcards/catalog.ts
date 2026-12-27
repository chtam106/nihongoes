import {
  courseLevelOf,
  getAllCourseLessons,
  type CourseLessonRef
} from '@/constants/courses/index.ts';
import {
  flashcardCardId,
  flashcardCardType,
  grammarCardId,
  isClipCard,
  type FlashcardCard,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import type {
  CourseLevel,
  GrammarExample,
  GrammarPoint,
  Lesson,
  RubySegment,
  VocabItem
} from '@/types/course.ts';
import { grammarPointAnchor, lessonPath } from '@/constants/courses/levels.ts';
import { rubyParts, vocabHeadwordParts } from '@/utils/ruby-text.ts';

export type FlashcardEntry = {
  id: string;
  type: FlashcardCardType;
  lessonNumber: number;
  item: FlashcardItem;
};

/** A course word as a flashcard item: `word` split into its kana, kanji and ruby. */
export function vocabFlashcardItem(item: VocabItem): FlashcardItem {
  return {
    ...vocabHeadwordParts(item),
    ...(item.speech !== undefined && { speech: item.speech }),
    meaning: item.meaning,
    partOfSpeech: item.partOfSpeech
  };
}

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

/** A grammar card's point: its pattern goes under the sentence and opens the point. */
export type GrammarFlashcardData = {
  point: GrammarPoint;
  /** Where the point is taught, for the modal's link back to it. */
  level: CourseLevel;
  lessonNumber: number;
  /** The point on its lesson page: `/{level}/lesson-N#grammar-{position}`. */
  path: string;
};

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

/**
 * What a flashcard shows: course words (split from their `word` markup), grammar
 * sentences, kana, radicals and kanji all take this one shape.
 */
export type FlashcardItem = {
  kana: string;
  kanji?: string;
  /** Override the spoken text when the glyph's reading differs (e.g. particle は -> わ). */
  speech?: string;
  /** Per-kanji ruby for the kanji form (or the sentence), in surface order. */
  ruby?: RubySegment[];
  meaning: string;
} /** On a course vocab or phrase card: tells a one-word phrase (定食) from a set expression. */ & Partial<
  Pick<VocabItem, 'partOfSpeech'>
> & {
    /** On a radical variant card (亻): the radical it is a form of (人), noted on the card. */
    variantOf?: string;
    /** On a radical card (and its variants): the Kangxi number, so the meaning face can show the radical card lines. */
    radicalNumber?: number;
    /** On a kanji card: its components, for the ChatGPT prompt to compare (`kanjiPartsAskText`). */
    askParts?: string;
    /** On a kanji card: the kanji is no word on its own (学), so there is nothing to read aloud. */
    notAWord?: true;
    /** On a kanji card: its readings, for the ChatGPT prompt (`kanjiReadingsAskContext`). */
    askOnyomi?: string;
    askKunyomi?: string;
  };

export type ResolvableFlashcard = {
  id: string;
  type: FlashcardCardType;
  item: FlashcardItem;
  /** Set on a grammar card. */
  grammar?: GrammarFlashcardData;
  /** Set on a course vocab or phrase card: the lesson it comes from, noted on the card. */
  lesson?: FlashcardLesson;
};

/** What a card reads aloud; null for a radical and for a kanji that is no word on its own. */
export function flashcardSpeech({
  type,
  item
}: Pick<ResolvableFlashcard, 'type' | 'item'>): string | null {
  if (type === 'radical' || item.notAWord) {
    return null;
  }

  return item.speech ?? item.kana;
}

/** A card's lesson: its course, number and page (`/n5/lesson-14`). */
export type FlashcardLesson = { level: CourseLevel; number: number; path: string };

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

/** Catalog cards plus phrases saved from a text selection, in stored order. */
export function studyFlashcards(
  stored: readonly FlashcardCard[],
  resolveIds: (ids: readonly string[]) => ResolvableFlashcard[]
): ResolvableFlashcard[] {
  const catalog = new Map(
    resolveIds(stored.filter((card) => !isClipCard(card)).map((card) => card.id)).map((card) => [
      card.id,
      card
    ])
  );
  const cards: ResolvableFlashcard[] = [];

  for (const card of stored) {
    if (isClipCard(card) && card.text) {
      const meaning = card.meaning?.trim() || card.text;

      cards.push({
        id: card.id,
        type: 'phrase',
        item: {
          kana: card.text,
          meaning: meaning
        }
      });
      continue;
    }

    const found = catalog.get(card.id);

    if (found) {
      cards.push(found);
    }
  }

  return cards;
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
