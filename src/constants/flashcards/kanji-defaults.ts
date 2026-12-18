import type { ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import {
  flashcardCard,
  kanjiWordCardId,
  type DefaultCollection,
  type FlashcardCard
} from '@/constants/flashcards/collections.ts';
import {
  formatExampleMeaning,
  formatKanjiMeaning,
  isSingleKanjiWord
} from '@/constants/kanji/index.ts';
import { kanjiTracks } from '@/constants/kanji/tracks.ts';
import { kanjiPartsAskText, kanjiReadingsAskContext } from '@/features/flashcards/study-menu.ts';
import type { RubySegment } from '@/types/course.ts';
import type { KanjiExample } from '@/types/kanji.ts';

export type KanjiGradeFlashcards = {
  collections: DefaultCollection[];
  cards: ResolvableFlashcard[];
  /**
   * One card per kanji example word, also listed in its lesson's collection. Only
   * the kanji review page gets them all (about 6,000 cards); a collection page gets
   * its own (`kanjiWordCardsOf`), so other flashcard pages stay light.
   */
  wordCards: ResolvableFlashcard[];
  /** Kanji card id to the ids of its example word cards, added with it on import. */
  relatedCardIds: Record<string, string[]>;
};

const HAS_KANJI = /[\p{Script=Han}々]/u;

function exampleWordCard(example: KanjiExample): ResolvableFlashcard | null {
  const word = example.parts.map((part) => part.text).join('');
  const reading = example.parts.map((part) => part.reading).join('');
  const id = kanjiWordCardId(word, reading);

  if (!flashcardCard(id)) {
    return null;
  }

  const ruby: RubySegment[] = example.parts
    .filter((part) => HAS_KANJI.test(part.text))
    .map((part) => ({ base: part.text, reading: part.reading }));

  return {
    id,
    type: 'vocab',
    item: {
      kanji: word,
      kana: reading,
      romaji: reading,
      ruby,
      // No [Hán-Việt] prefix: the card's kanji list gives each kanji's, except on a word that is one
      // kanji (七), which has no list (per the user's choice).
      meaning: isSingleKanjiWord(word)
        ? {
            en: example.meaning.en,
            vi: formatExampleMeaning(example.meaning.vi, example.hanViet)
          }
        : example.meaning
    }
  };
}

function readingOf(kunyomi: string[], onyomi: string[], fallback: string) {
  const reading = kunyomi[0] ?? onyomi[0] ?? fallback;

  return reading.replace(/\./g, '');
}

let cached: KanjiGradeFlashcards | null = null;

/**
 * SERVER ONLY. One built-in collection per kanji lesson (elementary grades 1-6
 * and Kanken levels 4, 3, pre-2, 2).
 * Import this from server `page.tsx` files and pass the result as props.
 * Do not import it from a client component: it pulls in `lessons.ts`.
 */
export function getKanjiGradeFlashcards(): KanjiGradeFlashcards {
  if (!cached) {
    const collections: DefaultCollection[] = [];
    const cards: ResolvableFlashcard[] = [];
    const words = new Map<string, ResolvableFlashcard>();
    const relatedCardIds: Record<string, string[]> = {};

    for (const track of kanjiTracks) {
      if (!track.slug.startsWith('grade-') && !track.slug.startsWith('kanken-')) {
        continue;
      }

      for (const lesson of track.lessons) {
        const collectionCards: FlashcardCard[] = [];
        const seen = new Set<string>();

        for (const entry of lesson.kanji) {
          const id = `kanji:${track.slug}:${entry.char}`;
          const card = flashcardCard(id);

          if (!card || seen.has(id)) {
            continue;
          }

          seen.add(id);
          // A kanji that is also a word on its own shows only that word card, so the deck has no duplicate.
          const standalone = entry.examples.some(
            (example) => example.parts.length === 1 && example.parts[0].text === entry.char
          );

          if (!standalone) {
            collectionCards.push(card);
          }

          const related: string[] = [];

          for (const example of entry.examples) {
            const wordCard = exampleWordCard(example);

            if (wordCard && !related.includes(wordCard.id)) {
              related.push(wordCard.id);
              words.set(wordCard.id, wordCard);

              // The lesson's flashcards mix the example words in with its kanji.
              if (!seen.has(wordCard.id)) {
                seen.add(wordCard.id);
                collectionCards.push({ id: wordCard.id, type: wordCard.type });
              }
            }
          }

          relatedCardIds[id] = related;
          const reading = readingOf(entry.kunyomi, entry.onyomi, entry.char);
          const readings = kanjiReadingsAskContext(entry.onyomi, entry.kunyomi);
          cards.push({
            id,
            type: card.type,
            item: {
              kanji: entry.char,
              kana: reading,
              romaji: reading,
              meaning: {
                en: entry.meaning.en,
                vi: formatKanjiMeaning(entry.meaning.vi)
              },
              askParts: {
                en: kanjiPartsAskText(entry.parts, 'en'),
                vi: kanjiPartsAskText(entry.parts, 'vi')
              },
              askOnyomi: readings.onyomi,
              askKunyomi: readings.kunyomi
            }
          });
        }

        if (collectionCards.length === 0) {
          continue;
        }

        collections.push({
          id: `default-${track.slug}-${lesson.id}`,
          name: {
            en: `${track.name.en} | Lesson ${lesson.number}: ${lesson.title.en}`,
            vi: `${track.name.vi} | Bài ${lesson.number}: ${lesson.title.vi}`
          },
          cards: collectionCards
        });
      }
    }

    cached = { collections, cards, wordCards: [...words.values()], relatedCardIds };
  }

  return cached;
}

/**
 * SERVER ONLY. The example word cards of one built-in kanji collection, for its
 * collection page (none for any other collection).
 */
export function kanjiWordCardsOf(collectionId: string): ResolvableFlashcard[] {
  const { collections, wordCards } = getKanjiGradeFlashcards();
  const collection = collections.find((item) => item.id === collectionId);

  if (!collection) {
    return [];
  }

  const ids = new Set(collection.cards.map((card) => card.id));

  return wordCards.filter((card) => ids.has(card.id));
}
