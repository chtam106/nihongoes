import type { MockMondaiKind, MockPicture } from '@/types/mock-test.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

/** The listening question types of the real JLPT (もんだい1-4), named as in the mock tests. */
export type JlptListeningKind = Extract<
  MockMondaiKind,
  'taskListening' | 'pointListening' | 'utteranceListening' | 'quickResponse'
>;

/**
 * What a listening exercise is: a short talk for the first half of the course, one voice, an
 * announcement, or people talking.
 */
export type ListeningKind =
  | 'short'
  | 'monologue'
  | 'announcement'
  | 'dialogue'
  | 'phone'
  | 'directions'
  | 'group'
  | 'story'
  | JlptListeningKind;

/** A character of an exercise, read in one fixed VOICEVOX voice for every learner. */
export type ListeningSpeaker = {
  id: string;
  /** Who they are (the label of their icon in the transcript). */
  name: RubyText;
  gender: 'female' | 'male';
  /** VOICEVOX speaker id (credited on `/credits` with `VOICEVOX_CREDIT_NAMES`). */
  voice: number;
};

export type ListeningLine<T = string> = {
  speakerId: string;
  /** Written like the real paper's reading texts: N5 kanji with furigana, words spaced. */
  ja: RubyText;
  translation: T;
  /** Guides the test taker (an instruction, the example's scene, question and answer): the player shows what it says. */
  guide?: boolean;
  /** Silence after this line in place of the usual pause (the answer time of a JLPT question). */
  pauseAfterMs?: number;
};

export type ListeningQuestion = {
  id: string;
  prompt: RubyText;
  /**
   * JLPT question types: whether the prompt is printed from the start (発話表現, the situation);
   * else it is only heard, and printed with the results.
   */
  promptShown?: boolean;
  choices: RubyText[];
  /** The choices drawn, as in the real booklet: one per entry of `choices`, their labels. */
  choicePictures?: MockPicture[];
  /** The choices are only heard (発話表現, 即時応答): numbers until the results. */
  spoken?: boolean;
  /** Index into `choices`. */
  answer: number;
};

/** What a JLPT question type prints and plays besides its questions. */
export type ListeningDrill = {
  /** The instruction, printed on top and read first. */
  instruction: RubyText;
  /** The worked example (れい), printed with its answer marked. */
  example: ListeningQuestion;
  /** The index in `lines` where each part starts: the instruction, the example, each question. */
  partStarts: number[];
};

export type ListeningExercise<T = string> = {
  id: string;
  kind: ListeningKind;
  /**
   * The course lesson after which the exercise can be followed: the lesson of its hardest word or
   * pattern, shown on its card (`Sau bài 16`). The JLPT question types take the whole course.
   */
  afterLesson: number;
  title: T;
  /** Where and who: shown before listening, like the scene a test gives. */
  intro: T;
  speakers: ListeningSpeaker[];
  lines: ListeningLine<T>[];
  /** Set on a JLPT question type (もんだい1-4), taken like the real test. */
  drill?: ListeningDrill;
  questions: ListeningQuestion[];
};
