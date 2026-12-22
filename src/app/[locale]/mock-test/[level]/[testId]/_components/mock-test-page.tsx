'use client';

import { useEffect, useState } from 'react';
import { Stack } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import type { MockTest } from '@/types/mock-test.ts';
import type { MockAnswers, MockScoreRule } from '@/constants/mock-tests/score.ts';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { MockResult } from './mock-result.tsx';
import { MockSectionView } from './mock-section.tsx';

type Phase = { kind: 'section'; index: number; deadline: number } | { kind: 'result' };

type MockTestPageProps = {
  test: MockTest;
  rule: MockScoreRule;
};

function startSection(test: MockTest, index: number): Phase {
  return { kind: 'section', index, deadline: Date.now() + test.sections[index].minutes * 60_000 };
}

/**
 * A mock test: it starts at once (the hub page describes the test), the timed papers one after
 * another, then the result and review.
 */
export function MockTestPage({ test, rule }: MockTestPageProps) {
  const { t, locale } = useTranslation();
  const [phase, setPhase] = useState<Phase>(() => startSection(test, 0));
  const [answers, setAnswers] = useState<MockAnswers>({});
  const inTest = phase.kind === 'section';

  // Leaving the page mid-test would lose the answers: let the browser ask first.
  useEffect(() => {
    if (!inTest) {
      return undefined;
    }

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener('beforeunload', warn);

    return () => window.removeEventListener('beforeunload', warn);
  }, [inTest]);

  const goTo = (next: Phase) => {
    setPhase(next);
    window.scrollTo(0, 0);
  };

  return (
    <PageContainer>
      {/* No study menu (ChatGPT, Translate, save) on the paper, like a real test. */}
      <Stack spacing={3} data-no-study-menu>
        <PageBreadcrumb
          items={[{ label: t('mockTest.hubTitle'), to: MOCK_TEST_PATH }]}
          title={test.title[locale]}
        />

        {phase.kind === 'section' && (
          <MockSectionView
            key={phase.index}
            section={test.sections[phase.index]}
            number={phase.index + 1}
            count={test.sections.length}
            deadline={phase.deadline}
            answers={answers}
            onAnswer={(questionId, choice) =>
              setAnswers((previous) => ({ ...previous, [questionId]: choice }))
            }
            onSubmit={() =>
              goTo(
                phase.index + 1 < test.sections.length
                  ? startSection(test, phase.index + 1)
                  : { kind: 'result' }
              )
            }
          />
        )}

        {phase.kind === 'result' && (
          <MockResult
            test={test}
            rule={rule}
            answers={answers}
            onRetake={() => {
              setAnswers({});
              goTo(startSection(test, 0));
            }}
          />
        )}
      </Stack>
    </PageContainer>
  );
}
