'use client';

import { useEffect } from 'react';
import { NextIntlClientProvider, type AbstractIntlMessages } from 'next-intl';
import NotFoundPage from '@/components/not-found-page';
import { Providers } from '@/components/providers';
import { splitLocale, type Locale } from '@/i18n/locale.ts';
import { useIsClient } from '@/utils/use-is-client.ts';

type NotFoundDocumentProps = {
  messages: Record<Locale, AbstractIntlMessages>;
};

/** The 404 page and the app chrome, in Vietnamese under `/vi` once the address is known. */
export function NotFoundDocument({ messages }: NotFoundDocumentProps) {
  const isClient = useIsClient();
  const locale = isClient ? splitLocale(window.location.pathname).locale : 'en';

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <NextIntlClientProvider key={locale} locale={locale} messages={messages[locale]} timeZone="UTC">
      <Providers>
        <NotFoundPage />
      </Providers>
    </NextIntlClientProvider>
  );
}
