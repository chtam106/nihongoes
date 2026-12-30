'use client';

import { Box } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';

/** The page itself, without the header and the menu. */
export const MAIN_ID = 'main-content';

/** The first stop of the Tab key, seen only then: goes past the header and the menu. */
export function SkipLink() {
  const { t } = useTranslation();

  return (
    <Box
      component="a"
      className="no-print"
      href={`#${MAIN_ID}`}
      onClick={(event) => {
        // No `#main-content` in the address: it would be saved as the reader's place.
        event.preventDefault();
        document.getElementById(MAIN_ID)?.focus();
      }}
      sx={{
        position: 'fixed',
        top: 8,
        left: 8,
        zIndex: (theme) => theme.zIndex.tooltip,
        px: 2,
        py: 1.5,
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'primary.main',
        boxShadow: 4,
        '&:not(:focus)': {
          transform: 'translateY(-200%)'
        }
      }}
    >
      {t('nav.skipToContent')}
    </Box>
  );
}
