import { getTranslations } from 'next-intl/server';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { KanjiCard } from '@/components/kanji-card';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { KanjiComponentLegend } from '@/components/kanji-component-legend';
import { KanjiReadingsNote } from '@/components/kanji-readings-note';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import {
  KANJI_BASE_PATH,
  KANJI_SHOW_COMPONENTS,
  kanjiLessonPath,
  kanjiTrackPath
} from '@/constants/kanji/index.ts';
import { getKanjiLesson, getKanjiTrack } from '@/constants/kanji/tracks.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { kanjiLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { TrackCurrentLesson } from '@/features/course/current-lesson';
import { KanjiPracticePanel } from './_components/kanji-practice-panel.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return kanjiLessonParams();
}

export const generateMetadata = createMetadata((p) => kanjiLessonPath(p.track, p.lessonId));

export default async function Page({ params }: PageProps<{ track: string; lessonId: string }>) {
  const { track: trackSlug, lessonId, locale } = await pageParams(params);
  const t = await getTranslations();
  const track = getKanjiTrack(trackSlug, locale);
  const lesson = track ? getKanjiLesson(track.slug, lessonId, locale) : undefined;

  if (!track || !lesson) {
    return (
      <PageContainer>
        <Heading component="h1" gutterBottom>
          {t('kanji.notFoundTitle')}
        </Heading>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {t('kanji.notFoundBody')}
        </Typography>
        <Button component={RouterLink} to={KANJI_BASE_PATH} variant="contained">
          {t('common.back')}
        </Button>
      </PageContainer>
    );
  }

  const lessons = track.lessons;
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const previous = index > 0 ? lessons[index - 1] : undefined;
  const next = index < lessons.length - 1 ? lessons[index + 1] : undefined;

  return (
    <SaveCardScope defaults={getLightFlashcardDefaults(locale).collections}>
      <TrackCurrentLesson
        trackKey={`kanji:${track.slug}`}
        course={track.name}
        lessonId={lesson.id}
        number={lesson.number}
        title={lesson.title}
        path={kanjiLessonPath(track.slug, lesson.id)}
      />
      <PageContainer bottomGutter>
        <Stack spacing={3}>
          <PageBreadcrumb
            title={lesson.title}
            pageName={`${t('kanji.lessonLabel', { number: lesson.number })}: ${lesson.title}`}
            items={[
              {
                label: track.name,
                to: kanjiTrackPath(track.slug)
              },
              { label: t('kanji.lessonLabel', { number: lesson.number }) }
            ]}
          />

          <KanjiReadingsNote collapsible />

          {KANJI_SHOW_COMPONENTS && <KanjiComponentLegend collapsible />}

          <Stack spacing={5}>
            {lesson.kanji.map((entry, cardIndex) => (
              <KanjiCard
                key={entry.char}
                entry={entry}
                index={cardIndex + 1}
                trackSlug={track.slug}
              />
            ))}
          </Stack>

          <KanjiPracticePanel trackSlug={track.slug} lesson={lesson} />

          <Stack
            className="no-print"
            direction="row"
            spacing={1.5}
            sx={{ justifyContent: 'space-between' }}
          >
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                justifyContent: 'flex-start'
              }}
            >
              {previous && (
                <Button
                  component={RouterLink}
                  to={kanjiLessonPath(track.slug, previous.id)}
                  startIcon={<ArrowBackIcon />}
                  variant="text"
                  sx={{
                    px: 0,
                    textTransform: 'none'
                  }}
                >
                  {t('course.previousLesson')}
                </Button>
              )}
            </Box>
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                justifyContent: 'flex-end'
              }}
            >
              {next && (
                <Button
                  component={RouterLink}
                  to={kanjiLessonPath(track.slug, next.id)}
                  endIcon={<ArrowForwardIcon />}
                  variant="text"
                  sx={{
                    px: 0,
                    textTransform: 'none'
                  }}
                >
                  {t('course.nextLesson')}
                </Button>
              )}
            </Box>
          </Stack>
        </Stack>

        <ScrollButton />
      </PageContainer>
    </SaveCardScope>
  );
}
