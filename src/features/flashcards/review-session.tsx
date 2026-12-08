'use client';

import { useEffect, useState } from 'react';
import EventAvailableOutlined from '@mui/icons-material/EventAvailableOutlined';
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined';
import UndoOutlined from '@mui/icons-material/UndoOutlined';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { DeckProgress } from '@/components/deck-progress';
import { IconBadge } from '@/components/icon-badge';
import { FlashcardStage, isOwnKeyTarget, type VocabFlashcard } from '@/components/vocab-flashcards';
import {
  cardIdsDueOn,
  dayNumber,
  nextInterval,
  nextReview,
  REVIEW_GRADES,
  type ReviewCard,
  type ReviewGrade
} from '@/constants/flashcards/srs.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import type { Locale } from '@/types/i18n.ts';
import type { FlashcardFront } from '@/types/course.ts';

const GRADE_LABEL_KEYS: Record<ReviewGrade, string> = {
  again: 'flashcards.reviewAgain',
  good: 'flashcards.reviewGood'
};

const GRADE_COLORS: Record<ReviewGrade, 'error' | 'success'> = {
  again: 'error',
  good: 'success'
};

type ReviewSessionProps = {
  /** Due cards in review order. Read once when the session starts. */
  cards: VocabFlashcard[];
  locale: Locale;
  front: FlashcardFront;
  /** Set to show the swap-sides button in the card corner. */
  onFrontChange?: (front: FlashcardFront) => void;
  /** Cards this session's page covers, for the "next review" line. Defaults to every card. */
  include?: (cardId: string) => boolean;
  /** Set to offer, once nothing is left today, to review tomorrow's cards now. */
  onReviewTomorrow?: (cardIds: string[]) => void;
};

const includeEvery = () => true;

/** One step of the session, kept so it can be undone. */
type HistoryEntry = {
  cardId: string;
  /** The card's schedule before this step. */
  before: ReviewCard | undefined;
  action: ReviewGrade;
};

type SessionState = {
  index: number;
  history: HistoryEntry[];
  flipped: boolean;
};

/** The white card both end screens sit in. */
const END_CARD_SX = {
  borderRadius: 4,
  px: 3,
  py: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 1.5,
  textAlign: 'center'
} as const;

function countOf(history: HistoryEntry[], action: ReviewGrade) {
  return history.filter((entry) => entry.action === action).length;
}

