import { routes } from '@/constants/routes.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import ReviewHub from './_components/review-hub.tsx';

export const generateMetadata = createMetadata(routes.review);

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return <ReviewHub />;
}
