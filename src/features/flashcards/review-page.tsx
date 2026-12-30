'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { KanjiGlossProvider } from '@/components/kanji-gloss';
import type { KanjiGlossMap } from '@/constants/kanji/index.ts';
import EventNoteOutlined from '@mui/icons-material/EventNoteOutlined';
import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import PlaylistAddOutlined from '@mui/icons-material/PlaylistAddOutlined';
import PlaylistRemoveOutlined from '@mui/icons-material/PlaylistRemoveOutlined';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { DeckProgress } from '@/components/deck-progress';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { IconBadge } from '@/components/icon-badge';
import { PageContainer } from '@/components/page-container';
import { studyFlashcards, type ResolvableFlashcard } from '@/constants/flashcards/card-item.ts';
import {
  DEFAULT_COLLECTION_FRONT,
  FLASHCARD_COLLECTIONS_FRONT_KEY,
  SCRIPT_REVIEW_DEFAULT_FRONT,
  SCRIPT_REVIEW_FRONT_KEY,
  reviewKindOf,
  sanitizeCollectionFront,
  sanitizeScriptReviewFront,
  type ReviewKind,
  type DefaultCollection,
  type FlashcardCard,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import {
  REVIEW_KIND_CHART_COLLECTIONS,
  REVIEW_KIND_IMPORT_KEYS,
  REVIEW_KIND_TITLE_KEYS,
  SCRIPT_REVIEW_KINDS
} from '@/constants/flashcards/review-kinds.ts';
import { isOldCardId } from '@/constants/flashcards/card-ids.ts';
import {
  dayNumber,
  dueCardIds,
  isMissed,
  reviewedCardIdsOn,
  reviewListBreakdown,
  reviewSchedule
} from '@/constants/flashcards/srs.ts';
import { FlashcardDefaultsProvider } from '@/features/flashcards/flashcard-defaults.tsx';
import { useFlashcardResolver } from '@/features/flashcards/use-flashcard-resolver.ts';
import { ReviewImportDialog } from '@/features/flashcards/review-import-dialog.tsx';
import { ReviewRemoveDialog } from '@/features/flashcards/review-remove-dialog.tsx';
import { ReviewScheduleDialog } from '@/features/flashcards/review-schedule-dialog.tsx';
import { ReviewStatsDialog } from '@/features/flashcards/review-today-stats.tsx';
import { ReviewPoolSizeSelect } from '@/features/flashcards/review-pool-size-select.tsx';
import { ReviewKindIcon } from '@/features/flashcards/review-kind-icon.tsx';
import { END_CARD_SX, ReviewSession } from '@/features/flashcards/review-session.tsx';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import type { CourseCardNeed } from '@/features/flashcards/use-course-cards.ts';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { keyboardHintSx, touchHintSx } from '@/theme/keyboard-hint.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import type { FlashcardFront } from '@/types/course.ts';

type ReviewPageProps = {
  /** Which part of the review list this page works through. */
  kind: ReviewKind;
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
  /** Hán-Việt and meaning of the kanji in this page's words, for the answer face's kanji list (server-built). */
  kanjiGlosses?: KanjiGlossMap;
};

type EmptyReviewListProps = {
  kind: ReviewKind;
  /** A chart page (hiragana, katakana): the chart is ready and the button starts the review. */
  chart?: boolean;
  /** Opens the import dialog, or on a chart page starts the review. */
  onAction: () => void;
};

const EMPTY_TITLE_KEYS: Record<ReviewKind, string> = {
  vocab: 'flashcards.reviewEmptyVocabTitle',
  kanji: 'flashcards.reviewEmptyKanjiTitle',
  radical: 'flashcards.reviewEmptyRadicalTitle',
  grammar: 'flashcards.reviewEmptyGrammarTitle',
  hiragana: 'flashcards.reviewEmptyHiraganaTitle',
  katakana: 'flashcards.reviewEmptyKatakanaTitle'
};

/**
 * Shown while this review list has no card yet: an icon, a title and the
 * button to add lessons (no body line). A chart page (hiragana, katakana) has its whole chart
 * ready instead, and the button starts the review.
 */
function EmptyReviewList({ kind, chart = false, onAction }: EmptyReviewListProps) {
  const { t } = useTranslation();

  return (
    <Paper
      elevation={0}
      sx={[
        elevatedSurfaceSx,
        END_CARD_SX,
        {
          py: {
            xs: 4,
            md: 6
          }
        }
      ]}
    >
      <IconBadge>
        <ReviewKindIcon kind={kind} />
      </IconBadge>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
        {t(EMPTY_TITLE_KEYS[kind])}
      </Typography>
      <Button
        variant="contained"
        size="large"
        startIcon={chart ? <PlayArrowRounded /> : <PlaylistAddOutlined />}
        onClick={onAction}
        sx={{
          mt: 1,
          textTransform: 'none'
        }}
      >
        {chart ? t('flashcards.reviewChartStart') : t(REVIEW_KIND_IMPORT_KEYS[kind])}
      </Button>
    </Paper>
  );
}

/** The part of the course each page shows; the other pages have their cards already. */
const COURSE_CARDS_OF: Partial<Record<ReviewKind, CourseCardNeed>> = {
  vocab: 'words',
  grammar: 'grammar'
};

type DailyReviewProps = {
  kind: ReviewKind;
};

function subscribeToNothing() {
  return () => {};
}

function useClientReady() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );
}

