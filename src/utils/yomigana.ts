import { spokenJapanese } from '@/utils/japanese-display.ts';
import { rubyWords } from '@/utils/spoken-reading.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

/** Words that end in the particle は, read わ. In any other word a は is read as written (母, 流派). */
const ENDS_IN_PARTICLE_HA = new Set(['では', 'じつは', 'または']);

/** The kana Google is told to read for a word: no spaces, no punctuation, the particle は as わ. */
export function wordYomigana(reading: string): string {
  const kana = reading.replace(/[^ぁ-ゖァ-ヺー]/gu, '');

  return ENDS_IN_PARTICLE_HA.has(kana) ? kana.replace(/は$/, 'わ') : kana;
}

const escapeXml = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

const phoneme = (text: string, yomigana: string) =>
  `<phoneme alphabet="yomigana" ph="${escapeXml(yomigana)}">${escapeXml(text)}</phoneme>`;

/** SSML that makes Google Cloud Text-to-Speech read `text` as `yomigana`, whatever its kanji. */
export function yomiganaSsml(text: string, yomigana: string): string {
  return `<speak>${phoneme(text, yomigana)}</speak>`;
}

/**
 * The same for a phrase with furigana: only the words in kanji are spelled out, so the particles
 * は / へ stay as written and Google reads them わ / え.
 */
export function phraseSsml(ja: RubyText): string {
  const parts = ja.split(/((?:\{[^{}]*\})+)/).map((part) => {
    const [word] = rubyWords(part);

    return word
      ? phoneme(word.base, word.reading)
      : escapeXml(spokenJapanese(part).replace(/[〜～]/g, ''));
  });

  return `<speak>${parts.join('')}</speak>`;
}
