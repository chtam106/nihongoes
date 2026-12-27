import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Stack, Typography } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { KANJI_N5_PATH, type KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import type { Locale } from '@/i18n/locale.ts';

type KanjiN5UnitPageProps = {
  locale: Locale;
  unit: KanjiN5Unit;
  children: ReactNode;
};

/** The frame of a unit page in one language: breadcrumb, when to study it, then the unit. */
export async function KanjiN5UnitPage({ locale, unit, children }: KanjiN5UnitPageProps) {
  const t = await getTranslations({
    locale,
    namespace: 'kanjiN5'
  });

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <div>
          <PageBreadcrumb
            title={t('unitTitle', {
              number: unit.number,
              title: unit.title
            })}
            pageName={`${t('unitLabel', { number: unit.number })}: ${unit.kanji}`}
            items={[
              {
                label: t('title'),
                to: KANJI_N5_PATH
              }
            ]}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('afterLesson', { lesson: unit.afterLesson })}
          </Typography>
        </div>
        {children}
      </Stack>
    </PageContainer>
  );
}
