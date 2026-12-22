'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import TimerOutlined from '@mui/icons-material/TimerOutlined';
import {
  Box,
  Button,
  Dialog,
  GlobalStyles,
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

/** The left edge of the content from `md`, where the menu drawer stays open (`AppLayout`). */
const DRAWER_WIDTH = 320;

/** Follows an element's height (the bottom bar wraps to two rows on a phone). */
function useElementHeight() {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!element) {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.ceil(entry.borderBoxSize[0]?.blockSize ?? entry.contentRect.height));
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return [setElement, height] as const;
}

type BottomBarSpaceProps = {
  height: number;
};

/** Room under the footer as tall as the fixed bar, so the end of the page is not hidden by it. */
function BottomBarSpace({ height }: BottomBarSpaceProps) {
  return <GlobalStyles styles={{ main: { paddingBottom: height } }} />;
}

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
  const [barRef, barHeight] = useElementHeight();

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
        Fixed to the bottom of the screen, even at the end of the page: the time, the count and the
        one submit button. The page's own bottom padding (BottomBarSpace) keeps the footer above it.
      */}
      <Box
        ref={barRef}
        data-bottom-bar
        sx={{
          position: 'fixed',
          bottom: 0,
          left: { xs: 0, md: DRAWER_WIDTH },
          right: 0,
          zIndex: 'appBar',
          bgcolor: 'background.paper',
          boxShadow: '0 -1px 2px rgba(0, 0, 0, 0.08), 0 -4px 12px rgba(0, 0, 0, 0.08)',
          pb: 'env(safe-area-inset-bottom)'
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            px: { xs: 2, sm: 4, md: 6 },
            py: 1,
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            columnGap: 3,
            rowGap: 1
          }}
        >
          {/* The tape controls take a row of their own above the timer and the submit button. */}
          {listening && (
            <Box sx={{ flexBasis: '100%', borderBottom: 1, borderColor: 'divider', pb: 1 }}>
              <ListeningTapeControl section={section} />
            </Box>
          )}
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
        </Box>
      </Box>
      <BottomBarSpace height={barHeight} />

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
