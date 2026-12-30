import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { Locale } from '@/i18n/locale.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import { FlashcardsPage } from './flashcards-page.tsx';

const navigation = vi.hoisted(() => ({
  router: { replace: vi.fn() },
  search: ''
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/flashcards',
  useRouter: () => navigation.router,
  useSearchParams: () => new URLSearchParams(navigation.search)
}));

function renderPage(locale: Locale, search: string) {
  navigation.search = search;

  render(
    <NextIntlClientProvider locale={locale} messages={messagesIn(locale)}>
      <FlashcardsPage defaults={[]} extraCards={[]} />
    </NextIntlClientProvider>
  );
}

describe('FlashcardsPage tabs', () => {
  beforeEach(() => {
    navigation.router.replace.mockClear();
  });

  it.each([
    ['en', '/flashcards'],
    ['vi', '/vi/flashcards']
  ] as const)('stay in the language of the page (%s)', (locale, path) => {
    renderPage(locale, '');

    expect(navigation.router.replace.mock.calls.map(([href]) => href)).toEqual([
      `${path}?tab=mine`
    ]);

    const replaceState = vi.spyOn(window.history, 'replaceState');

    fireEvent.click(screen.getAllByRole('tab')[1]);

    expect(replaceState.mock.lastCall?.[2]).toBe(`${path}?tab=default`);
    replaceState.mockRestore();
  });
});
