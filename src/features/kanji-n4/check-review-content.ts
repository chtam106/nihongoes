import { describe, expect, it } from 'vitest';
import { kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { wordHanViet } from '@/features/kanji-n5/han-viet.ts';
import type { Locale } from '@/i18n/locale.ts';
import { rubyPlain, rubyReading } from '@/utils/ruby-text.ts';
import type { ReviewContent } from './review-content.ts';

/** The checks of every review unit, called by its `content.test.ts`. */
export function checkReviewContent(number: number, getContent: (locale: Locale) => ReviewContent) {
  describe(`Kanji N4 Unit ${number}`, () => {
    const unit = kanjiN4Units.find((item) => item.number === number)!;
    const known = kanjiN5Units.map(({ kanji }) => kanji).join('');
    const vietnamese = getContent('vi');
    const english = getContent('en');
    const parts = vietnamese.pages.flatMap((page) => page.parts);
    const cards = [
      ...parts.flatMap((part) => part.words),
      ...vietnamese.tasks.flatMap((task) => task.questions.map(({ word }) => word)),
      ...[...vietnamese.readingQuiz, ...vietnamese.kanjiQuiz, ...vietnamese.partQuiz].map(
        ({ word }) => word
      )
    ];

    it('shows the parts that the list of units names, in order', () => {
      expect([...new Set(parts.map((part) => part.glyph))].join('')).toBe(unit.parts);
    });

    it('sorts only kanji of Kanji N5, each part with words that hold its kanji', () => {
      for (const { glyph, kanji, words } of parts) {
        expect(
          [...kanji].filter((char) => !known.includes(char)),
          glyph
        ).toEqual([]);

        for (const { word } of words) {
          expect(
            [...kanji].some((char) => rubyPlain(word).includes(char)),
            `${glyph} ${word}`
          ).toBe(true);
        }
      }
    });

    it('practices every word of a page in its sentences', () => {
      // A verb or an adjective changes its ending, so its kanji are enough.
      const kanjiOf = (text: string) => rubyPlain(text).replace(/[^\u3400-\u9fff々]/g, '');

      for (const { label, parts: pageParts, usage } of vietnamese.pages) {
        const targets = usage
          .flat()
          .flatMap(({ ja }) => ja.split('__').filter((_, index) => index % 2 === 1))
          .map(kanjiOf);
        const missing = pageParts
          .flatMap((part) => part.words)
          .map(({ word }) => kanjiOf(word))
          .filter((word) => !targets.includes(word));

        expect(missing, label).toEqual([]);
      }
    });

    it('knows the Hán-Việt of every word written in kanji only', () => {
      for (const { word } of cards) {
        const plain = rubyPlain(word);

        if (/^[\u3400-\u9fff々]{2,}$/.test(plain)) {
          expect(wordHanViet(word), plain).toBeDefined();
        }
      }
    });

    it.each([vietnamese, english])('offers each answer once', (content) => {
      const questions = [
        ...content.tasks.flatMap((task) => task.questions),
        ...content.readingQuiz,
        ...content.kanjiQuiz,
        ...content.partQuiz
      ];

      for (const { choices, answer } of questions) {
        expect(
          choices.filter((choice) => choice === answer),
          answer
        ).toHaveLength(1);
        expect(new Set(choices).size, answer).toBe(choices.length);
      }
    });

    it('asks the word that the solution shows', () => {
      for (const { ja, answer, word } of vietnamese.readingQuiz) {
        expect(ja.split('__')[1]).toBe(rubyPlain(word.word));
        expect(rubyReading(word.word)).toBe(answer);
      }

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

    it('explains a part with a word of that part', () => {
      for (const { glyph, word } of vietnamese.partQuiz) {
        const kanji = parts
          .filter((part) => part.glyph === glyph)
          .map((part) => part.kanji)
          .join('');
        expect(
          [...kanji].some((char) => rubyPlain(word.word).includes(char)),
          glyph
        ).toBe(true);
      }
    });
  });
}
