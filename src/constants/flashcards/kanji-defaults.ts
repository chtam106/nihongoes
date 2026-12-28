import type { ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import {
  kanjiCardId,
  kanjiWordCardId,
  type DefaultCollection,
  type FlashcardCard
} from '@/constants/flashcards/collections.ts';
import {
  capitalizeHanViet,
  formatExampleMeaning,
  isSingleKanjiWord
} from '@/constants/kanji/index.ts';
import { kanjiTracksIn } from '@/constants/kanji/tracks.ts';
import { kanjiN4UnitsIn } from '@/constants/kanji-n4/index.ts';
import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { kanjiPartsAskText, kanjiReadingsAskContext } from '@/features/flashcards/study-menu.ts';
import { KANJI_N4_CONTENTS } from '@/features/kanji-n4/contents.ts';
import { KANJI_N5_CONTENTS } from '@/features/kanji-n5/contents.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import { wordSpeech } from '@/features/kanji-n5/picture-readings.ts';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';
import { perLocale, type Locale } from '@/i18n/locale.ts';
import type { KanjiComponent } from '@/types/kanji.ts';
import { rubyPlain, rubySegments } from '@/utils/ruby-text.ts';

export type KanjiFlashcards = {
  collections: DefaultCollection[];
  cards: ResolvableFlashcard[];
  /**
   * One card per word of a unit, also listed in its unit's collection. Only the kanji review page
   * gets them all; a collection page gets its own (`kanjiWordCardsOf`), so other flashcard pages
   * stay light.
   */
  wordCards: ResolvableFlashcard[];
};

const UNIT_LABEL: Record<Locale, string> = {
  en: 'Unit',
  vi: 'Bài'
};

/** Where a unit keeps the word cards it teaches; `lookup` holds them too, by kanji. */
const WORD_FIELDS = ['partA', 'partB', 'wordsA', 'wordsB', 'columnsA', 'groupsA', 'groupsB'];

type UnitWords = { lookup: LookupKanji[]; [field: string]: unknown };

function collectWords(value: unknown): BookWord[] {
  if (typeof value !== 'object' || value === null) {
    return [];
  }

  const { word, meaning } = value as Partial<BookWord>;

  if (typeof word === 'string' && typeof meaning === 'string') {
    return [
      {
        word,
        meaning
      }
    ];
  }

  // The sentences and the summary tables of a page are not word cards.
  return Object.entries(value).flatMap(([key, item]) =>
    key === 'usage' || key === 'tables' ? [] : collectWords(item)
  );
}

function wordCard({ word, meaning }: BookWord, hanViet: string | undefined): ResolvableFlashcard {
  const kanji = rubyPlain(word);
  const kana = wordSpeech(word);

  return {
    id: kanjiWordCardId(kanji, kana),
    type: 'vocab',
    item: {
      kanji,
      kana,
      ruby: rubySegments(word),
      // No [Hán-Việt] prefix: the card's kanji list gives each kanji's, except on a word that is one
      // kanji (七), which has no list (per the user's choice).
      meaning: isSingleKanjiWord(kanji) ? formatExampleMeaning(meaning, hanViet) : meaning
    }
  };
}

/**
 * SERVER ONLY. One built-in collection per unit of Kanji N5 and Kanji N4: its kanji and the words it
 * teaches (per the user's choice). A kanji taught again in a later unit (日 in Unit 23) keeps the
 * card of its first unit, and so does a word.
 * Import this from server `page.tsx` files and pass the result as props.
 * Do not import it from a client component: it pulls in every unit and `lessons.ts`.
 */
export const getKanjiFlashcards = perLocale((locale): KanjiFlashcards => {
  const collections: DefaultCollection[] = [];
  const cards = new Map<string, ResolvableFlashcard>();
  const words = new Map<string, ResolvableFlashcard>();
  const aloneAsWord = new Set<string>();
  const parts = new Map<string, KanjiComponent[]>(
    kanjiTracksIn(locale).flatMap((track) =>
      track.lessons.flatMap((lesson) => lesson.kanji.map((entry) => [entry.char, entry.parts]))
    )
  );
  const series = [
    {
      key: 'kanji-n5',
      name: 'Kanji N5',
      units: kanjiN5UnitsIn(locale),
      contents: KANJI_N5_CONTENTS
    },
    {
      key: 'kanji-n4',
      name: 'Kanji N4',
      units: kanjiN4UnitsIn(locale),
      contents: KANJI_N4_CONTENTS
    }
  ];

  for (const { key, name, units, contents } of series) {
    for (const unit of units) {
      const getContent = (contents as Record<string, (locale: Locale) => unknown>)[unit.id];

      // A review unit teaches nothing new.
      if (!getContent) {
        continue;
      }

      const content = getContent(locale) as UnitWords;
      const hanViet = new Map(
        content.lookup.map((entry) => [entry.char, entry.hanViet?.toLowerCase()])
      );
      const unitWords = new Map<string, FlashcardCard>();
      const wordsOf = (list: readonly BookWord[]) =>
        list.flatMap((word) => {
          const card = wordCard(word, hanViet.get(rubyPlain(word.word)));

          if (!words.has(card.id)) {
            words.set(card.id, card);
          }

          if (unitWords.has(card.id)) {
            return [];
          }

          const ref: FlashcardCard = {
            id: card.id,
            type: card.type
          };
          unitWords.set(card.id, ref);

          return [ref];
        });
      const refs: FlashcardCard[] = [];
      // The words the page teaches, also those it does not list under a kanji.
      const moreWords = WORD_FIELDS.flatMap((field) => collectWords(content[field]));

      for (const { word } of [...content.lookup.flatMap((entry) => entry.words), ...moreWords]) {
        aloneAsWord.add(rubyPlain(word));
      }

      for (const entry of content.lookup) {
        // A kanji taught as a word on its own, here or in an earlier unit, shows only that word card, so
        // the deck has no duplicate.
        if (!aloneAsWord.has(entry.char)) {
          const id = kanjiCardId(entry.char);
          const readings = kanjiReadingsAskContext([...entry.on], [...entry.kun]);
          const name = hanViet.get(entry.char);
          const meaning = entry.meanings.join(', ');

          refs.push({
            id,
            type: 'kanji'
          });

          if (!cards.has(id)) {
            cards.set(id, {
              id,
              type: 'kanji',
              item: {
                kanji: entry.char,
                kana: entry.kun[0] ?? entry.on[0] ?? entry.char,
                notAWord: true,
                meaning: name ? `[${capitalizeHanViet(name)}] ${meaning}` : meaning,
                askParts: kanjiPartsAskText(parts.get(entry.char) ?? [], locale),
                askOnyomi: readings.onyomi,
                askKunyomi: readings.kunyomi
              }
            });
          }
        }

        // The flashcards of a unit mix the words in with their kanji.
        refs.push(...wordsOf(entry.words));
      }

      refs.push(...wordsOf(moreWords));

      collections.push({
        id: `default-${key}-${unit.id}`,
        name: `${name} | ${UNIT_LABEL[locale]} ${unit.number}: ${unit.title}`,
        cards: refs
      });
    }
  }

  return {
    collections,
    cards: [...cards.values()],
    wordCards: [...words.values()]
  };
});

/**
 * SERVER ONLY. The word cards of one built-in kanji collection, for its
 * collection page (none for any other collection).
 */
export function kanjiWordCardsOf(collectionId: string, locale: Locale): ResolvableFlashcard[] {
  const { collections, wordCards } = getKanjiFlashcards(locale);
  const collection = collections.find((item) => item.id === collectionId);

  if (!collection) {
    return [];
  }

  const ids = new Set(collection.cards.map((card) => card.id));

  return wordCards.filter((card) => ids.has(card.id));
}
