'use client';

import { useEffect, useState } from 'react';
import { Stack } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import type { MockTest } from '@/types/mock-test.ts';
import {
  scoreMockTest,
  type MockAnswers,
  type MockScoreRule
} from '@/constants/mock-tests/score.ts';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { saveMockResult } from '@/features/mock-test/last-results.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { usePreloadListening } from './listening-player.tsx';
import { MockResult } from './mock-result.tsx';
import { MockSectionView } from './mock-section.tsx';

type Phase = { kind: 'section'; index: number; deadline: number } | { kind: 'result' };

type MockTestPageProps = {
  test: MockTest;
  /** Path of the test, the key its last result is kept under. */
  path: string;
  rule: MockScoreRule;
};

function startSection(test: MockTest, index: number): Phase {
  return {
    kind: 'section',
    index,
    deadline: Date.now() + test.sections[index].minutes * 60_000
  };
}

/**
 * A mock test: it starts at once (the hub page describes the test), the timed papers one after
 * another, then the result and review.
 */
export function MockTestPage({ test, path, rule }: MockTestPageProps) {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<Phase>(() => startSection(test, 0));
  const [answers, setAnswers] = useState<MockAnswers>({});
  const inTest = phase.kind === 'section';

  usePreloadListening(test);

  // Leaving the page mid-test would lose the answers: let the browser ask first.
  useEffect(() => {
    if (!inTest) {
      return undefined;
    }

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener('beforeunload', warn);

    return () => window.removeEventListener('beforeunload', warn);
  }, [inTest]);

  // The hub shows the last finished attempt. Answers no longer change once the test is over.
  useEffect(() => {
    if (!inTest) {
      saveMockResult(path, scoreMockTest(test, answers, rule));
    }
  }, [inTest, path, test, answers, rule]);

  const goTo = (next: Phase) => {
    setPhase(next);
    window.scrollTo(0, 0);
  };

  return (
    <PageContainer>
      {/* No study menu (ChatGPT, Translate, save) on the paper, like a real test. */}
      <Stack spacing={3} data-no-study-menu>
        <PageBreadcrumb
          items={[
            {
              label: t('mockTest.hubTitle'),
              to: MOCK_TEST_PATH
            }
          ]}
          title={test.title}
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
              setAnswers((previous) => ({
                ...previous,
                [questionId]: choice
              }))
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
