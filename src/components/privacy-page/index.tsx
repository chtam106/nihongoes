import { getTranslations } from 'next-intl/server';
import { Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import type { Locale } from '@/i18n/locale.ts';

const SECTIONS = [
  'google',
  'file',
  'use',
  'storage',
  'limited',
  'delete',
  'other',
  'contact'
] as const;

type PrivacyPageProps = {
  locale: Locale;
};

/** The page in one language, for the route of each. */
export async function PrivacyPage({ locale }: PrivacyPageProps) {
  const t = await getTranslations({
    locale,
    namespace: 'privacy'
  });

  return (
    <PageContainer>
      <Stack spacing={3} sx={{ maxWidth: 720 }}>
        <Heading component="h1">{t('title')}</Heading>
        <Typography variant="body1" color="text.secondary">
          {t('updated')}
        </Typography>
        <Typography variant="body1">{t('intro')}</Typography>
        {SECTIONS.map((id) => (
          <Stack key={id} spacing={1} component="section">
            <Heading component="h2">{t(`${id}.title`)}</Heading>
            {/* The address in it has no space to break at on a narrow phone. */}
            <Typography variant="body1" sx={{ overflowWrap: 'anywhere' }}>
              {t(`${id}.body`)}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </PageContainer>
  );
}
