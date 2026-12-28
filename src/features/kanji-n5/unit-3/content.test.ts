import { describe, expect, it } from 'vitest';
import { rubyPlain, rubyReading } from '@/utils/ruby-text.ts';
import { getUnit3Content, type Unit3Content } from './content.ts';

const vietnamese = getUnit3Content('vi');
const english = getUnit3Content('en');

describe('Kanji N5 Unit 3 in both languages', () => {
  it('has no Hán-Việt in English', () => {
    expect(english.lookup.every((entry) => entry.hanViet === undefined)).toBe(true);
  });

  it.each([vietnamese, english])('offers each answer once', (content: Unit3Content) => {
    const questions = [
      ...content.peopleQuestions,
      ...content.readingChoices,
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
    const places = (content: Unit3Content) =>
      content.meaningQuiz.map(({ choices, answer }) => choices.indexOf(answer));

    expect(places(english)).toEqual(places(vietnamese));
  });

  it('shows the word that the answer of a question reads', () => {
    for (const { answer, word } of [...vietnamese.peopleQuestions, ...vietnamese.readingQuiz]) {
      expect(rubyReading(word.word)).toBe(answer);
    }
  });

  it('shows the word that holds the kanji of a reading task', () => {
    for (const { before, target, after, word } of vietnamese.readingChoices) {
      expect(rubyPlain(word.word)).toBe(`${rubyPlain(before)}${target}${rubyPlain(after)}`);
    }
  });

  it('asks the people task only about what the table shows', () => {
    const shown = vietnamese.people.flatMap(({ job, country }) => [
      rubyPlain(job),
      rubyPlain(country)
    ]);

    for (const { word } of vietnamese.peopleQuestions) {
      expect(shown).toContain(rubyPlain(word.word));
    }
  });

  it('fills the kanji quiz with the kanji of its word', () => {
    for (const { answer, after, word } of vietnamese.kanjiQuiz) {
      expect(rubyPlain(word.word)).toBe(`${answer}${rubyPlain(after)}`);
    }
  });
});
