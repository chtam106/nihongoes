'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import TimerOutlined from '@mui/icons-material/TimerOutlined';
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
import { Heading } from '@/components/heading';
import { mondaiStartNumbers } from '@/constants/mock-tests/tape.ts';
import type { MockSection } from '@/types/mock-test.ts';
import type { MockAnswers } from '@/constants/mock-tests/score.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { HintText } from '@/components/hint-text';
import { ListeningTapeControl } from './listening-player.tsx';
import { MockMondaiView } from './mock-mondai.tsx';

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
  const done = questionIds.filter((id) => answers[id] !== undefined).length;
  const unanswered = questionIds.length - done;
  const starts = mondaiStartNumbers(section);
  const lowTime = secondsLeft <= 60;
  const listening = section.score === 'listening';

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="body1" color="text.secondary">
          {t('mockTest.sectionProgress', { number, total: count })}
        </Typography>
        <Heading component="h2" scale="section" lang="ja">
          {section.titleJa}
        </Heading>
        {listening && <HintText sx={{ mt: 1 }}>{t('mockTest.tapeHint')}</HintText>}
      </Box>

      <Box
        sx={{
          position: 'sticky',
          top: { xs: 56, sm: 64 },
          zIndex: 2,
          mx: { xs: -2, sm: 0 },
          px: 2,
          py: 1,
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          columnGap: 3,
          rowGap: 1,
          bgcolor: 'background.paper',
          borderRadius: { xs: 0, sm: 2 },
          boxShadow: '0 0 2px rgba(0, 0, 0, 0.1), 0 0 8px rgba(0, 0, 0, 0.1)'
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
          <TimerOutlined aria-hidden />
          {formatClock(secondsLeft)}
        </Box>
        <Typography variant="body1" color="text.secondary">
          {t('mockTest.answered', { done, total: questionIds.length })}
        </Typography>
        <Button variant="contained" onClick={() => setConfirmOpen(true)} sx={{ ml: 'auto' }}>
          {t('mockTest.submitSection')}
        </Button>
        {/* The tape controls take a row of their own under the timer and the submit button. */}
        {listening && (
          <Box sx={{ flexBasis: '100%', borderTop: 1, borderColor: 'divider', pt: 1 }}>
            <ListeningTapeControl section={section} />
          </Box>
        )}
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

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button variant="contained" size="large" onClick={() => setConfirmOpen(true)}>
          {t('mockTest.submitSection')}
        </Button>
      </Box>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{t('mockTest.submitConfirmTitle')}</DialogTitle>
        <DialogContent>
          <Typography>
            {unanswered > 0
              ? t('mockTest.submitConfirmUnanswered', { count: unanswered })
              : t('mockTest.submitConfirmAll')}
          </Typography>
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
