import { isPositionCardId, renamedCardId } from '@/constants/flashcards/card-ids.ts';
import legacyGrammarSentences from '@/constants/flashcards/legacy-grammar-sentences.json';
import legacyVocabWords from '@/constants/flashcards/legacy-vocab-words.json';

/**
 * The words of each lesson (vocab, then phrases) in the order they had when ids
 * were positions. A frozen record of what those ids meant: never edit it, a
 * respelled word goes in `RENAMED_CARD_IDS`. Load this file lazily.
 */
const WORDS_BY_LEVEL: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> =
  legacyVocabWords;

/** The card sentences of each lesson's grammar points, frozen the same way. */
const SENTENCES_BY_LEVEL: Readonly<
  Record<string, Readonly<Record<string, readonly (readonly string[])[]>>>
> = legacyGrammarSentences;

/** `grammar:16:0:1` -> `grammar:n5:16:...`, the second card sentence of the first point. */
function newGrammarCardId(oldId: string): string | null {
  const [, lessonNumber = '', point = '', sentence = '0'] = oldId.split(':');

  for (const [level, lessons] of Object.entries(SENTENCES_BY_LEVEL)) {
    const text = lessons[lessonNumber]?.[Number(point)]?.[Number(sentence)];

    if (text) {
      return renamedCardId(`grammar:${level}:${lessonNumber}:${text}`);
    }
  }

  return null;
}

/** `16:10` -> `n5:16:飲みます`; null when nothing had that position. */
export function newCardIdOf(oldId: string): string | null {
  if (!isPositionCardId(oldId)) {
    return renamedCardId(oldId);
  }

  if (oldId.startsWith('grammar:')) {
    return newGrammarCardId(oldId);
  }

  const [lessonNumber = '', position = ''] = oldId.split(':');

  for (const [level, lessons] of Object.entries(WORDS_BY_LEVEL)) {
    const word = lessons[lessonNumber]?.[Number(position)];

    if (word) {
      return renamedCardId(`${level}:${lessonNumber}:${word}`);
    }
  }

  return null;
}
