import { describe, expect, it } from 'vitest';
import { getUnit1Content, type Unit1Content } from './content.ts';

const vietnamese = getUnit1Content('vi');
const english = getUnit1Content('en');

describe('Kanji N5 Unit 1 in both languages', () => {
  it('has no Hán-Việt in English', () => {
    expect(english.lookup.every((entry) => entry.hanViet === undefined)).toBe(true);
  });

  it.each([vietnamese, english])('offers each answer once', (content: Unit1Content) => {
    for (const { kanji, choices, answer } of content.meaningQuiz) {
      expect(
        choices.filter((choice) => choice === answer),
        kanji
      ).toHaveLength(1);
      expect(new Set(choices).size, kanji).toBe(choices.length);
    }
  });

  it('puts the answer at the same place in both languages', () => {
    const places = (content: Unit1Content) =>
      content.meaningQuiz.map(({ choices, answer }) => choices.indexOf(answer));

    expect(places(english)).toEqual(places(vietnamese));
  });
});
