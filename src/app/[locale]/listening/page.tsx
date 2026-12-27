import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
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

/** Every listening exercise, one group per JLPT level. */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations('listening');

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Heading component="h1">{t('hubTitle')}</Heading>
        <Typography variant="body1" color="text.secondary">
          {t('hubIntro')}
        </Typography>

        {LISTENING_LEVELS.map((level) => (
          <Box key={level} component="section">
            <Heading component="h2" sx={{ mb: 1.5 }}>
              {t('levelHeading', {
                level: listeningLevelName(level),
                count: listeningExercisesIn(level, locale).length
              })}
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
              {listeningExercisesIn(level, locale).map((exercise, index) => (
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
                      <Heading component="h3">
                        {index + 1}. {exercise.title}
                      </Heading>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 0.5,
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: 2,
                          overflow: 'hidden'
                        }}
                      >
                        {exercise.intro}
                      </Typography>
                      <ListeningKindTag kind={exercise.kind} />
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Box>
        ))}
      </Stack>
    </PageContainer>
  );
}
