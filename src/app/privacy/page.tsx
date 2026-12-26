import { getTranslations } from 'next-intl/server';
import { Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { createMetadata } from '@/i18n/seo-meta.ts';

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

export const generateMetadata = createMetadata('/privacy');

export default async function Page() {
  const t = await getTranslations('privacy');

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
            <Typography variant="body1">{t(`${id}.body`)}</Typography>
          </Stack>
        ))}
      </Stack>
    </PageContainer>
  );
}
