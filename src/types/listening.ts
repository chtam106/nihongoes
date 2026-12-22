import type { Bilingual } from '@/types/course.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

/** What a listening exercise is: one voice, an announcement, or people talking. */
export type ListeningKind =
  | 'monologue'
  | 'announcement'
  | 'dialogue'
  | 'phone'
  | 'directions'
  | 'group'
  | 'story';

/** A character of an exercise, read in one fixed VOICEVOX voice for every learner. */
export type ListeningSpeaker = {
  id: string;
  /** Who they are (the label of their icon in the transcript). */
  name: RubyText;
  gender: 'female' | 'male';
  /** VOICEVOX speaker id (credited on `/credits` with `VOICEVOX_CREDIT_NAMES`). */
  voice: number;
};

export type ListeningLine = {
  speakerId: string;
  /** Written like the real paper's reading texts: N5 kanji with furigana, words spaced. */
  ja: RubyText;
  translation: Bilingual;
};

export type ListeningQuestion = {
  id: string;
  prompt: RubyText;
  choices: RubyText[];
  /** Index into `choices`. */
  answer: number;
};

export type ListeningExercise = {
  id: string;
  kind: ListeningKind;
  title: Bilingual;
  /** Where and who: shown before listening, like the scene a test gives. */
  intro: Bilingual;
  speakers: ListeningSpeaker[];
  lines: ListeningLine[];
  questions: ListeningQuestion[];
};
