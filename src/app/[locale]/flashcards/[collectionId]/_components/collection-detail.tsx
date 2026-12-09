'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlaylistAddOutlined from '@mui/icons-material/PlaylistAddOutlined';
import PlaylistRemoveOutlined from '@mui/icons-material/PlaylistRemoveOutlined';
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
import { LocaleLink as RouterLink } from '@/components/locale-link';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { FlashcardAsideSection } from '@/components/flashcard-study-layout';
import { PageContainer } from '@/components/page-container';
import {
  flashcardCollectionHref,
  flashcardsListPath,
  parseFlashcardsListTabParam,
  FLASHCARDS_RETURN_TAB_QUERY
} from '@/app/[locale]/flashcards/_components/flashcards-list-tab.ts';
import { adjacentDefaultCollections } from '@/constants/flashcards/default-collection-groups.ts';
import { studyFlashcards, type ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import {
  DEFAULT_COLLECTION_FRONT,
  FLASHCARD_COLLECTIONS_FRONT_KEY,
  isDefaultCollectionId,
  sanitizeCollectionFront,
  type DefaultCollection
} from '@/constants/flashcards/collections.ts';
import {
  FlashcardDefaultsProvider,
  useFlashcardDefaults
} from '@/features/flashcards/flashcard-defaults.tsx';
import { VocabFlashcards } from '@/components/vocab-flashcards';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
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

type CollectionStudyProps = {
  collectionId: string;
};

function CollectionStudy({ collectionId }: CollectionStudyProps) {
  const { locale, t } = useTranslation();
  const searchParams = useSearchParams();
  const listTab =
    parseFlashcardsListTabParam(searchParams.get(FLASHCARDS_RETURN_TAB_QUERY)) ?? 'mine';
  const ready = useClientReady();
  const { collections } = useFlashcardCollections();
  const { resolveCards } = useFlashcardDefaults();
  const [front, setFront] = usePersistentState<FlashcardFront>(
    FLASHCARD_COLLECTIONS_FRONT_KEY,
    DEFAULT_COLLECTION_FRONT,
    sanitizeCollectionFront
  );
  const { store: reviews, add, addAll, removeAll } = useFlashcardReviews();
  const [confirmRemoveAll, setConfirmRemoveAll] = useState(false);
  const collection = collections.find((item) => item.id === collectionId) ?? null;
  const cards = useMemo(
    () => (collection ? studyFlashcards(collection.cards, resolveCards) : []),
    [collection, resolveCards]
  );
  const { previous, next } = adjacentDefaultCollections(collections, collectionId, locale);
  const onListCount = cards.filter((card) => card.id in reviews.cards).length;

  const allOnList = onListCount === cards.length;
  // `short`: in the side panel, under its "Review list" title, so the labels drop
  // the words the title already says and each button fills the box, text left.
  const reviewButtons = (short: boolean) => {
    const sx = short
      ? { textTransform: 'none', fontWeight: 600, justifyContent: 'flex-start', px: 1 }
      : { textTransform: 'none', fontWeight: 600 };
    const addLabel = short
      ? t(allOnList ? 'flashcards.studyAllAdded' : 'flashcards.studyAddAll')
      : t(allOnList ? 'flashcards.reviewAllOnList' : 'flashcards.reviewAddAll');

    return (
      <>
        <Button
          startIcon={<PlaylistAddOutlined />}
          disabled={allOnList}
          fullWidth={short}
          onClick={() => addAll(cards.map((card) => card.id))}
          sx={sx}
        >
          {addLabel}
        </Button>
        <Button
          startIcon={<PlaylistRemoveOutlined />}
          disabled={onListCount === 0}
          fullWidth={short}
          onClick={() => setConfirmRemoveAll(true)}
          sx={sx}
        >
          {short ? t('flashcards.studyRemoveAll') : t('flashcards.reviewRemoveAll')}
        </Button>
      </>
    );
  };

  return (
    <PageContainer bottomGutter>
      <Stack spacing={2}>
        <Stack spacing={0.5}>
          <PageBreadcrumb
            title={collection?.name ?? ''}
            items={[{ label: t('flashcards.title'), to: flashcardsListPath(listTab) }]}
          />
          {/* Right under the collection name, left-aligned with it (text buttons pull in
              their padding). From lg they sit in the side panel instead. */}
          {collection && cards.length > 0 && ready && (
            <Box
              sx={{
                display: { xs: 'flex', lg: 'none' },
                flexDirection: 'column',
                alignItems: 'flex-start',
                ml: -1
              }}
            >
              {reviewButtons(false)}
            </Box>
          )}
        </Stack>
        <Dialog
          open={confirmRemoveAll}
          onClose={() => setConfirmRemoveAll(false)}
          aria-labelledby="remove-all-title"
        >
          <DialogTitle id="remove-all-title">{t('flashcards.reviewRemoveAllTitle')}</DialogTitle>
          <DialogContent>
            <Typography variant="body1">
              {t('flashcards.reviewRemoveAllBody', { count: onListCount })}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmRemoveAll(false)}>
              {t('flashcards.reviewRemoveAllKeep')}
            </Button>
            <Button
              color="error"
              onClick={() => {
                removeAll(cards.map((card) => card.id));
                setConfirmRemoveAll(false);
              }}
            >
              {t('flashcards.reviewRemoveAllConfirm')}
            </Button>
          </DialogActions>
        </Dialog>
        {collection && cards.length === 0 && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.studyEmpty')}
          </Typography>
        )}
        {collection && cards.length > 0 && ready && (
          <VocabFlashcards
            key={collection.id}
            cards={cards}
            locale={locale}
            front={front}
            onFrontChange={setFront}
            onSwipeRight={(card) => add(card.id)}
            asideExtra={
              <FlashcardAsideSection title={t('flashcards.studyReviewList')}>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                  {t('flashcards.studyReviewListCount', {
                    count: onListCount,
                    total: cards.length
                  })}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', mx: -1 }}>
                  {reviewButtons(true)}
                </Box>
              </FlashcardAsideSection>
            }
            collectionId={isDefaultCollectionId(collection.id) ? undefined : collection.id}
            loop
          />
        )}
        {!collection && ready && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.missing')}
          </Typography>
        )}
        {collection && (previous || next) && (
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={1.5}
            sx={{ '&&': { mt: 4 }, justifyContent: { md: 'space-between' } }}
          >
            <Box
              sx={{
                flex: { md: 1 },
                display: 'flex',
                justifyContent: { xs: 'center', md: 'flex-start' },
                order: { xs: 2, md: 1 }
              }}
            >
              {previous && (
                <Button
                  component={RouterLink}
                  to={flashcardCollectionHref(previous.id, listTab)}
                  startIcon={<ArrowBackIcon />}
                  variant="text"
                  sx={{ px: 0, textTransform: 'none' }}
                >
                  {t('flashcards.previousCollection')}
                </Button>
              )}
            </Box>
            <Box
              sx={{
                flex: { md: 1 },
                display: 'flex',
                justifyContent: { xs: 'center', md: 'flex-end' },
                order: { xs: 1, md: 2 }
              }}
            >
              {next && (
                <Button
                  component={RouterLink}
                  to={flashcardCollectionHref(next.id, listTab)}
                  endIcon={<ArrowForwardIcon />}
                  variant="text"
                  sx={{ px: 0, textTransform: 'none' }}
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
