import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { CombinedChart } from './_components/combined-chart.tsx';

export const generateMetadata = createMetadata('/alphabet/combined');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return <CombinedChart />;
}
