'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { Link } from '@/i18n/navigation.tsx';

type NextIntlLinkProps = ComponentPropsWithoutRef<typeof Link>;

export type LocaleLinkProps = Omit<NextIntlLinkProps, 'href'> & {
  /** The path as the visitor sees it (no `[locale]` segment). */
  to: string;
};

/**
 * Internal link: a thin wrapper over next-intl's `Link`, keeping the `to` prop the app
 * already uses everywhere.
 */
export const LocaleLink = forwardRef<HTMLAnchorElement, LocaleLinkProps>(function LocaleLink(
  { to, ...rest },
  ref
) {
  return <Link ref={ref} href={to} {...rest} />;
});

/** Alias kept for callers that used the old NavLink; active state is handled by
 * the consumer (e.g. MUI's `selected`), so this behaves like `LocaleLink`. */
export const LocaleNavLink = LocaleLink;
