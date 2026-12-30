'use client';

import { Box } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { visuallyHidden } from '@/theme/visually-hidden.ts';

type QuizStatusText = {
  text: string;
  /** Read with the Japanese voice. */
  japanese?: boolean;
};

type QuizStatusProps = {
  /** The counter of the question on screen ("Câu 3 / 10"). */
  progress: string;
  prompt: QuizStatusText;
  solved: boolean;
  /** The last wrong choice picked on this question. */
  wrong?: QuizStatusText;
  /** The quiz has just started: its first question is on the page, there is nothing to say yet. */
  first: boolean;
};

/**
 * Says to a screen reader what a quiz shows by color and by moving on alone: right, wrong, then the
 * next question. Keep it on the page for the whole quiz, or its changes are not read.
 */
export function QuizStatus({ progress, prompt, solved, wrong, first }: QuizStatusProps) {
  const { t } = useTranslation();

  return (
    <Box component="span" role="status" sx={visuallyHidden}>
      {solved && t('course.correct')}
      {!solved && wrong && (
        <>
          <span lang={wrong.japanese ? 'ja' : undefined}>{wrong.text}</span>:{' '}
          {t('course.incorrect')}
        </>
      )}
      {!solved && !wrong && !first && (
        <>
          {progress}: <span lang={prompt.japanese ? 'ja' : undefined}>{prompt.text}</span>
        </>
      )}
    </Box>
  );
}
