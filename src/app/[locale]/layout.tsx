import { type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { RootDocument, rootMetadata, rootViewport } from '@/components/root-document';
import { localeParams } from '@/i18n/route-helpers.ts';
import { routing } from '@/i18n/routing.ts';

export const metadata = rootMetadata;
export const viewport = rootViewport;

/** Every page below is built once per language. */
export function generateStaticParams() {
  return localeParams();
}

type RootLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

/** Root layout: English at the root address, Vietnamese under `/vi` (see `src/proxy.ts`). */
export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return <RootDocument locale={locale}>{children}</RootDocument>;
}
