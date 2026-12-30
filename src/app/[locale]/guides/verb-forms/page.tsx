import { grammarPointLink, lessonExample, lessonHref } from '@/constants/guides/lesson-links.ts';
import { getVerbFormsGuide } from '@/constants/guides/verb-forms.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { VerbFormsGuideView } from './_components/verb-forms-guide.tsx';

export const generateMetadata = createMetadata('/guides/verb-forms');

/**
 * The guide to the verb forms. The links to the lessons and the sentences taken from them are
 * worked out here, on the server, so the course data stays out of the page's JavaScript.
 */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const guide = getVerbFormsGuide(locale);
  const plain = grammarPointLink(guide.plain.lesson, guide.plain.pattern, locale);
  const plainTable = plain.point.formTables?.[0];

  if (!plainTable) {
    throw new Error(`Lesson ${guide.plain.lesson} has no table of plain forms`);
  }

  return (
    <VerbFormsGuideView
      guide={guide}
      lessonHrefs={Object.fromEntries(
        guide.forms.map((form) => [form.id, lessonHref(form.lesson)])
      )}
      examples={Object.fromEntries(
        guide.forms.map(({ id, example }) => [
          id,
          lessonExample(example.lesson, example.pattern, example.ja, locale)
        ])
      )}
      patternLinks={Object.fromEntries(
        guide.forms.map((form) => [
          form.id,
          (form.patterns ?? []).map(({ lesson, pattern, meaning }) => {
            const { label, ruby, href } = grammarPointLink(lesson, pattern, locale);

            return {
              lesson,
              label,
              ruby,
              href,
              meaning
            };
          })
        ])
      )}
      plainTable={plainTable}
      plainHref={plain.href}
    />
  );
}
