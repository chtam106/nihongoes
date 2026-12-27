/** Which face of a flashcard shows first. */
export type FlashcardFront = 'ja' | 'meaning';

import type { RubyText } from '@/utils/ruby-text.ts';

export type { RubyText };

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
  meaningPartOfSpeech?: VocabPartOfSpeech;
  /** Override the spoken text when the glyph's reading differs (e.g. particle は -> わ). */
  speech?: string;
  meaning: string;
};

export type Gender = 'female' | 'male';

/** A mini dialogue's speaker: the same name is the same person within the dialogue. */
export type DialogueSpeaker = {
  /** Display name in Japanese (e.g. アレックス). */
  name: string;
  /** Picks the VOICEVOX voice. */
  gender: Gender;
};

export type GrammarExample = {
  /** The sentence with its furigana (`RubyText`). */
  ja: RubyText;
  meaning: string;
  /** Consecutive examples in the same list that form a mini-dialogue (no separate answers block). */
  dialogueGroup?: string;
  /** Who says this line; every line with a `dialogueGroup` has one (`miniDialogueVoices`). */
  speaker?: DialogueSpeaker;
  /**
   * `ja` as shown on the lesson page (ruby markup too), with a dropped particle in
   * 〔〕 (お{茶|ちゃ}〔を〕 {飲|の}む？), drawn struck through in red. Speech, copy and
   * quizzes use `ja`.
   */
  display?: RubyText;
};

/** A grammar flashcard's sentence: an example with no dialogue context. */
export type GrammarFlashcardSentence = Omit<
  GrammarExample,
  'dialogueGroup' | 'speaker' | 'display'
>;

/** A distinct sub-block inside a grammar point, e.g. how to answer the question it teaches. */
export type GrammarAnswerBlock = {
  /** May cite Japanese with ruby markup (`RubyText`). */
  explanation?: string;
  examples: GrammarExample[];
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
  meaning: string;
};

/** One Japanese form in a `GrammarFormTable` cell. */
export type GrammarFormCell = {
  ja: RubyText;
};

/** One row of a conjugation table: the polite form next to the plain one. */
export type GrammarFormRow = {
  label: string;
  polite: GrammarFormCell;
  plain: GrammarFormCell;
};

/** A conjugation table for one word class (verbs, い-adjectives, ...). */
export type GrammarFormTable = {
  title: string;
  /** How the forms are made, shown above the table (kana only, no ruby). */
  summary?: string;
  /** Headers of the two form columns, when they are not polite and plain (Mệnh lệnh, Cấm chỉ). */
  columns?: [string, string];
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
  /** May cite Japanese with ruby markup (`Hỏi "là cái gì?" với {何|なん}`). */
  title: string;
  /** May cite Japanese with ruby markup. */
  explanation: string;
  /** Conjugation tables under the explanation, one per word class. */
  formTables?: GrammarFormTable[];
  /** Optional in-app link under the explanation (e.g. a conjugation guide). */
  link?: { href: string; label: string };
  examples: GrammarExample[];
  /**
   * The grammar quiz questions of this point, written for the quiz (three per point): a
   * sentence with one blank, the piece of this point's pattern that fills it, and three
   * wrong choices of the same kind. The quiz asks only these.
   */
  clozes?: GrammarCloze[];
  /** Optional companion block rendered separately (e.g. sample answers to this question). */
  answers?: GrammarAnswerBlock;
};

export type ReadingLine = {
  ja: RubyText;
  meaning: string;
};

export type ReadingChoice = {
  id: string;
  label: string;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
};

export type ReadingQuestion = {
  id: string;
  question: string;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
  choices: ReadingChoice[];
  correctId: string;
};

export type ReadingPassage = {
  id: string;
  title: string;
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
  gender: Gender;
};

export type ConversationLine = {
  speakerId: string;
  ja: RubyText;
  meaning: string;
};

export type ConversationScene = {
  id: string;
  title: string;
  speakers: ConversationSpeaker[];
  lines: ConversationLine[];
};

/** One row of a comparison table: what the row is about, then one word per column. */
export type ReferenceCompareRow = {
  label: string;
  /** In column order. A missing last word shows as a dash. */
  words: VocabItem[];
  /** Text of the last column in place of a word (how a number is put together). */
  note?: string;
};

/** A titled group of supplementary vocabulary in the reference section. */
export type ReferenceVocabGroup = {
  kind: 'vocab';
  title: string;
  intro?: string;
  items: VocabItem[];
  /** Shows a comparison table in place of the word grid. `items` still feeds the quiz and flashcards. */
  compare?: {
    /** Row label column first, then two word columns, or one and the rows' `note`. */
    columns: [string, string, string];
    rows: ReferenceCompareRow[];
    /** Column widths in percent. Default: a narrow label column, the other two equal. */
    widths?: [number, number, number];
    /** The rows' `note` stands in the middle column, before the word. */
    noteFirst?: boolean;
  };
  notes?: string[];
  /** When false, items are reference-only (e.g. surname lists) and never enter the vocab quiz. Default true. */
  includeInQuiz?: boolean;
};

/** Numbered how-to steps with optional footnotes. */
export type ReferenceStepsGroup = {
  kind: 'steps';
  title: string;
  intro?: string;
  steps: { text: string }[];
  notes?: string[];
};

/** A row in a reference list (e.g. emergency phone numbers). */
export type ReferenceListRow = {
  /** Row label, with ruby markup when it has kanji (`５{月|がつ}{３日|みっか}`). */
  number?: RubyText;
  /** Gloss for the floor/row label (`number`). */
  numberMeaning?: string;
  ja?: RubyText;
  meaning: string;
  /** Optional cultural/context note on its own row below the meaning. */
  note?: string;
};

/** Labelled rows such as special phone numbers. */
export type ReferenceListGroup = {
  kind: 'list';
  title: string;
  intro?: string;
  /** Optional Japanese headword at the start of the intro (e.g. 祝祭日), rendered with ruby before the intro sentence. */
  introTerm?: { ja: RubyText };
  /** `stacked` puts each label and translation on its own row; `stacked-2col` is the same card on a 2-column grid from md up; default `compact` keeps inline columns on wide screens. */
  layout?: 'stacked' | 'stacked-2col' | 'compact';
  rows: ReferenceListRow[];
  notes?: string[];
};

/** One labelled part of a sample Japanese address. */
export type ReferenceAddressPart = {
  label: string;
  ja: RubyText;
};

/** Sample address with part labels (large -> small). */
export type ReferenceAddressGroup = {
  kind: 'address';
  title: string;
  intro?: string;
  sample: { ja: RubyText };
  /** Left out when the sample address says enough. */
  parts?: ReferenceAddressPart[];
};

/** Japanese text cell for reference tables (country / person / language). */
export type ReferenceTableJpCell = {
  ja: RubyText;
  meaning?: string;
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
  title: string;
  intro?: string;
  columns: {
    country: string;
    person: string;
    language: string;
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

/** One Vietnamese prompt the learner writes out in Japanese. */
export type SentenceWritingItem = {
  prompt: string;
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
  /** One prompt per useful phrase (the Vietnamese meaning, Japanese as the answer). */
  phrases: SentenceWritingItem[];
};

export type Lesson = {
  id: string;
  number: number;
  title: string;
  focus: string;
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
  title: string;
  from: number;
  to: number;
};

export type Course = {
  level: CourseLevel;
  code: string;
  name: string;
  subtitle: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  lessons: Lesson[];
  modules?: CourseModule[];
};
