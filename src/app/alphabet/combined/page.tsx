import { createMetadata } from '@/i18n/seo-meta.ts';
import { CombinedChart } from './_components/combined-chart.tsx';

export const generateMetadata = createMetadata('/alphabet/combined');

export default function Page() {
  return <CombinedChart />;
}
