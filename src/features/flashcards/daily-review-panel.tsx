'use client';

import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { LinkRow } from '@/components/link-row';
import { dayNumber, dueCardIds } from '@/constants/flashcards/srs.ts';
import { routes } from '@/constants/routes.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type DailyReviewPanelProps = {
  /** Hide the row until the learner has cards on the review list (e.g. on the home page). */
  hideUntilStarted?: boolean;
  /** Sakura tonal fill so the row stands out (home page, `/flashcards`). */
  highlight?: boolean;
};

/**
 * One compact row linking to the daily review: today's due count, or, before
 * any card is on the list, a nudge to add lessons there.
 */
export function DailyReviewPanel({
  hideUntilStarted = false,
  highlight = false
}: DailyReviewPanelProps) {
  const { t } = useTranslation();
  const { store } = useFlashcardReviews();
  const started = Object.keys(store.cards).length > 0;
  const due = dueCardIds(store, dayNumber()).length;

  if (!started && hideUntilStarted) {
    return null;
  }

  return (
    <LinkRow
      icon={<EventRepeatOutlined />}
      title={t('flashcards.reviewTitle')}
      subtitle={
        !started
          ? t('flashcards.reviewGetStarted')
          : due > 0
            ? t('flashcards.reviewDueToday', { count: due })
            : undefined
      }
      to={routes.flashcardReview}
      highlight={highlight}
      strongSubtitle={highlight && due > 0}
    />
  );
}
