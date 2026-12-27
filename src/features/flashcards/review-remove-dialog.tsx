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
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography
} from '@mui/material';
import { DialogCloseButton } from '@/components/dialog-close-button';
import { isDefaultCollectionId } from '@/constants/flashcards/collections.ts';
import { groupDefaultCollections } from '@/constants/flashcards/default-collection-groups.ts';
import { notifyReviewRemoved } from '@/features/flashcards/review-toast.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type ReviewRemoveDialogProps = {
  /**
   * Every card id of this review page on the list, including ids nothing resolves any more
   * (a card from a deleted collection or a course change), so Remove all clears the page.
   */
  cardIds: readonly string[];
  open: boolean;
  onClose: () => void;
  /** Called after the cards are off the review list, so the session can start over. */
  onRemoved?: () => void;
};

type LessonSection = { id: string; title: string; cardIds: string[] };

type LevelSection = { key: string; title: string; lessons: LessonSection[] };

/** A built-in name starts with its group (`N5 | Bài 1: ...`), which the level Select shows. */
function lessonTitle(id: string, name: string) {
  const separator = name.indexOf(' | ');

  if (!isDefaultCollectionId(id) || separator < 0) {
    return name;
  }

  return id.startsWith('default-radicals') ? name.replace(' | ', ' ') : name.slice(separator + 3);
}

/**
 * Take whole lessons off the review list: pick a level, tick one or more of its
 * lessons, then confirm in a second modal before anything is removed.
 */
