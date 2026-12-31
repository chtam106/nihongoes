'use client';

import { useMediaQuery, useTheme } from '@mui/material';
import { useBarePathname } from '@/i18n/use-locale-path.ts';

type NewTabProps = { target?: '_blank'; rel?: 'noopener' };

/**
 * On a computer (the desktop layout, from `md`), a link to another page opens in a new tab, so the learner
 * keeps the lesson or guide they were reading (per the user's choice). A link to a spot on the
 * same page, and every link on a phone, stays in the tab. Returns the props for a link to `to`.
 */
export function useNewTabOnDesktop(): (to: string) => NewTabProps {
  const desktop = useMediaQuery(useTheme().breakpoints.up('md'));
  const pathname = useBarePathname();

  return (to) =>
    desktop && to.split('#')[0] !== pathname
      ? {
          target: '_blank',
          rel: 'noopener'
        }
      : {};
}
