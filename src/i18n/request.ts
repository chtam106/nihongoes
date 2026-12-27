import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { messagesIn } from '@/i18n/messages/index.ts';
import { routing } from '@/i18n/routing.ts';

/**
 * next-intl config for the server APIs (`getTranslations`, `getMessages`). The
 * catalogs are bundled statically so pre-rendered (SSG) pages resolve their
 * messages at build time. A missing message silently renders its key (matching
 * the client provider) instead of throwing and tripping the error boundary.
 *
 * The language is the one a caller passes (`getTranslations({ locale })`), else the one of the
 * page. Every page calls `pageParams` first (it sets the language), or it would not be static.
 */
export default getRequestConfig(async ({ locale: asked, requestLocale }) => {
  const requested = asked ?? (await requestLocale);
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: messagesIn(locale),
    onError: () => {},
    getMessageFallback: ({ key }) => key
  };
});
