import { ListItemButton } from '@mui/material';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { AppLink } from '@/components/app-link';

function hrefIn(locale: 'en' | 'vi', to: string): string | null {
  render(
    <NextIntlClientProvider locale={locale} messages={{}}>
      <ListItemButton component={AppLink} to={to}>
        link
      </ListItemButton>
    </NextIntlClientProvider>
  );

  return screen.getByRole('link').getAttribute('href');
}

describe('AppLink', () => {
  // MUI's ListItemButton passes its own `href`, a copy of `to`, which must not win.
  it.each([
    ['vi', '/n5/lesson-1', '/vi/n5/lesson-1'],
    ['vi', '/', '/vi'],
    ['en', '/n5/lesson-1', '/n5/lesson-1'],
    ['en', '/flashcards', '/flashcards']
  ] as const)('on a page in %s links %s to %s', (locale, to, href) => {
    expect(hrefIn(locale, to)).toBe(href);
  });
});
