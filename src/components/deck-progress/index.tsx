import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FLASHCARD_MAX_WIDTH } from '@/theme/flashcard.ts';

type DeckProgressProps = {
  /** 1-based position of the card on screen. */
  current: number;
  total: number;
  /** Label on the left. Defaults to "Progress". */
  label?: string;
};

/**
 * Where the learner is in a flashcard deck: the count (current card bold, total
 * grey) over a thin rounded sakura bar that fills as the cards go by. Same width
 * as the card, so the two read as one unit.
 */
export function DeckProgress({ current, total, label }: DeckProgressProps) {
  const { t } = useTranslation();
  const percent = total > 0 ? Math.min(100, (current / total) * 100) : 0;

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: FLASHCARD_MAX_WIDTH
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 1,
          mb: 0.75
        }}
      >
        <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
          {label ?? t('course.deckProgressLabel')}
        </Typography>
        <Typography variant="body1" color="text.secondary" aria-hidden>
          <Box
            component="span"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              fontVariantNumeric: 'tabular-nums'
            }}
          >
            {current}
          </Box>
          <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {` / ${total}`}
          </Box>
        </Typography>
      </Box>
      <Box
        role="progressbar"
        aria-label={t('course.vocabIndexFlashcardsProgress', {
          current,
          total
        })}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        sx={(theme) => ({
          height: 6,
          borderRadius: 3,
          overflow: 'hidden',
          backgroundColor: alpha(theme.palette.primary.main, 0.12)
        })}
      >
        <Box
          sx={{
            height: '100%',
            width: `${percent}%`,
            borderRadius: 3,
            backgroundColor: 'primary.main',
            transition: 'width 300ms ease-out',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
          }}
        />
      </Box>
    </Box>
  );
}
