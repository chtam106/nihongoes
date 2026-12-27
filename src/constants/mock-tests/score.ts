import type { MockQuestion, MockScoreKind, MockTest } from '@/types/mock-test.ts';
import type { MockLevel } from './paths.ts';

/** Scoring of the mock tests: light (no test data), so client views can import it. */
export type MockScoreRule = {
  /** Scaled maximum of each score, in the order the result lists them. */
  max: Record<MockScoreKind, number>;
  /** The least a score may be (足切り): below it the test is failed whatever the total. */
  minimum: Record<MockScoreKind, number>;
  /** The least total to pass. */
  passTotal: number;
};

/** N5: vocabulary, grammar and reading share one score of 120, listening 60; pass at 80 of 180. */
export const N5_SCORE_RULE: MockScoreRule = {
  max: {
    languageReading: 120,
    listening: 60
  },
  minimum: {
    languageReading: 38,
    listening: 19
  },
  passTotal: 80
};

/** N4: the same two scores and minimums as N5, pass at 90 of 180. */
export const N4_SCORE_RULE: MockScoreRule = {
  ...N5_SCORE_RULE,
  passTotal: 90
};

/** The scoring of each level that has tests. */
export const MOCK_SCORE_RULES: Partial<Record<MockLevel, MockScoreRule>> = {
  n5: N5_SCORE_RULE,
  n4: N4_SCORE_RULE
};

export function mockScoreRuleOf(level: MockLevel): MockScoreRule {
  return MOCK_SCORE_RULES[level] ?? N5_SCORE_RULE;
}

export const MOCK_SCORE_KINDS: readonly MockScoreKind[] = ['languageReading', 'listening'];

export type MockScorePart = {
  kind: MockScoreKind;
  correct: number;
  total: number;
  score: number;
  max: number;
  minimum: number;
  passed: boolean;
};

export type MockTestScore = {
  parts: MockScorePart[];
  total: number;
  max: number;
  passed: boolean;
};

/** Answers picked, by question id (index of the choice). */
export type MockAnswers = Readonly<Record<string, number>>;

/** Every question of a test with the score it counts toward. */
export function mockQuestionsOf(
  test: MockTest
): { question: MockQuestion; score: MockScoreKind }[] {
  return test.sections.flatMap((section) =>
    section.mondai.flatMap((mondai) =>
      mondai.questions.map((question) => ({
        question,
        score: section.score
      }))
    )
  );
}

/**
 * Scores a test. The real JLPT scales scores by item difficulty; here each score is the share of
 * right answers times its maximum, rounded, which is close enough for practice.
 */
export function scoreMockTest(
  test: MockTest,
  answers: MockAnswers,
  rule: MockScoreRule = N5_SCORE_RULE
): MockTestScore {
  const questions = mockQuestionsOf(test);
  const parts = MOCK_SCORE_KINDS.map((kind) => {
    const own = questions.filter((entry) => entry.score === kind);
    const correct = own.filter(
      (entry) => answers[entry.question.id] === entry.question.answer
    ).length;
    const max = rule.max[kind];
    const score = own.length > 0 ? Math.round((correct / own.length) * max) : 0;

    return {
      kind,
      correct,
      total: own.length,
      score,
      max,
      minimum: rule.minimum[kind],
      passed: score >= rule.minimum[kind]
    };
  });
  const total = parts.reduce((sum, part) => sum + part.score, 0);

  return {
    parts,
    total,
    max: parts.reduce((sum, part) => sum + part.max, 0),
    passed: total >= rule.passTotal && parts.every((part) => part.passed)
  };
}
