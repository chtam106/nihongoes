import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import {
  getMockTest,
  isMockLevel,
  mockScoreRuleOf,
  mockTestPath
} from '@/constants/mock-tests/index.ts';
import type { MockLevel } from '@/constants/mock-tests/paths.ts';
import { mockTestParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { MockTestPage } from './_components/mock-test-page.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return mockTestParams();
}

export const generateMetadata = createMetadata((p) => mockTestPath(p.level as MockLevel, p.testId));

export default async function Page({ params }: PageProps<{ level: string; testId: string }>) {
  const { level, testId, locale } = await pageParams(params);
  const test = isMockLevel(level) ? getMockTest(level, testId, locale) : undefined;

  if (!isMockLevel(level) || !test) {
    notFound();
  }

  return (
    <ClientOnly>
      <MockTestPage test={test} path={mockTestPath(level, testId)} rule={mockScoreRuleOf(level)} />
    </ClientOnly>
  );
}
