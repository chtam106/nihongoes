'use client';

import { useFlashcardLayout } from '@/components/flashcard-settings-dialog';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import EventAvailableOutlined from '@mui/icons-material/EventAvailableOutlined';
import ReplayOutlined from '@mui/icons-material/ReplayOutlined';
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined';
import UndoOutlined from '@mui/icons-material/UndoOutlined';
import { Box, Button, Paper, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { DeckProgress } from '@/components/deck-progress';
import { FlashcardAsideSection, FlashcardStudyLayout } from '@/components/flashcard-study-layout';
import { KeyboardShortcutList } from '@/components/keyboard-shortcut-list';
import { RollingNumber } from '@/components/rolling-number';
import { IconBadge } from '@/components/icon-badge';
import { FlashcardStage, isOwnKeyTarget, type VocabFlashcard } from '@/components/vocab-flashcards';
import {
  isDue,
  isMissed,
  reviewedCardIdsOn,
  dayNumber,
  type ReviewCard,
  type ReviewGrade
} from '@/constants/flashcards/srs.ts';
import { hasOpenDialog } from '@/features/flashcards/card-menu.tsx';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FLASHCARD_MAX_WIDTH } from '@/theme/flashcard.ts';
import { HintText } from '@/components/hint-text';
import {
  elevatedSurfaceSx,
  HIGHLIGHT_TEXT_COLOR,
  highlightIconSx,
  highlightSurfaceSx
} from '@/theme/surfaces.ts';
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

  front: FlashcardFront;
  /** Set to show the swap-sides button in the card corner. */
  onFrontChange?: (front: FlashcardFront) => void;
  /** The page's default face, for the Swap sides check. */
  defaultFront?: FlashcardFront;
  /** Kanji review: the Japanese face has no furigana and the meaning face shows the reading. */
  readingOnMeaningFace?: boolean;
  /** Cards this session's page covers, for the "next review" line. Defaults to every card. */
  include?: (cardId: string) => boolean;
  /** Set to offer a way back from the summary to the page as it opens (start card or nothing-due card). */
  onBack?: () => void;
  /**
   * Set to offer a practice round (grades do not change the schedule): the misses after a
   * round, or every card reviewed today once nothing is left.
   */
  onPracticeMissed?: (cardIds: string[]) => void;
  /** Practice round: grading does not change the schedule, so the cards still come back tomorrow. */
  practice?: boolean;
  /**
   * A flashcard collection page: grading never touches the review list (no practice note either),
   * the round follows the collection's cards (one removed mid-round drops out), and the summary
   * offers the missed cards (`onPracticeMissed`) or the whole collection (`onRestartAll`) again.
   */
  collection?: CollectionRound;
};

