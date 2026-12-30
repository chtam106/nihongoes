import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { Box, Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { JsonLd } from '@/components/json-ld';
import { NavCardGrid, type NavCardItem } from '@/components/nav-card';
import { PageContainer } from '@/components/page-container';
import { courseSummariesIn } from '@/constants/courses/summaries.ts';
import { coursePath, FLASHCARDS_PATH, vocabularyPath } from '@/constants/courses/levels.ts';
import { KANJI_RADICALS_PATH } from '@/constants/kanji/index.ts';
import { routes } from '@/constants/routes.ts';
import { SITE_NAME, SITE_URL } from '@/constants/site.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { DailyReviewPanel } from '@/features/flashcards/daily-review-panel.tsx';
import { ContinueLessonPanel } from '@/features/course/current-lesson';
import { RestoreSessionLink } from '@/components/history-button';

export const generateMetadata = createMetadata('/');

/**
 * Home page - a Server Component. Translations resolve on the server via
 * next-intl (`getTranslations`), so no translation JS ships for this page; the
 * interactive card links (`NavCardGrid`) remain client components.
 */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations();

  const alphabetCards: NavCardItem[] = [
    {
      to: routes.alphabet.hiragana,
      title: t('nav.hiragana'),
      symbol: 'あ',
      description: t('home.hiraganaDescription')
    },
    {
      to: routes.alphabet.katakana,
      title: t('nav.katakana'),
      symbol: 'ア',
      description: t('home.katakanaDescription')
    },
    {
      to: routes.alphabet.combined,
      title: t('nav.combined'),
      iconKey: 'grid',
      description: t('home.combinedDescription')
    },
    {
      to: routes.alphabet.exercise.index,
      title: t('home.exerciseTitle'),
      iconKey: 'quiz',
      description: t('home.exerciseDescription')
    }
  ];

  const kanjiCards: NavCardItem[] = [
    {
      to: KANJI_RADICALS_PATH,
      title: t('home.radicalsTitle'),
      symbol: '部',
      description: t('home.radicalsDescription')
    },
    {
      to: routes.kanjiN5,
      title: t('kanjiN5.title'),
      symbol: '日',
      description: t('home.kanjiN5Description')
    },
    {
      to: routes.kanjiN4,
      title: t('kanjiN4.title'),
      symbol: '休',
      description: t('home.kanjiN4Description')
    }
  ];

  const guideCards: NavCardItem[] = [
    {
      to: routes.guides.verbForms,
      title: t('guides.verbForms.title'),
      symbol: '形',
      description: t('home.verbFormsDescription')
    }
  ];

  const practiceCards: NavCardItem[] = [
    {
      to: routes.listening,
      title: t('listening.hubTitle'),
      iconKey: 'headphones',
      description: t('home.listeningDescription')
    },
    {
      to: routes.mockTest,
      title: t('mockTest.hubTitle'),
      iconKey: 'assignment',
      description: t('home.mockTestDescription')
    },
    {
      to: routes.practice.verbs.te,
      title: t('verbPractice.teTitle'),
      symbol: 'て',
      description: t('home.verbTeDescription')
    },
    {
      to: routes.practice.verbs.nai,
      title: t('verbPractice.naiTitle'),
      symbol: 'な',
      description: t('home.verbNaiDescription')
    },
    {
      to: routes.practice.verbs.dictionary,
      title: t('verbPractice.dictionaryTitle'),
      symbol: 'る',
      description: t('home.verbDictionaryDescription')
    },
    {
      to: routes.practice.particles,
      title: t('particlePractice.title'),
      symbol: 'は',
      description: t('home.particlesDescription')
    }
  ];

  const organizationId = `${SITE_URL}/#organization`;

  const courseCards: NavCardItem[] = [
    ...courseSummariesIn(locale).map(
      (course): NavCardItem => ({
        to: coursePath(course.level),
        title: course.name,
        // The course grows from a sprout to a tree, the same icons as in the menu.
        iconKey: course.level === 'n5' ? 'sprout' : 'tree',
        description: course.subtitle
      })
    ),
    {
      to: vocabularyPath('n5'),
      title: t('course.vocabIndexHeading'),
      iconKey: 'book',
      description: t('home.vocabDescription')
    },
    {
      to: FLASHCARDS_PATH,
      title: t('flashcards.title'),
      iconKey: 'style',
      description: t('home.flashcardsDescription')
    }
  ];

  return (
    <PageContainer>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: SITE_URL,
              name: SITE_NAME,
              description: t('seo.home.description'),
              inLanguage: ['en', 'vi'],
              publisher: { '@id': organizationId }
            },
            {
              '@type': 'Organization',
              '@id': organizationId,
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/favicon.png`
            }
          ]
        }}
      />
      <Stack spacing={4}>
        <Box>
          <Heading component="h1" gutterBottom>
            {t('home.title')}
          </Heading>
          <Typography variant="body1" color="text.secondary">
            {t('home.intro')}
          </Typography>
        </Box>

        <Stack spacing={1} sx={{ '&:empty': { display: 'none' } }}>
          <ContinueLessonPanel />
          <DailyReviewPanel />
          <Suspense fallback={null}>
            <RestoreSessionLink />
          </Suspense>
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {t('home.alphabetSection')}
          </Typography>
          <NavCardGrid items={alphabetCards} titleComponent="h3" />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {t('home.coursesSection')}
          </Typography>
          <NavCardGrid items={courseCards} titleComponent="h3" />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {t('home.kanjiSection')}
          </Typography>
          <NavCardGrid items={kanjiCards} titleComponent="h3" />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {t('home.guidesSection')}
          </Typography>
          <NavCardGrid items={guideCards} titleComponent="h3" />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {t('home.practiceSection')}
          </Typography>
          <NavCardGrid items={practiceCards} titleComponent="h3" />
        </Stack>
      </Stack>
    </PageContainer>
  );
}
