'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { pathInLocale } from '@/i18n/locale.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';

export type AppLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, 'href'> & {
  /** The path without its language (`/n5/lesson-1`); the link adds `/vi` where it is needed. */
  to: string;
};

/**
 * Internal link: a thin wrapper over Next's `Link` that keeps the language of the page.
 */
export const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { to, ...rest },
  ref
) {
  const locale = usePageLocale();

  // `href` last: MUI's `ListItemButton` also passes one, a copy of `to` without the language.
  return <Link {...rest} ref={ref} href={pathInLocale(to, locale)} />;
});
