import { CreditsPage } from '@/components/credits-page';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/credits');

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <CreditsPage locale={locale} />;
}
