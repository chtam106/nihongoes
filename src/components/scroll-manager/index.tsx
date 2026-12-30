'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { scrollToHashTarget } from '@/utils/scroll-to-hash.ts';

/** True when the browser puts the reader back where they were: after F5, or Back from another site. */
function isPlaceRestored() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];

  return entry?.type === 'reload' || entry?.type === 'back_forward';
}

/**
 * Next's App Router already scrolls to top on forward navigation and restores
 * the offset on back/forward. This only augments anchor (`#hash`) navigation:
 * it re-aligns the target across a few frames so the jump survives lazily
 * loaded content and late layout shifts (e.g. the async Japanese UI font).
 * The page the site opens on is left alone unless its address asks for a section, and also then after
 * a reload: the browser puts the reader back where they were.
 */
export function ScrollManager() {
  const pathname = usePathname();

  const openedPath = useRef<string | null>(null);

  useEffect(() => {
    const firstPage = openedPath.current === null || openedPath.current === pathname;

    openedPath.current = pathname;

    if (firstPage && (!window.location.hash || isPlaceRestored())) {
      return undefined;
    }

    return scrollToHashTarget(window.location.hash);
  }, [pathname]);

  return null;
}