export function ReviewSession({
  cards,
  locale,
  front,
  onFrontChange,
  include = includeEvery,
  onReviewTomorrow
}: ReviewSessionProps) {
  const { t } = useTranslation();
  const { store, grade, restore } = useFlashcardReviews();
  const [queue] = useState(cards);
  const [session, setSession] = useState<SessionState>({ index: 0, history: [], flipped: false });
  const card = queue[session.index];
  const finished = !card;

  const formatInterval = (days: number) => {
    if (days <= 1) {
      return t('flashcards.reviewIntervalTomorrow');
    }

    if (days < 30) {
      return t('flashcards.reviewIntervalDays', { count: days });
    }

    if (days < 365) {
      return t('flashcards.reviewIntervalMonths', { count: Math.round(days / 3) / 10 });
    }

    return t('flashcards.reviewIntervalYears', { count: Math.round(days / 36.5) / 10 });
  };

  const act = (action: ReviewGrade) => {
    if (!card) {
      return;
    }

    const before = store.cards[card.id];
    grade(card.id, action);

    setSession((previous) => ({
      index: previous.index + 1,
      history: [...previous.history, { cardId: card.id, before, action }],
      flipped: false
    }));
  };

  const undo = () => {
    const last = session.history.at(-1);

    if (!last) {
      return;
    }

    restore(last.cardId, last.before);
    setSession((previous) => ({
      index: previous.index - 1,
      history: previous.history.slice(0, -1),
      flipped: false
    }));
  };

  // Space flips, 1-2 grade, Z undoes.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey) {
        return;
      }

      if (isOwnKeyTarget(event.target, event.key)) {
        return;
      }

      const key = event.key.toLowerCase();

      // The summary has no undo: the round is over.
      if (key === 'z' && !event.shiftKey && !finished) {
        event.preventDefault();
        undo();
        return;
      }

      if (finished || event.ctrlKey || event.metaKey) {
        return;
      }

      const position = REVIEW_GRADES.findIndex((_, index) => key === String(index + 1));

      if (position >= 0) {
        event.preventDefault();
        act(REVIEW_GRADES[position]);
      } else if (key === ' ') {
        event.preventDefault();
        setSession((previous) => ({ ...previous, flipped: !previous.flipped }));
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const undoButton = session.history.length > 0 && (
    <Button
      onClick={undo}
      startIcon={<UndoOutlined />}
      aria-keyshortcuts="Z"
      sx={{ alignSelf: 'center', textTransform: 'none', color: 'text.secondary' }}
    >
      {t('flashcards.reviewUndo')}
    </Button>
  );

  if (finished) {
    const reviewed = session.history.length;
    const today = dayNumber();
    const upcoming = nextReview(store, today, include);
    const tomorrowIds = cardIdsDueOn(store, today + 1).filter(include);

    const nextLine = upcoming && (
      <Typography variant="body1" color="text.secondary">
        {upcoming.day === today + 1
          ? t('flashcards.reviewNextTomorrow', { count: upcoming.count })
          : t('flashcards.reviewNextIn', {
              days: upcoming.day - today,
              count: upcoming.count
            })}
      </Typography>
    );

    const reviewTomorrowButton = onReviewTomorrow && tomorrowIds.length > 0 && (
      <Button
        variant="contained"
        onClick={() => onReviewTomorrow(tomorrowIds)}
        sx={{ textTransform: 'none' }}
      >
        {t('flashcards.reviewTomorrowNow', { count: tomorrowIds.length })}
      </Button>
    );

    if (reviewed === 0) {
      return (
        <Paper elevation={0} sx={[elevatedSurfaceSx, END_CARD_SX]}>
          <IconBadge>
            <EventAvailableOutlined />
          </IconBadge>
          <Typography variant="h6" component="p" sx={{ fontWeight: 600 }}>
            {t('flashcards.reviewNothing')}
          </Typography>
          {nextLine}
          {reviewTomorrowButton}
        </Paper>
      );
    }

    return (
      <Paper elevation={0} sx={[elevatedSurfaceSx, END_CARD_SX]}>
        <IconBadge>
          <TaskAltOutlined />
        </IconBadge>
        <Box
          sx={{
            width: '100%',
            maxWidth: 360,
            my: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 1.5
          }}
        >
          {(['good', 'again'] as const).map((value) => (
            <Box
              key={value}
              sx={(theme) => ({
                borderRadius: 3,
                py: 2,
                px: 1,
                bgcolor: alpha(theme.palette[GRADE_COLORS[value]].main, 0.08)
              })}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  fontVariantNumeric: 'tabular-nums',
                  color: `${GRADE_COLORS[value]}.main`
                }}
              >
                {countOf(session.history, value)}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t(GRADE_LABEL_KEYS[value])}
              </Typography>
            </Box>
          ))}
        </Box>
        {nextLine}
        {reviewTomorrowButton}
      </Paper>
    );
  }

  const buttonSx = {
    minHeight: 56,
    flexDirection: 'column',
    gap: 0.25,
    textTransform: 'none',
    lineHeight: 1.2
  } as const;

  return (
    <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
      <DeckProgress current={session.index + 1} total={queue.length} />

      <FlashcardStage
        card={card}
        position={session.history.length}
        locale={locale}
        front={front}
        flipped={session.flipped}
        onFlip={(flipped) => setSession((previous) => ({ ...previous, flipped }))}
        onSwipeLeft={() => act('again')}
        onSwipeRight={() => act('good')}
        onFrontChange={onFrontChange}
      />

      <Box
        role="group"
        aria-label={t('flashcards.reviewGradeLabel')}
        sx={{
          '&&': { mt: 4 },
          width: '100%',
          maxWidth: 420,
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 1
        }}
      >
        {/* "Got it" on top; the keys stay 1 = not yet, 2 = got it. */}
        {[...REVIEW_GRADES].reverse().map((value) => (
          <Button
            key={value}
            variant="outlined"
            color={GRADE_COLORS[value]}
            onClick={() => act(value)}
            aria-keyshortcuts={String(REVIEW_GRADES.indexOf(value) + 1)}
            sx={buttonSx}
          >
            <Box component="span" sx={{ fontWeight: 600 }}>
              {t(GRADE_LABEL_KEYS[value])}
            </Box>
            <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
              {formatInterval(nextInterval(store.cards[card.id], value))}
            </Box>
          </Button>
        ))}
      </Box>

      {undoButton}
    </Stack>
  );
}
