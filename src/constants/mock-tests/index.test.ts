import { describe, expect, it } from 'vitest';
import {
  MOCK_LEVELS,
  MOCK_TEST_IDS,
  mockTestsIn,
  mockQuestionsOf,
  scoreMockTest
} from './index.ts';

import { parseRubyText } from '@/utils/ruby-text.ts';
import type { MockMondaiKind } from '@/types/mock-test.ts';

/** Question count of each mondai on the real N5 paper. */
const N5_COUNTS: Partial<Record<MockMondaiKind, number>> = {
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

/** Question count of each mondai on the N4 paper (since December 2020). */
const N4_COUNTS: Partial<Record<MockMondaiKind, number>> = {
  kanjiReading: 7,
  orthography: 5,
  contextualVocab: 8,
  paraphrase: 4,
  usage: 4,
  grammarForm: 13,
  sentenceComposition: 4,
  textGrammar: 4,
  shortReading: 3,
  midReading: 3,
  infoRetrieval: 2,
  taskListening: 8,
  pointListening: 7,
  utteranceListening: 5,
  quickResponse: 8
};

const CASES = [
  ...mockTestsIn('n5', 'vi').map((test) => ({
    level: 'n5',
    id: test.id,
    test,
    counts: N5_COUNTS
  })),
  ...mockTestsIn('n4', 'vi').map((test) => ({
    level: 'n4',
    id: test.id,
    test,
    counts: N4_COUNTS
  }))
];

const SPOKEN_ONLY: MockMondaiKind[] = ['utteranceListening', 'quickResponse'];

describe.each(CASES)('$level mock test data: $id', ({ test: mockTest, counts }) => {
  const mondai = mockTest.sections.flatMap((section) => section.mondai);

  it('has the real question counts of its level', () => {
    for (const item of mondai) {
      expect(item.questions.length, item.id).toBe(counts[item.kind]);
    }

    expect(new Set(mondai.map((item) => item.kind)).size).toBe(Object.keys(counts).length);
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
    const ids = mockQuestionsOf(mockTest).map((entry) => entry.question.id);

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
    for (const { question } of mockQuestionsOf(mockTest)) {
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
  const n5MockTest = mockTestsIn('n5', 'vi')[0];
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
  it('copies no whole question from another test', () => {
    const seen = new Set<string>();

    for (const test of MOCK_LEVELS.flatMap((level) => mockTestsIn(level, 'vi'))) {
      const questions = mockQuestionsOf(test).map(({ question }) => ({
        id: question.id,
        texts: [
          // `（１）` is only the number of a blank, not a question of its own.
          ...(question.prompt && !/^（[１-９]）$/.test(question.prompt) ? [question.prompt] : []),
          ...(question.script ?? []).map((line) => line.ja)
        ]
      }));

      // A few repeated lines are fine, half a question or more is a copy.
      for (const { id, texts } of questions.filter((entry) => entry.texts.length > 0)) {
        const shared = texts.filter((text) => seen.has(text));

        expect(shared.length / texts.length, `${test.id} ${id}`).toBeLessThan(0.5);
      }

      questions.flatMap((entry) => entry.texts).forEach((text) => seen.add(text));
    }
  });

  it('lists the same test ids as the tests themselves', () => {
    for (const level of MOCK_LEVELS) {
      expect(mockTestsIn(level, 'vi').map((test) => test.id)).toEqual(MOCK_TEST_IDS[level]);
    }
  });
});
