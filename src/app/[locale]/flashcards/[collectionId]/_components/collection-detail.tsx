'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import {
  flashcardCollectionHref,
  flashcardsListPath,
  parseFlashcardsListTabParam,
  FLASHCARDS_RETURN_TAB_QUERY
} from '@/app/[locale]/flashcards/_components/flashcards-list-tab.ts';
import { isOldCardId } from '@/constants/flashcards/card-ids.ts';
import { adjacentDefaultCollections } from '@/constants/flashcards/default-collection-groups.ts';
import { studyFlashcards, type ResolvableFlashcard } from '@/constants/flashcards/card-item.ts';
import {
  DEFAULT_COLLECTION_FRONT,
  FLASHCARD_COLLECTIONS_FRONT_KEY,
  isClipCard,
  isDefaultCollectionId,
  sanitizeCollectionFront,
  type DefaultCollection,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { FlashcardDefaultsProvider } from '@/features/flashcards/flashcard-defaults.tsx';
import type { CourseCardNeed } from '@/features/flashcards/use-course-cards.ts';
import { useFlashcardResolver } from '@/features/flashcards/use-flashcard-resolver.ts';
import { ReviewSession } from '@/features/flashcards/review-session.tsx';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import type { FlashcardFront } from '@/types/course.ts';

type CollectionDetailProps = {
  collectionId: string;
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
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

export function CollectionDetail({ collectionId, defaults, extraCards }: CollectionDetailProps) {
  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <SaveCardProvider>
        <CollectionStudy collectionId={collectionId} />
      </SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

/** The part of the course the cards of a collection come from. */
function courseCardsOf(collection: FlashcardCollection | null): CourseCardNeed {
  const cards = collection?.cards.filter((card) => !isClipCard(card)) ?? [];
  const words = cards.some(({ type }) => type === 'vocab' || type === 'phrase');
  const grammar = cards.some(({ type }) => type === 'grammar');

  if (words && grammar) {
    return 'all';
  }

  return (words && 'words') || (grammar && 'grammar') || 'none';
}

type CollectionStudyProps = {
  collectionId: string;
};

function CollectionStudy({ collectionId }: CollectionStudyProps) {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  // A link from outside the list (a lesson's Flashcards button) names no tab.
  const listTab =
    parseFlashcardsListTabParam(searchParams.get(FLASHCARDS_RETURN_TAB_QUERY)) ??
    (isDefaultCollectionId(collectionId) ? 'default' : 'mine');
  const { collections } = useFlashcardCollections();
  const [front, setFront] = usePersistentState<FlashcardFront>(
    FLASHCARD_COLLECTIONS_FRONT_KEY,
    DEFAULT_COLLECTION_FRONT,
    sanitizeCollectionFront
  );
  const collection = collections.find((item) => item.id === collectionId) ?? null;
  const { resolveCards, cardsReady } = useFlashcardResolver(courseCardsOf(collection));
  // Cards under old ids show once `CardIdMigration` has moved them.
  const moving = collection?.cards.some((card) => isOldCardId(card.id)) ?? false;
  const ready = useClientReady() && !moving && cardsReady;
  const cards = useMemo(
    () => (collection ? studyFlashcards(collection.cards, resolveCards) : []),
    [collection, resolveCards]
  );
  // The current round: every card, or only the ones missed last round. A new key starts it over.
  const [round, setRound] = useState<{ key: number; ids: string[] | null }>({
    key: 0,
    ids: null
  });
  const roundCards = round.ids ? cards.filter((card) => round.ids?.includes(card.id)) : cards;
  const { previous, next } = adjacentDefaultCollections(collections, collectionId);

  return (
    <PageContainer bottomGutter>
      <Stack spacing={2}>
        <PageBreadcrumb
          title={collection?.name ?? (ready ? t('flashcards.title') : '')}
          items={[
            {
              label: t('flashcards.title'),
              to: flashcardsListPath(listTab)
            }
          ]}
        />
        {collection && cards.length === 0 && ready && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.studyEmpty')}
          </Typography>
        )}
        {collection && cards.length > 0 && ready && (
          // Got it / Not yet as on the review pages, but nothing goes on the review list.
          <ReviewSession
            key={`${collection.id}:${round.key}`}
            cards={roundCards}
            front={front}
            onFrontChange={setFront}
            defaultFront={DEFAULT_COLLECTION_FRONT}
            onPracticeMissed={(ids) =>
              setRound((previous) => ({
                key: previous.key + 1,
                ids
              }))
            }
            collection={{
              collectionId: isDefaultCollectionId(collection.id) ? undefined : collection.id,
              total: cards.length,
              onRestartAll: () =>
                setRound((previous) => ({
                  key: previous.key + 1,
                  ids: null
                }))
            }}
          />
        )}
        {!collection && ready && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.missing')}
          </Typography>
        )}
        {collection && (previous || next) && (
          <Stack
            direction={{
              xs: 'column',
              md: 'row'
            }}
            spacing={1.5}
            sx={{
              '&&': { mt: 4 },
              justifyContent: { md: 'space-between' }
            }}
          >
            <Box
              sx={{
                flex: { md: 1 },
                display: 'flex',
                justifyContent: {
                  xs: 'center',
                  md: 'flex-start'
                },
                order: {
                  xs: 2,
                  md: 1
                }
              }}
            >
              {previous && (
                <Button
                  component={RouterLink}
                  to={flashcardCollectionHref(previous.id, listTab)}
                  startIcon={<ArrowBackIcon />}
                  variant="text"
                  sx={{
                    px: 0,
                    textTransform: 'none'
                  }}
                >
                  {t('flashcards.previousCollection')}
                </Button>
              )}
            </Box>
            <Box
              sx={{
                flex: { md: 1 },
                display: 'flex',
                justifyContent: {
                  xs: 'center',
                  md: 'flex-end'
                },
                order: {
                  xs: 1,
                  md: 2
                }
              }}
            >
              {next && (
                <Button
                  component={RouterLink}
                  to={flashcardCollectionHref(next.id, listTab)}
                  endIcon={<ArrowForwardIcon />}
                  variant="text"
                  sx={{
                    px: 0,
                    textTransform: 'none'
                  }}
                >
                  {t('flashcards.nextCollection')}
                </Button>
              )}
            </Box>
          </Stack>
        )}
      </Stack>
    </PageContainer>
  );
}

export default CollectionDetail;
