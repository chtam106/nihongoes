'use client';

import { FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from '@mui/material';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';
import { REVIEW_POOL_SIZES } from '@/constants/flashcards/srs.ts';
import {
  useFlashcardReviews,
  useReviewPoolSizes
} from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type ReviewPoolSizeSelectProps = {
  kind: ReviewKind;
  /** Called after the size changes, so the page can start a fresh round. */
  onChange?: () => void;
};

/** How many cards this review page schedules per day; each page keeps its own choice. */
export function ReviewPoolSizeSelect({ kind, onChange }: ReviewPoolSizeSelectProps) {
  const { t } = useTranslation();
  const [sizes, setSizes] = useReviewPoolSizes();
  const { releasePools } = useFlashcardReviews();
  const labelId = `review-pool-size-${kind}`;

  const handleChange = (event: SelectChangeEvent<number>) => {
    const size = Number(event.target.value);

    setSizes((previous) => {
      const next = { ...previous };

      if (size > 0) {
        next[kind] = size;
      } else {
        delete next[kind];
      }

      return next;
    });
    // Start again from each card's own day; the new size packs them from there.
    releasePools(kind);
    onChange?.();
  };

  return (
    <FormControl size="small" sx={{ alignSelf: 'flex-start', minWidth: 200 }}>
      <InputLabel id={labelId}>{t('flashcards.reviewPoolSize')}</InputLabel>
      <Select<number>
        labelId={labelId}
        value={sizes[kind] ?? 0}
        label={t('flashcards.reviewPoolSize')}
        onChange={handleChange}
      >
        {REVIEW_POOL_SIZES.map((size) => (
          <MenuItem key={size} value={size}>
            {size > 0
              ? t('flashcards.reviewPoolSizeOption', { count: size })
              : t('flashcards.reviewPoolSizeUnlimited')}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
