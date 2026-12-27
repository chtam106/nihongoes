import { getTranslations } from 'next-intl/server';
import { Stack, Typography } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { KANJI_N5_PATH, kanjiN5UnitPath } from '@/constants/kanji-n5/index.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { Unit1 } from './_components/unit-1.tsx';

export const generateMetadata = createMetadata(kanjiN5UnitPath('unit-1'));

export default async function Page() {
  const t = await getTranslations('kanjiN5');

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <div>
          <PageBreadcrumb
            title={t('unitLabel', { number: 1 })}
            items={[{ label: t('title'), to: KANJI_N5_PATH }]}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('afterLesson', { lesson: 5 })}
          </Typography>
        </div>
        <Unit1 />
      </Stack>
    </PageContainer>
  );
}
