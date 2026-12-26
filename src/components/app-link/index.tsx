'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';

export type AppLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, 'href'> & {
  /** The path as the visitor sees it. */
  to: string;
};

/** Internal link: a thin wrapper over Next's `Link` with the `to` prop used across the app. */
export const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { to, ...rest },
  ref
) {
  return <Link ref={ref} href={to} {...rest} />;
});
