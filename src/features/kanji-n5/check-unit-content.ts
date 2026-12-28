import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { rubyPlain, rubyReading } from '@/utils/ruby-text.ts';
import type { UnitContent } from './unit-content.ts';
import type { Locale } from '@/i18n/locale.ts';

/** A na-adjective as it stands before a noun: `静か [な]` -> `静かな`. */
const naBeforeNoun = (text: string) => text.replace(' [な]', 'な');

/** The checks of every unit laid out by `UnitSheets`, called by its `content.test.ts`. */
export function checkUnitContent(
  number: number,
  getContent: (locale: Locale) => UnitContent,
  unit: { kanji: string } = kanjiN5Units[number - 1]
) {
  describe(`Kanji Unit ${number}`, () => {
    const vietnamese: UnitContent = getContent('vi');
    const english: UnitContent = getContent('en');
    const tasks = vietnamese.tasks.flatMap((task) => task.questions);

    it('teaches the kanji of the unit in order, each with a reference entry', () => {
      expect(vietnamese.partA.kanji + vietnamese.partB.kanji).toBe(unit.kanji);
      expect(vietnamese.lookup.map((entry) => entry.char).join('')).toBe(unit.kanji);
    });

    it('has Hán-Việt in Vietnamese only', () => {
      expect(vietnamese.lookup.every((entry) => entry.hanViet)).toBe(true);
      expect(english.lookup.every((entry) => entry.hanViet === undefined)).toBe(true);
    });

    it.each([vietnamese, english])('offers each answer once', (content) => {
      const questions = [
        ...content.tasks.flatMap((task) => task.questions),
        ...content.readingQuiz,
        ...content.kanjiQuiz,
        ...content.meaningQuiz
      ];

      for (const { choices, answer } of questions) {
        expect(
          choices.filter((choice) => choice === answer),
          answer
        ).toHaveLength(1);
        expect(new Set(choices).size, answer).toBe(choices.length);
      }
    });

    it('puts the answer at the same place in both languages', () => {
      const places = (content: UnitContent) =>
        content.meaningQuiz.map(({ choices, answer }) => choices.indexOf(answer));

      expect(places(english)).toEqual(places(vietnamese));
    });

    it('asks the word that the solution shows', () => {
      for (const { ja, answer, word } of vietnamese.readingQuiz) {
        expect(ja.split('__')[1]).toBe(rubyPlain(word.word));
        expect(rubyReading(word.word)).toBe(answer);
      }
    });

    it('answers a task with the reading or the writing of its word', () => {
      for (const { answer, word } of tasks) {
        const plain = naBeforeNoun(rubyPlain(word.word));
        expect(
          naBeforeNoun(rubyReading(word.word)).includes(answer) || plain.includes(answer),
          answer
        ).toBe(true);
      }
    });

    it('fills the kanji quiz with the kanji of its word', () => {
      for (const { answer, after, word } of vietnamese.kanjiQuiz) {
        expect(rubyPlain(word.word).replace(' [な]', '')).toBe(`${answer}${rubyPlain(after)}`);
      }
    });

    it('asks a word in one part of the quiz only', () => {
      const asked = [...vietnamese.readingQuiz, ...vietnamese.kanjiQuiz].map(({ word }) =>
        rubyPlain(word.word)
      );
      expect(new Set(asked).size).toBe(asked.length);
    });

    it('asks what every kanji it asks about means with a word that holds it', () => {
      for (const { kanji, word } of vietnamese.meaningQuiz) {
        expect(unit.kanji).toContain(kanji);
        expect(rubyPlain(word.word)).toContain(kanji);
      }
    });
  });
}
