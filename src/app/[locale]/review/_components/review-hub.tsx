'use client';

import { Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { LinkRow } from '@/components/link-row';
import { PageContainer } from '@/components/page-container';
import { reviewKindOf, type ReviewKind } from '@/constants/flashcards/collections.ts';
import {
  REVIEW_KINDS,
  REVIEW_KIND_PATHS,
  REVIEW_KIND_TITLE_KEYS
} from '@/constants/flashcards/review-kinds.ts';
import { dayNumber, dueCardIds, reviewedCardIdsOn } from '@/constants/flashcards/srs.ts';
import { ReviewKindIcon } from '@/features/flashcards/review-kind-icon.tsx';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type DueCounts = Record<ReviewKind, number>;

/** Not started yet on a chart page: the chart is ready, not an empty list. */
const REVIEW_KIND_CHART_TITLE_KEYS: Partial<Record<ReviewKind, string>> = {
  hiragana: 'flashcards.reviewEmptyHiraganaTitle',
  katakana: 'flashcards.reviewEmptyKatakanaTitle'
};

/**
 * The review hub (`/review`): one row per review page, grouped by its status
 * today and kept in menu order.
 * The home row and the daily prompt link here instead of one link per page.
 */
export default function ReviewHub() {
  const { t } = useTranslation();
  const { store } = useFlashcardReviews();
  const due = Object.fromEntries(REVIEW_KINDS.map((kind) => [kind, 0])) as DueCounts;
  const started = new Set<ReviewKind>();

  for (const id of dueCardIds(store, dayNumber())) {
    due[reviewKindOf(id)] += 1;
  }

  for (const id of Object.keys(store.cards)) {
    started.add(reviewKindOf(id));
  }

  // Cards graded today per page: each row with cards today says how many, out of all of today.
  const reviewedIds = reviewedCardIdsOn(store, dayNumber());
  const reviewedOf = Object.fromEntries(REVIEW_KINDS.map((kind) => [kind, 0])) as DueCounts;

  for (const id of reviewedIds) {
    reviewedOf[reviewKindOf(id)] += 1;
  }
  const todayKinds = REVIEW_KINDS.filter((kind) => reviewedOf[kind] + due[kind] > 0);
  const dueKinds = REVIEW_KINDS.filter((kind) => due[kind] > 0);
  const completedKinds = REVIEW_KINDS.filter((kind) => due[kind] === 0 && reviewedOf[kind] > 0);
  const laterKinds = REVIEW_KINDS.filter(
    (kind) => started.has(kind) && due[kind] === 0 && reviewedOf[kind] === 0
  );
  const notStartedKinds = REVIEW_KINDS.filter((kind) => !started.has(kind));
  const groups = [
    {
      key: 'due',
      titleKey: 'flashcards.reviewHubDueGroup',
      kinds: dueKinds
    },
    {
      key: 'completed',
      titleKey: 'flashcards.reviewHubCompletedGroup',
      kinds: completedKinds
    },
    {
      key: 'later',
      titleKey: 'flashcards.reviewHubLaterGroup',
      kinds: laterKinds
    },
    {
      key: 'notStarted',
      titleKey: 'flashcards.reviewHubNotStartedGroup',
      kinds: notStartedKinds
    }
  ].filter((group) => group.kinds.length > 0);

  const subtitle = (kind: ReviewKind) => {
    // A page with cards today (due or graded): how many were graded out of all of today.
    if (todayKinds.includes(kind)) {
      return t('flashcards.reviewedTodayOf', {
        count: reviewedOf[kind],
        total: reviewedOf[kind] + due[kind]
      });
    }

    if (started.has(kind)) {
      return t('flashcards.reviewDueToday', { count: 0 });
    }

    // A chart page (hiragana, katakana) always has its chart ready, waiting for Start.
    return REVIEW_KIND_CHART_TITLE_KEYS[kind]
      ? t(REVIEW_KIND_CHART_TITLE_KEYS[kind])
      : t('flashcards.reviewHubNotStarted');
  };

  return (
    <PageContainer bottomGutter>
      <Stack spacing={4}>
        <Heading component="h1">{t('flashcards.reviewTitle')}</Heading>
        {/* Groups stay in menu order; empty groups are left out. */}
        {groups.map((group) => (
          <Stack key={group.key} component="section" spacing={1.5}>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
              {t(group.titleKey)} ({group.kinds.length})
            </Typography>
            <Stack spacing={1}>
              {group.kinds.map((kind) => (
                <LinkRow
                  key={kind}
                  icon={<ReviewKindIcon kind={kind} glyphSize={due[kind] > 0 ? 20 : 22} />}
                  title={t(REVIEW_KIND_TITLE_KEYS[kind])}
                  subtitle={subtitle(kind)}
                  to={REVIEW_KIND_PATHS[kind]}
                  highlight={due[kind] > 0}
                  stacked
                />
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>
    </PageContainer>
  );
}
