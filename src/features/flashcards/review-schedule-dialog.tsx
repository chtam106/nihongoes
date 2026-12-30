'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type ReviewScheduleDialogProps = {
  /** Cards per day from today on, earliest first. */
  days: readonly { day: number; count: number }[];
  /** Today as a day number, to say how far off each day is. */
  today: number;
  open: boolean;
  onClose: () => void;
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** The review schedule of one page as a timeline: each day with its number of cards. */
export function ReviewScheduleDialog({ days, today, open, onClose }: ReviewScheduleDialogProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  // In English the month is a word: 03/04 is read two ways.
  const dateFormat = new Intl.DateTimeFormat(locale === 'vi' ? 'vi' : 'en-GB', {
    day: locale === 'vi' ? '2-digit' : 'numeric',
    month: locale === 'vi' ? '2-digit' : 'short',
    year: 'numeric',
    // A day number counts UTC midnights, so read it back in UTC.
    timeZone: 'UTC'
  });

  const dayLabel = (day: number) => {
    const away = day - today;

    if (away <= 0) {
      return t('flashcards.reviewScheduleToday');
    }

    if (away === 1) {
      return t('flashcards.reviewNextTomorrow');
    }

    return dateFormat.format(new Date(day * DAY_MS));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{
          fontWeight: 600,
          pr: 7
        }}
      >
        {t('flashcards.reviewScheduleTitle')}
      </DialogTitle>
      <IconButton
        aria-label={t('flashcards.close')}
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12
        }}
      >
        <CloseOutlined />
      </IconButton>
      <DialogContent
        sx={{
          pt: 0,
          overscrollBehavior: 'contain'
        }}
      >
        {days.length === 0 && (
          <Typography color="text.secondary">{t('flashcards.reviewScheduleEmpty')}</Typography>
        )}
        <Box
          component="ol"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0
          }}
        >
          {days.map((item, index) => (
            <Box
              component="li"
              key={item.day}
              sx={{
                display: 'flex',
                alignItems: 'stretch',
                gap: 2
              }}
            >
              {/* The dot sits on a line that runs down to the next day. */}
              <Box
                aria-hidden
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: 12
                }}
              >
                {/* A blank text line gives this box the height of the text row; the line halves meet at the dot's center. */}
                <Box
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'stretch',
                    py: 1
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      width: 0,
                      overflow: 'hidden'
                    }}
                  >
                    &nbsp;
                  </Typography>
                  {index > 0 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        height: '50%',
                        width: 2,
                        bgcolor: 'divider'
                      }}
                    />
                  )}
                  {index < days.length - 1 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        bottom: 0,
                        width: 2,
                        bgcolor: 'divider'
                      }}
                    />
                  )}
                  <Box
                    sx={{
                      position: 'relative',
                      top: 1,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: index === 0 ? 'primary.main' : 'grey.400'
                    }}
                  />
                </Box>
                {index < days.length - 1 && (
                  <Box
                    sx={{
                      flex: 1,
                      width: 2,
                      bgcolor: 'divider'
                    }}
                  />
                )}
              </Box>
              <Box
                sx={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 2,
                  py: 1
                }}
              >
                <Typography>{dayLabel(item.day)}</Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {item.count}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
