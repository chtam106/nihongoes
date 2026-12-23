/**
 * Light, client-safe facts about the mock tests (thi thử): their paths and which tests each level
 * has. The tests themselves are in `index.ts` (heavy: every question), kept out of the nav drawer.
 */
export const MOCK_TEST_PATH = '/mock-test';

export const MOCK_LEVELS = ['n5', 'n4', 'n3', 'n2', 'n1'] as const;

export type MockLevel = (typeof MOCK_LEVELS)[number];

/** Test ids of each level, in order (`index.test.ts` checks they match the tests). */
export const MOCK_TEST_IDS: Record<MockLevel, readonly string[]> = {
  n5: ['test-1', 'test-2', 'test-3'],
  n4: ['test-1', 'test-2'],
  n3: [],
  n2: [],
  n1: []
};

/** Levels that have at least one test, in the order N5 to N1. */
export const MOCK_LEVELS_WITH_TESTS: readonly MockLevel[] = MOCK_LEVELS.filter(
  (level) => MOCK_TEST_IDS[level].length > 0
);

export function isMockLevel(value: string): value is MockLevel {
  return (MOCK_LEVELS as readonly string[]).includes(value);
}

/** `JLPT N5` */
export function mockLevelName(level: MockLevel): string {
  return `JLPT ${level.toUpperCase()}`;
}

/** Anchor of a level's group on the `/mock-test` page (there is no page per level). */
export function mockLevelAnchor(level: MockLevel): string {
  return `jlpt-${level}`;
}

export function mockTestPath(level: MockLevel, testId: string): string {
  return `${MOCK_TEST_PATH}/${level}/${testId}`;
}

/** Every test page, for the sitemap. */
export const MOCK_TEST_SITEMAP_PATHS: readonly string[] = MOCK_LEVELS_WITH_TESTS.flatMap((level) =>
  MOCK_TEST_IDS[level].map((id) => mockTestPath(level, id))
);
