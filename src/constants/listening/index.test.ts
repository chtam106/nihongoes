import { describe, expect, it } from 'vitest';
import { lineUnits } from '@/utils/kana-timing.ts';
import { LISTENING_EXERCISES, LISTENING_IDS, LISTENING_LEVELS, listeningTimings } from './index.ts';

const KANJI = /[\u4e00-\u9fff々]/;

describe('listening exercises', () => {
  it('lists the same ids as the exercises', () => {
    for (const level of LISTENING_LEVELS) {
      expect(LISTENING_EXERCISES[level].map((exercise) => exercise.id)).toEqual([
        ...LISTENING_IDS[level]
      ]);
    }
  });

  it('has a known speaker on every line, 4 choices and a valid answer on every question', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => LISTENING_EXERCISES[level])) {
      const ids = new Set(exercise.speakers.map((speaker) => speaker.id));

      for (const line of exercise.lines) {
        expect(ids.has(line.speakerId), `${exercise.id}: ${line.ja}`).toBe(true);
      }

      for (const question of exercise.questions) {
        expect(question.choices, question.id).toHaveLength(4);
        expect(question.answer, question.id).toBeLessThan(question.choices.length);
      }
    }
  });

  it('gives every kanji in a line its furigana, so the transcript can time it', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => LISTENING_EXERCISES[level])) {
      for (const line of exercise.lines) {
        const bare = lineUnits(line.ja).filter((unit) => !unit.reading && KANJI.test(unit.text));

        expect(bare, `${exercise.id}: ${line.ja}`).toEqual([]);
      }
    }
  });

  it('has mora timings for every line (run pnpm voicevox:audio --level listening)', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => LISTENING_EXERCISES[level])) {
      expect(listeningTimings(exercise).every(Boolean), exercise.id).toBe(true);
    }
  });
});
