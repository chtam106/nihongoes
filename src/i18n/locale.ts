/** English is at the root of the site, Vietnamese under `/vi` (per the user's choice). */
export type Locale = 'en' | 'vi';

export const LOCALES: readonly Locale[] = ['en', 'vi'];

const VI_PREFIX = '/vi';

/** Anything but `vi` is English, the default language. */
export function toLocale(value: string): Locale {
  return value === 'vi' ? 'vi' : 'en';
}

/** The address of a bare path in a language: `/n5?x` -> `/vi/n5?x`. */
export function pathInLocale(path: string, locale: Locale): string {
  if (locale === 'en' || !path.startsWith('/')) {
    return path;
  }

  return path === '/' ? VI_PREFIX : `${VI_PREFIX}${path.replace(/^\/(?=[?#])/, '')}`;
}

/**
 * Splits an address into its language and bare path: `/vi/n5` -> `vi`, `/n5`. While a page is
 * built, `usePathname` gives the English one as `/en/n5` (the proxy rewrites `/n5` to it), so `/en`
 * goes too; without that the built HTML differs from the page in the browser.
 */
export function splitLocale(address: string): { locale: Locale; path: string } {
  const match = /^\/(vi|en)(?=[/?#]|$)(.*)$/s.exec(address);

  if (!match) {
    return {
      locale: 'en',
      path: address
    };
  }

  const [, locale, rest] = match;

  return {
    locale: toLocale(locale),
    path: rest.startsWith('/') ? rest : `/${rest}`
  };
}

/** Builds a value once per language, the first time it is asked for. */
export function perLocale<T>(build: (locale: Locale) => T): (locale: Locale) => T {
  const built = new Map<Locale, T>();

  return (locale) => {
    if (!built.has(locale)) {
      built.set(locale, build(locale));
    }

    return built.get(locale) as T;
  };
}
