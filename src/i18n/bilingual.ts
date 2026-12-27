import { LOCALES, type Locale } from '@/i18n/locale.ts';

/** A text of the content data in each language, written together: `{ vi: 'cái cặp', en: 'bag' }`. */
export type Bilingual = Record<Locale, string>;

/** Some content with every `Bilingual` text replaced by the one of a language. */
export type InLocale<T> = T extends Bilingual
  ? string
  : T extends object
    ? { [Key in keyof T]: InLocale<T[Key]> }
    : T;

function isBilingual(value: object): value is Bilingual {
  return LOCALES.every((locale) => typeof (value as Partial<Bilingual>)[locale] === 'string');
}

const resolved = new WeakMap<object, Partial<Record<Locale, unknown>>>();

/**
 * Some content in one language, as plain strings. The content data (`Lesson<Bilingual>`) goes
 * through here in its accessors (`getLesson`, `getKanjiTrack`...), so pages and components read
 * `meaning: string` and never pick a language themselves. Built once per object and language.
 */
export function inLocale<T>(content: T, locale: Locale): InLocale<T> {
  if (content === null || typeof content !== 'object') {
    return content as InLocale<T>;
  }

  if (isBilingual(content)) {
    return content[locale] as InLocale<T>;
  }

  const known = resolved.get(content) ?? {};

  if (known[locale] === undefined) {
    known[locale] = Array.isArray(content)
      ? content.map((item) => inLocale(item, locale))
      : Object.fromEntries(
          Object.entries(content).map(([key, value]) => [key, inLocale(value, locale)])
        );
    resolved.set(content, known);
  }

  return known[locale] as InLocale<T>;
}
