import { rubyPlain, rubyReading, spokenWord, type RubyText } from '@/utils/ruby-text.ts';

/**
 * The reading of the picture words written without furigana (a name tag, a shop sign, a price board,
 * a coin) or with a number: the word is spoken from it. `picture-words.test.ts` fails when one is
 * missing.
 */
const PICTURE_READINGS: Record<string, string> = {
  山田: 'やまだ',
  山川: 'やまかわ',
  田中: 'たなか',
  中川: 'なかがわ',
  中: 'なか',
  バスを降ります: 'バスをおります',
  読み方: 'よみかた',
  書き方: 'かきかた',
  使い方: 'つかいかた',
  'コーヒー、四百円': 'コーヒー、よんひゃくえん',
  'ジュース、三百円': 'ジュース、さんびゃくえん',
  'サンドイッチ、六百円': 'サンドイッチ、ろっぴゃくえん',
  'カレー、八百円': 'カレー、はっぴゃくえん',
  一円: 'いちえん',
  五円: 'ごえん',
  十円: 'じゅうえん',
  五十円: 'ごじゅうえん',
  百円: 'ひゃくえん',
  五百円: 'ごひゃくえん',
  肉: 'にく',
  魚: 'さかな',
  飲み物: 'のみもの',
  男: 'おとこ',
  女: 'おんな',
  大: 'だい',
  小: 'しょう',
  雨の日: 'あめのひ',
  切符２枚: 'きっぷにまい'
};

/** How a word card or a word of a picture is spoken, in kana. */
export function wordSpeech(word: RubyText): string {
  const reading = rubyReading(word);

  return /[\p{Script=Han}０-９]/u.test(reading)
    ? (PICTURE_READINGS[rubyPlain(word)] ?? reading)
    : reading;
}

/** What a click on a word reads aloud: the word as written with its reading. */
export function wordClip(word: RubyText): RubyText {
  return spokenWord({
    kana: wordSpeech(word),
    kanji: rubyPlain(word)
  });
}
