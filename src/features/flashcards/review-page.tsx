'use client';

import { useState, useSyncExternalStore } from 'react';
import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import PlaylistAddOutlined from '@mui/icons-material/PlaylistAddOutlined';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { DeckProgress } from '@/components/deck-progress';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { IconBadge } from '@/components/icon-badge';
import { PageContainer } from '@/components/page-container';
import { studyFlashcards, type ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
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
import { dayNumber, dueCardIds, reviewedCardIdsOn } from '@/constants/flashcards/srs.ts';
import {
  FlashcardDefaultsProvider,
  useFlashcardDefaults
} from '@/features/flashcards/flashcard-defaults.tsx';
import { ReviewImportDialog } from '@/features/flashcards/review-import-dialog.tsx';
import { ReviewPoolSizeSelect } from '@/features/flashcards/review-pool-size-select.tsx';
import { ReviewKindIcon } from '@/features/flashcards/review-kind-icon.tsx';
import { END_CARD_SX, ReviewSession } from '@/features/flashcards/review-session.tsx';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import type { FlashcardFront } from '@/types/course.ts';

type ReviewPageProps = {
  /** Which part of the review list this page works through. */
  kind: ReviewKind;
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
  /** Cards added along with a card on import (a kanji's example words). */
  relatedCardIds?: Readonly<Record<string, readonly string[]>>;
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
    <Paper elevation={0} sx={[elevatedSurfaceSx, END_CARD_SX, { py: { xs: 4, md: 6 } }]}>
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
        sx={{ mt: 1, textTransform: 'none' }}
      >
        {chart ? t('flashcards.reviewChartStart') : t(REVIEW_KIND_IMPORT_KEYS[kind])}
      </Button>
    </Paper>
  );
}

type DailyReviewProps = {
  kind: ReviewKind;
  relatedCardIds?: Readonly<Record<string, readonly string[]>>;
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

export function ReviewPage({ kind, defaults, extraCards, relatedCardIds }: ReviewPageProps) {
  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <SaveCardProvider>
        <DailyReview kind={kind} relatedCardIds={relatedCardIds} />
      </SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

function DailyReview({ kind, relatedCardIds }: DailyReviewProps) {
  const { locale, t } = useTranslation();
  const ready = useClientReady();
  const { collections } = useFlashcardCollections();
  const { resolveCards } = useFlashcardDefaults();
  const { store, reviewNow, addAll } = useFlashcardReviews();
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
  // The session (first card) opens on Start, not on page load.
  const [sessionOpen, setSessionOpen] = useState(false);
  // The missed cards of the round just finished, practised again: their schedule stays as it is.
  const [practiceIds, setPracticeIds] = useState<string[] | null>(null);
  const started = Object.keys(store.cards).some((id) => reviewKindOf(id) === kind);
  const dueIds = dueCardIds(store, dayNumber()).filter((id) => reviewKindOf(id) === kind);
  const reviewedToday = reviewedCardIdsOn(store, dayNumber()).filter(
    (id) => reviewKindOf(id) === kind
  ).length;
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
            <HintText>{t('flashcards.reviewIntro')}</HintText>
            {/* From lg the side panel lists the shortcuts. */}
            <HintText sx={{ display: { xs: 'flex', lg: 'none' } }}>
              {t('flashcards.reviewHowTo')}
            </HintText>
            {/* From lg the shortcuts sit in the side panel; the flip tip stays. */}
            <HintText sx={{ display: { xs: 'none', lg: 'flex' } }}>
              {t('flashcards.reviewFlipHint')}
            </HintText>
          </Stack>
        )}
        {/* Each page keeps its own daily pool size; a change starts over from the Start card. */}
        {/* Each page keeps its own daily pool size; a change starts over from the Start card. */}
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
        {ready && !started && !chartId && (
          <EmptyReviewList kind={kind} onAction={() => setImportOpen(true)} />
        )}
        {ready && !started && chartId && (
          <EmptyReviewList kind={kind} chart onAction={startChart} />
        )}
        {ready && started && !chartId && (
          <Button
            startIcon={<PlaylistAddOutlined />}
            onClick={() => setImportOpen(true)}
            sx={{ alignSelf: 'flex-start', textTransform: 'none' }}
          >
            {t(REVIEW_KIND_IMPORT_KEYS[kind])}
          </Button>
        )}
        {/* Some of the chart is on the list (a quiz miss, a removed card): offer the rest. */}
        {ready && started && chartId && missingChartIds.length > 0 && (
          <Button
            startIcon={<PlaylistAddOutlined />}
            onClick={addChartRest}
            sx={{ alignSelf: 'flex-start', textTransform: 'none' }}
          >
            {t('flashcards.reviewChartAddRest', { count: missingChartIds.length })}
          </Button>
        )}
        {/* Cards due: a start card first; the first card shows only after Start. */}
        {ready && started && !sessionOpen && dueIds.length > 0 && (
          <Paper elevation={0} sx={[elevatedSurfaceSx, END_CARD_SX, { py: { xs: 4, md: 6 } }]}>
            <IconBadge>
              <EventRepeatOutlined />
            </IconBadge>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
              {t(
                reviewedToday > 0 ? 'flashcards.reviewDueTodayLeft' : 'flashcards.reviewDueToday',
                {
                  count: dueIds.length
                }
              )}
            </Typography>
            {/* Today so far: cards graded out of every card of today. */}
            {reviewedToday > 0 && (
              <Box sx={{ width: '100%', maxWidth: 360 }}>
                <DeckProgress
                  label={t('flashcards.reviewedTodayLabel')}
                  current={reviewedToday}
                  total={reviewedToday + dueIds.length}
                />
              </Box>
            )}
            <Button
              variant="contained"
              size="large"
              startIcon={<PlayArrowRounded />}
              onClick={() => setSessionOpen(true)}
              sx={{ mt: 1, textTransform: 'none' }}
            >
              {t('flashcards.reviewChartStart')}
            </Button>
          </Paper>
        )}
        {ready && started && (sessionOpen || dueIds.length === 0) && (
          <ReviewSession
            key={round}
            cards={cards}
            locale={locale}
            front={front}
            onFrontChange={setFront}
            defaultFront={defaultFront}
            readingOnMeaningFace={kind === 'kanji'}
            include={(id) => reviewKindOf(id) === kind}
            practice={practiceIds !== null}
            onReviewTomorrow={(ids) => {
              // Due today now, so the new round picks them up, straight away.
              reviewNow(ids);
              setPracticeIds(null);
              setRound((value) => value + 1);
              setSessionOpen(true);
            }}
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
        {!chartId && (
          <ReviewImportDialog
            kind={kind}
            relatedCardIds={relatedCardIds}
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
