import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import {
  getCourse,
  coursePath,
  courseIntroPath,
  courseReferencePath,
  lessonPath,
  type CourseLevel,
  type Lesson
} from '@/constants/courses/index.ts';
import { grammarPointCount } from '@/constants/courses/levels.ts';
import { MOCK_TEST_PATH, mockLevelAnchor, mockLevelName } from '@/constants/mock-tests/paths.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseLevelParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';
import { ContinueLessonPanel, CurrentLessonBadge } from '@/features/course/current-lesson';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseLevelParams();
}

export const generateMetadata = createMetadata((p) => coursePath(p.jlptLevel as CourseLevel));

export default async function Page({ params }: PageProps<{ jlptLevel: string }>) {
  const { jlptLevel, locale } = await pageParams(params);
  const level = jlptLevel as CourseLevel;
  const t = await getTranslations();
  const course = getCourse(level, locale);

  const renderLessonCard = (lesson: Lesson) => (
    <Card key={lesson.id} elevation={0} sx={interactiveSurfaceSx}>
      <CardActionArea
        component={RouterLink}
        to={lessonPath(level, lesson.id)}
        sx={{ userSelect: 'text' }}
      >
        <CardContent>
          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1
              }}
            >
              <Heading
                component="h3"
                sx={{
                  flex: 1,
                  minWidth: 0
                }}
              >
                {t('course.lessonLabel', { number: lesson.number })}: {lesson.title}
              </Heading>
              <CurrentLessonBadge trackKey={level} lessonId={lesson.id} />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              <RubyProse text={lesson.focus} />
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                mt: 1,
                display: 'block'
              }}
            >
              {t('course.counts', {
                vocab: lesson.vocab.length + (lesson.phrases?.length ?? 0),
                grammar: grammarPointCount(lesson.grammar)
              })}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );

  return (
    <PageContainer bottomGutter>
      <Stack spacing={4}>
        <Box>
          <Heading component="h1" gutterBottom>
            {course.name}
          </Heading>
          <Typography variant="body1" color="text.secondary">
            {course.intro}
          </Typography>
        </Box>

        <ContinueLessonPanel trackKey={level} />

        <Box>
          <Heading scale="subsection" component="h2" sx={{ mb: 1.5 }}>
            {t('course.lessonsHeading')}
          </Heading>

          {level === 'n5' && (
            <Card elevation={0} sx={[interactiveSurfaceSx, { mb: 2 }]}>
              <CardActionArea
                component={RouterLink}
                to={courseIntroPath(level)}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h3">{t('course.introPageTitle')}</Heading>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {t('course.introPageIntro')}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          )}

          {course.modules && (
            <Stack spacing={3}>
              {course.modules.map((module) => (
                <Box key={`${module.from}-${module.to}`}>
                  <Heading component="h3" scale="subsection" sx={{ mb: 1.5 }}>
                    {module.title}
                  </Heading>
                  <Stack spacing={1.5}>
                    {course.lessons
                      .filter(
                        (lesson) => lesson.number >= module.from && lesson.number <= module.to
                      )
                      .map(renderLessonCard)}
                  </Stack>
                </Box>
              ))}
            </Stack>
          )}

          {!course.modules && <Stack spacing={1.5}>{course.lessons.map(renderLessonCard)}</Stack>}

          {level === 'n5' && (
            <Card elevation={0} sx={[interactiveSurfaceSx, { mt: 2 }]}>
              <CardActionArea
                component={RouterLink}
                to={courseReferencePath(level)}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h3">{t('course.referencePageTitle')}</Heading>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {t('course.referencePageIntro')}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          )}

          {level === 'n5' && (
            <Card elevation={0} sx={[interactiveSurfaceSx, { mt: 2 }]}>
              <CardActionArea
                component={RouterLink}
                to={`${MOCK_TEST_PATH}#${mockLevelAnchor(level)}`}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h3">
                    {t('mockTest.levelTitle', { level: mockLevelName(level) })}
                  </Heading>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {t('mockTest.levelIntro')}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          )}
        </Box>
      </Stack>

      <ScrollButton />
    </PageContainer>
  );
}
