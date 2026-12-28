import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { KANJI_N5_KANJI_COUNT, kanjiN5Units, kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { messagesIn } from '@/i18n/messages/index.ts';

describe.each(['vi', 'en'] as const)('Kanji N5 meta tags (%s)', (locale) => {
  // The messages are typed loosely (`messagesIn`), so the keys are plain strings here.
  const t = createTranslator({
    locale,
    messages: messagesIn(locale)
  }) as unknown as (key: string, values: Record<string, string | number>) => string;

  it('gives every unit its own description of at most 160 characters', () => {
    const descriptions = kanjiN5UnitsIn(locale).map(
      ({ number, kanji, afterLesson }) =>
        `${t('kanjiN5.unitMeta', {
          number,
          kanji,
          count: kanji.length
        })} ${t('kanjiN5.unitMetaAfter', { lesson: afterLesson })}`
    );

    expect(new Set(descriptions).size).toBe(kanjiN5Units.length);
    expect(descriptions.filter((text) => text.length > 160)).toEqual([]);
  });

  it('keeps the description of the hub under 160 characters', () => {
    const description = t('seo.kanjiN5.description', {
      count: KANJI_N5_KANJI_COUNT,
      units: kanjiN5Units.length
    });

    expect(description.length).toBeLessThanOrEqual(160);
  });

  it('never names the book in the text of a page', () => {
    expect(
      t('kanjiN5.intro', {
        count: KANJI_N5_KANJI_COUNT,
        units: kanjiN5Units.length
      })
    ).not.toContain('Minna');
  });
});
