'use client';

import { Fragment, type MouseEvent } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { pathInLocale, type Locale } from '@/i18n/locale.ts';
import { useBarePathname, usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';

/** Each language is named in itself, so a reader who does not know the page's one finds theirs. */
const LANGUAGES: { locale: Locale; short: string; name: string }[] = [
  {
    locale: 'en',
    short: 'EN',
    name: 'English'
  },
  {
    locale: 'vi',
    short: 'VI',
    name: 'Tiếng Việt'
  }
];

/**
 * Opens the page in the other language, with its tab (`?tab=mine`) and place, known only in the
 * browser. It takes the place of this page in the history: Back to an address of the old language
 * would only be sent here again. The early script of the document has saved the choice.
 */
function openInLocale(event: MouseEvent<HTMLAnchorElement>, path: string, locale: Locale) {
  const link = event.currentTarget;

  link.href = `${pathInLocale(path, locale)}${window.location.search}${window.location.hash}`;

  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    window.location.replace(link.href);
  }
}

/**
 * `EN | VI`, first in the header (per the user's choice), the language of the page in pink. Opens
 * this page in the other language and remembers the choice for `src/proxy.ts`. Plain links: the
 * whole document changes language.
 */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const path = useBarePathname();
  const current = usePageLocale();

  return (
    <Box
      role="group"
      aria-label={t('nav.language')}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 40,
        gap: 1
      }}
    >
      {LANGUAGES.map(({ locale, short, name }, index) => {
        const selected = locale === current;

        return (
          <Fragment key={locale}>
            {index > 0 && (
              <Box
                component="span"
                aria-hidden
                sx={{
                  width: '1px',
                  height: 'calc(1cap + 2px)',
                  fontSize: '0.75rem',
                  bgcolor: 'text.secondary',
                  flexShrink: 0
                }}
              />
            )}
            <ButtonBase
              component="a"
              href={pathInLocale(path, locale)}
              hrefLang={locale}
              data-locale={locale}
              lang={locale}
              aria-label={name}
              aria-current={selected ? 'true' : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                if (selected) {
                  event.preventDefault();
                } else {
                  openInLocale(event, path, locale);
                }
              }}
              sx={(theme) => ({
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                p: 0,
                m: 0,
                minWidth: 0,
                minHeight: 0,
                bgcolor: 'transparent',
                color: selected ? 'primary.main' : 'text.secondary',
                fontSize: '0.75rem',
                fontWeight: selected ? 700 : 500,
                letterSpacing: 0.4,
                lineHeight: 1,
                height: '1cap',
                textBoxTrim: 'trim-both',
                textBoxEdge: 'cap alphabetic',
                // The letters are small: a larger area around them takes the tap.
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: '-16px -8px'
                },
                '&:hover': {
                  bgcolor: 'transparent',
                  color: 'primary.main'
                },
                '&.Mui-focusVisible': focusVisibleSx(theme)
              })}
            >
              {short}
            </ButtonBase>
          </Fragment>
        );
      })}
    </Box>
  );
}
