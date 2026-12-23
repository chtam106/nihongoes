import type { Bilingual } from '@/types/course.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

/**
 * A JLPT-style mock test (thi thử), laid out like the real paper: sections (timed papers) hold
 * mondai (問題, one question type each), which hold the questions.
 */

/** The question type of a mondai, as the official JLPT guide names them. */
export type MockMondaiKind =
  | 'kanjiReading'
  | 'orthography'
  | 'contextualVocab'
  | 'paraphrase'
  | 'usage'
  | 'grammarForm'
  | 'sentenceComposition'
  | 'textGrammar'
  | 'shortReading'
  | 'midReading'
  | 'infoRetrieval'
  | 'taskListening'
  | 'pointListening'
  | 'utteranceListening'
  | 'quickResponse';

/** Which score a section counts toward (N5/N4 join vocabulary, grammar and reading). */
export type MockScoreKind = 'languageReading' | 'listening';

export type MockSpeaker = {
  id: string;
  gender: 'female' | 'male';
};

/** One spoken line of a listening script. No speaker means the narrator. */
export type MockScriptLine = {
  speakerId?: string;
  ja: RubyText;
  /** Set on the example's (れい) scene and question only: shown in the player while read. */
  translation?: Bilingual;
};

export type MockQuestion = {
  id: string;
  /**
   * The question text. `[[...]]` marks the underlined part (the word a vocabulary question asks
   * about); `＿＿` and `★` are blanks of a grammar question.
   */
  prompt?: RubyText;
  /** Printed choices. Listening mondai whose choices are only spoken leave this out. */
  choices?: RubyText[];
  /** Spoken choices (発話表現, 即時応答): read one by one after the script, numbered 1-3. */
  spokenChoices?: RubyText[];
  /** Index of the right choice (0-based). */
  answer: number;
  /** Shown in the review after the test. */
  explanation: Bilingual;
  /** Listening: the script read aloud (situation and question first, then the talk). */
  script?: MockScriptLine[];
  /** Listening: the question asked again after the talk, as in the real test. */
  scriptQuestion?: RubyText;
  /** Example (れい) only, like `MockScriptLine.translation`. */
  scriptQuestionTranslation?: Bilingual;
  /** 発話表現: the scene, in words (Japanese). The test shows `situationPicture`, the review both. */
  situation?: RubyText;
  /** 発話表現: the scene drawn as in the real booklet, an arrow on the person who speaks. */
  situationPicture?: MockScene;
  /**
   * Listening: the choices drawn as in the real booklet, one per entry of `choices` (which stay
   * as their words, the picture's label, and are printed under each picture in the review).
   */
  choicePictures?: MockPicture[];
};

/** Things drawn in a picture choice. */
export type MockItem =
  | 'juice'
  | 'beer'
  | 'tea'
  | 'bento'
  | 'fruit'
  | 'drink'
  | 'umbrella'
  | 'camera'
  | 'coat'
  | 'plate'
  | 'cup'
  | 'spoon'
  | 'chopsticks';

/** The scenes of 発話表現. */
export type MockScene =
  | 'greetTeacher'
  | 'borrowPen'
  | 'comeHome'
  | 'finishMeal'
  | 'shopSweater'
  | 'heavyBag'
  | 'goodNight'
  | 'callWaiter'
  | 'sickFriend'
  | 'askSeat'
  | 'askPhoto'
  | 'welcomeGuest'
  | 'birthday'
  | 'lateForClass'
  | 'offerTea'
  | 'seeOff'
  | 'askKanji'
  | 'inviteTennis'
  | 'askWindow'
  | 'leaveEarly'
  | 'copyMachine'
  | 'droppedWallet'
  | 'noPhotos'
  | 'carryBooks'
  | 'askWay'
  | 'dirtyBook'
  | 'loudMusic'
  | 'leaveHouse'
  | 'hotelBag'
  | 'tryOn';

/** One picture choice of a listening question, drawn by `MockPictureView`. */
export type MockPicture =
  | { kind: 'items'; items: MockItem[] }
  | { kind: 'clock'; hour: number; minute: number }
  | { kind: 'bus'; number: number }
  | { kind: 'place'; place: 'tvSide' | 'table' | 'window' | 'tvTop' }
  | { kind: 'calendar'; week: 'this' | 'next'; day: 'sat' | 'sun' }
  | { kind: 'skirt'; length: 'short' | 'long'; print: 'flower' | 'plain' }
  | { kind: 'map'; corner: 1 | 2; side: 'left' | 'right' }
  | { kind: 'desks'; desks: 1 | 2; chairs: 5 | 6 }
  | { kind: 'cake'; size: 'big' | 'small'; top: 'fruit' | 'chocolate' };

/** A reading text (読解) or a text with blanks (文章の文法) shared by several questions. */
export type MockPassage = {
  /** Optional heading of a notice or poster (情報検索). */
  titleJa?: RubyText;
  /** One paragraph or line each; `（１）` style blanks stay in the text. */
  lines: RubyText[];
};

export type MockMondai = {
  id: string;
  kind: MockMondaiKind;
  /** The instruction as the real paper prints it. */
  instruction: RubyText;
  /** What it says, shown in the player while it is read (listening only), never on the paper. */
  instructionTranslation?: Bilingual;
  passages?: MockPassage[];
  speakers?: MockSpeaker[];
  /**
   * Listening: the worked example (れい) the tape plays first, with its answer given and printed
   * as already marked in the booklet. Not scored.
   */
  example?: MockQuestion;
  questions: MockQuestion[];
};

export type MockSection = {
  id: string;
  title: Bilingual;
  /** The Japanese name on the paper (げんごちしき（もじ・ごい）). */
  titleJa: string;
  minutes: number;
  score: MockScoreKind;
  mondai: MockMondai[];
};

export type MockTest = {
  id: string;
  title: Bilingual;
  intro: Bilingual;
  sections: MockSection[];
};
