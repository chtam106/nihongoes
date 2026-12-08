import type { ReactNode } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type FlashcardStudyLayoutProps = {
  /** The card and its controls. */
  children: ReactNode;
  /** Side panel sections, shown from `lg` only. */
  aside: ReactNode;
};

type FlashcardAsideSectionProps = {
  /** Left out when the content names itself (the progress bar has its own label). */
  title?: string;
  children: ReactNode;
};

/** Width of the side panel next to a flashcard. */
const ASIDE_WIDTH = 300;

/**
 * A flashcard session on a wide screen: the card in the main column and one
 * side panel card on the right (progress, review list, shortcuts). Below `lg`
 * the panel is hidden by CSS and the card keeps the whole width, so nothing
 * jumps on load.
 */
export function FlashcardStudyLayout({ children, aside }: FlashcardStudyLayoutProps) {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: `minmax(0, 1fr) ${ASIDE_WIDTH}px` },
        columnGap: 4,
        alignItems: 'start'
      }}
    >
      <Box sx={{ minWidth: 0 }}>{children}</Box>
      <Paper
        component="aside"
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          {
            display: { xs: 'none', lg: 'block' },
            position: 'sticky',
            top: 88,
            minWidth: 0,
            borderRadius: 3,
            p: 2.5
          }
        ]}
      >
        {aside}
      </Paper>
    </Box>
  );
}

/** One part of the side panel card, set off from the one above by a thin line. */
export function FlashcardAsideSection({ title, children }: FlashcardAsideSectionProps) {
  return (
    <Box
      component="section"
      sx={{
        '&:not(:first-of-type)': { mt: 2.5, pt: 2.5, borderTop: 1, borderColor: 'divider' }
      }}
    >
      {title && (
        <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 600, mb: 1.5 }}>
          {title}
        </Typography>
      )}
      {children}
    </Box>
  );
}
