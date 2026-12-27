import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button } from '@mui/material';
import { AppLink } from '@/components/app-link';

type PagerLink = {
  /** Which page it opens, by its number: `Bài 3`. */
  label: string;
  to: string;
};

type LessonPagerProps = {
  /** Left out on the first lesson. */
  previous?: PagerLink;
  /** Left out on the last lesson. */
  next?: PagerLink;
};

const LINK_SX = {
  px: 0,
  textTransform: 'none'
} as const;

/** The links at the foot of a lesson to the one before and the one after, named by number. */
export function LessonPager({ previous, next }: LessonPagerProps) {
  return (
    <Box
      className="no-print"
      sx={{
        display: 'flex',
        gap: 1.5
      }}
    >
      {previous && (
        <Button
          component={AppLink}
          to={previous.to}
          rel="prev"
          startIcon={<ArrowBackIcon />}
          variant="text"
          sx={LINK_SX}
        >
          {previous.label}
        </Button>
      )}
      {next && (
        <Button
          component={AppLink}
          to={next.to}
          rel="next"
          endIcon={<ArrowForwardIcon />}
          variant="text"
          sx={{
            ...LINK_SX,
            ml: 'auto'
          }}
        >
          {next.label}
        </Button>
      )}
    </Box>
  );
}
