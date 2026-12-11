'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';

type StatColor = 'text.primary' | 'primary.main' | 'success.main' | 'error.main';

type ReviewStatRowProps = {
  value: number | string;
  label: string;
  color?: StatColor;
  /** A part of the row above it (remembered / missed of the reviewed cards): indented. */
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

type ReviewStatPanelProps = {
  children: React.ReactNode;
};

/** The stat rows' frame inside the stats dialog: the dialog is the surface, so no card here. */
export function ReviewStatPanel({ children }: ReviewStatPanelProps) {
  return <Box sx={{ width: '100%' }}>{children}</Box>;
}

type ReviewTodayStatsProps = {
  /** Every card of the page on the review list, due or not. */
  total: number;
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

/** The line above a group in one column (dropped from md where noted). */
const LINE_ABOVE = { borderTop: 1, borderColor: 'divider', pt: 1, mt: 1 } as const;

/** Dot colors of the remembered and missed rows. */
const TODAY_PARTS = ['success.main', 'error.main'] as const;

/**
 * Today's numbers of one review page as one compact list: the total, a line, then today
 * (due, reviewed with its two parts, left).
 */
export function ReviewTodayStats({ total, reviewed, left, missed, next }: ReviewTodayStatsProps) {
  const { t, locale } = useTranslation();
  const today = reviewed + left;
  const remembered = reviewed - missed;

  return (
    <ReviewStatPanel>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          gridTemplateAreas: { xs: '"total" "today" "next"', md: '"today total" "today next"' },
          columnGap: 4,
          alignContent: 'start'
        }}
      >
        {/* The whole list of this page. */}
        <Box sx={{ gridArea: 'total' }}>
          <ReviewStatRow value={total} label={t('flashcards.reviewStatTotal')} />
        </Box>
        {/* Today: due, reviewed (remembered / missed), left. Left column from md. */}
        <Box
          sx={{
            gridArea: 'today',
            // Width and style apart from the color: a responsive `border` shorthand resets the color
            // to the text color, which made this one line darker than the others.
            borderStyle: 'solid',
            borderColor: 'divider',
            borderWidth: 0,
            // One column: a line above. From md: one unbroken line down the left column instead.
            borderTopWidth: { xs: 1, md: 0 },
            borderRightWidth: { xs: 0, md: 1 },
            pt: { xs: 1, md: 0 },
            mt: { xs: 1, md: 0 },
            pr: { md: 4 }
          }}
        >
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
        </Box>
        {/* What comes next, under its own line and title: the day, then how many cards. */}
        {next && (
          <Box
            sx={{
              gridArea: 'next',
              ...LINE_ABOVE
            }}
          >
            <Typography sx={{ fontWeight: 600, textAlign: 'left', py: 0.5 }}>
              {t('flashcards.reviewNextTitle')}
            </Typography>
            <ReviewStatRow
              sub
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
            <ReviewStatRow sub value={next.count} label={t('flashcards.reviewNextCount')} />
          </Box>
        )}
      </Box>
    </ReviewStatPanel>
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
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 600, pr: 7 }}>{t('flashcards.reviewStatsTitle')}</DialogTitle>
      <IconButton
        aria-label={t('flashcards.close')}
        onClick={onClose}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseOutlined />
      </IconButton>
      <DialogContent sx={{ pt: 0 }}>
        <ReviewTodayStats {...stats} />
      </DialogContent>
    </Dialog>
  );
}
