'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  type SelectChangeEvent
} from '@mui/material';
import {
  flashcardCard,
  isDefaultCollectionId,
  reviewKindOf,
  type FlashcardCard,
  type FlashcardCollection,
  type ReviewKind
} from '@/constants/flashcards/collections.ts';
import {
  defaultCollectionGroupKey,
  groupDefaultCollections,
  type DefaultCollectionGroup
} from '@/constants/flashcards/default-collection-groups.ts';
import { isCourseLevel } from '@/constants/courses/levels.ts';
import {
  REVIEW_KIND_IMPORT_ALONG,
  REVIEW_KIND_IMPORT_GROUPS,
  REVIEW_KIND_IMPORT_KEYS
} from '@/constants/flashcards/review-kinds.ts';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { DialogCloseButton } from '@/components/dialog-close-button';
import { HintText } from '@/components/hint-text';
import { storageKey } from '@/constants/site.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

const DEFAULT_GROUP_KEY = 'n5';

/** The group last picked in this dialog, per review page: `{ vocab: 'n4' }` (synced with the settings). */
const REVIEW_IMPORT_GROUP_KEY = storageKey('REVIEW_IMPORT_GROUP');

const NO_IMPORT_GROUPS: Record<string, string> = {};

function sanitizeImportGroups(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return NO_IMPORT_GROUPS;
  }

  return Object.fromEntries(
    Object.entries(value).filter(([, group]) => typeof group === 'string' && group.length < 100)
  ) as Record<string, string>;
}

/**
 * A built-in name starts with its group (`N5 | Bài 1: ...`), which the group
 * Select already shows, so drop that part. A radical block keeps its label
 * (`Bộ thủ kanji 1-20`), since a bare range says nothing. Custom names stay
 * as they are.
 */
function nameWithoutGroup(id: string, name: string) {
  const separator = name.indexOf(' | ');

  if (!isDefaultCollectionId(id) || separator < 0) {
    return name;
  }

  if (defaultCollectionGroupKey(id) === 'radicals') {
    return name.replace(' | ', ' ');
  }

  return name.slice(separator + 3);
}

type ReviewImportDialogProps = {
  /** Only cards of this kind are added: the vocabulary, kanji or grammar review list. */
  kind: ReviewKind;
  /** Cards added along with a card (a kanji's example words), keyed by that card's id. */
  relatedCardIds?: Readonly<Record<string, readonly string[]>>;
  open: boolean;
  onClose: () => void;
  /** Called after the cards are on the review list, so the session can start over. */
  onImported?: () => void;
};

/** The note naming the review page a lesson import also fills. */
const REVIEW_IMPORT_ALONG_NOTE_KEYS: Partial<Record<ReviewKind, string>> = {
  vocab: 'flashcards.reviewImportAlongGrammar',
  grammar: 'flashcards.reviewImportAlongVocab'
};

/** A collection's cards of the given kinds, each followed by its related cards (a kanji's example words). */
function importCards(
  cards: readonly FlashcardCard[],
  kinds: readonly ReviewKind[],
  relatedCardIds: Readonly<Record<string, readonly string[]>> | undefined
): FlashcardCard[] {
  const seen = new Set<string>();
  const result: FlashcardCard[] = [];

  for (const card of cards) {
    if (!kinds.includes(reviewKindOf(card.id))) {
      continue;
    }

    const related = (relatedCardIds?.[card.id] ?? []).flatMap((id) => flashcardCard(id) ?? []);

    for (const item of [card, ...related]) {
      if (!seen.has(item.id) && kinds.includes(reviewKindOf(item.id))) {
        seen.add(item.id);
        result.push(item);
      }
    }
  }

  return result;
}

/**
 * Put whole lessons (collections) on the review list at once: pick a group,
 * tick one or more of its collections, then add every card, due today.
 * A kanji brings its example words along.
 */
