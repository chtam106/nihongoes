import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { storageKey } from '@/constants/site.ts';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}));
vi.mock('@/i18n/use-translation.ts', () => ({
  useTranslation: () => ({ t: (key: string) => key, locale: 'vi' })
}));
vi.mock('@/components/link-row', () => ({
  LinkRow: ({ href }: { href: string }) => <a href={href}>row</a>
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
  it.each(['/', '/vi', '/vi?ref=x', '/#top'])(
    'closing on the home page (%s) keeps the page before it',
    (url) => {
      closeOn('/vi/n5/lesson-2');
      closeOn(url);
      expect(window.localStorage.getItem(KEY)).toBe('/vi/n5/lesson-2');
    }
  );

  it('shows no row for a home page an older build saved', () => {
    window.localStorage.setItem(KEY, '/vi?ref=x');
    expect(render(<RestoreSessionLink />).container.querySelector('a')).toBeNull();
  });

  it('offers any other page back', () => {
    window.localStorage.setItem(KEY, '/vi/listening/n5/my-day');
    expect(
      render(<RestoreSessionLink />)
        .container.querySelector('a')
        ?.getAttribute('href')
    ).toBe('/vi/listening/n5/my-day');
  });
});
