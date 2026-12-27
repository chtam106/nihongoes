import { getTranslations } from 'next-intl/server';
import { AlphabetChartPage } from '@/components/alphabet-chart';
import {
  hiraganaChartRows,
  hiraganaChouonExamples,
  hiraganaYoonChartRows
} from '@/constants/alphabet-charts.ts';
import { inLocale } from '@/i18n/bilingual.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/hiragana');

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations();

  return (
    <AlphabetChartPage
      script="hiragana"
      title={t('nav.hiragana')}
      description={t('alphabet.hiraganaPageDescription')}
      chartRows={hiraganaChartRows}
      yoonChartRows={hiraganaYoonChartRows}
      chouonExamples={inLocale(hiraganaChouonExamples, locale)}
    />
  );
}
