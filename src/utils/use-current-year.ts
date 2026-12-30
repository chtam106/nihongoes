'use client';

import { useSyncExternalStore } from 'react';

/** The year in the server HTML, which is built ahead and may be read in a later year. */
const YEAR_IN_HTML = 2026;

const subscribe = () => () => {};
const readYear = () => new Date().getFullYear();
const readYearInHtml = () => YEAR_IN_HTML;

/** The reader's year. It starts from a fixed one, so a page built last year still hydrates cleanly. */
export function useCurrentYear(): number {
  return useSyncExternalStore(subscribe, readYear, readYearInHtml);
}
