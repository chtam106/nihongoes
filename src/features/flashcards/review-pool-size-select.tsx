'use client';

import FirstPageOutlined from '@mui/icons-material/FirstPageOutlined';
import LastPageOutlined from '@mui/icons-material/LastPageOutlined';
import { Box, Button, FormControl, FormLabel, IconButton, Tooltip } from '@mui/material';
import { reviewKindOf, type ReviewKind } from '@/constants/flashcards/collections.ts';
import { REVIEW_POOL_SIZE_STEP } from '@/constants/flashcards/srs.ts';
import {
  useFlashcardReviews,
  useReviewPoolSizes
} from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/** Stops every 50 cards, and the last stop is the whole list (no limit). */
function poolSizeStops(total: number) {
  const stops: number[] = [];

  for (let size = REVIEW_POOL_SIZE_STEP; size < total; size += REVIEW_POOL_SIZE_STEP) {
    stops.push(size);
  }
  stops.push(total);

  return stops;
}

/** A finger needs 48px: on a touch screen every button is at least 48x48. */
const TOUCH_TARGET_SX = {
  '@media (any-pointer: coarse)': {
    minWidth: 48,
    minHeight: 48
  }
} as const;

type ReviewPoolSizeSelectProps = {
  kind: ReviewKind;
  /** Called after the size changes, so the page can start a fresh round. */
  onChange?: () => void;
};

/**
 * How many cards this review page schedules per day: buttons that move -100, -50,
 * +50, +100, to the first stop (50) or to the last (every card of the page on the
 * list, which is no limit). Each page keeps its own choice. Hidden while the list
 * holds no more than one step.
 */
export function ReviewPoolSizeSelect({ kind, onChange }: ReviewPoolSizeSelectProps) {
  const { t } = useTranslation();
  const [sizes, setSizes] = useReviewPoolSizes();
  const { store, releasePools } = useFlashcardReviews();
  const labelId = `review-pool-size-${kind}`;
  const total = Object.keys(store.cards).filter((id) => reviewKindOf(id) === kind).length;

  if (total <= REVIEW_POOL_SIZE_STEP) {
    return null;
  }

  const saved = sizes[kind] ?? 0;
  const stops = poolSizeStops(total);
  // A saved size between two stops (the list shrank) shows as the stop under it.
  const value = saved > 0 && saved < total ? saved : total;
  const index = Math.max(
    0,
    stops.findLastIndex((stop) => stop <= value)
  );

  const commit = (size: number) => {
    setSizes((previous) => {
      const next = { ...previous };

      // The whole list is no limit, so cards added later are not held back.
      if (size < total) {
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
  const last = stops.length - 1;
  /** Moves to a stop, kept within the first and last. */
  const moveTo = (target: number) => commit(stops[Math.min(last, Math.max(0, target))]);
  /** -100, -50, +50 or +100: two or one stop down or up. */
  const stepButton = (steps: number) => (
    <Button
      key={steps}
      // Lower in red, higher in matcha, so the two sides read apart.
      color={steps < 0 ? 'error' : 'secondary'}
      // Down: off when the whole step does not fit (100 cannot go -100). Up: on until the
      // last stop, a step past it landing there (200 of 240 + 100 = 240).
      disabled={steps < 0 ? index + steps < 0 : index === last}
      onClick={() => moveTo(index + steps)}
      sx={[
        {
          minWidth: 0,
          px: 1,
          fontVariantNumeric: 'tabular-nums'
        },
        TOUCH_TARGET_SX
      ]}
    >
      {steps < 0 ? '-' : '+'}
      {Math.abs(steps) * REVIEW_POOL_SIZE_STEP}
    </Button>
  );

  return (
    // One outlined box, its label sitting on the top border like an outlined field.
    <FormControl
      component="fieldset"
      sx={{
        width: '100%',
        m: 0,
        px: 2,
        pb: 1,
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
        {t('flashcards.reviewPoolSize')}:{' '}
        <Box component="span" aria-live="polite" sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {/* The last stop saves no limit, so it says so rather than the total. */}
          {value >= total
            ? t('flashcards.reviewPoolSizeUnlimited')
            : t('flashcards.reviewPoolSizeValue', { count: value })}
        </Box>
      </FormLabel>
      {/* The number is in the label; lower buttons first, then higher. */}
      <Box
        role="group"
        aria-labelledby={labelId}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          // A small phone spreads the buttons across the box; wider screens keep them together.
          justifyContent: {
            xs: 'space-between',
            sm: 'flex-start'
          },
          gap: {
            xs: 0,
            sm: 0.5
          }
        }}
      >
        <Tooltip title={t('flashcards.reviewPoolSizeFirst')}>
          <span>
            <IconButton
              color="error"
              aria-label={t('flashcards.reviewPoolSizeFirst')}
              disabled={index === 0}
              onClick={() => moveTo(0)}
              sx={TOUCH_TARGET_SX}
            >
              <FirstPageOutlined />
            </IconButton>
          </span>
        </Tooltip>
        {[-2, -1].map((steps) => stepButton(steps))}
        {[1, 2].map((steps) => stepButton(steps))}
        <Tooltip title={t('flashcards.reviewPoolSizeLast')}>
          <span>
            <IconButton
              color="secondary"
              aria-label={t('flashcards.reviewPoolSizeLast')}
              disabled={index === last}
              onClick={() => moveTo(last)}
              sx={TOUCH_TARGET_SX}
            >
              <LastPageOutlined />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </FormControl>
  );
}
