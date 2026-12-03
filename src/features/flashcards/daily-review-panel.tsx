'use client';

import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { LinkRow } from '@/components/link-row';
import { type ReviewKind } from '@/constants/flashcards/collections.ts';
import { routes } from '@/constants/routes.ts';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type DailyReviewPanelProps = {
  /** The vocabulary or the grammar review list. */
  kind: ReviewKind;
};

const REVIEW_KIND_PATHS: Record<ReviewKind, string> = {
  vocab: routes.reviewVocabulary,
  grammar: routes.reviewGrammar
};

const REVIEW_KIND_TITLE_KEYS: Record<ReviewKind, string> = {
  vocab: 'flashcards.reviewVocabTitle',
  grammar: 'flashcards.reviewGrammarTitle'
};

/** A highlighted home row linking to one review list, shown only while it has cards due today. */
function DailyReviewPanel({ kind }: DailyReviewPanelProps) {
  const { t } = useTranslation();
  const due = useDueReviewCount(kind);

  if (due === 0) {
    return null;
  }

  return (
    <LinkRow
      icon={<EventRepeatOutlined />}
      title={t(REVIEW_KIND_TITLE_KEYS[kind])}
      subtitle={t('flashcards.reviewDueToday', { count: due })}
      to={REVIEW_KIND_PATHS[kind]}
      highlight
      strongSubtitle
    />
  );
}

/** Both review lists, vocabulary first, for the home page shortcut rows. */
export function DailyReviewPanels() {
  return (
    <>
      <DailyReviewPanel kind="vocab" />
      <DailyReviewPanel kind="grammar" />
    </>
  );
}
