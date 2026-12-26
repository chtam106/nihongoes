'use client';

import { useCallback } from 'react';
import { useTranslations } from 'next-intl';
import type { TranslateFn } from '@/i18n/language-context.ts';

/**
 * App-facing i18n hook, backed by next-intl: `t` is the translator (ICU
 * MessageFormat + nested dot keys).
 */
export function useTranslation() {
  const translate = useTranslations();
  const t = useCallback<TranslateFn>((key, params) => translate(key, params), [translate]);

  return { t };
}
