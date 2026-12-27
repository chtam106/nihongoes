import { VerbPracticePage } from '@/features/verb-practice/page.tsx';
import { createVerbPracticeGroups, createVerbQuizDeck } from '@/features/verb-practice/verbs.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/practice/verbs/dictionary');

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const groups = createVerbPracticeGroups(locale);
  return (
    <VerbPracticePage
      mode="dictionary"
      groups={groups}
      initialDeck={createVerbQuizDeck(groups, 'dictionary')}
    />
  );
}
