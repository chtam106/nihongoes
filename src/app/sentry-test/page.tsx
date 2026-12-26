import SentryTestPage from './_components/sentry-test.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/sentry-test');

export default function Page() {
  return <SentryTestPage />;
}
