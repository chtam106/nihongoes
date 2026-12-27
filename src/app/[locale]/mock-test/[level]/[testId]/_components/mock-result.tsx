'use client';

import ReplayOutlined from '@mui/icons-material/ReplayOutlined';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import type { MockScoreKind, MockTest } from '@/types/mock-test.ts';
import {
  scoreMockTest,
  type MockAnswers,
  type MockScoreRule
} from '@/constants/mock-tests/score.ts';
import { QUIZ_CORRECT_COLOR } from '@/constants/quiz.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { MockMondaiView } from './mock-mondai.tsx';
import { mondaiStartNumbers } from '@/constants/mock-tests/tape.ts';

const SCORE_LABEL_KEYS: Record<MockScoreKind, string> = {
  languageReading: 'mockTest.scoreLanguageReading',
  listening: 'mockTest.scoreListening'
};

type MockResultProps = {
  test: MockTest;
  rule: MockScoreRule;
  answers: MockAnswers;
  onRetake: () => void;
};

/** After the last paper: the scores, pass or fail, then every question with its explanation. */
export function MockResult({ test, rule, answers, onRetake }: MockResultProps) {
  const { t } = useTranslation();
  const score = scoreMockTest(test, answers, rule);
  const verdictColor = score.passed ? QUIZ_CORRECT_COLOR : pink[400];

  return (
    <Stack spacing={4}>
      <Paper
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          {
            p: {
              xs: 2.5,
              md: 4
            },
            textAlign: 'center'
          }
        ]}
      >
        <Heading component="h2" scale="section">
          {t('course.resultTitle')}
        </Heading>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
          {t('mockTest.totalScore')}
        </Typography>
        <Typography
          sx={{
            fontSize: '2.5rem',
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums'
          }}
        >
          {score.total}
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {' '}
            / {score.max}
          </Box>
        </Typography>
        <Box
          sx={{
            display: 'inline-block',
            mt: 1,
            px: 2.5,
            py: 0.5,
            borderRadius: 999,
            fontWeight: 700,
            color: score.passed ? '#067a28' : pink[700],
            bgcolor: alpha(verdictColor, 0.14)
          }}
        >
          {score.passed ? t('mockTest.passed') : t('mockTest.failed')}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 2,
            mt: 3,
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))'
            },
            textAlign: 'left'
          }}
        >
          {score.parts.map((part) => (
            <Box key={part.kind} sx={[subtleSurfaceSx, { p: 2 }]}>
              <Typography sx={{ fontWeight: 600 }}>{t(SCORE_LABEL_KEYS[part.kind])}</Typography>
              <Typography
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                {part.score}
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {' '}
                  / {part.max}
                </Box>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('mockTest.correctCount', {
                  correct: part.correct,
                  total: part.total
                })}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: part.passed ? 'text.secondary' : pink[700],
                  fontWeight: part.passed ? 400 : 600
                }}
              >
                {part.passed
                  ? t('mockTest.minimumScore', { minimum: part.minimum })
                  : `${t('mockTest.belowMinimum')} (${part.minimum})`}
              </Typography>
            </Box>
          ))}
        </Box>

        <HintText
          sx={{
            mt: 2,
            textAlign: 'left'
          }}
        >
          {t('mockTest.scoreNote')}
        </HintText>

        <Button
          variant="outlined"
          size="large"
          startIcon={<ReplayOutlined />}
          onClick={onRetake}
          sx={{
            mt: 3,
            minWidth: 240
          }}
        >
          {t('mockTest.retakeTest')}
        </Button>
      </Paper>

      <Heading component="h2" scale="section">
        {t('mockTest.reviewHeading')}
      </Heading>
      {test.sections.map((section) => {
        const starts = mondaiStartNumbers(section);

        return (
          <Stack key={section.id} spacing={3}>
            <Box>
              <Heading component="h3" scale="subsection" lang="ja">
                {section.titleJa}
              </Heading>
              <Typography variant="body1" color="text.secondary">
                {section.title}
              </Typography>
            </Box>
            {section.mondai.map((mondai, index) => (
              <MockMondaiView
                key={mondai.id}
                mondai={mondai}
                startNumber={starts[index]}
                mode="review"
                answers={answers}
              />
            ))}
          </Stack>
        );
      })}
    </Stack>
  );
}
