import { routes } from '@/constants/routes.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import ReviewHub from './_components/review-hub.tsx';

export const generateMetadata = createMetadata(routes.review);

export default function Page() {
  return <ReviewHub />;
}
