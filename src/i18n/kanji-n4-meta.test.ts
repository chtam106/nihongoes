import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';
import {
  KANJI_N4_COUNTS,
  kanjiN4Description,
  kanjiN4Units,
  kanjiN4UnitsIn
} from '@/constants/kanji-n4/index.ts';
import { kanjiN4 } from '@/i18n/messages/kanji-n4.ts';
import { messagesIn } from '@/i18n/messages/index.ts';

describe.each(['vi', 'en'] as const)('Kanji N4 meta tags (%s)', (locale) => {
  // The messages are typed loosely (`messagesIn`), so the keys are plain strings here.
  const t = createTranslator({
    locale,
    messages: messagesIn(locale)
  }) as unknown as (key: string, values: Record<string, string | number>) => string;

  it('gives every unit its own description of at most 160 characters', () => {
    const descriptions = kanjiN4UnitsIn(locale).map((unit) => kanjiN4Description(t, unit));

    expect(new Set(descriptions).size).toBe(kanjiN4Units.length);
    expect(descriptions.filter((text) => text.length > 160)).toEqual([]);
  });

  it('keeps the description of the hub under 160 characters', () => {
    expect(t('seo.kanjiN4.description', KANJI_N4_COUNTS).length).toBeLessThanOrEqual(160);
  });

  it('never names the book in the text of a page', () => {
    expect(kanjiN4.intro[locale]).not.toContain('Minna');
  });
});
