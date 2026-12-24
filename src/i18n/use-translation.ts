'use client';

import { useCallback } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/translations.ts';
import type { TranslateFn } from '@/i18n/language-context.ts';

/**
 * App-facing i18n hook, backed by next-intl: `t` is the translator (ICU
 * MessageFormat + nested dot keys), `locale` the key of the content data
 * (`meaning[locale]`).
 */
export function useTranslation() {
  const translate = useTranslations();
  const locale = useLocale() as Locale;
  const t = useCallback<TranslateFn>((key, params) => translate(key, params), [translate]);

  return { locale, t };
}
