import { rubyPlain, rubyReading, type RubyText } from '@/utils/ruby-text.ts';

/**
 * The reading of the picture words that show some kanji without furigana (kanji of earlier units, a
 * price board, a coin): the word is
 * spoken from its reading. `picture-words.test.ts` fails when one is missing.
 */
const PICTURE_READINGS: Record<string, string> = {
  山田: 'やまだ',
  山川: 'やまかわ',
  田中: 'たなか',
  中川: 'なかがわ',
  日本: 'にほん',
  中: 'なか',
  会います: 'あいます',
  電話: 'でんわ',
  旅行: 'りょこう',
  歩行者専用: 'ほこうしゃせんよう',
  売り切れ: 'うりきれ',
  使用中: 'しようちゅう',
  手作り: 'てづくり',
  親切: 'しんせつ',
  電気: 'でんき',
  地下鉄: 'ちかてつ',
  手: 'て',
  中国料理: 'ちゅうごくりょうり',
  雨が降ります: 'あめがふります',
  バスを降ります: 'バスをおります',
  読み方: 'よみかた',
  書き方: 'かきかた',
  使い方: 'つかいかた',
  図書館: 'としょかん',
  映画館: 'えいがかん',
  銀行: 'ぎんこう',
  駅: 'えき',
  運転します: 'うんてんします',
  父: 'ちち',
  母: 'はは',
  本屋: 'ほんや',
  花屋: 'はなや',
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
  山: 'やま',
  川: 'かわ'
};

/** How a word card or a word of a picture is spoken, in kana. */
export function wordSpeech(word: RubyText): string {
  const reading = rubyReading(word);

  return /\p{Script=Han}/u.test(reading) ? (PICTURE_READINGS[rubyPlain(word)] ?? reading) : reading;
}
