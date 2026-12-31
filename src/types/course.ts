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

export type VocabItem<T = string> = {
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
  meaning: T;
};

export type Gender = 'female' | 'male';

/** A mini dialogue's speaker: the same name is the same person within the dialogue. */
export type DialogueSpeaker = {
  /** Display name in Japanese (e.g. アレックス). */
  name: string;
  /** Picks the VOICEVOX voice. */
  gender: Gender;
};

export type GrammarExample<T = string> = {
  /** The sentence with its furigana (`RubyText`). */
  ja: RubyText;
  meaning: T;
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
export type GrammarFlashcardSentence<T = string> = Omit<
  GrammarExample<T>,
  'dialogueGroup' | 'speaker' | 'display'
>;

/** A distinct sub-block inside a grammar point, e.g. how to answer the question it teaches. */
export type GrammarAnswerBlock<T = string> = {
  /** May cite Japanese with ruby markup (`RubyText`). */
  explanation?: T;
  examples: GrammarExample<T>[];
};

/** One grammar quiz question: a sentence with one blank. */
export type GrammarCloze<T = string> = {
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
  meaning: T;
};

/** One Japanese form in a `GrammarFormTable` cell. */
export type GrammarFormCell = {
  ja: RubyText;
};

/** One row of a conjugation table: the polite form next to the plain one. */
export type GrammarFormRow<T = string> = {
  label: T;
  polite: GrammarFormCell;
  plain: GrammarFormCell;
};

/** A conjugation table for one word class (verbs, い-adjectives, ...). */
export type GrammarFormTable<T = string> = {
  title: T;
  /** How the forms are made, shown above the table (kana only, no ruby). */
  summary?: T;
  /** Headers of the two form columns, when they are not polite and plain (Mệnh lệnh, Cấm chỉ). */
  columns?: [T, T];
  rows: GrammarFormRow<T>[];
};

export type GrammarPoint<T = string> = {
  /** Ruby markup when the chip shows kanji (`N は {何|なん} ですか`); `rubyPlain` gives the plain key. */
  pattern: RubyText;
  /**
   * Sentences written for the grammar flashcards (not taken from `examples`),
   * one card each: one per form or case the point teaches (affirmative and
   * negative, present and past, ...). Each uses the pattern and reads on its own.
   */
  flashcardSentences?: GrammarFlashcardSentence<T>[];
  /**
   * Short name of what the pattern does (`Hỏi tuổi`, `も (cũng)`), shown under the pattern.
   * Leave it out when it would only repeat the pattern or the explanation's first sentence,
   * and do not repeat the pattern in parentheses (per the user's choice). May cite Japanese with ruby markup.
   */
  title?: T;
  /** May cite Japanese with ruby markup. */
  explanation: T;
  /** Conjugation tables under the explanation, one per word class. */
  formTables?: GrammarFormTable<T>[];
  /** Optional in-app link under the explanation (e.g. a conjugation guide). */
  link?: { href: string; label: T };
  examples: GrammarExample<T>[];
  /**
   * The grammar quiz questions of this point, written for the quiz (three per point): a
   * sentence with one blank, the piece of this point's pattern that fills it, and three
   * wrong choices of the same kind. The quiz asks only these.
   */
  clozes?: GrammarCloze<T>[];
  /** Optional companion block rendered separately (e.g. sample answers to this question). */
  answers?: GrammarAnswerBlock<T>;
  /**
   * The point is only to look up or to recognize when heard (how dates are read, forms to
   * understand), not a pattern the learner must use: it has no `clozes` and no sentence-writing
   * group (per the user's choice).
   */
  reference?: boolean;
  /**
   * The later parts of this point, when one grammar point is split into parts (per the user's
   * choice): written inside it in the data, so a part cannot end up under the wrong point. This
   * point is part 1. Each part is a whole point of its own (pattern, examples, cards, practice) and
   * has no `parts` itself. The course lists them right after this point (`withSequentialNumbers`),
   * and the lesson page numbers them 3.1, 3.2, ... under one number (`grammarPointNumbers`).
   */
  parts?: GrammarPoint<T>[];
  /**
   * Set by `withSequentialNumbers` on a point that came from `parts`, never written in the data:
   * it continues the point before it in `lesson.grammar`.
   */
  subpoint?: boolean;
};

export type ReadingLine<T = string> = {
  ja: RubyText;
  meaning: T;
};

export type ReadingChoice<T = string> = {
  id: string;
  label: T;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
};

export type ReadingQuestion<T = string> = {
  id: string;
  question: T;
  /** Japanese surface for the reading-quiz language toggle. */
  ja?: RubyText;
  choices: ReadingChoice<T>[];
  correctId: string;
};

export type ReadingPassage<T = string> = {
  id: string;
  title: T;
  /** Japanese title for the reading-quiz language toggle. */
  titleJa?: RubyText;
  lines: ReadingLine<T>[];
  questions: ReadingQuestion<T>[];
};

export type ConversationSpeaker = {
  id: string;
  /** Display name in Japanese (e.g. アレックス). */
  name: string;
  /** Picks the voice for the speaker's lines (`conversationVoices`). */
  gender: Gender;
};

export type ConversationLine<T = string> = {
  speakerId: string;
  ja: RubyText;
  meaning: T;
};

export type ConversationScene<T = string> = {
  id: string;
  title: T;
  /**
   * One sentence on what happens (who meets whom, about what), shown under the title; only where
   * the title does not already say it.
   */
  summary?: T;
  speakers: ConversationSpeaker[];
  lines: ConversationLine<T>[];
};

/** One row of a comparison table: what the row is about, then one word per column. */
export type ReferenceCompareRow<T = string> = {
  label: T;
  /** In column order. A missing last word shows as a dash. */
  words: VocabItem<T>[];
  /** Text of the last column in place of a word (how a number is put together). */
  note?: T;
};

/** A titled group of supplementary vocabulary in the reference section. */
export type ReferenceVocabGroup<T = string> = {
  kind: 'vocab';
  title: T;
  intro?: T;
  items: VocabItem<T>[];
  /** Shows a comparison table in place of the word grid. `items` still feeds the quiz and flashcards. */
  compare?: {
    /** Row label column first, then two word columns, or one and the rows' `note`. */
    columns: [T, T, T];
    rows: ReferenceCompareRow<T>[];
    /** Column widths in percent. Default: a narrow label column, the other two equal. */
    widths?: [number, number, number];
    /** The rows' `note` stands in the middle column, before the word. */
    noteFirst?: boolean;
  };
  notes?: T[];
  /** When false, items are reference-only (e.g. surname lists) and never enter the vocab quiz. Default true. */
  includeInQuiz?: boolean;
};

/** Numbered how-to steps with optional footnotes. */
export type ReferenceStepsGroup<T = string> = {
  kind: 'steps';
  title: T;
  intro?: T;
  steps: { text: T }[];
  notes?: T[];
};

/** A row in a reference list (e.g. emergency phone numbers). */
export type ReferenceListRow<T = string> = {
  /** Row label, with ruby markup when it has kanji (`５{月|がつ}{３日|みっか}`). */
  number?: RubyText;
  /** Gloss for the floor/row label (`number`). */
  numberMeaning?: T;
  ja?: RubyText;
  meaning: T;
  /** Optional cultural/context note on its own row below the meaning. */
  note?: T;
};

/** Labelled rows such as special phone numbers. */
export type ReferenceListGroup<T = string> = {
  kind: 'list';
  title: T;
  intro?: T;
  /** Optional Japanese headword at the start of the intro (e.g. 祝祭日), rendered with ruby before the intro sentence. */
  introTerm?: { ja: RubyText };
  /** `stacked` puts each label and translation on its own row; `stacked-2col` is the same card on a 2-column grid from md up; default `compact` keeps inline columns on wide screens. */
  layout?: 'stacked' | 'stacked-2col' | 'compact';
  rows: ReferenceListRow<T>[];
  notes?: T[];
};

/** One labelled part of a sample Japanese address. */
export type ReferenceAddressPart<T = string> = {
  label: T;
  ja: RubyText;
};

/** Sample address with part labels (large -> small). */
export type ReferenceAddressGroup<T = string> = {
  kind: 'address';
  title: T;
  intro?: T;
  sample: { ja: RubyText };
  /** Left out when the sample address says enough. */
  parts?: ReferenceAddressPart<T>[];
};

/** Japanese text cell for reference tables (country / person / language). */
export type ReferenceTableJpCell<T = string> = {
  ja: RubyText;
  meaning?: T;
  /** Override TTS when the spoken form differs from the surface. */
  speech?: string;
};

export type ReferenceTableRow<T = string> = {
  country: ReferenceTableJpCell<T>;
  person: ReferenceTableJpCell<T>;
  languages: ReferenceTableJpCell<T>[];
};

/** Three-column table such as country · nationality · language. */
export type ReferenceTableGroup<T = string> = {
  kind: 'table';
  title: T;
  intro?: T;
  columns: {
    country: T;
    person: T;
    language: T;
  };
  rows: ReferenceTableRow<T>[];
};

export type ReferenceBlock<T = string> =
  | ReferenceVocabGroup<T>
  | ReferenceStepsGroup<T>
  | ReferenceListGroup<T>
  | ReferenceAddressGroup<T>
  | ReferenceTableGroup<T>;

/** @deprecated Use `ReferenceVocabGroup` - kept as alias for older mentions. */
export type ReferenceGroup<T = string> = ReferenceVocabGroup<T>;

/** One prompt the learner writes out in Japanese. */
export type SentenceWritingItem<T = string> = {
  prompt: T;
  ja: RubyText;
};

/** Prompts for one grammar pattern: exactly two, which together show its main forms. */
export type SentenceWritingGroup<T = string> = {
  /** Must match `GrammarPoint.pattern` on that lesson (same markup). */
  pattern: RubyText;
  items: SentenceWritingItem<T>[];
};

/** Hand-authored writing prompts for one lesson (grammar groups + useful phrases). */
export type LessonSentenceWriting<T = string> = {
  grammar: SentenceWritingGroup<T>[];
  /** One prompt per useful phrase (the Vietnamese meaning, Japanese as the answer). */
  phrases: SentenceWritingItem<T>[];
};

export type Lesson<T = string> = {
  id: string;
  number: number;
  title: T;
  focus: T;
  vocab: VocabItem<T>[];
  /** Set phrases / fixed expressions (Minna no Nihongo 会話 vocabulary), e.g. おなまえは何ですか. */
  phrases?: VocabItem<T>[];
  /** Dialogue scenes using this lesson's vocabulary and grammar (original text, not from the textbook). */
  conversation?: ConversationScene<T>[];
  grammar: GrammarPoint<T>[];
  /** Original reading passages for comprehension practice; count varies by lesson. */
  reading?: ReadingPassage<T>[];
  /** Supplementary reference blocks: vocab lists, how-to steps, notes, etc. */
  reference?: ReferenceBlock<T>[];
};

/** Optional thematic grouping of a course's lessons, by inclusive lesson-number range. */
export type CourseModule<T = string> = {
  title: T;
  from: number;
  to: number;
};

export type Course<T = string> = {
  level: CourseLevel;
  code: string;
  name: T;
  subtitle: T;
  intro: T;
  seoTitle: T;
  seoDescription: T;
  lessons: Lesson<T>[];
  modules?: CourseModule<T>[];
};
