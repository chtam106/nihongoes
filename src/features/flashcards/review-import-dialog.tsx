'use client';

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
  isDefaultCollectionId,
  reviewKindOf,
  type FlashcardCollection,
  type ReviewKind
} from '@/constants/flashcards/collections.ts';
import {
  defaultCollectionGroupKey,
  groupDefaultCollections,
  type DefaultCollectionGroup
} from '@/constants/flashcards/default-collection-groups.ts';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

const MINE_GROUP_KEY = 'mine';
const DEFAULT_GROUP_KEY = 'n5';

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
  /** Only cards of this kind are added: the vocabulary or the grammar review list. */
  kind: ReviewKind;
  open: boolean;
  onClose: () => void;
  /** Called after the cards are on the review list, so the session can start over. */
  onImported?: () => void;
};

/**
 * Put whole lessons (collections) on the review list at once: pick a group,
 * tick one or more of its collections, then add every card, due today.
 */
export function ReviewImportDialog({ kind, open, onClose, onImported }: ReviewImportDialogProps) {
  const { t, locale } = useTranslation();
  const { collections: allCollections } = useFlashcardCollections();
  const { store, addAll } = useFlashcardReviews();
  // Each collection keeps only this page's kind of card; one left with none is not offered.
  const collections = useMemo<FlashcardCollection[]>(
    () =>
      allCollections.map((collection) => ({
        ...collection,
        cards: collection.cards.filter((card) => reviewKindOf(card.id) === kind)
      })),
    [allCollections, kind]
  );
  const groups = useMemo<DefaultCollectionGroup[]>(() => {
    const withCards = collections.filter((collection) => collection.cards.length > 0);
    const mine = withCards.filter((collection) => !isDefaultCollectionId(collection.id));
    const builtin = groupDefaultCollections(
      withCards.filter((collection) => isDefaultCollectionId(collection.id)),
      locale
    );

    return mine.length > 0
      ? [
          { key: MINE_GROUP_KEY, title: t('flashcards.myCollections'), collections: mine },
          ...builtin
        ]
      : builtin;
  }, [collections, locale, t]);
  const [groupKey, setGroupKey] = useState(DEFAULT_GROUP_KEY);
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
    setGroupKey(event.target.value);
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
      <DialogTitle sx={{ fontWeight: 600 }}>{t('flashcards.reviewImportTitle')}</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.reviewImportLead')}
          </Typography>
          {group && (
            <FormControl size="small" sx={{ minWidth: 220, alignSelf: 'flex-start' }}>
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
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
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
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          {t('flashcards.cancel')}
        </Button>
        <Button
          variant="contained"
          disabled={newCardIds.length === 0}
          onClick={handleAdd}
          sx={{ textTransform: 'none' }}
        >
          {t('flashcards.reviewImportAdd')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
