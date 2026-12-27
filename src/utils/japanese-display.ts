import { halfwidthDigits } from './japanese-digits.ts';

const JAPANESE_CHAR = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

/** Learner spacing: a run of spaces with the character before it and the one after it (if any). */
const SPACE_RUN = /(\S?)[ \u3000]+(?=(\S?))/gu;
/** A Latin letter, Vietnamese ones included (ể, đ): a space between two of them always stays. */
const LATIN_LETTER = /^[A-Za-z\u00C0-\u1EF9]$/;
/** Kana, kanji, Japanese punctuation and full-width forms. */
const JAPANESE_SIDE = /^[\u3000-\u30FF\u4E00-\u9FFF\uFF00-\uFFEF]$/;
/** Words of two or more letters: three of them make a text prose (an explanation), not a sentence. */
const LATIN_WORD = /[A-Za-z\u00C0-\u1EF9]{2,}/g;
const PROSE_MIN_WORDS = 3;

/**
 * Strip learner spacing from Japanese surface text (この かばん -> このかばん, 毎朝 6時 -> 毎朝6時,
 * 時々 お茶 -> 時々お茶), keeping only a space between two Latin letters (New York) and before a
 * word-class tag (すき [な]). The same text
 * is spoken, so no stray space reads as a pause, and it names the audio clip.
 */
export function formatJapaneseDisplay(text: string): string {
  if (!JAPANESE_CHAR.test(text)) {
    return text;
  }

  // Prose with Japanese in it (a grammar explanation) keeps its own spacing: only a space between
  // two Japanese characters goes (私は ミラーです -> 私はミラーです, "dùng んです" stays).
  const prose = (text.match(LATIN_WORD)?.length ?? 0) >= PROSE_MIN_WORDS;

  return text
    .replace(SPACE_RUN, (_, before: string, after: string) => {
      const keep = prose
        ? !(JAPANESE_SIDE.test(before) && JAPANESE_SIDE.test(after))
        : (LATIN_LETTER.test(before) && LATIN_LETTER.test(after)) || after === '[';

      return keep ? `${before} ` : before;
    })
    .trim();
}

/**
 * Japanese text as the page shows it. The data writes a question as `か？` so the voice rises at its
 * end; the page shows `か。`, like the textbook and the JLPT. A question without か (お名前は？) keeps
 * its `？`. Display only: speech and clip names use the text as written.
 */
export function shownJapanese(text: string): string {
  return text.replace(/か？/g, 'か。');
}

/** A note in square brackets: the na-adjective `[な]`, an optional part (`カレー[ライス]`), a usage hint (`[人が～]`). */
const BRACKET_NOTE = / ?\[[^\]]*\]/g;

/** The text without its square-bracket notes (`きれい [な]` -> `きれい`): they are shown, never spoken. */
export function withoutBracketNotes(text: string): string {
  return text.replace(BRACKET_NOTE, '').trim();
}

/**
 * Japanese text for TTS. Square-bracket notes stay on screen but are not spoken, and digits are
 * half-width: clips are named from this text, so their names do not change with the digit width.
 */
export function spokenJapanese(text: string): string {
  return halfwidthDigits(withoutBracketNotes(formatJapaneseDisplay(text)));
}
