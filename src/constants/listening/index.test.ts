import { describe, expect, it } from 'vitest';
import { MOCK_LEVELS, mockTestsIn } from '@/constants/mock-tests/index.ts';
import { lineUnits } from '@/utils/kana-timing.ts';
import { rubyReading } from '@/utils/ruby-text.ts';
import {
  listeningExercisesIn,
  LISTENING_IDS,
  LISTENING_LEVELS,
  listeningTimings
} from './index.ts';

/** What a line sounds like: the mock tests write in kana what the exercises write in kanji. */
const spoken = (text: string) => rubyReading(text).replace(/\s/g, '');

const KANJI = /[\u4e00-\u9fff々]/;

describe('listening exercises', () => {
  it('lists the same ids as the exercises', () => {
    for (const level of LISTENING_LEVELS) {
      expect(listeningExercisesIn(level, 'vi').map((exercise) => exercise.id)).toEqual([
        ...LISTENING_IDS[level]
      ]);
    }
  });

  it('orders the exercises by the lesson they come after, the JLPT question types last', () => {
    for (const level of LISTENING_LEVELS) {
      const exercises = listeningExercisesIn(level, 'vi');
      const firstDrill = exercises.findIndex((exercise) => exercise.drill);

      for (const [index, exercise] of exercises.entries()) {
        expect(exercise.afterLesson, exercise.id).toBeGreaterThanOrEqual(1);
        expect(exercise.afterLesson, exercise.id).toBeLessThanOrEqual(25);
        expect(Boolean(exercise.drill), exercise.id).toBe(firstDrill !== -1 && index >= firstDrill);

        const previous = exercises[index - 1];

        if (previous && !exercise.drill) {
          expect(exercise.afterLesson, exercise.id).toBeGreaterThanOrEqual(previous.afterLesson);
        }
      }
    }
  });

  it('has a known speaker on every line, 4 choices (3 when only spoken) and a valid answer on every question', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => listeningExercisesIn(level, 'vi'))) {
      const ids = new Set(exercise.speakers.map((speaker) => speaker.id));

      for (const line of exercise.lines) {
        expect(ids.has(line.speakerId), `${exercise.id}: ${line.ja}`).toBe(true);
      }

      for (const question of [...exercise.questions, exercise.drill?.example ?? []].flat()) {
        expect(question.choices, question.id).toHaveLength(question.spoken ? 3 : 4);
        expect(question.answer, question.id).toBeLessThan(question.choices.length);
      }
    }
  });

  it('has every listening question type of the real test, with an instruction and an example', () => {
    const drills = listeningExercisesIn('n5', 'vi').filter((exercise) => exercise.drill);

    expect(drills.map((exercise) => exercise.kind)).toEqual([
      'taskListening',
      'pointListening',
      'utteranceListening',
      'quickResponse'
    ]);

    for (const drill of drills) {
      expect(drill.drill?.partStarts, drill.id).toHaveLength(drill.questions.length + 2);
    }
  });

  it('translates only the instruction and the example in the player, never a scored question', () => {
    for (const exercise of listeningExercisesIn('n5', 'vi')) {
      const firstQuestion = exercise.drill?.partStarts[2] ?? 0;

      expect(
        exercise.lines.findLastIndex((line) => line.guide),
        exercise.id
      ).toBe(firstQuestion - 1);
    }
  });

  it('gives every kanji in a line its furigana, so the transcript can time it', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => listeningExercisesIn(level, 'vi'))) {
      for (const line of exercise.lines) {
        const bare = lineUnits(line.ja).filter((unit) => !unit.reading && KANJI.test(unit.text));

        expect(bare, `${exercise.id}: ${line.ja}`).toEqual([]);
      }
    }
  });

  it('shares no whole talk with the mock tests', () => {
    const talks = MOCK_LEVELS.flatMap((level) => mockTestsIn(level, 'vi'))
      .flatMap((test) =>
        test.sections
          .flatMap((section) => section.mondai)
          .flatMap((mondai) => [...(mondai.example ? [mondai.example] : []), ...mondai.questions])
          .map((question) => ({
            id: `${test.id} ${question.id}`,
            lines: (question.script ?? []).map((line) => spoken(line.ja))
          }))
      )
      .filter((talk) => talk.lines.length > 0);

    expect(talks.length).toBeGreaterThan(0);

    for (const exercise of LISTENING_LEVELS.flatMap((level) => listeningExercisesIn(level, 'vi'))) {
      const lines = new Set(exercise.lines.map((line) => spoken(line.ja)));

      // A few repeated lines are fine, half a talk or more is a copy.
      for (const talk of talks) {
        const shared = talk.lines.filter((line) => lines.has(line));

        expect(shared.length / talk.lines.length, `${exercise.id}: ${talk.id}`).toBeLessThan(0.5);
      }
    }
  });

  it('has mora timings for every line (run pnpm voicevox:audio --level listening)', () => {
    for (const exercise of LISTENING_LEVELS.flatMap((level) => listeningExercisesIn(level, 'vi'))) {
      expect(listeningTimings(exercise).every(Boolean), exercise.id).toBe(true);
    }
  });
});
