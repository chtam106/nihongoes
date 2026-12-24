import { getRequestConfig } from 'next-intl/server';
import { routing } from '@/i18n/routing.ts';
import { viMessages } from '@/i18n/messages/vi/index.ts';

/**
 * next-intl config for the server APIs (`getTranslations`, `getMessages`). The
 * catalog is bundled statically so pre-rendered (SSG) pages resolve their
 * messages at build time. A missing message silently renders its key (matching
 * the client provider) instead of throwing and tripping the error boundary.
 */
export default getRequestConfig(async () => ({
  locale: routing.defaultLocale,
  messages: viMessages,
  onError: () => {},
  getMessageFallback: ({ key }) => key
}));
