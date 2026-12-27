import {
  canonicalizeRomaji,
  transliterateSentence
} from '@/features/alphabet/exercise/sentence/transliterate.ts';

/**
 * Romaji search for the vocabulary list. Course data stores no romaji: each
 * word's kana is spelled out here, and the query and the spellings are folded
 * to one form, so Hepburn or Kunrei (shi / si), は read wa or ha, long vowels
 * written any way (gakkō, gakkou, gakko) and m before b / m / p (shimbun) all
 * find the same word.
 */
function fold(romaji: string): string {
  return romaji
    .replace(/m(?=[bmp])/g, 'n')
    .replace(/ou/g, 'o')
    .replace(/([aiueo])\1+/g, '$1');
}

/** The folded spellings of a word's kana, for `matchesRomaji`. */
export function romajiKeys(kana: string): string[] {
  return Array.from(new Set(transliterateSentence(kana).accepted.map(fold)));
}

/** The query in folded romaji, or '' when it has no Latin letters. */
export function romajiQuery(query: string): string {
  return fold(canonicalizeRomaji(query));
}

/** Whether a folded query (`romajiQuery`) is inside one of a word's spellings. */
export function matchesRomaji(keys: string[], query: string): boolean {
  return query.length > 0 && keys.some((key) => key.includes(query));
}
