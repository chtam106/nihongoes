import { Typography } from '@mui/material';

type ResultScoreProps = {
  score: number;
  total: number;
};

/** The score on a quiz's result screen: 40px, the same as the mock test's (per the user's choice). */
export function ResultScore({ score, total }: ResultScoreProps) {
  return (
    <Typography
      component="p"
      sx={{
        fontSize: '2.5rem',
        lineHeight: 1.2,
        fontWeight: 700,
        fontVariantNumeric: 'tabular-nums',
        color: 'primary.main',
        my: 2
      }}
    >
      {score} / {total}
    </Typography>
  );
}
