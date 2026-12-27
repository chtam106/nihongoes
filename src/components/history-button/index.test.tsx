import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { storageKey } from '@/constants/site.ts';

vi.mock('next-intl', () => ({ useLocale: () => 'en' }));
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}));
vi.mock('@/i18n/use-translation.ts', () => ({
  useTranslation: () => ({ t: (key: string) => key })
}));
vi.mock('@/components/link-row', () => ({
  LinkRow: ({ to }: { to: string }) => <a href={to}>row</a>
}));

const { LastPageSaver, RestoreSessionLink } = await import('./index.tsx');
const KEY = storageKey('LAST_PAGE');

function closeOn(url: string) {
  window.history.replaceState(null, '', url);
  const { unmount } = render(<LastPageSaver />);
  window.dispatchEvent(new Event('pagehide'));
  unmount();
}

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe('restore previous session', () => {
  it.each(['/', '/?ref=x', '/#top'])(
    'closing on the home page (%s) keeps the page before it',
    (url) => {
      closeOn('/n5/lesson-2');
      closeOn(url);
      expect(window.localStorage.getItem(KEY)).toBe('/n5/lesson-2');
    }
  );

  it('shows no row for a saved home page', () => {
    window.localStorage.setItem(KEY, '/?ref=x');
    expect(render(<RestoreSessionLink />).container.querySelector('a')).toBeNull();
  });

  it('offers any other page back', () => {
    window.localStorage.setItem(KEY, '/listening/n5/my-day');
    expect(
      render(<RestoreSessionLink />)
        .container.querySelector('a')
        ?.getAttribute('href')
    ).toBe('/listening/n5/my-day');
  });
});
