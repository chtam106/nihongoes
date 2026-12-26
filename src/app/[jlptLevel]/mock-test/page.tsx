import { redirect } from 'next/navigation';
import { MOCK_TEST_PATH } from '@/constants/mock-tests/paths.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ jlptLevel: 'n5' }];
}

/** Old URL under the course: the mock tests now have their own top-level section. */
export default function Page() {
  redirect(MOCK_TEST_PATH);
}
