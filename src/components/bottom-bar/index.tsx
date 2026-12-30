'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Box, GlobalStyles } from '@mui/material';
import { DRAWER_WIDTH } from '@/theme/drawer.ts';

type BottomBarProps = {
  children: ReactNode;
};

/** Follows an element's height (the bar wraps to more rows on a phone). */
function useElementHeight() {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!element) {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.ceil(entry.borderBoxSize[0]?.blockSize ?? entry.contentRect.height));
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return [setElement, height] as const;
}

/**
 * A bar fixed to the bottom of the screen, over the content column, that stays on screen even at the
 * end of the page (a mock test's timer and submit, a listening player). The footer gets a bottom
 * margin as tall as the bar, so it ends above it; the scroll button finds it by `data-bottom-bar`.
 */
export function BottomBar({ children }: BottomBarProps) {
  const [barRef, barHeight] = useElementHeight();

  return (
    <>
      <Box
        ref={barRef}
        data-bottom-bar
        sx={{
          position: 'fixed',
          bottom: 0,
          left: {
            xs: 0,
            md: DRAWER_WIDTH
          },
          right: 0,
          zIndex: 'appBar',
          bgcolor: 'background.paper',
          boxShadow: '0 -1px 2px rgba(0, 0, 0, 0.08), 0 -4px 12px rgba(0, 0, 0, 0.08)',
          pb: 'env(safe-area-inset-bottom)'
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            px: {
              xs: 2,
              sm: 4,
              md: 6
            },
            py: 1,
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            columnGap: 3,
            rowGap: 1
          }}
        >
          {children}
        </Box>
      </Box>
      <GlobalStyles styles={{ footer: { marginBottom: `${barHeight}px` } }} />
    </>
  );
}
