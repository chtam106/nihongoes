/**
 * How the listening clips are made livelier than the engine's plain reading (read only by
 * `scripts/voicevox-audio.ts`; the site just plays the clips).
 */

/**
 * `intonationScale` of each listening voice. The voices differ a lot: measured on the exercises, the
 * pitch of a line spreads from 2.1 semitones (10) to 4.6 (53, left as it is). Each scale brings its
 * voice to about 4.2, and stops at 1.6 so it does not sound forced.
 */
export const LISTENING_INTONATION: Record<number, number> = {
  2: 1.45,
  8: 1.45,
  10: 1.6,
  11: 1.5,
  12: 1.3,
  13: 1.3,
  14: 1.4,
  16: 1.5,
  20: 1.4,
  21: 1.3,
  30: 1.3,
  31: 1.6,
  46: 1.6,
  51: 1.2,
  52: 1.2,
  54: 1.3,
  107: 1.5,
  109: 1.4
};

/**
 * The engine raises the end of a question only when it is written with ？, while the exercises write
 * か。 like the real paper. そうですか。 stays: as an answer (I see) it falls.
 */
export function withRisingQuestions(text: string): string {
  return text.replace(/(?<!そうです)か。/g, 'か？');
}
