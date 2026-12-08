'use client';

import { useState, useSyncExternalStore } from 'react';
import PlaylistAddOutlined from '@mui/icons-material/PlaylistAddOutlined';
import { Button, Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { PageContainer } from '@/components/page-container';
import { studyFlashcards, type ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import {
  FLASHCARD_COLLECTIONS_FRONT_KEY,
  reviewKindOf,
  sanitizeCollectionFront,
  type ReviewKind,
  type DefaultCollection,
  type FlashcardCard,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { dayNumber, dueCardIds } from '@/constants/flashcards/srs.ts';
import {
  FlashcardDefaultsProvider,
  useFlashcardDefaults
} from '@/features/flashcards/flashcard-defaults.tsx';
import { ReviewImportDialog } from '@/features/flashcards/review-import-dialog.tsx';
import { ReviewSession } from '@/features/flashcards/review-session.tsx';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import type { FlashcardFront } from '@/types/course.ts';

type ReviewPageProps = {
  /** Which half of the review list this page works through. */
  kind: ReviewKind;
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
};

type DailyReviewProps = {
  kind: ReviewKind;
};

const TITLE_KEYS: Record<ReviewKind, string> = {
  vocab: 'flashcards.reviewVocabTitle',
  grammar: 'flashcards.reviewGrammarTitle'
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

export function ReviewPage({ kind, defaults, extraCards }: ReviewPageProps) {
  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <SaveCardProvider>
        <DailyReview kind={kind} />
      </SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

function DailyReview({ kind }: DailyReviewProps) {
  const { locale, t } = useTranslation();
  const ready = useClientReady();
  const { collections } = useFlashcardCollections();
  const { resolveCards } = useFlashcardDefaults();
  const { store, reviewNow } = useFlashcardReviews();
  const [front, setFront] = usePersistentState<FlashcardFront>(
    FLASHCARD_COLLECTIONS_FRONT_KEY,
    'ja',
    sanitizeCollectionFront
  );
  // Bumped after lessons are imported, so the session starts over with the new due cards.
  const [round, setRound] = useState(0);
  const [importOpen, setImportOpen] = useState(false);
  const started = Object.keys(store.cards).some((id) => reviewKindOf(id) === kind);
  const dueIds = dueCardIds(store, dayNumber()).filter((id) => reviewKindOf(id) === kind);
  const cards = dueReviewCards(dueIds, collections, resolveCards);

  return (
    <PageContainer bottomGutter>
      <Stack spacing={2}>
        <Heading component="h1">{t(TITLE_KEYS[kind])}</Heading>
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
        {ready && (
          <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
            {!started && (
              <Typography variant="body1" color="text.secondary">
                {t('flashcards.reviewGetStarted')}
              </Typography>
            )}
            <Button
              variant={started ? 'text' : 'contained'}
              startIcon={<PlaylistAddOutlined />}
              onClick={() => setImportOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              {t('flashcards.reviewImportOpen')}
            </Button>
          </Stack>
        )}
        {ready && started && (
          <ReviewSession
            key={round}
            cards={cards}
            locale={locale}
            front={front}
            onFrontChange={setFront}
            include={(id) => reviewKindOf(id) === kind}
            onReviewTomorrow={(ids) => {
              // Due today now, so the new round picks them up.
              reviewNow(ids);
              setRound((value) => value + 1);
            }}
          />
        )}
        <ReviewImportDialog
          kind={kind}
          open={importOpen}
          onClose={() => setImportOpen(false)}
          onImported={() => setRound((value) => value + 1)}
        />
      </Stack>
    </PageContainer>
  );
}
