import { type ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { Providers } from '@/components/providers';
import { SITE_NAME, SITE_URL } from '@/constants/site.ts';
import type { Locale } from '@/i18n/locale.ts';
import { EARLY_SCRIPT } from './early-script.ts';
import '@/index.css';

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: {
    icon: [
      {
        url: '/favicon.ico?v=20260718',
        sizes: 'any'
      },
      {
        url: '/favicon-32.png?v=20260718',
        type: 'image/png',
        sizes: '32x32'
      },
      {
        url: '/favicon.png?v=20260718',
        type: 'image/png',
        sizes: '512x512'
      }
    ],
    shortcut: '/favicon.ico?v=20260718',
    apple: '/apple-touch-icon.png?v=20260718'
  },
  manifest: '/site.webmanifest'
};

export const rootViewport: Viewport = {
  themeColor: '#ffffff'
};

type RootShellProps = {
  locale: Locale;
  children: ReactNode;
};

/** The document itself, with nothing but the font preload and the style cache. */
export function RootShell({ locale, children }: RootShellProps) {
  return (
    // The script in the head sets `data-*` of the reader's settings on this element.
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EARLY_SCRIPT }} />
        <link
          rel="preload"
          href="/fonts/noto-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
      </body>
    </html>
  );
}

type RootDocumentProps = {
  locale: Locale;
  children: ReactNode;
};

/**
 * What the root layout (`src/app/[locale]`) renders: the document,
 * the client i18n context (messages loaded on the server with `getMessages`) and the app chrome.
 */
export async function RootDocument({ locale, children }: RootDocumentProps) {
  const messages = await getMessages({ locale });

  return (
    <RootShell locale={locale}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <Providers>{children}</Providers>
      </NextIntlClientProvider>
    </RootShell>
  );
}
