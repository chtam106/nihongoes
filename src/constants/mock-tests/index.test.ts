import { describe, expect, it } from 'vitest';
import { MOCK_LEVELS, MOCK_TEST_IDS, MOCK_TESTS, mockQuestionsOf, scoreMockTest } from './index.ts';

import { parseRubyText } from '@/utils/ruby-text.ts';
import type { MockMondaiKind } from '@/types/mock-test.ts';

/** Question count of each mondai on the real N5 paper. */
const N5_COUNTS: Record<MockMondaiKind, number> = {
  kanjiReading: 7,
  orthography: 5,
  contextualVocab: 6,
  paraphrase: 3,
  grammarForm: 9,
  sentenceComposition: 4,
  textGrammar: 4,
  shortReading: 2,
  midReading: 2,
  infoRetrieval: 1,
  taskListening: 7,
  pointListening: 6,
  utteranceListening: 5,
  quickResponse: 6
};

const SPOKEN_ONLY: MockMondaiKind[] = ['utteranceListening', 'quickResponse'];

describe.each(MOCK_TESTS.n5)('n5 mock test data: $id', (n5MockTest) => {
  const mondai = n5MockTest.sections.flatMap((section) => section.mondai);

  it('has the real N5 question counts', () => {
    for (const item of mondai) {
      expect(item.questions.length, item.id).toBe(N5_COUNTS[item.kind]);
    }

    expect(new Set(mondai.map((item) => item.kind)).size).toBe(Object.keys(N5_COUNTS).length);
  });

  it('gives every question (and listening example) valid choices and a right answer', () => {
    for (const item of mondai) {
      for (const question of [...item.questions, ...(item.example ? [item.example] : [])]) {
        const choices = SPOKEN_ONLY.includes(item.kind) ? question.spokenChoices : question.choices;
        const count = SPOKEN_ONLY.includes(item.kind) ? 3 : 4;

        expect(choices?.length, question.id).toBe(count);
        expect(new Set(choices).size, question.id).toBe(count);
        expect(question.answer, question.id).toBeGreaterThanOrEqual(0);
        expect(question.answer, question.id).toBeLessThan(count);
      }
    }
  });

  it('has unique question ids', () => {
    const ids = mockQuestionsOf(n5MockTest).map((entry) => entry.question.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('draws one picture per printed choice, and every 発話表現 scene', () => {
    for (const item of mondai) {
      for (const question of [...item.questions, ...(item.example ? [item.example] : [])]) {
        if (question.choicePictures) {
          expect(question.choicePictures.length, question.id).toBe(question.choices?.length);
        }

        if (item.kind === 'utteranceListening') {
          expect(question.situationPicture, question.id).toBeDefined();
        }
      }
    }
  });

  it('gives each listening mondai an example (れい), like the real tape', () => {
    for (const item of mondai.filter((entry) => entry.speakers)) {
      expect(item.example, item.id).toBeDefined();
      expect(item.instructionTranslation, item.id).toBeDefined();
    }
  });

  it('gives listening questions a script and a known speaker', () => {
    for (const item of mondai.filter((entry) => entry.speakers)) {
      const speakerIds = new Set(item.speakers?.map((speaker) => speaker.id));

      for (const question of [...item.questions, ...(item.example ? [item.example] : [])]) {
        expect(question.script?.length, question.id).toBeGreaterThan(0);

        for (const line of question.script ?? []) {
          expect(!line.speakerId || speakerIds.has(line.speakerId), question.id).toBe(true);
        }
      }
    }
  });

  it('writes well-formed ruby markup', () => {
    for (const { question } of mockQuestionsOf(n5MockTest)) {
      const texts = [
        question.prompt ?? '',
        ...(question.choices ?? []),
        ...(question.spokenChoices ?? []),
        ...(question.script ?? []).map((line) => line.ja)
      ];

      for (const text of texts) {
        expect(() => parseRubyText(text.replace(/\[\[|\]\]/g, '')), question.id).not.toThrow();
      }
    }
  });
});

describe('scoreMockTest', () => {
  const n5MockTest = MOCK_TESTS.n5[0];
  const questions = mockQuestionsOf(n5MockTest);
  const allRight = Object.fromEntries(
    questions.map((entry) => [entry.question.id, entry.question.answer])
  );

  it('gives full marks for every right answer', () => {
    const score = scoreMockTest(n5MockTest, allRight);

    expect(score.total).toBe(180);
    expect(score.passed).toBe(true);
  });

  it('fails a test with no answers', () => {
    const score = scoreMockTest(n5MockTest, {});

    expect(score.total).toBe(0);
    expect(score.passed).toBe(false);
  });

  it('fails when listening is under its minimum even with a passing total', () => {
    const languageOnly = Object.fromEntries(
      questions
        .filter((entry) => entry.score === 'languageReading')
        .map((entry) => [entry.question.id, entry.question.answer])
    );
    const score = scoreMockTest(n5MockTest, languageOnly);

    expect(score.total).toBe(120);
    expect(score.passed).toBe(false);
  });
});

describe('mock test registry', () => {
  it('repeats no prompt or listening line between two tests', () => {
    const seen = new Map<string, string>();

    for (const test of MOCK_LEVELS.flatMap((level) => MOCK_TESTS[level])) {
      const texts = mockQuestionsOf(test).flatMap(({ question }) => [
        // `（１）` is only the number of a blank, not a question of its own.
        ...(question.prompt && !/^（[１-９]）$/.test(question.prompt) ? [question.prompt] : []),
        ...(question.script ?? []).map((line) => line.ja)
      ]);

      // Short replies (はい。, わかりました。) may come back.
      for (const text of new Set(texts.filter((entry) => entry.length > 12))) {
        expect(seen.get(text), `${test.id}: ${text}`).toBeUndefined();
        seen.set(text, test.id);
      }
    }
  });

  it('lists the same test ids as the tests themselves', () => {
    for (const level of MOCK_LEVELS) {
      expect(MOCK_TESTS[level].map((test) => test.id)).toEqual(MOCK_TEST_IDS[level]);
    }
  });
});