/** A round on a flashcard collection page. */
type CollectionRound = {
  /** Set on a custom collection: its cards can be removed from the card menu. */
  collectionId?: string;
  /** Studies every card of the collection again, in a new order. */
  onRestartAll: () => void;
  /** How many cards the whole collection has, for the restart button. */
  total: number;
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
  const counts: Record<ReviewGrade, number> = {
    good,
    again
  };

  return (
    <Box
      sx={[
        {
          width: '100%',
          minWidth: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 1
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {(['good', 'again'] as const).map((value) => (
        <Box
          key={value}
          sx={(theme) => ({
            borderRadius: 3,
            minWidth: 0,
            py: 1.5,
            px: 0.5,
            textAlign: 'center',
            bgcolor: alpha(theme.palette[GRADE_COLORS[value]].main, 0.08)
          })}
        >
          <Typography
            component="p"
            sx={{
              fontSize: '1.75rem',
              fontWeight: 700,
              lineHeight: 1.2,
              fontVariantNumeric: 'tabular-nums',
              color: `${GRADE_COLORS[value]}.main`
            }}
          >
            <RollingNumber value={counts[value]} />
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: '0.875rem',
              lineHeight: 1.25,
              overflowWrap: 'anywhere'
            }}
          >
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

type ReviewEndCardProps = {
  icon: ReactNode;
  title: string;
  /** The cards reviewed, as a full progress bar under the title. */
  progress?: { current: number; total: number; label: string };
  /** Buttons, one column as wide as the progress bar: the first contained, the rest outlined or text. */
  actions?: ReactNode;
  /** Grey note under the buttons. */
  note?: string;
};

/**
 * The centered white card every end screen uses (round summary, all done today, nothing
 * due): icon, title, a progress bar of the cards reviewed, then a column of buttons
 * and a note, all centered on one axis.
 */
function ReviewEndCard({ icon, title, progress, actions, note }: ReviewEndCardProps) {
  return (
    <Paper
      elevation={0}
      sx={[
        elevatedSurfaceSx,
        END_CARD_SX,
        {
          py: {
            xs: 4,
            md: 5
          }
        }
      ]}
    >
      <IconBadge>{icon}</IconBadge>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>
      {progress && (
        <Box
          sx={{
            width: '100%',
            maxWidth: 360,
            mt: 1,
            textAlign: 'left'
          }}
        >
          <DeckProgress current={progress.current} total={progress.total} label={progress.label} />
        </Box>
      )}
      {(actions || note) && (
        <Stack
          spacing={1.5}
          sx={{
            width: '100%',
            maxWidth: 360,
            mt: 1.5
          }}
        >
          {actions}
          {note && <HintText sx={{ textAlign: 'center' }}>{note}</HintText>}
        </Stack>
      )}
    </Paper>
  );
}

export function ReviewSession({
  cards,

  front,
  onFrontChange,
  defaultFront,
  readingOnMeaningFace,
  include = includeEvery,
  onPracticeMissed,
  onBack,
  practice = false,
  collection
}: ReviewSessionProps) {
  const { t } = useTranslation();
  const [{ gradeButtons: gradeLayout }] = useFlashcardLayout();
  const { store, grade, restore } = useFlashcardReviews();
  // A new order every session, so cards are not learned by their place in the list.
  const [shuffled] = useState(() => shuffle(cards));
  const [session, setSession] = useState<SessionState>({
    index: 0,
    history: [],
    flipped: false
  });
  const [swipeFeedback, setSwipeFeedback] = useState<{
    grade: ReviewGrade;
    run: number;
  } | null>(null);
  const swipeFeedbackTimer = useRef<number | null>(null);
  const swipeFeedbackRun = useRef(0);
  // A card taken off the review list mid-round drops out of the rest of the queue. Cards already
  // graded this round stay, so the position and the undo history keep lining up.
  const gradedIds = new Set(session.history.map((entry) => entry.cardId));
  // On a collection page the round follows the collection instead of the review list.
  const present = new Set(cards.map((item) => item.id));
  // Only a real review round writes grades to the schedule.
  const schedules = !practice && !collection;
  const today = dayNumber();
  // Graded today in another tab: grading it here again would push it too far ahead.
  const doneElsewhere = (id: string) =>
    schedules && store.cards[id]?.graded === today && !isDue(store.cards[id], today);
  const queue = shuffled.filter(
    (item) =>
      gradedIds.has(item.id) ||
      (collection ? present.has(item.id) : item.id in store.cards && !doneElsewhere(item.id))
  );
  const card = queue[session.index];
  const [shownId, setShownId] = useState(card?.id);

  // The card on screen was removed: the next one starts on its front face.
  if (card?.id !== shownId) {
    setShownId(card?.id);
    setSession((previous) => ({
      ...previous,
      flipped: false
    }));
  }
  // The I shortcut opens a grammar card's grammar point: list it only when the round has some.
  const hasGrammar = queue.some((item) => item.type === 'grammar');
  // Radical cards have no sound, so a round of only those lists no key for it.
  const hasSound = queue.some((item) => item.type !== 'radical');
  const finished = !card;

  const act = (action: ReviewGrade) => {
    if (!card) {
      return;
    }

    const before = store.cards[card.id];

    if (schedules) {
      grade(card.id, action);
    }

    setSession((previous) => ({
      index: previous.index + 1,
      history: [
        ...previous.history,
        {
          cardId: card.id,
          before,
          action
        }
      ],
      flipped: false
    }));
  };

  const actFromSwipe = (action: ReviewGrade) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      act(action);
      return;
    }
    setSwipeFeedback({
      grade: action,
      run: ++swipeFeedbackRun.current
    });
    if (swipeFeedbackTimer.current !== null) {
      window.clearTimeout(swipeFeedbackTimer.current);
    }
    swipeFeedbackTimer.current = window.setTimeout(() => {
      setSwipeFeedback(null);
      swipeFeedbackTimer.current = null;
    }, 150);
    act(action);
  };

  useEffect(
    () => () => {
      if (swipeFeedbackTimer.current !== null) {
        window.clearTimeout(swipeFeedbackTimer.current);
      }
    },
    []
  );

  const undo = () => {
    const last = session.history.at(-1);

    if (!last) {
      return;
    }

    if (schedules) {
      restore(last.cardId, last.before);
    }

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

      // Behind a dialog (statistics, schedule, add, remove) a key must not grade the card.
      if (isOwnKeyTarget(event.target, event.key) || hasOpenDialog()) {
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
        setSession((previous) => ({
          ...previous,
          flipped: !previous.flipped
        }));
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
      sx={{
        alignSelf: 'center',
        textTransform: 'none',
        color: 'text.secondary'
      }}
    >
      {t('flashcards.reviewUndo')}
    </Button>
  );

  if (finished) {
    const reviewed = session.history.length;
    const reviewedTodayIds = reviewedCardIdsOn(store, today).filter(include);
    const reviewedToday = reviewedTodayIds.length;

    const missedIds = [
      ...new Set(
        session.history.filter((entry) => entry.action === 'again').map((entry) => entry.cardId)
      )
    ];
    // Of those, the ones whose last grade today was Chưa nhớ.
    const missedTodayIds = reviewedTodayIds.filter((id) => {
      const card = store.cards[id];
      return card !== undefined && isMissed(card);
    });
    const buttonSx = {
      minHeight: 48,
      textTransform: 'none',
      fontWeight: 600
    } as const;
    const note = onPracticeMissed ? t('flashcards.reviewPracticeNote') : undefined;

    if (collection) {
      const missed = missedIds.length > 0;

      // Missed cards first (contained) with the whole collection next to it, or the whole
      // collection alone when nothing was missed, as on the quiz result screens.
      return (
        <ReviewEndCard
          icon={<TaskAltOutlined />}
          title={t('flashcards.reviewDoneTitle')}
          progress={{
            current: reviewed,
            total: reviewed,
            label: t('flashcards.reviewStatReviewedAll')
          }}
          actions={
            <>
              {missed && onPracticeMissed && (
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => onPracticeMissed(missedIds)}
                  sx={buttonSx}
                >
                  {t('flashcards.reviewPracticeMissed', { count: missedIds.length })}
                </Button>
              )}
              <Button
                variant={missed ? 'outlined' : 'contained'}
                fullWidth
                onClick={collection.onRestartAll}
                sx={buttonSx}
              >
                {t('flashcards.collectionRestartAll', { count: collection.total })}
              </Button>
            </>
          }
        />
      );
    }

    if (reviewed === 0) {
      // Nothing left today: what today's reviews came to, and practice rounds of them.
      if (reviewedToday === 0) {
        return (
          <ReviewEndCard icon={<EventAvailableOutlined />} title={t('flashcards.reviewNothing')} />
        );
      }

      const missedToday = missedTodayIds.length;

      return (
        <ReviewEndCard
          icon={<EventAvailableOutlined />}
          title={t('flashcards.reviewDoneTodayTitle')}
          progress={{
            current: reviewedToday,
            total: reviewedToday,
            label: t('flashcards.reviewStatReviewed')
          }}
          note={note}
          actions={
            onPracticeMissed && (
              <>
                {missedToday > 0 && (
                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<ReplayOutlined />}
                    onClick={() => onPracticeMissed(missedTodayIds)}
                    sx={buttonSx}
                  >
                    {t('flashcards.reviewPracticeTodayMissed', { count: missedToday })}
                  </Button>
                )}
                <Button
                  variant={missedToday > 0 ? 'outlined' : 'contained'}
                  fullWidth
                  startIcon={<ReplayOutlined />}
                  onClick={() => onPracticeMissed(reviewedTodayIds)}
                  sx={buttonSx}
                >
                  {t('flashcards.reviewPracticeToday', { count: reviewedToday })}
                </Button>
              </>
            )
          }
        />
      );
    }

    // The summary is about this round only: tomorrow is on the page it goes back to.
    const practice = onPracticeMissed && missedIds.length > 0;

    return (
      <ReviewEndCard
        icon={<TaskAltOutlined />}
        title={t('flashcards.reviewDoneTitle')}
        progress={{
          current: reviewed,
          total: reviewed,
          label: t('flashcards.reviewStatReviewedAll')
        }}
        note={practice ? note : undefined}
        actions={
          <>
            {practice && (
              <Button
                variant="contained"
                fullWidth
                startIcon={<ReplayOutlined />}
                onClick={() => onPracticeMissed(missedIds)}
                sx={buttonSx}
              >
                {t('flashcards.reviewPracticeMissed', { count: missedIds.length })}
              </Button>
            )}
            {onBack && (
              <Button
                variant={practice ? 'text' : 'contained'}
                fullWidth
                startIcon={<ArrowBackOutlined />}
                onClick={onBack}
                sx={buttonSx}
              >
                {t('flashcards.reviewBack')}
              </Button>
            )}
          </>
        }
      />
    );
  }

  const buttonSx = {
    minHeight: 48,
    textTransform: 'none',
    fontWeight: 600
  } as const;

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
      <Box
        sx={{
          mt: 1.75,
          pt: 1.75,
          borderTop: 1,
          borderColor: 'divider'
        }}
      >
        <FlashcardAsideSection>
          <KeyboardShortcutList
            shortcuts={[
              {
                keys: t('flashcards.shortcutSpace'),
                label: t('flashcards.shortcutFlip')
              },
              {
                keys: '1',
                label: t('flashcards.reviewGood')
              },
              {
                keys: '2',
                label: t('flashcards.reviewAgain')
              },
              {
                keys: 'Z',
                label: t('flashcards.reviewUndo')
              },
              ...(hasSound
                ? [
                    {
                      keys: 'D',
                      label: t('flashcards.shortcutSpeak')
                    }
                  ]
                : []),
              {
                keys: 'C',
                label: t('flashcards.contextChatGpt')
              },
              {
                keys: 'G',
                label: t('flashcards.contextGoogleTranslate')
              },
              ...(hasGrammar
                ? [
                    {
                      keys: 'I',
                      label: t('flashcards.grammarDetailsButton')
                    }
                  ]
                : [])
            ]}
          />
        </FlashcardAsideSection>
      </Box>
    </>
  );

  return (
    <Stack spacing={2}>
      {/* A practice round says so up front, as a sakura reminder row like the home page ones, across the
        full content width above the card and the side panel (not inside the card column). */}
      {practice && (
        <Box
          role="note"
          sx={[
            highlightSurfaceSx,
            {
              width: '100%',
              px: 2,
              py: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              '&:hover': {}
            }
          ]}
        >
          <Box aria-hidden sx={highlightIconSx}>
            <ReplayOutlined />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body1" sx={{ color: HIGHLIGHT_TEXT_COLOR }}>
              {t('flashcards.reviewPracticeTitle')}
            </Typography>
            <Typography variant="body1">{t('flashcards.reviewPracticeBody')}</Typography>
          </Box>
        </Box>
      )}
      <FlashcardStudyLayout aside={aside}>
        {/* Gap, not margins: the hidden progress above the card leaves no space, so the card lines up with the side panel. */}
        <Stack
          spacing={2}
          useFlexGap
          sx={{
            width: '100%',
            alignItems: 'center'
          }}
        >
          {/* From lg the progress sits in the side panel. */}
          <Box
            sx={{
              width: '100%',
              display: {
                xs: 'flex',
                lg: 'none'
              },
              justifyContent: 'center'
            }}
          >
            <DeckProgress current={session.index + 1} total={queue.length} />
          </Box>

          <FlashcardStage
            card={card}
            position={session.history.length}
            front={front}
            flipped={session.flipped}
            onFlip={(flipped) =>
              setSession((previous) => ({
                ...previous,
                flipped
              }))
            }
            onSwipeLeft={() => actFromSwipe('again')}
            onSwipeRight={() => actFromSwipe('good')}
            onFrontChange={onFrontChange}
            defaultFront={defaultFront}
            readingOnMeaningFace={readingOnMeaningFace}
            collectionId={collection?.collectionId}
            browseOnly={Boolean(collection)}
            upcoming={queue.slice(session.index + 1, session.index + 3)}
          />

          <Box
            role="group"
            aria-label={t('flashcards.reviewGradeLabel')}
            sx={{
              width: '100%',
              maxWidth: FLASHCARD_MAX_WIDTH,
              display: 'grid',
              // The learner's pick (card settings): side by side (Not yet left, as a swipe
              // left), or one above the other with Got it on top.
              ...(gradeLayout === 'column'
                ? {
                    gridTemplateColumns: 'minmax(0, 1fr)',
                    gridTemplateAreas: '"good" "again"'
                  }
                : {
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gridTemplateAreas: '"again good"'
                  }),
              gap: 2
            }}
          >
            {/* Keyboard shortcuts remain 1 = got it, 2 = not yet. */}
            {GRADE_KEY_ORDER.map((value, index) => (
              <Button
                key={swipeFeedback?.grade === value ? `${value}-${swipeFeedback.run}` : value}
                variant="outlined"
                color={GRADE_COLORS[value]}
                onClick={(event) => {
                  // After a mouse click or a tap the button lets go of the focus, so Space flips
                  // the next card instead of pressing the button again.
                  if (event.detail > 0) {
                    event.currentTarget.blur();
                  }

                  act(value);
                }}
                aria-keyshortcuts={String(index + 1)}
                sx={{
                  ...buttonSx,
                  gridArea: value,
                  animation:
                    swipeFeedback?.grade === value
                      ? 'reviewGradeSwipePress 150ms ease-out'
                      : 'none',
                  '@keyframes reviewGradeSwipePress': {
                    '0%, 100%': {
                      transform: 'scale(1)',
                      filter: 'brightness(1)'
                    },
                    '40%': {
                      transform: 'scale(0.97)',
                      filter: 'brightness(0.94)'
                    }
                  },
                  '@media (prefers-reduced-motion: reduce)': { animation: 'none' }
                }}
              >
                {t(GRADE_LABEL_KEYS[value])}
              </Button>
            ))}
          </Box>

          {undoButton}
        </Stack>
      </FlashcardStudyLayout>
    </Stack>
  );
}
