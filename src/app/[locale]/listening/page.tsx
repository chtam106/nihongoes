import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { LocaleLink as RouterLink } from '@/components/locale-link';
import { PageContainer } from '@/components/page-container';
import {
  LISTENING_EXERCISES,
  LISTENING_LEVELS,
  LISTENING_PATH,
  listeningLevelName,
  listeningPath
} from '@/constants/listening/index.ts';
import { localeParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { primePageLocale } from '@/i18n/server.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams;
}

export const generateMetadata = createMetadata(() => LISTENING_PATH);

/** Every listening exercise, one group per JLPT level. */
export default async function Page({ params }: PageProps) {
  const locale = await primePageLocale(params);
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
                count: LISTENING_EXERCISES[level].length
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
              {LISTENING_EXERCISES[level].map((exercise, index) => (
                <Card key={exercise.id} elevation={0} sx={interactiveSurfaceSx}>
                  <CardActionArea
                    component={RouterLink}
                    to={listeningPath(level, exercise.id)}
                    sx={{ userSelect: 'text', height: '100%' }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Chip
                          size="small"
                          variant="outlined"
                          color="primary"
                          label={t(`kinds.${exercise.kind}`)}
                        />
                      </Box>
                      <Heading component="h3" scale="subsection">
                        {index + 1}. {exercise.title[locale]}
                      </Heading>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {exercise.intro[locale]}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {t('questionCount', { count: exercise.questions.length })}
                      </Typography>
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
