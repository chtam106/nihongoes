/** Which face of a flashcard shows first. */
export type FlashcardFront = 'ja' | 'meaning';

import type { HighlightTerm } from '@/utils/grammar-highlight.ts';
import type { Locale } from '@/types/i18n.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

export type { RubyText };

export type Bilingual = Record<Locale, string>;

export type CourseLevel = 'n5' | 'n4';

/** One kanji (usually a single character) with its reading for ruby display. */
export type RubySegment = {
  base: string;
  reading: string;
};

export type VocabPartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'determiner'
  | 'particle'
  | 'conjunction'
  | 'interjection'
  | 'suffix'
  | 'expression';

export const VOCAB_PART_OF_SPEECH_SHORTEN: { [key in VocabPartOfSpeech]: string } = {
  noun: 'n',
  verb: 'v',
  adjective: 'adj',
  adverb: 'adv',
  pronoun: 'pron',
  determiner: 'det',
  particle: 'part',
  conjunction: 'conj',
  interjection: 'interj',
  suffix: 'suf',
  expression: 'exp'
};
/**
 * How a spoken text must be read: kana, with its punctuation and particles as written. The audio
 * script is to compare the VOICEVOX engine's reading with it (`voicevox-tts-pipeline.md`); the site
 * neither shows nor speaks it. Optional until every lesson has it.
 */
export type TtsText = string;

export type VocabItem = {
  /**
   * The headword with its furigana (`{連|つ}れて{行|い}きます`), or the kana for a
   * word with no kanji (`くれます`). Read it with `vocabKana` / `vocabKanji` /
   * `vocabRuby` from `@/utils/ruby-text.ts`.
   */
  word: RubyText;
  /**
   * The kana, only when it cannot be spelled from `word`: alternative forms
   * (速い、早い -> はやい), digits (2階 -> にかい), a space only the kana has.
   */
  reading?: string;
  /** Japanese word class for the intended meaning; fixed phrases use 'expression'. */
  partOfSpeech: VocabPartOfSpeech;
  /** Override when a translated meaning has a different word class. */
  meaningPartOfSpeech?: Partial<Record<Locale, VocabPartOfSpeech>>;
  /** Override the spoken text when the glyph's reading differs (e.g. particle は -> わ). */
  speech?: string;
  /** The reading in kana: see `TtsText`. */
  tts?: TtsText;
  meaning: Bilingual;
};

export type GrammarExample = {
  /** The sentence with its furigana (`RubyText`). */
  ja: RubyText;
  tts?: TtsText;
  meaning: Bilingual;
  /** Consecutive examples in the same list that form a mini-dialogue (no separate answers block). */
  dialogueGroup?: string;
  /**
   * `ja` as shown on the lesson page (ruby markup too), with a dropped particle in
   * 〔〕 (お{茶|ちゃ}〔を〕 {飲|の}む？), drawn struck through in red. Speech, copy and
   * quizzes use `ja`.
   */
  display?: RubyText;
};

/** A grammar flashcard's sentence: an example with no dialogue context. */
export type GrammarFlashcardSentence = Omit<GrammarExample, 'dialogueGroup' | 'display'>;

/** A distinct sub-block inside a grammar point, e.g. how to answer the question it teaches. */
export type GrammarAnswerBlock = {
  /** Each locale may cite Japanese with ruby markup (`RubyText`). */
  explanation?: Bilingual;
  examples: GrammarExample[];
  /** Terms to color in this block's explanation/examples (own palette order). */
  highlights?: HighlightTerm[];
  /** Words to protect from highlighting (e.g. は inside はたち). */
  excludeHighlights?: string[];
};

/** One grammar quiz question: a sentence with one blank. */
export type GrammarCloze = {
  /** Text before the blank (ruby markup, learner spaces). */
  before: RubyText;
  /** What fills the blank: the piece of the point's pattern (`は`, `{起|お}きました`). */
  answer: RubyText;
  /** Text after the blank. */
  after: RubyText;
  /**
   * Three wrong choices of the same kind as the answer: other particles for a particle,
   * other forms of the same word for a verb or です (affirmative, negative, past...).
   * The meaning must rule each one out.
   */
  distractors: RubyText[];
  /** The whole sentence's meaning, shown with the question. */
  meaning: Bilingual;
};

