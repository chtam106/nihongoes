import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link, Stack, Typography } from '@mui/material';
import { AppLink } from '@/components/app-link';
import { LessonPager } from '@/components/lesson-pager';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import {
  KANJI_N4_PATH,
  kanjiN4UnitPath,
  kanjiN4UnitsIn,
  type KanjiN4Unit
} from '@/constants/kanji-n4/index.ts';
import { kanjiN5UnitPath, kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { kanjiN4PictureAlts } from '@/constants/kanji-n4/picture-alts.ts';
import { PictureAltsProvider } from '@/features/kanji-n5/picture-alts-context.tsx';
import { inLocale } from '@/i18n/bilingual.ts';
import { TrackCurrentLesson } from '@/features/course/current-lesson';
import type { Locale } from '@/i18n/locale.ts';

type KanjiN4UnitPageProps = {
  locale: Locale;
  unit: KanjiN4Unit;
  children: ReactNode;
};

/** The frame of a unit page in one language, like the one of Kanji N5. */
export async function KanjiN4UnitPage({ locale, unit, children }: KanjiN4UnitPageProps) {
  const t = await getTranslations({ locale });
  const units = kanjiN4UnitsIn(locale);
  const index = units.findIndex(({ id }) => id === unit.id);
  const linkTo = (other?: KanjiN4Unit) =>
    other && {
      label: t('kanjiN5.unitLabel', { number: other.number }),
      to: kanjiN4UnitPath(other.id)
    };

  // The first unit goes back to the last one of Kanji N5.
  const lastN5Unit = kanjiN5Units[kanjiN5Units.length - 1];
  const previousSeries = {
    label: t('kanjiN4.previousSeries', { number: lastN5Unit.number }),
    to: kanjiN5UnitPath(lastN5Unit.id)
  };

  const folder = `unit-${unit.number}`;
  const alts = inLocale(
    {
      [folder]: kanjiN4PictureAlts[folder] ?? {}
    },
    locale
  );

  return (
    <PageContainer bottomGutter>
      <TrackCurrentLesson
        trackKey="kanji:n4"
        course={t('kanjiN4.title')}
        lessonId={unit.id}
        number={unit.number}
        title={unit.title}
        path={kanjiN4UnitPath(unit.id)}
      />
      <Stack spacing={3}>
        <div>
          <PageBreadcrumb
            title={unit.title}
            pageName={t('kanjiN5.unitTitle', {
              number: unit.number,
              title: unit.title
            })}
            items={[
              {
                label: t('kanjiN4.title'),
                to: KANJI_N4_PATH
              },
              { label: t('kanjiN5.unitLabel', { number: unit.number }) }
            ]}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t.rich(unit.afterLesson > 25 ? 'kanjiN4.afterLesson' : 'kanjiN5.afterLesson', {
              lesson: unit.afterLesson,
              link: (text) => (
                <Link
                  component={AppLink}
                  to={`/${unit.afterLesson > 25 ? 'n4' : 'n5'}/lesson-${unit.afterLesson}`}
                >
                  {text}
                </Link>
              )
            })}
          </Typography>
        </div>
        <PictureAltsProvider alts={alts}>{children}</PictureAltsProvider>
        <LessonPager
          previous={linkTo(units[index - 1]) ?? previousSeries}
          next={linkTo(units[index + 1])}
        />
      </Stack>
    </PageContainer>
  );
}
