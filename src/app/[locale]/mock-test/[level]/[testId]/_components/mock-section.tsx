'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography
} from '@mui/material';
import { BottomBar } from '@/components/bottom-bar';
import { DialogCloseButton } from '@/components/dialog-close-button';
import { Heading } from '@/components/heading';
import { mondaiStartNumbers } from '@/constants/mock-tests/tape.ts';
import type { MockSection } from '@/types/mock-test.ts';
import type { MockAnswers } from '@/constants/mock-tests/score.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { HintText } from '@/components/hint-text';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import { ListeningTapeControl } from './listening-player.tsx';
import { MockMondaiView } from './mock-mondai.tsx';
import { QuestionNavigator } from './question-navigator.tsx';

/** Seconds left until `deadline`, ticking every second; calls `onTimeUp` once at zero. */
function useCountdown(deadline: number, onTimeUp: () => void): number {
  const [now, setNow] = useState(() => Date.now());
  const timeUp = useEffectEvent(onTimeUp);

  useEffect(() => {
    const timer = setInterval(() => {
      const current = Date.now();

      setNow(current);

      if (current >= deadline) {
        clearInterval(timer);
        timeUp();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

function formatClock(seconds: number): string {
  const minutes = Math.floor(seconds / 60);

  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

type MockSectionViewProps = {
  section: MockSection;
  number: number;
  count: number;
  /** When the paper's time is up (ms since epoch). */
  deadline: number;
  answers: MockAnswers;
  onAnswer: (questionId: string, choice: number) => void;
  /** Hands the paper in (also called when time runs out). */
  onSubmit: () => void;
};

/** One timed paper of the mock test, answered on one scrolling page like the real booklet. */
export function MockSectionView({
  section,
  number,
  count,
  deadline,
  answers,
  onAnswer,
  onSubmit
}: MockSectionViewProps) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const secondsLeft = useCountdown(deadline, onSubmit);
  const questionIds = section.mondai.flatMap((mondai) => mondai.questions.map((q) => q.id));
  // Submit stays disabled until every question has an answer; time running out still hands it in.
  const unanswered = questionIds.filter((id) => answers[id] === undefined).length;
  const starts = mondaiStartNumbers(section);
  const lowTime = secondsLeft <= 60;
  const listening = section.score === 'listening';
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="body1" color="text.secondary">
          {t('mockTest.sectionProgress', {
            number,
            total: count
          })}
        </Typography>
        <Heading component="h2" scale="section" lang="ja">
          {section.titleJa}
        </Heading>
        {listening && <HintText sx={{ mt: 1 }}>{t('mockTest.tapeHint')}</HintText>}
      </Box>

      {section.mondai.map((mondai, index) => (
        <MockMondaiView
          key={mondai.id}
          mondai={mondai}
          startNumber={starts[index]}
          mode="answer"
          answers={answers}
          onAnswer={onAnswer}
        />
      ))}

      {/*
        Fixed to the bottom of the screen, even at the end of the page: the question circles, the
        time and the one submit button.
      */}
      <BottomBar>
        {/* The tape controls take a row of their own above the timer and the submit button. */}
        {listening && (
          <Box
            sx={{
              flexBasis: '100%',
              borderBottom: 1,
              borderColor: 'divider',
              pb: 1
            }}
          >
            <ListeningTapeControl section={section} />
          </Box>
        )}
        {/*
          From `sm` (per the user's choice): the question circles on the left (as many rows as
          needed), and the time over the submit button in one column on the right. On a phone there
          are no circles: the time and the submit button share one row.
        */}
        <QuestionNavigator section={section} answers={answers} />
        <Box
          sx={{
            order: 1,
            flexShrink: 0,
            flexBasis: {
              xs: '100%',
              sm: 'auto'
            },
            display: 'flex',
            flexDirection: {
              xs: 'row',
              sm: 'column'
            },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1
          }}
        >
          <Box
            role="timer"
            aria-label={t('mockTest.timeLeft')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              fontWeight: 600,
              fontSize: '1.25rem',
              fontVariantNumeric: 'tabular-nums',
              color: lowTime ? 'error.main' : 'text.primary'
            }}
          >
            <AccessTimeOutlined aria-hidden />
            {formatClock(secondsLeft)}
          </Box>
          <Button
            variant="contained"
            onClick={() => setConfirmOpen(true)}
            disabled={unanswered > 0}
          >
            {t('mockTest.submitSection')}
          </Button>
        </Box>
      </BottomBar>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pr: 7 }}>{t('mockTest.submitConfirmTitle')}</DialogTitle>
        <DialogCloseButton onClick={() => setConfirmOpen(false)} />
        <DialogContent>
          <Typography>{t('mockTest.submitConfirmAll')}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>{t('mockTest.submitCancel')}</Button>
          <Button
            variant="contained"
            onClick={() => {
              setConfirmOpen(false);
              onSubmit();
            }}
          >
            {t('mockTest.submitConfirm')}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
