'use client';

import { useMemo, useState } from 'react';
import ExpandMoreOutlined from '@mui/icons-material/ExpandMoreOutlined';
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography
} from '@mui/material';
import type { ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import { isDefaultCollectionId } from '@/constants/flashcards/collections.ts';
import { groupDefaultCollections } from '@/constants/flashcards/default-collection-groups.ts';
import { notifyReviewRemoved } from '@/features/flashcards/review-toast.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type ReviewRemoveDialogProps = {
  /** Every card of this review page that is on the list. */
  cards: readonly ResolvableFlashcard[];
  open: boolean;
  onClose: () => void;
  /** Called after the cards are off the review list, so the session can start over. */
  onRemoved?: () => void;
};

type LessonSection = { id: string; title: string; cards: ResolvableFlashcard[] };

type LevelSection = { key: string; title: string; lessons: LessonSection[] };

type TickRowProps = {
  ids: readonly string[];
  selected: ReadonlySet<string>;
  onToggle: (ids: readonly string[], on: boolean) => void;
  bold?: boolean;
  children: React.ReactNode;
};

/** A checkbox row that ticks, or clears, every card id under it. */
function TickRow({ ids, selected, onToggle, bold = false, children }: TickRowProps) {
  const count = ids.filter((id) => selected.has(id)).length;
  const all = ids.length > 0 && count === ids.length;

  return (
    <Box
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
        checked={all}
        indeterminate={count > 0 && !all}
        onChange={() => onToggle(ids, !all)}
        sx={{ flexShrink: 0 }}
      />
      <Typography
        component="span"
        sx={{ minWidth: 0, overflowWrap: 'break-word', fontWeight: bold ? 600 : undefined }}
      >
        {children}
      </Typography>
    </Box>
  );
}

/** A built-in name starts with its group (`N5 | Bài 1: ...`), which the level heading shows. */
function lessonTitle(id: string, name: string) {
  const separator = name.indexOf(' | ');

  return isDefaultCollectionId(id) && separator >= 0 ? name.slice(separator + 3) : name;
}

/**
 * Take cards off the review list: cards are grouped by level and lesson, tick
 * one or more (a lesson, a level, or all), then confirm in a second modal
 * before anything is removed.
 */
