import { routes } from '@/constants/routes.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { localeParams } from '@/i18n/route-helpers.ts';
import ReviewHub from './_components/review-hub.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams;
}

export const generateMetadata = createMetadata(routes.review);

export default function Page() {
  return <ReviewHub />;
}
