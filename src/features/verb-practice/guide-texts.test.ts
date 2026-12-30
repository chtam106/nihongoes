import { describe, expect, it } from 'vitest';
import { inLocale } from '@/i18n/bilingual.ts';
import { LOCALES } from '@/i18n/locale.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import {
  GROUP2_EXCEPTIONS,
  GROUP3_SHIMASU_GROUP1,
  GROUP3_SHIMASU_LEAD,
  verbListSentence
} from './guide-texts.ts';

type Texts = {
  verbPractice: {
    guideGroup2ExceptionsLead: string;
  };
};

describe('verb guide lists', () => {
  it('lists as many verbs as their lead sentences count', () => {
    for (const locale of LOCALES) {
      const { guideGroup2ExceptionsLead } = (messagesIn(locale) as unknown as Texts).verbPractice;

      expect(guideGroup2ExceptionsLead).toContain(` ${GROUP2_EXCEPTIONS.length} `);
      expect(GROUP3_SHIMASU_LEAD[locale]).toContain(` ${GROUP3_SHIMASU_GROUP1.length} `);
    }
  });

  it('reads a list as one sentence', () => {
    const [first, second] = inLocale(GROUP2_EXCEPTIONS, 'en');

    expect(verbListSentence('Memorize them', [first, second])).toBe(
      `Memorize them: ${first.ja} (${first.meaning}), ${second.ja} (${second.meaning}).`
    );
  });
});
