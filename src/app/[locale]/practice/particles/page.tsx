import { routes } from '@/constants/routes.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { ParticlePractice } from './_components/particle-practice.tsx';
import { createParticleRound } from './_components/particle-questions.ts';

export const generateMetadata = createMetadata(routes.practice.particles);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <ParticlePractice initialRound={createParticleRound(locale)} />;
}
