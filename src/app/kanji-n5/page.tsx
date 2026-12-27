import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import { KANJI_N5_PATH, kanjiN5UnitPath, kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

export const generateMetadata = createMetadata(KANJI_N5_PATH);

export default async function Page() {
  const t = await getTranslations('kanjiN5');

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <Box>
          <Heading component="h1">{t('title')}</Heading>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('intro')}
          </Typography>
        </Box>
        <Stack spacing={1.5}>
          {kanjiN5Units.map((unit) => (
            <Card key={unit.id} elevation={0} sx={interactiveSurfaceSx}>
              <CardActionArea
                component={RouterLink}
                to={kanjiN5UnitPath(unit.id)}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h3">{t('unitLabel', { number: unit.number })}</Heading>
                  <Typography lang="ja" sx={{ mt: 0.75, fontWeight: 600, letterSpacing: 2 }}>
                    {[...unit.kanji].join(' ')}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mt: 1, display: 'block' }}
                  >
                    {t('kanjiCount', { count: unit.kanji.length })} -{' '}
                    {t('afterLesson', { lesson: unit.afterLesson })}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Stack>
      </Stack>
      <ScrollButton />
    </PageContainer>
  );
}