/** One Japanese form in a `GrammarFormTable` cell. */
export type GrammarFormCell = {
  ja: RubyText;
  tts?: TtsText;
};

/** One row of a conjugation table: the polite form next to the plain one. */
export type GrammarFormRow = {
  label: Bilingual;
  polite: GrammarFormCell;
  plain: GrammarFormCell;
};

/** A conjugation table for one word class (verbs, い-adjectives, ...). */
export type GrammarFormTable = {
  title: Bilingual;
  /** How the forms are made, shown above the table (kana only, no ruby). */
  summary?: Bilingual;
  rows: GrammarFormRow[];
};

export type GrammarPoint = {
  /** Ruby markup when the chip shows kanji (`N は {何|なん} ですか`); `rubyPlain` gives the plain key. */
  pattern: RubyText;
  /**
   * Sentences written for the grammar flashcards (not taken from `examples`),
   * one card each: one per form or case the point teaches (affirmative and
   * negative, present and past, ...). Each uses the pattern and reads on its own.
   */
  flashcardSentences?: GrammarFlashcardSentence[];
  /** Each locale may cite Japanese with ruby markup (`Hỏi "là cái gì?" với {何|なん}`). */
  title: Bilingual;
  /** Each locale may cite Japanese with ruby markup. */
  explanation: Bilingual;
  /** Conjugation tables under the explanation, one per word class. */
  formTables?: GrammarFormTable[];
  /** Optional in-app link under the explanation (e.g. a conjugation guide). */
  link?: { href: string; label: Bilingual };
  examples: GrammarExample[];
  /**
   * Terms to color in the pattern, explanation, and examples, in palette order.
   * A nested array marks alternatives that share one color (e.g. ['これ','それ','あれ']).
   */
  highlights: HighlightTerm[];
  /** Words to protect from highlighting (e.g. は inside はたち). */
  excludeHighlights?: string[];
  /**
   * The grammar quiz questions of this point, written for the quiz (three per point): a
   * sentence with one blank, the piece of this point's pattern that fills it, and three
   * wrong choices of the same kind. A lesson whose points have them uses only these.
   */
  clozes?: GrammarCloze[];
  /** Optional companion block rendered separately (e.g. sample answers to this question). */
  answers?: GrammarAnswerBlock;
};

export type ReadingLine = {
  ja: RubyText;
  tts?: TtsText;
  meaning: Bilingual;
};

export type ReadingChoice = {
  id: string;
  label: Bilingual;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
};

export type ReadingQuestion = {
  id: string;
  question: Bilingual;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
  choices: ReadingChoice[];
  correctId: string;
};

export type ReadingPassage = {
  id: string;
  title: Bilingual;
  /** Japanese title for the reading-quiz language toggle. */
  titleJa?: RubyText;
  lines: ReadingLine[];
  questions: ReadingQuestion[];
};

export type ConversationSpeaker = {
  id: string;
  /** Display name in Japanese (e.g. アレックス). */
  name: string;
  /** Picks the VOICEVOX voice for the speaker's lines (`conversationVoices`). */
  gender: 'female' | 'male';
};

export type ConversationLine = {
  speakerId: string;
  ja: RubyText;
  tts?: TtsText;
  meaning: Bilingual;
};

export type ConversationScene = {
  id: string;
  title: Bilingual;
  speakers: ConversationSpeaker[];
  lines: ConversationLine[];
};

/** A titled group of supplementary vocabulary in the reference section. */
export type ReferenceVocabGroup = {
  kind: 'vocab';
  title: Bilingual;
  intro?: Bilingual;
  items: VocabItem[];
  notes?: Bilingual[];
  /** When false, items are reference-only (e.g. surname lists) and never enter the vocab quiz. Default true. */
  includeInQuiz?: boolean;
};

/** Numbered how-to steps with optional footnotes. */
export type ReferenceStepsGroup = {
  kind: 'steps';
  title: Bilingual;
  intro?: Bilingual;
  steps: { text: Bilingual }[];
  notes?: Bilingual[];
};

/** A row in a reference list (e.g. emergency phone numbers). */
export type ReferenceListRow = {
  /** Row label, with ruby markup when it has kanji (`5{月|がつ}3{日|か}`). */
  number?: RubyText;
  /** Bilingual gloss for the floor/row label (`number`). */
  numberMeaning?: Bilingual;
  ja?: RubyText;
  /** Only a row with no `number` is read aloud. */
  tts?: TtsText;
  meaning: Bilingual;
  /** Optional cultural/context note on its own row below the meaning. */
  note?: Bilingual;
};

