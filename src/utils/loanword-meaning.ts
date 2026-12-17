/** A katakana-only word: the shape of a loanword or a foreign place name. */
const KATAKANA_ONLY = /^[゠-ヿ・ー\s]+$/;
/** An English source word or international name at the start of a meaning: `card - thẻ`. */
const SOURCE_PREFIX = /^[A-Za-z][A-Za-z .'()/-]* - (?=\S)/;

/**
 * The meaning without the English source word that starts it (カード `card - thẻ` -> `thẻ`,
 * フランス `France - Pháp` -> `Pháp`). Only katakana-only words carry that prefix; any other
 * meaning comes back unchanged. On a flashcard whose front is the meaning, the English word would
 * give the katakana answer away.
 */
/** The English source word that starts a katakana word's meaning (`card - thẻ` -> `card`), else undefined. */
export function sourceWordOf(kana: string, meaning: string): string | undefined {
  if (!KATAKANA_ONLY.test(kana)) {
    return undefined;
  }

  return SOURCE_PREFIX.exec(meaning)?.[0].replace(/ - $/, '');
}

export function withoutSourceWord(kana: string, meaning: string): string {
  if (!KATAKANA_ONLY.test(kana)) {
    return meaning;
  }

  return meaning.replace(SOURCE_PREFIX, '');
}
