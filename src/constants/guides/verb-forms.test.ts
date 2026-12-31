import { describe, expect, it } from 'vitest';
import { getLesson } from '@/constants/courses/index.ts';
import { courseLevelOf } from '@/constants/courses/lesson-helpers.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import { LOCALES } from '@/i18n/locale.ts';
import { SITE_NAME } from '@/constants/site.ts';
import { grammarPointLink, lessonExample } from './lesson-links.ts';
import { getVerbFormsGuide } from './verb-forms.ts';

type SeoTexts = {
  seo: {
    guides: {
      verbForms: {
        title: string;
        description: string;
      };
    };
  };
};

describe('verb forms guide', () => {
  const guide = getVerbFormsGuide('vi');

  it('counts the forms its texts name', () => {
    expect(guide.forms).toHaveLength(12);
    expect(new Set(guide.forms.map((form) => form.id)).size).toBe(12);
  });

  it('links every form to a lesson that exists', () => {
    const missing = guide.forms.filter(
      (form) => !getLesson(courseLevelOf(form.lesson), `lesson-${form.lesson}`, 'vi')
    );

    expect(missing.map((form) => form.id)).toEqual([]);
  });

  it('names only grammar points their lessons have', () => {
    for (const locale of LOCALES) {
      for (const form of getVerbFormsGuide(locale).forms) {
        for (const { lesson, pattern } of form.patterns ?? []) {
          expect(() => grammarPointLink(lesson, pattern, locale)).not.toThrow();
        }
      }
    }
  });

  it('holds the tables of the plain forms of every word class', () => {
    expect(guide.plain.tables.map((table) => table.title)).toEqual([
      'Động từ',
      'Tính từ い',
      'Tính từ な',
      'Danh từ'
    ]);
  });

  it('shows in the sound rows the same Group 1 forms as in the chart', () => {
    const chart = Object.fromEntries(guide.forms.map((form) => [form.id, form.forms.group1]));
    const different = guide.rows.items
      .flatMap((item) => item.forms)
      .filter((form) => chart[form.id] !== form.ja);

    expect(different).toEqual([]);
    // Every form but て and た, which follow the sound before ます instead.
    expect(guide.rows.items.flatMap((item) => item.forms)).toHaveLength(10);
  });

  it('gives each form its rules, or the practice page that holds them', () => {
    const without = guide.forms.filter((form) => !form.practice && !form.formulas);

    expect(without.map((form) => form.id)).toEqual([]);
  });

  it('takes the sentence of each form from its lesson', () => {
    for (const locale of LOCALES) {
      for (const { example } of getVerbFormsGuide(locale).forms) {
        expect(() =>
          lessonExample(example.lesson, example.pattern, example.ja, locale)
        ).not.toThrow();
      }
    }
  });

  it('makes one form from another only where the chart has both', () => {
    const ids = guide.forms.map((form) => form.id);

    expect(
      guide.rows.branches.flatMap(({ from, to }) => [from, to]).every((id) => ids.includes(id))
    ).toBe(true);
  });

  it('keeps its search result title and description within their lengths', () => {
    for (const locale of LOCALES) {
      const { title, description } = (messagesIn(locale) as unknown as SeoTexts).seo.guides
        .verbForms;

      expect(`${title} | ${SITE_NAME}`.length, title).toBeLessThanOrEqual(60);
      expect(description.length, description).toBeLessThanOrEqual(160);
    }
  });
});
