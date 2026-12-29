import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link, Stack, Typography } from '@mui/material';
import { AppLink } from '@/components/app-link';
import { LessonPager } from '@/components/lesson-pager';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { kanjiN4UnitPath, kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import {
  KANJI_N5_PATH,
  kanjiN5UnitPath,
  kanjiN5UnitsIn,
  type KanjiN5Unit
} from '@/constants/kanji-n5/index.ts';
import { kanjiN5PictureAlts } from '@/constants/kanji-n5/picture-alts.ts';
import { PictureAltsProvider } from '@/features/kanji-n5/picture-alts-context.tsx';
import { inLocale } from '@/i18n/bilingual.ts';
import { TrackCurrentLesson } from '@/features/course/current-lesson';
import type { Locale } from '@/i18n/locale.ts';

type KanjiN5UnitPageProps = {
  locale: Locale;
  unit: KanjiN5Unit;
  children: ReactNode;
};

/** The frame of a unit page in one language: breadcrumb, when to study it, then the unit and its neighbors. */
export async function KanjiN5UnitPage({ locale, unit, children }: KanjiN5UnitPageProps) {
  const t = await getTranslations({
    locale,
    namespace: 'kanjiN5'
  });

  const units = kanjiN5UnitsIn(locale);
  const index = units.findIndex(({ id }) => id === unit.id);
  const linkTo = (other?: KanjiN5Unit) =>
    other && {
      label: t('unitLabel', { number: other.number }),
      to: kanjiN5UnitPath(other.id)
    };

  // The last unit goes on to the first one of Kanji N4.
  const nextSeries = {
    label: t('nextSeries', { number: kanjiN4Units[0].number }),
    to: kanjiN4UnitPath(kanjiN4Units[0].id)
  };

  const folder = `unit-${unit.number}`;
  const alts = inLocale(
    {
      [folder]: kanjiN5PictureAlts[folder] ?? {},
      people: kanjiN5PictureAlts.people
    },
    locale
  );

  return (
    <PageContainer bottomGutter>
      <TrackCurrentLesson
        trackKey="kanji:n5"
        course={t('title')}
        lessonId={unit.id}
        number={unit.number}
        title={unit.title}
        path={kanjiN5UnitPath(unit.id)}
      />
      <Stack spacing={3}>
        <div>
          <PageBreadcrumb
            title={unit.title}
            pageName={t('unitTitle', {
              number: unit.number,
              title: unit.title
            })}
            items={[
              {
                label: t('title'),
                to: KANJI_N5_PATH
              },
              { label: t('unitLabel', { number: unit.number }) }
            ]}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t.rich('afterLesson', {
              lesson: unit.afterLesson,
              link: (text) => (
                <Link component={AppLink} to={`/n5/lesson-${unit.afterLesson}`}>
                  {text}
                </Link>
              )
            })}
          </Typography>
        </div>
        <PictureAltsProvider alts={alts}>{children}</PictureAltsProvider>
        <LessonPager
          previous={linkTo(units[index - 1])}
          next={linkTo(units[index + 1]) ?? nextSeries}
        />
      </Stack>
    </PageContainer>
  );
}
