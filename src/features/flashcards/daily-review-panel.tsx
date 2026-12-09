'use client';

import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { LinkRow } from '@/components/link-row';
import { routes } from '@/constants/routes.ts';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

/**
 * One highlighted home row to the review hub (`/review`), shown only while some
 * review list has cards due today. The hub lists which parts are due.
 */
export function DailyReviewPanel() {
  const { t } = useTranslation();
  const due = useDueReviewCount();

  if (due === 0) {
    return null;
  }

  return (
    <LinkRow
      icon={<EventRepeatOutlined />}
      title={t('flashcards.reviewTitle')}
      subtitle={t('flashcards.reviewDueToday', { count: due })}
      to={routes.review}
      highlight
      strongSubtitle
    />
  );
}
