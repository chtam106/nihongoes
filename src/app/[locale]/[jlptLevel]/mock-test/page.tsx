import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { redirect } from '@/i18n/navigation.tsx';
import { localeParams, type PageProps } from '@/i18n/route-helpers.ts';
import { primePageLocale } from '@/i18n/server.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams.map((params) => ({ ...params, jlptLevel: 'n5' }));
}

/** Old URL under the course: the mock tests now have their own top-level section. */
export default async function Page({ params }: PageProps<{ jlptLevel: string }>) {
  const locale = await primePageLocale(params);

  redirect({ href: MOCK_TEST_PATH, locale });
}