export function ReviewRemoveDialog({ cards, open, onClose, onRemoved }: ReviewRemoveDialogProps) {
  const { locale, t } = useTranslation();
  const { collections } = useFlashcardCollections();
  const { removeAll } = useFlashcardReviews();
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [openLevels, setOpenLevels] = useState<ReadonlySet<string>>(new Set());
  const [openLessons, setOpenLessons] = useState<ReadonlySet<string>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);

  const levels = useMemo<LevelSection[]>(() => {
    const wanted = new Map(cards.map((card) => [card.id, card]));
    const placed = new Set<string>();
    const take = (collectionCards: readonly { id: string }[]) => {
      const taken: ResolvableFlashcard[] = [];

      for (const { id } of collectionCards) {
        const card = wanted.get(id);

        if (card && !placed.has(id)) {
          placed.add(id);
          taken.push(card);
        }
      }

      return taken;
    };
    const lessonsOf = (list: typeof collections) =>
      list
        .map((collection) => ({
          id: collection.id,
          title: lessonTitle(collection.id, collection.name),
          cards: take(collection.cards)
        }))
        .filter((lesson) => lesson.cards.length > 0);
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
    const rest = cards.filter((card) => !placed.has(card.id));
    const result = [...builtin];

    if (mine.length > 0) {
      result.push({ key: 'mine', title: t('flashcards.myCollections'), lessons: mine });
    }

    if (rest.length > 0) {
      result.push({
        key: 'rest',
        title: locale === 'vi' ? 'Khác' : 'Other',
        lessons: [{ id: 'rest', title: '', cards: rest }]
      });
    }

    return result;
  }, [cards, collections, locale, t]);

  const allIds = cards.map((card) => card.id);
  const allSelected = allIds.length > 0 && allIds.every((id) => selected.has(id));
  const someSelected = selected.size > 0 && !allSelected;

  const setIds = (ids: readonly string[], on: boolean) => {
    setSelected((previous) => {
      const next = new Set(previous);

      for (const id of ids) {
        if (on) {
          next.add(id);
        } else {
          next.delete(id);
        }
      }

      return next;
    });
  };

  const toggleLevel = (key: string) => {
    setOpenLevels((previous) => {
      const next = new Set(previous);

      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      return next;
    });
  };

  const toggleLesson = (id: string) => {
    setOpenLessons((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  const handleRemove = () => {
    const ids = allIds.filter((id) => selected.has(id));

    removeAll(ids);
    notifyReviewRemoved(ids.length);
    setConfirmOpen(false);
    onClose();
    onRemoved?.();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        slotProps={{
          transition: {
            onExited: () => {
              setSelected(new Set());
              setOpenLevels(new Set());
              setOpenLessons(new Set());
            }
          }
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600 }}>{t('flashcards.reviewRemoveTitle')}</DialogTitle>
        <DialogContent>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            {t('flashcards.reviewRemoveLead')}
          </Typography>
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
              checked={allSelected}
              indeterminate={someSelected}
              onChange={() => setIds(allIds, !allSelected)}
              sx={{ flexShrink: 0 }}
            />
            <Typography component="span" sx={{ fontWeight: 600 }}>
              {t('flashcards.reviewRemoveAll', { count: cards.length })}
            </Typography>
          </Box>
          {levels.map((level) => {
            const levelIds = level.lessons.flatMap((lesson) => lesson.cards.map((card) => card.id));
            const expanded = openLevels.has(level.key);

            return (
              <Box key={level.key} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <TickRow ids={levelIds} selected={selected} onToggle={setIds} bold>
                      {level.title} ({levelIds.length})
                    </TickRow>
                  </Box>
                  <Button
                    aria-expanded={expanded}
                    aria-label={level.title}
                    onClick={() => toggleLevel(level.key)}
                    sx={{ minWidth: 48, minHeight: 48, color: 'text.secondary' }}
                  >
                    <ExpandMoreOutlined sx={{ transform: expanded ? 'rotate(180deg)' : 'none' }} />
                  </Button>
                </Box>
                {expanded &&
                  level.lessons.map((lesson) => (
                    <Box key={lesson.id} sx={{ pl: 3 }}>
                      {lesson.title && (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <TickRow
                              ids={lesson.cards.map((card) => card.id)}
                              selected={selected}
                              onToggle={setIds}
                              bold
                            >
                              {lesson.title} ({lesson.cards.length})
                            </TickRow>
                          </Box>
                          <Button
                            aria-expanded={openLessons.has(lesson.id)}
                            aria-label={lesson.title}
                            onClick={() => toggleLesson(lesson.id)}
                            sx={{ minWidth: 48, minHeight: 48, color: 'text.secondary' }}
                          >
                            <ExpandMoreOutlined
                              sx={{
                                transform: openLessons.has(lesson.id) ? 'rotate(180deg)' : 'none'
                              }}
                            />
                          </Button>
                        </Box>
                      )}
                      {(!lesson.title || openLessons.has(lesson.id)) &&
                        lesson.cards.map((card) => (
                          <Box key={card.id} sx={{ pl: lesson.title ? 3 : 0 }}>
                            <TickRow ids={[card.id]} selected={selected} onToggle={setIds}>
                              {card.item.kanji ?? card.item.kana} - {card.item.meaning[locale]}
                            </TickRow>
                          </Box>
                        ))}
                    </Box>
                  ))}
              </Box>
            );
          })}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={selected.size === 0}
            onClick={() => setConfirmOpen(true)}
            sx={{ textTransform: 'none' }}
          >
            {t('flashcards.reviewRemoveAction', { count: selected.size })}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>
          {t('flashcards.reviewRemoveConfirmTitle')}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t('flashcards.reviewRemoveConfirmBody', { count: selected.size })}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setConfirmOpen(false)} sx={{ textTransform: 'none' }}>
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
