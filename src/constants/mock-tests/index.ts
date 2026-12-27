import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { MockTest } from '@/types/mock-test.ts';
import { n4MockTest1 } from './n4/test-1.ts';
import { n4MockTest2 } from './n4/test-2.ts';
import { n5MockTest1 } from './n5/test-1.ts';
import { n5MockTest2 } from './n5/test-2.ts';
import { n5MockTest3 } from './n5/test-3.ts';
import type { MockLevel } from './paths.ts';

export * from './paths.ts';
export * from './score.ts';

const testsByLevel: Record<MockLevel, readonly MockTest<Bilingual>[]> = {
  n5: [n5MockTest1, n5MockTest2, n5MockTest3],
  n4: [n4MockTest1, n4MockTest2],
  n3: [],
  n2: [],
  n1: []
};

/**
 * Every mock test of a level in one language, in the order of `MOCK_TEST_IDS`. Server-side: holds
 * every question.
 */
export function mockTestsIn(level: MockLevel, locale: Locale): readonly MockTest[] {
  return inLocale(testsByLevel[level], locale);
}

export function getMockTest(
  level: MockLevel,
  testId: string,
  locale: Locale
): MockTest | undefined {
  return mockTestsIn(level, locale).find((test) => test.id === testId);
}
