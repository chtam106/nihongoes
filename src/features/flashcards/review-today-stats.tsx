'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';

type StatColor = 'text.primary' | 'primary.main' | 'success.main' | 'error.main';

type ReviewStatRowProps = {
  value: number | string;
  label: string;
  color?: StatColor;
  /** A part of the row above it (the parts of the total or of the reviewed cards): indented. */
  sub?: boolean;
  /** A small dot before the label, in the row's color. */
  dot?: string;
};

/** One compact line: the label on the left, the number on the right. */
export function ReviewStatRow({
  value,
  label,
  color = 'text.primary',
  sub,
  dot
}: ReviewStatRowProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 2,
        py: 0.5,
        pl: sub ? 2 : 0
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
        {dot && (
          <Box
            aria-hidden
            sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: dot, flexShrink: 0 }}
          />
        )}
        <Typography color="text.secondary" sx={{ textAlign: 'left' }}>
          {label}
        </Typography>
      </Box>
      <Typography sx={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', color }}>
        {value}
      </Typography>
    </Box>
  );
}

type ReviewStatTitleProps = {
  children: React.ReactNode;
};

/** The bold title of one group of stat rows. */
function ReviewStatTitle({ children }: ReviewStatTitleProps) {
  return (
    <Typography component="h3" sx={{ fontWeight: 600, textAlign: 'left', py: 0.5 }}>
      {children}
    </Typography>
  );
}

type ReviewStatGroupProps = {
  title: string;
  children: React.ReactNode;
};

/** One group of stat rows under its title: no card, the dialog is the surface. */
export function ReviewStatGroup({ title, children }: ReviewStatGroupProps) {
  return (
    <Box component="section">
      <ReviewStatTitle>{title}</ReviewStatTitle>
      {children}
    </Box>
  );
}

type ReviewTodayStatsProps = {
  /** Every card of the page on the review list, due or not. */
  total: number;
  /** The total split by where each card stands; the three add up to `total`. */
  breakdown: { remembered: number; missed: number; notReviewed: number };
  /** Cards graded today on this page. */
  reviewed: number;
  /** Cards still due today on this page. */
  left: number;
  /** Of the cards graded today, those whose last grade was Chưa nhớ. */
  missed: number;
  /** The next day with cards (its `dayNumber`, days from today, card count), or null. */
  next: { day: number; days: number; count: number } | null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** Dot colors of the remembered and missed rows. */
const TODAY_PARTS = ['success.main', 'error.main'] as const;

/**
 * The numbers of one review page, one titled group after another (no cards, a line between): the whole list (the total, reviewed with its two
 * parts remembered and missed, then not reviewed yet), today (due, reviewed with its two parts, left)
 * and, when a later day has cards, the next review.
 */
export function ReviewTodayStats({
  total,
  breakdown,
  reviewed,
  left,
  missed,
  next
}: ReviewTodayStatsProps) {
  const { t, locale } = useTranslation();
  const today = reviewed + left;
  const remembered = reviewed - missed;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        // A thin line between groups (not under each title).
        '& > section + section': { borderTop: 1, borderColor: 'divider', pt: 2 }
      }}
    >
      {/* The whole list of this page, split by where each card stands. */}
      <ReviewStatGroup title={t('flashcards.reviewStatListTitle')}>
        <ReviewStatRow value={total} label={t('flashcards.reviewStatTotal')} />
        <ReviewStatRow
          value={breakdown.remembered + breakdown.missed}
          label={t('flashcards.reviewStatReviewedAll')}
        />
        <ReviewStatRow
          sub
          dot={TODAY_PARTS[0]}
          value={breakdown.remembered}
          label={t('flashcards.reviewStatRemembered')}
          color="success.main"
        />
        <ReviewStatRow
          sub
          dot={TODAY_PARTS[1]}
          value={breakdown.missed}
          label={t('flashcards.reviewStatMissed')}
          color="error.main"
        />
        <ReviewStatRow
          value={breakdown.notReviewed}
          label={t('flashcards.reviewStatNotReviewed')}
        />
      </ReviewStatGroup>
      {/* Today: due, reviewed (remembered / missed), left. Left column from md. */}
      <ReviewStatGroup title={t('flashcards.reviewStatTodayTitle')}>
        <ReviewStatRow
          value={today}
          label={t('flashcards.reviewStatDueToday')}
          color="primary.main"
        />
        <ReviewStatRow value={reviewed} label={t('flashcards.reviewStatReviewed')} />
        <ReviewStatRow
          sub
          dot={TODAY_PARTS[0]}
          value={remembered}
          label={t('flashcards.reviewGood')}
          color="success.main"
        />
        <ReviewStatRow
          sub
          dot={TODAY_PARTS[1]}
          value={missed}
          label={t('flashcards.reviewAgain')}
          color="error.main"
        />
        <ReviewStatRow
          value={left}
          label={t('flashcards.reviewStatLeft')}
          color={left > 0 ? 'primary.main' : 'text.primary'}
        />
      </ReviewStatGroup>
      {/* What comes next: the day, then how many cards. */}
      {next && (
        <ReviewStatGroup title={t('flashcards.reviewNextTitle')}>
          <ReviewStatRow
            value={
              next.days === 1
                ? t('flashcards.reviewNextTomorrow')
                : t('flashcards.reviewNextDate', {
                    date: new Intl.DateTimeFormat(locale, {
                      day: 'numeric',
                      month: 'numeric',
                      // A day number counts UTC midnights, so read it back in UTC.
                      timeZone: 'UTC'
                    }).format(new Date(next.day * DAY_MS)),
                    days: next.days
                  })
            }
            label={t('flashcards.reviewNextDay')}
          />
          <ReviewStatRow value={next.count} label={t('flashcards.reviewNextCount')} />
        </ReviewStatGroup>
      )}
    </Box>
  );
}

type ReviewStatsDialogProps = ReviewTodayStatsProps & {
  open: boolean;
  onClose: () => void;
};

/** The stats of one review page in a modal, opened from the "View statistics" button. */
export function ReviewStatsDialog({ open, onClose, ...stats }: ReviewStatsDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 600, pr: 7 }}>{t('flashcards.reviewStatsTitle')}</DialogTitle>
      <IconButton
        aria-label={t('flashcards.close')}
        onClick={onClose}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseOutlined />
      </IconButton>
      {/* A tall list scrolls here with the page's thin scrollbar, not the system one. */}
      <DialogContent sx={{ pt: 0, overscrollBehavior: 'contain' }}>
        <ReviewTodayStats {...stats} />
      </DialogContent>
    </Dialog>
  );
}
