import type { Bilingual } from '@/types/course.ts';

export type { Bilingual };

/**
 * One run of an example word paired with its reading, so a kanji and the exact
 * kana it is read as can be color-matched. Split a word so each kanji is its own
 * part (e.g. 一月 -> 一/いち + 月/がつ); keep okurigana kana as its own part with
 * `reading` equal to the kana itself (e.g. つ -> つ). Special whole-word readings
 * (jukujikun like 二十歳=はたち) stay as a single part.
 */
export type KanjiReadingPart = {
  text: string;
  reading: string;
};

/**
 * A kanji in an example word other than the card's own kanji (校 in 学校 on the
 * 学 card), with its own card meaning so a learner can look it up.
 */
export type KanjiExampleKanji = {
  char: string;
  /** Hán-Việt of the kanji (lowercase), when known. */
  hanViet?: string;
  /** The kanji's card meaning (`meaning.vi` is `hán-việt - nghĩa`); missing for a kanji with no card. */
  meaning?: Bilingual;
};

/** Kanji (char) to its Hán-Việt and card meaning, for the kanji a page's words use. */
export type KanjiGlossMap = Record<string, KanjiExampleKanji>;

/** A sample word illustrating one of a kanji's readings. */
export type KanjiExample = {
  /** The word split into kanji/kana runs, each with its reading. */
  parts: KanjiReadingPart[];
  meaning: Bilingual;
  /**
   * Hán-Việt of the word (lowercase, one syllable per kanji, e.g. `nhất nguyệt`).
   * Leave it out in `lessons.ts`: `tracks.ts` fills it in from the kanji cards
   * (`han-viet.ts`). Set it by hand only to override a wrong derived reading.
   */
  hanViet?: string;
  /**
   * Every kanji of the word, the card's own included, in surface order without repeats. Leave it
   * out in `lessons.ts`: `tracks.ts` fills it in at load time (`han-viet.ts`).
   */
  wordKanji?: KanjiExampleKanji[];
};

/**
 * The role a component plays inside a kanji:
 * - `radical`: the main dictionary radical (bộ thủ chính) the kanji is filed under.
 * - `semantic`: a component that hints at the meaning (nghĩa phù).
 * - `phonetic`: a component that hints at the reading/sound (thanh phù).
 * - `other`: a building block whose role is unclear or purely structural.
 */
export type KanjiComponentRole = 'radical' | 'semantic' | 'phonetic' | 'other';

/** One building block of a kanji, tagged with the role it plays. */
type KanjiComponentBase = {
  /** The glyph as it appears inside the kanji (氵, 阝, ⺼...). */
  char: string;
  /** Hán-Việt of the part when it is a kanji with a known one; filled in at load time (`han-viet.ts`). */
  hanViet?: string;
};

/** The kanji's main radical: `radical` is its Kangxi number (1-214), which every lookup uses. */
export type KanjiRadicalComponent = KanjiComponentBase & {
  role: 'radical';
  radical: number;
};

export type KanjiComponent =
  | KanjiRadicalComponent
  | (KanjiComponentBase & { role: Exclude<KanjiComponentRole, 'radical'> });

export type KanjiEntry = {
  /** The kanji character itself, e.g. 一. */
  char: string;
  meaning: Bilingual;
  /** On'yomi readings, conventionally in katakana (e.g. イチ). */
  onyomi: string[];
  /** Kun'yomi readings in hiragana; okurigana is marked after a dot (e.g. ひと.つ). */
  kunyomi: string[];
  /**
   * Full component breakdown with roles (bộ thủ chính / gợi nghĩa / gợi âm / khác).
   * List every building block; exactly one should be `radical` (the dictionary
   * radical). For an atomic kanji that is itself a radical, use a single
   * `radical` part equal to the character (e.g. 木 -> [{ char: '木', role: 'radical', radical: 75 }]).
   */
  parts: KanjiComponent[];
  /** Optional memory aid, e.g. "person 亻 resting by a tree 木 = rest". Only set when there is a good one. */
  mnemonic?: Bilingual;
  /** Optional usage note (reading caveats, common confusions, when to use which reading, etc.). */
  note?: Bilingual;
  examples: KanjiExample[];
};

export type KanjiLesson = {
  id: string;
  number: number;
  title: Bilingual;
  kanji: KanjiEntry[];
};
