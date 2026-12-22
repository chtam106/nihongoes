import { getAllCourseLessons } from '@/constants/courses/index.ts';
import {
  flashcardCardId,
  flashcardCardType,
  grammarCardId,
  isClipCard,
  type FlashcardCard,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import type {
  Bilingual,
  CourseLevel,
  GrammarExample,
  GrammarPoint,
  Lesson,
  RubySegment,
  VocabItem
} from '@/types/course.ts';
import type { Locale } from '@/types/i18n.ts';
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
    ...lesson.vocab.map((item) => ({ item, type: 'vocab' as const })),
    ...(lesson.phrases ?? []).map((item) => ({ item, type: 'phrase' as const }))
  ];

  return items.map(({ item, type }, index) => ({
    id: flashcardCardId(lesson.number, index),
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

let lessonLevels: Map<number, CourseLevel> | null = null;

/** The course of a lesson, by its number (unique across the JLPT courses). */
function levelOfLesson(lessonNumber: number): CourseLevel {
  if (!lessonLevels) {
    lessonLevels = new Map(
      getAllCourseLessons().map(({ level, lesson }) => [lesson.number, level])
    );
  }

  return lessonLevels.get(lessonNumber) ?? 'n5';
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
  return lesson.grammar.flatMap((point, index) =>
    (point.flashcardSentences ?? []).map((example, sentenceIndex) => ({
      id: grammarCardId(lesson.number, index, sentenceIndex),
      type: 'grammar' as const,
      lessonNumber: lesson.number,
      item: sentenceItem(example),
      grammar: {
        point,
        level: levelOfLesson(lesson.number),
        lessonNumber: lesson.number,
        path: `${lessonPath(levelOfLesson(lesson.number), lesson.id)}#${grammarPointAnchor(index)}`
      }
    }))
  );
}

let grammarCatalog: Map<string, GrammarFlashcardEntry> | null = null;

function grammarCardMap() {
  if (!grammarCatalog) {
    grammarCatalog = new Map(
      getAllCourseLessons()
        .flatMap(({ lesson }) => lessonGrammarFlashcards(lesson))
        .map((card) => [card.id, card])
    );
  }

  return grammarCatalog;
}

let catalog: FlashcardEntry[] | null = null;

/** Every course vocab and phrase card. Id is `{lessonNumber}:{index}` in vocab-then-phrases order. */
export function allFlashcards(): FlashcardEntry[] {
  if (!catalog) {
    catalog = getAllCourseLessons().flatMap(({ lesson }) => lessonFlashcards(lesson));
  }

  return catalog;
}

const LOOKUP_EDGE =
  /^(?:[、。！？!?「」『』（）()〜~.．\s]+)|(?:[、。！？!?「」『』（）()〜~.．\s]+)$/g;

function compactLookupKey(text: string) {
  return text.replace(/\s+/g, '').replace(LOOKUP_EDGE, '');
}

/** Chrome puts each furigana reading right after its kanji in a selection. */
function rubySelection(kanji: string, ruby: FlashcardItem['ruby']) {
  if (!ruby?.length) {
    return '';
  }

  let result = '';
  let position = 0;
  let rubyIndex = 0;

  while (position < kanji.length) {
    const segment = ruby[rubyIndex];

    if (segment && kanji.startsWith(segment.base, position)) {
      result += segment.base + segment.reading;
      position += segment.base.length;
      rubyIndex += 1;
      continue;
    }

    result += kanji[position];
    position += 1;
  }

  return result;
}

let meaningByKey: Map<string, Bilingual> | null = null;

function rememberMeaning(map: Map<string, Bilingual>, key: string, meaning: Bilingual) {
  const compact = compactLookupKey(key);

  if (!compact || map.has(compact)) {
    return;
  }

  map.set(compact, meaning);
}

function meaningMap() {
  if (!meaningByKey) {
    const map = new Map<string, Bilingual>();

    for (const card of allFlashcards()) {
      const { item } = card;
      rememberMeaning(map, item.kana, item.meaning);

      if (item.kanji && item.kanji !== item.kana) {
        rememberMeaning(map, item.kanji, item.meaning);
        rememberMeaning(map, rubySelection(item.kanji, item.ruby), item.meaning);
      }
    }

    meaningByKey = map;
  }

  return meaningByKey;
}

/** Lesson meaning when the highlighted text is a vocab word or phrase. */
export function lookupFlashcardMeaning(text: string, locale: Locale): string | null {
  const meaning = meaningMap().get(compactLookupKey(text));
  const gloss = meaning?.[locale].trim();

  return gloss || null;
}

let cardsById: Map<string, FlashcardEntry> | null = null;

function cardMap() {
  if (!cardsById) {
    cardsById = new Map(allFlashcards().map((card) => [card.id, card]));
  }

  return cardsById;
}

export function flashcardIdsForLevel(level: CourseLevel): string[] {
  return flashcardRefsForLevel(level).map((card) => card.id);
}

export function flashcardRefsForLevel(level: CourseLevel): FlashcardCard[] {
  return getAllCourseLessons()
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
  meaning: Bilingual;
} /** On a course vocab or phrase card: tells a one-word phrase (定食) from a set expression. */ & Partial<
  Pick<VocabItem, 'partOfSpeech'>
> & {
    /** On a radical variant card (亻): the radical it is a form of (人), noted on the card. */
    variantOf?: string;
    /** On a radical card (and its variants): the Kangxi number, so the meaning face can show the radical card lines. */
    radicalNumber?: number;
    /** On a kanji card: its components, for the ChatGPT prompt to compare (`kanjiPartsAskText`). */
    askParts?: Bilingual;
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

/** A card's lesson: its course, number and page (`/n5/lesson-14`). */
export type FlashcardLesson = { level: CourseLevel; number: number; path: string };

function flashcardLesson(lessonNumber: number): FlashcardLesson {
  const level = levelOfLesson(lessonNumber);

  return { level, number: lessonNumber, path: lessonPath(level, `lesson-${lessonNumber}`) };
}

/**
 * Resolve stored ids to cards. `extra` covers kana, radicals, and kanji, which
 * are not part of the course-vocab catalog.
 */
export function createFlashcardResolver(extra: readonly ResolvableFlashcard[]) {
  const extras = new Map(extra.map((card) => [card.id, card]));
  const vocab = cardMap();
  const grammar = grammarCardMap();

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
        item: { kana: card.text, meaning: { en: meaning, vi: meaning } }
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
    const entry = cardMap().get(card.id);

    return entry ? [entry] : [];
  });
}

/** Every grammar card id, grouped by grammar point (`grammar:{lesson}:{point}`), in sentence order. */
export function grammarCardIdsByPoint(): Map<string, string[]> {
  const byPoint = new Map<string, string[]>();

  for (const id of grammarCardMap().keys()) {
    const point = id.split(':').slice(0, 3).join(':');
    byPoint.set(point, [...(byPoint.get(point) ?? []), id]);
  }

  return byPoint;
}