/** Labelled rows such as special phone numbers. */
export type ReferenceListGroup = {
  kind: 'list';
  title: Bilingual;
  intro?: Bilingual;
  /** Optional Japanese headword at the start of the intro (e.g. 祝祭日), rendered with ruby before the intro sentence. */
  introTerm?: { ja: RubyText };
  /** `stacked` puts each label and translation on its own row; `stacked-2col` is the same card on a 2-column grid from md up; default `compact` keeps inline columns on wide screens. */
  layout?: 'stacked' | 'stacked-2col' | 'compact';
  rows: ReferenceListRow[];
  notes?: Bilingual[];
};

/** One labelled part of a sample Japanese address. */
export type ReferenceAddressPart = {
  label: Bilingual;
  ja: RubyText;
};

/** Sample address with part labels (large -> small). */
export type ReferenceAddressGroup = {
  kind: 'address';
  title: Bilingual;
  intro?: Bilingual;
  sample: { ja: RubyText };
  parts: ReferenceAddressPart[];
};

/** Japanese text cell for reference tables (country / person / language). */
export type ReferenceTableJpCell = {
  ja: RubyText;
  tts?: TtsText;
  meaning?: Bilingual;
  /** Override TTS when the spoken form differs from the surface. */
  speech?: string;
};

export type ReferenceTableRow = {
  country: ReferenceTableJpCell;
  person: ReferenceTableJpCell;
  languages: ReferenceTableJpCell[];
};

/** Three-column table such as country · nationality · language. */
export type ReferenceTableGroup = {
  kind: 'table';
  title: Bilingual;
  intro?: Bilingual;
  columns: {
    country: Bilingual;
    person: Bilingual;
    language: Bilingual;
  };
  rows: ReferenceTableRow[];
};

export type ReferenceBlock =
  | ReferenceVocabGroup
  | ReferenceStepsGroup
  | ReferenceListGroup
  | ReferenceAddressGroup
  | ReferenceTableGroup;

/** @deprecated Use `ReferenceVocabGroup` - kept as alias for older mentions. */
export type ReferenceGroup = ReferenceVocabGroup;

/** One L1 (en/vi) prompt the learner writes out in Japanese. */
export type SentenceWritingItem = {
  prompt: Bilingual;
  ja: RubyText;
};

/**
 * Prompts for one grammar pattern. No upper limit; author at least five, and
 * enough extra items across the lesson to cover every vocab word.
 */
export type SentenceWritingGroup = {
  /** Must match `GrammarPoint.pattern` on that lesson (same markup). */
  pattern: RubyText;
  items: SentenceWritingItem[];
};

/** Hand-authored writing prompts for one lesson (grammar groups + useful phrases). */
export type LessonSentenceWriting = {
  grammar: SentenceWritingGroup[];
  /** One prompt per useful phrase (the EN/VI meaning, Japanese as the answer). */
  phrases: SentenceWritingItem[];
};

export type Lesson = {
  id: string;
  number: number;
  title: Bilingual;
  focus: Bilingual;
  vocab: VocabItem[];
  /** Set phrases / fixed expressions (Minna no Nihongo 会話 vocabulary), e.g. おなまえは何ですか. */
  phrases?: VocabItem[];
  /** Dialogue scenes using this lesson's vocabulary and grammar (original text, not from the textbook). */
  conversation?: ConversationScene[];
  grammar: GrammarPoint[];
  /** Original reading passages for comprehension practice; count varies by lesson. */
  reading?: ReadingPassage[];
  /** Supplementary reference blocks: vocab lists, how-to steps, notes, etc. */
  reference?: ReferenceBlock[];
};

/** Optional thematic grouping of a course's lessons, by inclusive lesson-number range. */
export type CourseModule = {
  title: Bilingual;
  from: number;
  to: number;
};

export type Course = {
  level: CourseLevel;
  code: string;
  name: Bilingual;
  subtitle: Bilingual;
  intro: Bilingual;
  seoTitle: Bilingual;
  seoDescription: Bilingual;
  lessons: Lesson[];
  modules?: CourseModule[];
};
