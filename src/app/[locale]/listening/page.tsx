import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack } from '@mui/material';
import { Heading } from '@/components/heading';
import { ListeningKindTag } from '@/components/listening-kind-tag';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageContainer } from '@/components/page-container';
import {
  LISTENING_LEVELS,
  LISTENING_PATH,
  listeningExercisesIn,
  listeningLevelName,
  listeningPath
} from '@/constants/listening/index.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

export const generateMetadata = createMetadata(() => LISTENING_PATH);

/** Every listening exercise, one section per JLPT level: the practice exercises, then the JLPT question types. */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations('listening');

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Heading component="h1">{t('hubTitle')}</Heading>

        {LISTENING_LEVELS.map((level) => {
          const exercises = listeningExercisesIn(level, locale);
          // The practice exercises, then the JLPT question types, numbered through (per the user's choice).
          const groups = [
            {
              key: 'groupPractice',
              exercises: exercises.filter((exercise) => !exercise.drill)
            },
            {
              key: 'groupJlpt',
              exercises: exercises.filter((exercise) => exercise.drill)
            }
          ] as const;

          return (
            <Box key={level} component="section">
              <Heading component="h2" sx={{ mb: 1.5 }}>
                {t('levelHeading', {
                  level: listeningLevelName(level),
                  count: exercises.length
                })}
              </Heading>
              <Stack spacing={3}>
                {groups.map((group) => (
                  <Box key={group.key} component="section">
                    <Heading component="h3" scale="subsection" sx={{ mb: 1.5 }}>
                      {t(group.key, { count: group.exercises.length })}
                    </Heading>
                    <Box
                      sx={{
                        display: 'grid',
                        gap: 2,
                        gridTemplateColumns: {
                          xs: 'minmax(0, 1fr)',
                          md: 'repeat(2, minmax(0, 1fr))',
                          lg: 'repeat(3, minmax(0, 1fr))'
                        }
                      }}
                    >
                      {group.exercises.map((exercise) => (
                        <Card key={exercise.id} elevation={0} sx={interactiveSurfaceSx}>
                          <CardActionArea
                            component={RouterLink}
                            to={listeningPath(level, exercise.id)}
                            sx={{
                              userSelect: 'text',
                              height: '100%'
                            }}
                          >
                            <CardContent
                              sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                              }}
                            >
                              <Heading component="h4" scale="card">
                                {exercises.indexOf(exercise) + 1}. {exercise.title}
                              </Heading>
                              <ListeningKindTag
                                kind={exercise.kind}
                                afterLesson={exercise.afterLesson}
                              />
                            </CardContent>
                          </CardActionArea>
                        </Card>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </PageContainer>
  );
}