/**
 * Due cards in review order. A phrase saved from selected text only exists in
 * the collection that holds it, so cards are resolved from the collections
 * first, then from the catalog for cards no collection holds any more.
 */
export function dueReviewCards(
  dueIds: readonly string[],
  collections: readonly FlashcardCollection[],
  resolveCards: (ids: readonly string[]) => ResolvableFlashcard[]
): ResolvableFlashcard[] {
  const wanted = new Set(dueIds);
  const stored = new Map<string, FlashcardCard>();

  for (const collection of collections) {
    for (const card of collection.cards) {
      if (wanted.has(card.id) && !stored.has(card.id)) {
        stored.set(card.id, card);
      }
    }
  }

  const byId = new Map(
    [...resolveCards(dueIds), ...studyFlashcards([...stored.values()], resolveCards)].map(
      (card) => [card.id, card]
    )
  );

  return dueIds.flatMap((id) => byId.get(id) ?? []);
}

/**
 * The ids on the review list that nothing resolves any more: a card from a
 * deleted collection, or one the course or kanji data dropped. They can never
 * be shown, so a review page takes them off the list.
 */
export function unresolvedCardIds(
  ids: readonly string[],
  collections: readonly FlashcardCollection[],
  resolveCards: (ids: readonly string[]) => ResolvableFlashcard[]
): string[] {
  const resolved = new Set(dueReviewCards(ids, collections, resolveCards).map((card) => card.id));

  return ids.filter((id) => !resolved.has(id));
}

