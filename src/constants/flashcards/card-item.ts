import {
  isClipCard,
  type FlashcardCard,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import type { CourseLevel, GrammarPoint, RubySegment, VocabItem } from '@/types/course.ts';
import { spokenWord, vocabHeadwordParts, type RubyText } from '@/utils/ruby-text.ts';

// One card and what it shows. The cards of every lesson are in `catalog.ts`, which carries the whole
// course: a component that only shows cards imports this file.

/**
 * What a flashcard shows: course words (split from their `word` markup), grammar
 * sentences, kana, radicals and kanji all take this one shape.
 */
export type FlashcardItem = {
  kana: string;
  kanji?: string;
  /**
   * Read aloud in place of the kana: a particle as it sounds (は -> わ), a grammar sentence with
   * its furigana markup.
   */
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
}: Pick<ResolvableFlashcard, 'type' | 'item'>): RubyText | null {
  if (type === 'radical' || item.notAWord) {
    return null;
  }

  return spokenWord(item);
}

/** A card's lesson: its course, number and page (`/n5/lesson-14`). */
export type FlashcardLesson = { level: CourseLevel; number: number; path: string };

/** A grammar card's point: its pattern goes under the sentence and opens the point. */
export type GrammarFlashcardData = {
  point: GrammarPoint;
  /** Where the point is taught, for the modal's link back to it. */
  level: CourseLevel;
  lessonNumber: number;
  /** The point on its lesson page: `/{level}/lesson-N#grammar-{position}`. */
  path: string;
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
