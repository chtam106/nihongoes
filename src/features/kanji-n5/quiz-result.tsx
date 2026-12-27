'use client';

import { useState } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { ResultRetryButtons } from '@/features/course/result-actions';
import { useTranslation } from '@/i18n/use-translation.ts';
import { scrollToHashTarget } from '@/utils/scroll-to-hash.ts';

/** Scrolls to a question and puts the keyboard focus on its first choice. */
function goToQuestion(id: string) {
  scrollToHashTarget(`#${id}`);
  // A question just started over is mounted anew: wait for it.
  requestAnimationFrame(() => {
    document
      .getElementById(id)
      ?.querySelector<HTMLElement>('[role="button"]')
      ?.focus({ preventScroll: true });
  });
}

/** Which questions of a quiz are solved, and how often each was started over. */
export function useQuizRound(ids: readonly string[]) {
  /** The questions that count now: all of them, or only the ones missed last time. */
  const [asked, setAsked] = useState(ids);
  const [firstTries, setFirstTries] = useState<Readonly<Record<string, boolean>>>({});
  const [rounds, setRounds] = useState<Readonly<Record<string, number>>>({});
  const missed = asked.filter((id) => firstTries[id] === false);
  const remaining = asked.filter((id) => !(id in firstTries));

  const restart = (restarted: readonly string[]) => {
    setAsked(restarted);
    setFirstTries(
      Object.fromEntries(Object.entries(firstTries).filter(([id]) => !restarted.includes(id)))
    );
    setRounds({
      ...rounds,
      ...Object.fromEntries(restarted.map((id) => [id, (rounds[id] ?? 0) + 1]))
    });
    goToQuestion(restarted[0]);
  };

  return {
    /** Spread on the question; its key empties it when it is started over. */
    question: (id: string) => ({
      id,
      onSolved: (firstTry: boolean) =>
        setFirstTries((previous) => ({
          ...previous,
          [id]: firstTry
        }))
    }),
    questionKey: (id: string) => `${id}-${rounds[id] ?? 0}`,
    result: {
      total: asked.length,
      correct: asked.filter((id) => firstTries[id]).length,
      remaining: remaining.length,
      started: Object.keys(firstTries).length > 0,
      onNext: () => goToQuestion(remaining[0]),
      onRetry: () => restart(ids),
      onRetryMisses: () => restart(missed),
      hasMisses: missed.length > 0
    }
  };
}

type QuizResultProps = ReturnType<typeof useQuizRound>['result'];

/** Under the last question: what is left to do, then the first-try score and the retry buttons. */
export function QuizResult({
  total,
  correct,
  remaining,
  started,
  onNext,
  onRetry,
  onRetryMisses,
  hasMisses
}: QuizResultProps) {
  const { t } = useTranslation();
  const finished = remaining === 0;

  return (
    <Box
      sx={{
        mt: 4,
        textAlign: 'center'
      }}
    >
      <Box role="status">
        {finished && (
          <Typography
            sx={{
              fontSize: '1.125rem',
              fontWeight: 600,
              mb: 2
            }}
          >
            {t('kanjiN5.quizScore', {
              correct,
              total
            })}
          </Typography>
        )}
      </Box>
      {started && !finished && (
        <Typography>
          {t('kanjiN5.quizRemaining', { count: remaining })}{' '}
          <Link
            component="button"
            type="button"
            onClick={onNext}
            sx={{
              font: 'inherit',
              verticalAlign: 'baseline'
            }}
          >
            {t('kanjiN5.quizNext')}
          </Link>
        </Typography>
      )}
      {finished && (
        <ResultRetryButtons onRetry={onRetry} onRetryMisses={onRetryMisses} hasMisses={hasMisses} />
      )}
    </Box>
  );
}
