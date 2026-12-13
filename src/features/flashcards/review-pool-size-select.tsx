'use client';

import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';
import { REVIEW_POOL_SIZES } from '@/constants/flashcards/srs.ts';
import {
  useFlashcardReviews,
  useReviewPoolSizes
} from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/** The numbers first, all (no limit) last. */
const POOL_SIZE_ORDER = [...REVIEW_POOL_SIZES.filter((size) => size > 0), 0];

type ReviewPoolSizeSelectProps = {
  kind: ReviewKind;
  /** Called after the size changes, so the page can start a fresh round. */
  onChange?: () => void;
};

/** How many cards this review page schedules per day (one row of radios); each page keeps its own choice. */
export function ReviewPoolSizeSelect({ kind, onChange }: ReviewPoolSizeSelectProps) {
  const { t } = useTranslation();
  const [sizes, setSizes] = useReviewPoolSizes();
  const { releasePools } = useFlashcardReviews();
  const labelId = `review-pool-size-${kind}`;

  const handleChange = (value: string) => {
    const size = Number(value);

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
    // One outlined box around the whole group, its label sitting on the top border like an outlined field.
    <FormControl
      component="fieldset"
      sx={{
        width: '100%',
        m: 0,
        px: 2,
        pb: 0.5,
        border: 1,
        borderColor: 'divider',
        borderRadius: 2
      }}
    >
      <FormLabel
        id={labelId}
        component="legend"
        sx={{
          px: 0.5,
          fontWeight: 600,
          color: 'text.primary',
          '&.Mui-focused': { color: 'text.primary' }
        }}
      >
        {t('flashcards.reviewPoolSize')}
      </FormLabel>
      <RadioGroup
        row
        aria-labelledby={labelId}
        value={String(sizes[kind] ?? 0)}
        onChange={(event) => handleChange(event.target.value)}
        sx={{
          // A phone: 3 even columns. From md: one row.
          display: { xs: 'grid', md: 'flex' },
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          columnGap: { xs: 2, md: 6 }
        }}
      >
        {POOL_SIZE_ORDER.map((size) => (
          <FormControlLabel
            key={size}
            value={String(size)}
            control={
              <Radio
                color="primary"
                sx={{ color: 'primary.main', '&:hover': { backgroundColor: 'transparent' } }}
              />
            }
            label={size > 0 ? String(size) : t('flashcards.reviewPoolSizeUnlimited')}
            // The longer "No limit" label takes the two columns left on the second row.
            sx={{ mr: 0, minWidth: 0, gridColumn: size > 0 ? undefined : 'span 2' }}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}
