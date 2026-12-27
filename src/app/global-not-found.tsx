import type { Metadata } from 'next';
import { getMessages } from 'next-intl/server';
import { NotFoundDocument } from '@/components/not-found-document';
import { RootShell, rootMetadata } from '@/components/root-document';
import { SITE_NAME } from '@/constants/site.ts';

export const metadata: Metadata = {
  ...rootMetadata,
  title: `${SITE_NAME} | 404`,
  robots: {
    index: false,
    follow: true
  }
};

/** The 404 of an unknown address, one static document for both languages. */
export default async function GlobalNotFound() {
  const [en, vi] = await Promise.all([
    getMessages({ locale: 'en' }),
    getMessages({ locale: 'vi' })
  ]);

  return (
    <RootShell locale="en">
      <NotFoundDocument
        messages={{
          en,
          vi
        }}
      />
    </RootShell>
  );
}