export function ReviewPage({ kind, defaults, extraCards, kanjiGlosses }: ReviewPageProps) {
  const review = <DailyReview kind={kind} />;

  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <SaveCardProvider>
        {kanjiGlosses && <KanjiGlossProvider glosses={kanjiGlosses}>{review}</KanjiGlossProvider>}
        {!kanjiGlosses && review}
      </SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

function DailyReview({ kind }: DailyReviewProps) {
  const { t } = useTranslation();
  const { collections } = useFlashcardCollections();
  const { resolveCards, cardsReady } = useFlashcardResolver(COURSE_CARDS_OF[kind] ?? 'none');
  const { store, addAll, removeAll } = useFlashcardReviews();
  // Until `CardIdMigration` has moved old ids, their cards would look unresolved and be removed.
  const moving = Object.keys(store.cards).some(
    (id) => reviewKindOf(id) === kind && isOldCardId(id)
  );
  // The same for the cards of the course, until their data is here.
  const ready = useClientReady() && !moving && cardsReady;
  const [sharedFront, setSharedFront] = usePersistentState<FlashcardFront>(
    FLASHCARD_COLLECTIONS_FRONT_KEY,
    DEFAULT_COLLECTION_FRONT,
    sanitizeCollectionFront
  );
  // The script pages (kanji, hiragana, katakana) keep their own choice, Japanese first.
  const [scriptFront, setScriptFront] = usePersistentState<FlashcardFront>(
    SCRIPT_REVIEW_FRONT_KEY,
    SCRIPT_REVIEW_DEFAULT_FRONT,
    sanitizeScriptReviewFront
  );
  const isScript = SCRIPT_REVIEW_KINDS.includes(kind);
  const front = isScript ? scriptFront : sharedFront;
  const setFront = isScript ? setScriptFront : setSharedFront;
  const defaultFront = isScript ? SCRIPT_REVIEW_DEFAULT_FRONT : DEFAULT_COLLECTION_FRONT;
  // Bumped after lessons are imported, so the session starts over with the new due cards.
  const [round, setRound] = useState(0);
  const [importOpen, setImportOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  // The session (first card) opens on Start, not on page load.
  const [sessionOpen, setSessionOpen] = useState(false);
  // The missed cards of the round just finished, practised again: their schedule stays as it is.
  const [practiceIds, setPracticeIds] = useState<string[] | null>(null);
  // Every card of this page on the review list, due or not.
  const listIds = Object.keys(store.cards).filter((id) => reviewKindOf(id) === kind);
  const listCount = listIds.length;
  // Cards this page can never show (see `unresolvedCardIds`). Only once the stored
  // collections and list are read: before that, a saved phrase would look unresolved.
  const unresolved = useMemo(
    () => (ready ? unresolvedCardIds(listIds, collections, resolveCards) : []),
    // listIds is derived from store.cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready, store.cards, kind, collections, resolveCards]
  );
  const unresolvedKey = unresolved.join(' ');

  useEffect(() => {
    if (unresolved.length > 0) {
      removeAll(unresolved);
    }
    // Only a change in which ids are unresolved needs a new removal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unresolvedKey]);
  const started = listCount > 0;
  const dueIds = dueCardIds(store, dayNumber()).filter((id) => reviewKindOf(id) === kind);
  const reviewedTodayIds = reviewedCardIdsOn(store, dayNumber()).filter(
    (id) => reviewKindOf(id) === kind
  );
  const reviewedToday = reviewedTodayIds.length;
  // The next day after today with cards of this page.
  // Of those, the ones whose last grade today was Chưa nhớ.
  const missedToday = reviewedTodayIds.filter((id) => {
    const card = store.cards[id];
    return card !== undefined && isMissed(card);
  }).length;
  const cards = dueReviewCards(practiceIds ?? dueIds, collections, resolveCards);
  // A chart page (hiragana, katakana) has its whole chart ready; nothing is scheduled until Start.
  const chartId = REVIEW_KIND_CHART_COLLECTIONS[kind];
  const chartIds = chartId
    ? (collections.find((collection) => collection.id === chartId)?.cards ?? [])
        .map((card) => card.id)
        .filter((id) => reviewKindOf(id) === kind)
    : [];
  const missingChartIds = chartIds.filter((id) => !(id in store.cards));

  // Start on a chart page already means start now: no second Start card, and no "added" modal.
  const startChart = () => {
    addAll(missingChartIds, { silent: true });
    setPracticeIds(null);
    setRound((value) => value + 1);
    setSessionOpen(true);
  };

  // Adding the rest of a part-started chart is an add: it keeps the "added" modal.
  const addChartRest = () => {
    addAll(missingChartIds);
    setPracticeIds(null);
    setRound((value) => value + 1);
  };

  return (
    <PageContainer bottomGutter>
      <Stack spacing={2}>
        <Heading component="h1">{t(REVIEW_KIND_TITLE_KEYS[kind])}</Heading>
        {/* The tips are about grading cards: shown once the list has some. */}
        {ready && started && (
          <Stack spacing={0.5}>
            {/* From lg the shortcuts sit in the side panel; the flip tip stays. */}
            <HintText
              sx={{
                display: {
                  xs: 'none',
                  lg: 'flex'
                }
              }}
            >
              {t('flashcards.reviewFlipHint')}
            </HintText>
            <HintText>{t('flashcards.reviewIntro')}</HintText>
            {/* From lg the side panel lists the shortcuts; a phone gets the swipes instead. */}
            <Box
              sx={{
                display: {
                  xs: 'block',
                  lg: 'none'
                }
              }}
            >
              <HintText sx={keyboardHintSx}>{t('flashcards.reviewHowTo')}</HintText>
              <HintText sx={touchHintSx}>{t('flashcards.reviewHowToTouch')}</HintText>
            </Box>
          </Stack>
        )}
        {ready && !started && !chartId && (
          <EmptyReviewList kind={kind} onAction={() => setImportOpen(true)} />
        )}
        {ready && !started && chartId && (
          <EmptyReviewList kind={kind} chart onAction={startChart} />
        )}
        {ready && started && (
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              columnGap: 2,
              rowGap: 0.5
            }}
          >
            {!chartId && (
              <Button
                startIcon={<PlaylistAddOutlined />}
                onClick={() => setImportOpen(true)}
                sx={{ textTransform: 'none' }}
              >
                {t('flashcards.reviewButtonAdd')}
              </Button>
            )}
            {/* Some of the chart is on the list: offer the rest. */}
            {chartId && missingChartIds.length > 0 && (
              <Button
                startIcon={<PlaylistAddOutlined />}
                onClick={addChartRest}
                sx={{ textTransform: 'none' }}
              >
                {t('flashcards.reviewChartAddRest', { count: missingChartIds.length })}
              </Button>
            )}
            {!chartId && (
              <Button
                startIcon={<PlaylistRemoveOutlined />}
                onClick={() => setRemoveOpen(true)}
                sx={{ textTransform: 'none' }}
              >
                {t('flashcards.reviewRemoveOpen')}
              </Button>
            )}
            <Button
              startIcon={<EventNoteOutlined />}
              onClick={() => setScheduleOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              {t('flashcards.reviewScheduleOpen')}
            </Button>
            {/* The numbers (today, total, next review) open in a modal; they update live there too. */}
            <Button
              startIcon={<InsightsOutlined />}
              onClick={() => setStatsOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              {t('flashcards.reviewStatsOpen')}
            </Button>
          </Box>
        )}
        {/* Each page keeps its own daily pool size; a change starts over from the Start card. Its own row, under the add button. */}
        {ready && started && (
          <ReviewPoolSizeSelect
            kind={kind}
            onChange={() => {
              setRound((value) => value + 1);
              setSessionOpen(false);
              setPracticeIds(null);
            }}
          />
        )}
        {ready && started && (
          <>
            {/* Cards due: a start card first; the first card shows only after Start. */}
            {!sessionOpen && dueIds.length > 0 && (
              <Paper
                elevation={0}
                sx={[
                  elevatedSurfaceSx,
                  END_CARD_SX,
                  {
                    py: {
                      xs: 4,
                      md: 6
                    }
                  }
                ]}
              >
                <IconBadge>
                  <EventRepeatOutlined />
                </IconBadge>
                <Box
                  sx={{
                    width: '100%',
                    maxWidth: 360
                  }}
                >
                  <DeckProgress
                    current={reviewedToday}
                    total={reviewedToday + dueIds.length}
                    label={t('flashcards.reviewStatReviewed')}
                  />
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PlayArrowRounded />}
                  onClick={() => setSessionOpen(true)}
                  sx={{
                    mt: 1,
                    textTransform: 'none'
                  }}
                >
                  {t('flashcards.reviewChartStart')}
                </Button>
              </Paper>
            )}
            {(sessionOpen || dueIds.length === 0) && (
              <ReviewSession
                key={round}
                cards={cards}
                front={front}
                onFrontChange={setFront}
                defaultFront={defaultFront}
                readingOnMeaningFace={kind === 'kanji'}
                include={(id) => reviewKindOf(id) === kind}
                practice={practiceIds !== null}
                onBack={() => {
                  setPracticeIds(null);
                  setRound((value) => value + 1);
                  setSessionOpen(false);
                }}
                onPracticeMissed={(ids) => {
                  setPracticeIds(ids);
                  setRound((value) => value + 1);
                  setSessionOpen(true);
                }}
              />
            )}
          </>
        )}
        {ready && started && (
          <ReviewScheduleDialog
            open={scheduleOpen}
            onClose={() => setScheduleOpen(false)}
            today={dayNumber()}
            days={reviewSchedule(store, dayNumber(), (id) => reviewKindOf(id) === kind)}
          />
        )}
        {ready && started && (
          <ReviewStatsDialog
            open={statsOpen}
            onClose={() => setStatsOpen(false)}
            total={listCount}
            breakdown={reviewListBreakdown(store, (id) => reviewKindOf(id) === kind)}
            reviewed={reviewedToday}
            left={dueIds.length}
            missed={missedToday}
          />
        )}
        {!chartId && ready && started && (
          <ReviewRemoveDialog
            cardIds={listIds}
            open={removeOpen}
            onClose={() => setRemoveOpen(false)}
            onRemoved={() => {
              setRound((value) => value + 1);
              setPracticeIds(null);
              setSessionOpen(false);
            }}
          />
        )}
        {!chartId && (
          <ReviewImportDialog
            kind={kind}
            open={importOpen}
            onClose={() => setImportOpen(false)}
            onImported={() => {
              setRound((value) => value + 1);
              setPracticeIds(null);
            }}
          />
        )}
      </Stack>
    </PageContainer>
  );
}