export function ReviewImportDialog({
  kind,
  relatedCardIds,
  open,
  onClose,
  onImported
}: ReviewImportDialogProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const { collections: allCollections } = useFlashcardCollections();
  const { store, addAll } = useFlashcardReviews();
  // Each collection keeps this page's kind of card plus the kinds it brings along (a lesson's
  // vocabulary and grammar go together); one with none of this page's kind is not offered.
  const collections = useMemo<FlashcardCollection[]>(
    () =>
      allCollections
        .filter((collection) => collection.cards.some((card) => reviewKindOf(card.id) === kind))
        .map((collection) => ({
          ...collection,
          cards: importCards(
            collection.cards,
            [kind, ...(REVIEW_KIND_IMPORT_ALONG[kind] ?? [])],
            relatedCardIds
          )
        })),
    [allCollections, kind, relatedCardIds]
  );
  const groups = useMemo<DefaultCollectionGroup[]>(() => {
    const withCards = collections.filter((collection) => collection.cards.length > 0);

    // Only built-in lessons are offered. Your own collections cannot go on the review list.
    // Words come only from the JLPT courses, not the alphabet.
    return groupDefaultCollections(
      withCards.filter((collection) => isDefaultCollectionId(collection.id)),
      locale
    ).filter((item) => kind !== 'vocab' || isCourseLevel(item.key));
  }, [collections, kind, locale]);
  const [savedGroups, setSavedGroups] = usePersistentState(
    REVIEW_IMPORT_GROUP_KEY,
    NO_IMPORT_GROUPS,
    sanitizeImportGroups
  );
  const groupKey = savedGroups[kind] ?? REVIEW_KIND_IMPORT_GROUPS[kind] ?? DEFAULT_GROUP_KEY;
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];
  const newCardIds = [
    ...new Set(
      collections
        .filter((collection) => selected.has(collection.id))
        .flatMap((collection) => collection.cards.map((card) => card.id))
    )
  ].filter((id) => !(id in store.cards));
  // A lesson whose every card is already on the list has nothing to add: it shows ticked and locked.
  const isOnList = (collection: { cards: readonly { id: string }[] }) =>
    collection.cards.every((card) => card.id in store.cards);
  const groupIds =
    group?.collections
      .filter((collection) => !isOnList(collection))
      .map((collection) => collection.id) ?? [];
  const wholeGroup = groupIds.length > 0 && groupIds.every((id) => selected.has(id));
  const someOfGroup = groupIds.some((id) => selected.has(id));

  const toggle = (id: string) => {
    setSelected((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  const toggleGroup = () => {
    setSelected((previous) => {
      const next = new Set(previous);

      for (const id of groupIds) {
        if (wholeGroup) {
          next.delete(id);
        } else {
          next.add(id);
        }
      }

      return next;
    });
  };

  const handleGroupChange = (event: SelectChangeEvent) => {
    const next = event.target.value;

    setSavedGroups((previous) => ({
      ...previous,
      [kind]: next
    }));
  };

  const handleAdd = () => {
    addAll(newCardIds);
    onClose();
    onImported?.();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{ transition: { onExited: () => setSelected(new Set()) } }}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle
        sx={{
          fontWeight: 600,
          pr: 7
        }}
      >
        {t(REVIEW_KIND_IMPORT_KEYS[kind])}
      </DialogTitle>
      <DialogCloseButton onClick={onClose} />
      <DialogContent>
        <Stack spacing={2}>
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.reviewImportLead')}
          </Typography>
          {/* A lesson's vocabulary and grammar go on their own review pages together. */}
          {kind in REVIEW_IMPORT_ALONG_NOTE_KEYS && (
            <HintText sx={{ mt: -1 }}>{t(REVIEW_IMPORT_ALONG_NOTE_KEYS[kind] ?? '')}</HintText>
          )}
          {group && (
            <FormControl
              size="small"
              sx={{
                minWidth: 220,
                alignSelf: 'flex-start'
              }}
            >
              <InputLabel id="review-import-group-label">
                {t('flashcards.reviewImportGroup')}
              </InputLabel>
              <Select
                labelId="review-import-group-label"
                value={group.key}
                label={t('flashcards.reviewImportGroup')}
                onChange={handleGroupChange}
              >
                {groups.map((item) => (
                  <MenuItem key={item.key} value={item.key}>
                    {item.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          {group && (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box
                component="label"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  py: 0.5,
                  borderBottom: 1,
                  borderColor: 'divider',
                  cursor: 'pointer'
                }}
              >
                <Checkbox
                  checked={wholeGroup || groupIds.length === 0}
                  disabled={groupIds.length === 0}
                  indeterminate={someOfGroup && !wholeGroup}
                  onChange={toggleGroup}
                  sx={{ flexShrink: 0 }}
                />
                <Typography component="span" sx={{ fontWeight: 600 }}>
                  {t('flashcards.reviewImportAllGroup')}
                </Typography>
              </Box>
              {group.collections.map((collection) => {
                const onList = isOnList(collection);

                return (
                  <Box
                    key={collection.id}
                    component="label"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      py: 0.5,
                      minWidth: 0,
                      cursor: onList ? 'default' : 'pointer'
                    }}
                  >
                    <Checkbox
                      checked={onList || selected.has(collection.id)}
                      disabled={onList}
                      onChange={() => toggle(collection.id)}
                      sx={{ flexShrink: 0 }}
                    />
                    <Typography
                      component="span"
                      sx={{
                        minWidth: 0,
                        overflowWrap: 'break-word',
                        color: onList ? 'text.disabled' : undefined
                      }}
                    >
                      {nameWithoutGroup(collection.id, collection.name)}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          )}
        </Stack>
      </DialogContent>
      <DialogActions
        sx={{
          px: 3,
          pb: 2
        }}
      >
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          {t('flashcards.cancel')}
        </Button>
        <Button
          variant="contained"
          disabled={newCardIds.length === 0}
          onClick={handleAdd}
          sx={{ textTransform: 'none' }}
        >
          {t('flashcards.reviewImportAction', { count: newCardIds.length })}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
