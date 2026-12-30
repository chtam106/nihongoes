import { routes } from '@/constants/routes.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { ParticlePractice } from './_components/particle-practice.tsx';

export const generateMetadata = createMetadata(routes.practice.particles);

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return <ParticlePractice />;
}
