'use client';

import { useLocale as useIntlLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { splitLocale, toLocale, type Locale } from '@/i18n/locale.ts';

/** The language of the page. */
export function usePageLocale(): Locale {
  return toLocale(useIntlLocale());
}

/** The current path without `/vi`, to compare with `routes` and stored paths. */
export function useBarePathname(): string {
  return splitLocale(usePathname() ?? '/').path;
}
