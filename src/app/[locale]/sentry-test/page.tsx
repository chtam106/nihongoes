import SentryTestPage from './_components/sentry-test.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/sentry-test');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return <SentryTestPage />;
}
