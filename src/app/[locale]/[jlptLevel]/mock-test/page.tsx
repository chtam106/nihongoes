import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { redirect } from 'next/navigation';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';
import { pathInLocale } from '@/i18n/locale.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ jlptLevel: 'n5' }];
}

/** Old URL under the course: the mock tests now have their own top-level section. */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  redirect(pathInLocale(MOCK_TEST_PATH, locale));
}
