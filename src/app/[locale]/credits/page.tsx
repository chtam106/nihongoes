import { getTranslations } from 'next-intl/server';
import { Link, Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { VOICEVOX_CREDIT_NAMES, VOICEVOX_SITE_URL } from '@/constants/voicevox.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { primePageLocale } from '@/i18n/server.ts';
import { localeParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams;
}

export const generateMetadata = createMetadata('/credits');

export default async function Page({ params }: PageProps) {
  const locale = await primePageLocale(params);
  const t = await getTranslations({ locale, namespace: 'credits' });

  return (
    <PageContainer>
      <Stack spacing={3} sx={{ maxWidth: 720 }}>
        <Heading component="h1">{t('title')}</Heading>
        <Stack spacing={1} component="section">
          <Heading component="h2">{t('voicevox.title')}</Heading>
          <Typography variant="body1">
            {t('voicevox.body')}{' '}
            <Link href={VOICEVOX_SITE_URL} target="_blank" rel="noopener noreferrer">
              {VOICEVOX_SITE_URL}
            </Link>
          </Typography>
          <Typography variant="body1">{t('voicevox.voices')}</Typography>
          <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 3 }}>
            {VOICEVOX_CREDIT_NAMES.map((name) => (
              <Typography key={name} component="li" variant="body1" lang="ja">
                VOICEVOX:{name}
              </Typography>
            ))}
          </Stack>
          <Typography variant="body1">{t('voicevox.google')}</Typography>
          <Typography variant="body1">{t('voicevox.fallback')}</Typography>
        </Stack>
      </Stack>
    </PageContainer>
  );
}
