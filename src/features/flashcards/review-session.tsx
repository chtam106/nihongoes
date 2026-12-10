'use client';

import { useEffect, useState } from 'react';
import EventAvailableOutlined from '@mui/icons-material/EventAvailableOutlined';
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined';
import UndoOutlined from '@mui/icons-material/UndoOutlined';
import { Box, Button, Paper, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { DeckProgress } from '@/components/deck-progress';
import { FlashcardAsideSection, FlashcardStudyLayout } from '@/components/flashcard-study-layout';
import { KeyboardShortcutList } from '@/components/keyboard-shortcut-list';
import { IconBadge } from '@/components/icon-badge';
import { FlashcardStage, isOwnKeyTarget, type VocabFlashcard } from '@/components/vocab-flashcards';
import {
  missedCardIdsDueOn,
  dayNumber,
  nextReview,
  type ReviewCard,
  type ReviewGrade
} from '@/constants/flashcards/srs.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FLASHCARD_MAX_WIDTH } from '@/theme/flashcard.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import type { Locale } from '@/types/i18n.ts';
import { shuffle } from '@/utils/shuffle.ts';
import type { FlashcardFront } from '@/types/course.ts';

/** Button order, top first; key 1 picks the first, key 2 the second. */
const GRADE_KEY_ORDER: readonly ReviewGrade[] = ['good', 'again'];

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
  /** The page's default face, for the Swap sides check. */
  defaultFront?: FlashcardFront;
  /** Kanji review: the Japanese face has no furigana and the meaning face shows the reading. */
  readingOnMeaningFace?: boolean;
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

/** The white card the end screens and the empty review list sit in. */
export const END_CARD_SX = {
  borderRadius: 4,
  px: 3,
  py: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 1.5,
  textAlign: 'center'
} as const;

type ReviewStatTilesProps = {
  good: number;
  again: number;
  sx?: SxProps<Theme>;
};

/** Got it / Not yet counts side by side, each on a light tint of its grade color. */
function ReviewStatTiles({ good, again, sx }: ReviewStatTilesProps) {
  const { t } = useTranslation();
  const counts: Record<ReviewGrade, number> = { good, again };

  return (
    <Box
      sx={[
        { width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {(['good', 'again'] as const).map((value) => (
        <Box
          key={value}
          sx={(theme) => ({
            borderRadius: 3,
            py: 2,
            px: 1,
            textAlign: 'center',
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
            {counts[value]}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t(GRADE_LABEL_KEYS[value])}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function countOf(history: HistoryEntry[], action: ReviewGrade) {
  return history.filter((entry) => entry.action === action).length;
}

export function ReviewSession({
  cards,
  locale,
  front,
  onFrontChange,
  defaultFront,
  readingOnMeaningFace,
  include = includeEvery,
  onReviewTomorrow
}: ReviewSessionProps) {
  const { t } = useTranslation();
  const { store, grade, restore } = useFlashcardReviews();
  // A new order every session, so cards are not learned by their place in the list.
  const [queue] = useState(() => shuffle(cards));
  const [session, setSession] = useState<SessionState>({ index: 0, history: [], flipped: false });
  const card = queue[session.index];
  const finished = !card;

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

      const position = GRADE_KEY_ORDER.findIndex((_, index) => key === String(index + 1));

      if (position >= 0) {
        event.preventDefault();
        act(GRADE_KEY_ORDER[position]);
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
    const tomorrowIds = missedCardIdsDueOn(store, today + 1).filter(include);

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
        <ReviewStatTiles
          good={countOf(session.history, 'good')}
          again={countOf(session.history, 'again')}
          sx={{ maxWidth: 360, my: 1 }}
        />
        {nextLine}
        {reviewTomorrowButton}
      </Paper>
    );
  }

  const buttonSx = { minHeight: 56, textTransform: 'none', fontWeight: 600 } as const;

  const aside = (
    <>
      <FlashcardAsideSection>
        <Box sx={{ mb: 2 }}>
          <DeckProgress current={session.index + 1} total={queue.length} />
        </Box>
        <ReviewStatTiles
          good={countOf(session.history, 'good')}
          again={countOf(session.history, 'again')}
        />
      </FlashcardAsideSection>
      <FlashcardAsideSection title={t('flashcards.studyShortcuts')}>
        <KeyboardShortcutList
          shortcuts={[
            { keys: t('flashcards.shortcutSpace'), label: t('flashcards.shortcutFlip') },
            { keys: '1', label: t('flashcards.reviewGood') },
            { keys: '2', label: t('flashcards.reviewAgain') },
            { keys: 'Z', label: t('flashcards.reviewUndo') },
            { keys: 'D', label: t('flashcards.shortcutSpeak') }
          ]}
        />
      </FlashcardAsideSection>
    </>
  );

  return (
    <FlashcardStudyLayout aside={aside}>
      {/* Gap, not margins: the hidden progress above the card leaves no space, so the card lines up with the side panel. */}
      <Stack spacing={2} useFlexGap sx={{ width: '100%', alignItems: 'center' }}>
        {/* From lg the progress sits in the side panel. */}
        <Box sx={{ width: '100%', display: { xs: 'flex', lg: 'none' }, justifyContent: 'center' }}>
          <DeckProgress current={session.index + 1} total={queue.length} />
        </Box>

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
          defaultFront={defaultFront}
          readingOnMeaningFace={readingOnMeaningFace}
        />

        <Box
          role="group"
          aria-label={t('flashcards.reviewGradeLabel')}
          sx={{
            // 32px above, with the 16px gap.
            '&&': { mt: 2 },
            width: '100%',
            maxWidth: FLASHCARD_MAX_WIDTH,
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 2
          }}
        >
          {/* "Got it" on top; keys follow the button order (1 = got it, 2 = not yet). */}
          {GRADE_KEY_ORDER.map((value, index) => (
            <Button
              key={value}
              variant="outlined"
              color={GRADE_COLORS[value]}
              onClick={() => act(value)}
              aria-keyshortcuts={String(index + 1)}
              sx={buttonSx}
            >
              {t(GRADE_LABEL_KEYS[value])}
            </Button>
          ))}
        </Box>

        {undoButton}
      </Stack>
    </FlashcardStudyLayout>
  );
}