export function ReviewRemoveDialog({ cardIds, open, onClose, onRemoved }: ReviewRemoveDialogProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const { collections } = useFlashcardCollections();
  const { removeAll } = useFlashcardReviews();
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [levelKey, setLevelKey] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [everything, setEverything] = useState(false);

  // Each lesson lists only its cards that are on the review list; a card shows under one lesson.
  const levels = useMemo<LevelSection[]>(() => {
    const wanted = new Set(cardIds);
    const placed = new Set<string>();
    const lessonsOf = (list: typeof collections) =>
      list
        .map((collection) => {
          const cardIds = collection.cards
            .map((card) => card.id)
            .filter((id) => wanted.has(id) && !placed.has(id));

          cardIds.forEach((id) => placed.add(id));

          return {
            id: collection.id,
            title: lessonTitle(collection.id, collection.name),
            cardIds
          };
        })
        .filter((lesson) => lesson.cardIds.length > 0);
    const builtin = groupDefaultCollections(
      collections.filter((collection) => isDefaultCollectionId(collection.id)),
      locale
    )
      .map((group) => ({
        key: group.key,
        title: group.title,
        lessons: lessonsOf(group.collections)
      }))
      .filter((group) => group.lessons.length > 0);
    const mine = lessonsOf(
      collections.filter((collection) => !isDefaultCollectionId(collection.id))
    );
    const rest = cardIds.filter((id) => !placed.has(id));
    const result = [...builtin];

    if (mine.length > 0) {
      result.push({
        key: 'mine',
        title: t('flashcards.myCollections'),
        lessons: mine
      });
    }

    if (rest.length > 0) {
      const title = t('flashcards.otherCards');

      result.push({
        key: 'rest',
        title,
        lessons: [
          {
            id: 'rest',
            title,
            cardIds: rest
          }
        ]
      });
    }

    return result;
  }, [cardIds, collections, locale, t]);

  const level = levels.find((item) => item.key === levelKey) ?? levels[0];
  const levelIds = level?.lessons.map((lesson) => lesson.id) ?? [];
  const wholeLevel = levelIds.length > 0 && levelIds.every((id) => selected.has(id));
  const someOfLevel = levelIds.some((id) => selected.has(id));
  const pickedIds = levels
    .flatMap((item) => item.lessons)
    .filter((lesson) => selected.has(lesson.id))
    .flatMap((lesson) => lesson.cardIds);
  const removeIds = everything
    ? levels.flatMap((item) => item.lessons).flatMap((lesson) => lesson.cardIds)
    : pickedIds;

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

  const toggleLevel = () => {
    setSelected((previous) => {
      const next = new Set(previous);

      for (const id of levelIds) {
        if (wholeLevel) {
          next.delete(id);
        } else {
          next.add(id);
        }
      }

      return next;
    });
  };

  const allIds = levels.flatMap((item) => item.lessons);

  const handleRemoveAll = () => {
    setEverything(true);
    setConfirmOpen(true);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    setEverything(false);
  };

  const handleRemove = () => {
    removeAll(removeIds);
    notifyReviewRemoved(removeIds.length);
    closeConfirm();
    onClose();
    onRemoved?.();
  };

  return (
    <>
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
          {t('flashcards.reviewRemoveTitle')}
        </DialogTitle>
        <DialogCloseButton onClick={onClose} />
        <DialogContent>
          <Stack spacing={2}>
            <Typography variant="body1" color="text.secondary">
              {t('flashcards.reviewRemoveLead')}
            </Typography>
            {level && (
              <FormControl
                size="small"
                sx={{
                  minWidth: 220,
                  alignSelf: 'flex-start'
                }}
              >
                <InputLabel id="review-remove-group-label">
                  {t('flashcards.reviewImportGroup')}
                </InputLabel>
                <Select
                  labelId="review-remove-group-label"
                  value={level.key}
                  label={t('flashcards.reviewImportGroup')}
                  onChange={(event) => setLevelKey(event.target.value)}
                >
                  {levels.map((item) => (
                    <MenuItem key={item.key} value={item.key}>
                      {item.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
            {level && (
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
                    checked={wholeLevel}
                    indeterminate={someOfLevel && !wholeLevel}
                    onChange={toggleLevel}
                    sx={{ flexShrink: 0 }}
                  />
                  <Typography component="span" sx={{ fontWeight: 600 }}>
                    {t('flashcards.reviewImportAllGroup')}
                  </Typography>
                </Box>
                {level.lessons.map((lesson) => (
                  <Box
                    key={lesson.id}
                    component="label"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      py: 0.5,
                      minWidth: 0,
                      cursor: 'pointer'
                    }}
                  >
                    <Checkbox
                      checked={selected.has(lesson.id)}
                      onChange={() => toggle(lesson.id)}
                      sx={{ flexShrink: 0 }}
                    />
                    <Typography
                      component="span"
                      sx={{
                        minWidth: 0,
                        overflowWrap: 'break-word'
                      }}
                    >
                      {lesson.title}
                    </Typography>
                  </Box>
                ))}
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
          <Button
            color="error"
            disabled={allIds.length === 0}
            onClick={handleRemoveAll}
            sx={{
              textTransform: 'none',
              mr: 'auto'
            }}
          >
            {t('flashcards.reviewRemoveEverything')}
          </Button>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={pickedIds.length === 0}
            onClick={() => setConfirmOpen(true)}
            sx={{ textTransform: 'none' }}
          >
            {t('flashcards.reviewRemoveAction', { count: pickedIds.length })}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={confirmOpen} onClose={closeConfirm} maxWidth="xs" fullWidth>
        <DialogTitle
          sx={{
            fontWeight: 600,
            pr: 7
          }}
        >
          {everything
            ? t('flashcards.reviewRemoveAllTitle')
            : t('flashcards.reviewRemoveConfirmTitle')}
        </DialogTitle>
        <DialogCloseButton onClick={closeConfirm} />
        <DialogContent>
          <DialogContentText>
            {everything
              ? t('flashcards.reviewRemoveAllBody', { count: removeIds.length })
              : t('flashcards.reviewRemoveConfirmBody', { count: removeIds.length })}
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2
          }}
        >
          <Button onClick={closeConfirm} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleRemove}
            sx={{ textTransform: 'none' }}
          >
            {t('flashcards.reviewRemoveConfirm')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
