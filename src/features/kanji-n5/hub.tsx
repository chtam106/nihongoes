import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import { kanjiN5UnitPath, kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import type { Locale } from '@/i18n/locale.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

type KanjiN5HubProps = {
  locale: Locale;
};

/** The list of units, in one language. */
export async function KanjiN5Hub({ locale }: KanjiN5HubProps) {
  const t = await getTranslations({
    locale,
    namespace: 'kanjiN5'
  });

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
                  <Typography
                    lang="ja"
                    sx={{
                      mt: 0.75,
                      fontWeight: 600,
                      letterSpacing: 2
                    }}
                  >
                    {[...unit.kanji].join(' ')}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      display: 'block'
                    }}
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
