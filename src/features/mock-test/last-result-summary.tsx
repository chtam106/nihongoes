'use client';

import { Box, Typography } from '@mui/material';
import { pink } from '@mui/material/colors';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useMockLastResult } from './last-results.ts';

type LastResultSummaryProps = {
  /** The test's path: `/mock-test/n5/test-1`. */
  path: string;
};

/** On a test's card, one line: the last finished attempt's total and whether it passed. */
export function LastResultSummary({ path }: LastResultSummaryProps) {
  const { t } = useTranslation();
  const result = useMockLastResult(path);

  if (!result) {
    // An empty line, so a card keeps its height before its first result.
    return (
      <Typography variant="body2" aria-hidden sx={{ mt: 0.5 }}>
        {'\u00a0'}
      </Typography>
    );
  }

  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{
        mt: 0.5,
        fontVariantNumeric: 'tabular-nums'
      }}
    >
      {t('mockTest.lastResult', {
        total: result.total,
        max: result.max
      })}{' '}
      <Box
        component="span"
        sx={{
          fontWeight: 600,
          color: result.passed ? '#067a28' : pink[700],
          whiteSpace: 'nowrap'
        }}
      >
        {result.passed ? t('mockTest.passed') : t('mockTest.failed')}
      </Box>
    </Typography>
  );
}
