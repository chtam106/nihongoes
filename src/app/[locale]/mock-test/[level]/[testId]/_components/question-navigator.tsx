'use client';

import { Box, ButtonBase, Typography } from '@mui/material';
import { mondaiStartNumbers } from '@/constants/mock-tests/tape.ts';
import type { MockAnswers } from '@/constants/mock-tests/score.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import type { MockSection } from '@/types/mock-test.ts';

/** The element id of a question on the paper, which a navigator circle scrolls to. */
export function mockQuestionAnchor(questionId: string): string {
  return `mock-question-${questionId}`;
}

/** `もんだい１`, with a full-width number like the paper. */
function mondaiLabel(number: number): string {
  return `もんだい${String(number).replace(/\d/g, (digit) => String.fromCharCode(0xff10 + Number(digit)))}`;
}

type QuestionNavigatorProps = {
  section: MockSection;
  answers: MockAnswers;
};

/**
 * Every question of the paper as a numbered circle, filled once it has an answer; a click scrolls
 * to that question (per the user's choice). Evenly spaced; grouped by mondai with a label only
 * where the numbers start again in each one (listening). One row that scrolls sideways, so the bottom bar stays short.
 */
export function QuestionNavigator({ section, answers }: QuestionNavigatorProps) {
  const { t } = useTranslation();
  const starts = mondaiStartNumbers(section);
  const restarts = section.score === 'listening';

  const goTo = (questionId: string) => {
    const target = document.getElementById(mockQuestionAnchor(questionId));

    target?.scrollIntoView({ block: 'start' });
    target?.querySelector<HTMLElement>('[role="radio"], button')?.focus({ preventScroll: true });
  };

  return (
    <Box
      component="nav"
      aria-label={t('mockTest.questionList')}
      sx={{
        flexBasis: '100%',
        display: 'flex',
        alignItems: 'center',
        // Even spacing between every circle; only listening, whose numbers start again in each
        // mondai, sets its groups apart (behind their もんだいN label).
        columnGap: restarts ? 2 : 0.5,
        overflowX: 'auto',
        py: 0.5
      }}
    >
      {section.mondai.map((mondai, mondaiIndex) => (
        <Box
          key={mondai.id}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}
        >
          {restarts && (
            <Typography
              component="span"
              lang="ja"
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 600, mr: 0.5, whiteSpace: 'nowrap' }}
            >
              {mondaiLabel(mondaiIndex + 1)}
            </Typography>
          )}
          {mondai.questions.map((question, index) => {
            const number = starts[mondaiIndex] + index;
            const answered = answers[question.id] !== undefined;

            return (
              <ButtonBase
                key={question.id}
                onClick={() => goTo(question.id)}
                aria-label={t(answered ? 'mockTest.goToAnswered' : 'mockTest.goToQuestion', {
                  number
                })}
                sx={(theme) => ({
                  width: 32,
                  height: 32,
                  flexShrink: 0,
                  borderRadius: '50%',
                  border: 1,
                  borderColor: answered ? 'primary.main' : 'divider',
                  bgcolor: answered ? 'primary.main' : 'transparent',
                  color: answered ? 'primary.contrastText' : 'text.primary',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  fontVariantNumeric: 'tabular-nums',
                  '&.Mui-focusVisible': focusVisibleSx(theme),
                  '@media (hover: hover)': {
                    '&:hover': { borderColor: 'primary.main' }
                  }
                })}
              >
                {number}
              </ButtonBase>
            );
          })}
        </Box>
      ))}
    </Box>
  );
}
