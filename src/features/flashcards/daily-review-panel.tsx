'use client';

import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { LinkRow } from '@/components/link-row';
import { routes } from '@/constants/routes.ts';
import { dayNumber, reviewedCardIdsOn } from '@/constants/flashcards/srs.ts';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/**
 * One highlighted home row to the review hub (`/review`), shown only while some
 * review list has cards due today. The hub lists which parts are due.
 */
export function DailyReviewPanel() {
  const { t } = useTranslation();
  const due = useDueReviewCount();
  const { store } = useFlashcardReviews();

  if (due === 0) {
    return null;
  }

  return (
    <LinkRow
      icon={<EventRepeatOutlined />}
      title={t('flashcards.reviewTitle')}
      subtitle={t(
        reviewedCardIdsOn(store, dayNumber()).length > 0
          ? 'flashcards.reviewDueTodayLeft'
          : 'flashcards.reviewDueToday',
        { count: due }
      )}
      to={routes.review}
      highlight
      strongSubtitle
    />
  );
}
