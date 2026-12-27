import { getTranslations } from 'next-intl/server';
import { Stack, Typography } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { KANJI_N5_PATH } from '@/constants/kanji-n5/index.ts';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit1Content } from './content.ts';
import { Unit1 } from './index.tsx';

type Unit1PageProps = {
  locale: Locale;
};

/** The page of Unit 1 in one language. */
export async function Unit1Page({ locale }: Unit1PageProps) {
  const t = await getTranslations({
    locale,
    namespace: 'kanjiN5'
  });

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <div>
          <PageBreadcrumb
            title={t('unitLabel', { number: 1 })}
            items={[
              {
                label: t('title'),
                to: KANJI_N5_PATH
              }
            ]}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('afterLesson', { lesson: 5 })}
          </Typography>
        </div>
        <Unit1 content={getUnit1Content(locale)} />
      </Stack>
    </PageContainer>
  );
}
