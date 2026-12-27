import { describe, expect, it } from 'vitest';
import { rubyPlain, rubyReading } from '@/utils/ruby-text.ts';
import { getUnit2Content, type Unit2Content } from './content.ts';

const vietnamese = getUnit2Content('vi');
const english = getUnit2Content('en');

describe('Kanji N5 Unit 2 in both languages', () => {
  it('has no Hán-Việt in English', () => {
    expect(english.lookup.every((entry) => entry.hanViet === undefined)).toBe(true);
  });

  it.each([vietnamese, english])('offers each answer once', (content: Unit2Content) => {
    const questions = [
      ...content.dateQuestions,
      ...content.menuQuestions,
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
    const places = (content: Unit2Content) =>
      content.meaningQuiz.map(({ choices, answer }) => choices.indexOf(answer));

    expect(places(english)).toEqual(places(vietnamese));
  });

  it('shows the word that the answer of a task reads', () => {
    for (const { answer, word } of [
      ...vietnamese.dateQuestions,
      ...vietnamese.menuQuestions,
      ...vietnamese.readingQuiz
    ]) {
      expect(rubyReading(word.word)).toBe(answer);
    }
  });

  it('asks the menu task for the prices on the menu', () => {
    const prices = vietnamese.menu.map(({ price }) => price);

    expect(vietnamese.menuQuestions.map(({ word }) => rubyPlain(word.word))).toEqual(
      expect.arrayContaining(prices)
    );
  });

  it.each(vietnamese.placeTables)('adds up the places of $total.meaning', ({ rows, total }) => {
    const digits = (text: string) => Number(text.replace(/\D/g, ''));

    expect(rows.map(({ kanji }) => kanji).join('')).toBe(rubyPlain(total.word));
    expect(rows.map(({ reading }) => reading).join('')).toBe(rubyReading(total.word));
    expect(rows.reduce((sum, row) => sum + digits(row.digits), 0)).toBe(digits(total.meaning));
  });

  it('links a hint only to a part of the page', () => {
    const targets = [...vietnamese.labels.dateHint, ...vietnamese.labels.menuHint].flatMap(
      ({ to }) => (to ? [to] : [])
    );

    expect(targets.every((to) => ['2-a', '2-b'].includes(to))).toBe(true);
  });

  it('compares hundreds and thousands row by row on page B', () => {
    const columns = vietnamese.groupsB.flatMap((group) => group.columns ?? []);

    expect(columns.map((column) => column.map(({ word }) => rubyPlain(word)[0]))).toEqual([
      ['百', '三', '六', '八'],
      ['千', '三', '六', '八']
    ]);
  });

  it('has three columns of the same length on page A', () => {
    expect(vietnamese.columnsA.map((column) => column.length)).toEqual([7, 7, 7]);
  });
});
