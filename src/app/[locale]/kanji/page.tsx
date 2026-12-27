import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Paper, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { KanjiReadingsNote } from '@/components/kanji-readings-note';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import {
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  kanjiTrackPath,
  radicalsIn
} from '@/constants/kanji/index.ts';
import { kanjiTracksIn, type KanjiTrack } from '@/constants/kanji/tracks.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { interactiveSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';

export const generateMetadata = createMetadata(KANJI_BASE_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations();

  const countKanji = (tracks: KanjiTrack[]) =>
    tracks.reduce(
      (sum, track) => sum + track.lessons.reduce((n, lesson) => n + lesson.kanji.length, 0),
      0
    );
  // School grades and Kanken levels are different series: list them apart.
  const gradeTracks = kanjiTracksIn(locale).filter((track) => track.slug.startsWith('grade-'));
  const kankenTracks = kanjiTracksIn(locale).filter((track) => track.slug.startsWith('kanken-'));

  const renderTrackCard = (track: KanjiTrack) => {
    const kanjiTotal = track.lessons.reduce((sum, lesson) => sum + lesson.kanji.length, 0);

    return (
      <Card key={track.slug} elevation={0} sx={interactiveSurfaceSx}>
        <CardActionArea
          component={RouterLink}
          to={kanjiTrackPath(track.slug)}
          sx={{ userSelect: 'text' }}
        >
          <CardContent>
            <Box sx={{ minWidth: 0 }}>
              <Heading component="h3">{track.name}</Heading>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  mt: 1,
                  display: 'block'
                }}
              >
                {t('kanji.lessonCount', { count: track.lessons.length })} ·{' '}
                {t('kanji.kanjiCount', { count: kanjiTotal })}
              </Typography>
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  };

  return (
    <PageContainer bottomGutter>
      <Stack spacing={4}>
        <Heading component="h1">{t('kanji.overviewTitle')}</Heading>

        <Paper
          elevation={0}
          sx={[
            subtleSurfaceSx,
            {
              p: {
                xs: 2,
                md: 2.5
              }
            }
          ]}
        >
          <Heading scale="subsection" component="h2" sx={{ mb: 1 }}>
            {t('kanji.aboutHeading')}
          </Heading>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.aboutWhat')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.aboutCount')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.aboutJlpt')}
            </Typography>
          </Stack>
        </Paper>

        <KanjiReadingsNote />

        <Paper
          elevation={0}
          sx={[
            subtleSurfaceSx,
            {
              p: {
                xs: 2,
                md: 2.5
              }
            }
          ]}
        >
          <Heading scale="subsection" component="h2" sx={{ mb: 1 }}>
            {t('kanji.tipsHeading')}
          </Heading>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.tipsContext')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.tipsRadicals')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('kanji.tipsReview')}
            </Typography>
          </Stack>
        </Paper>

        <Box>
          <Heading scale="subsection" component="h2" sx={{ mb: 1.5 }}>
            {t('kanji.radicals')}
          </Heading>
          <Card elevation={0} sx={interactiveSurfaceSx}>
            <CardActionArea
              component={RouterLink}
              to={KANJI_RADICALS_PATH}
              sx={{ userSelect: 'text' }}
            >
              <CardContent>
                <Box sx={{ minWidth: 0 }}>
                  <Heading component="h3">{t('kanji.radicalsTitle')}</Heading>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {t('kanji.radicalsSubtitle')}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      display: 'block'
                    }}
                  >
                    {t('kanji.radicalsCount', { count: radicalsIn(locale).length })}
                  </Typography>
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>

        <Box>
          <Heading scale="subsection" component="h2" sx={{ mb: 0.5 }}>
            {t('kanji.collectionsHeading')}{' '}
            <Typography
              component="span"
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 400 }}
            >
              ({t('kanji.kanjiCount', { count: countKanji(gradeTracks) })})
            </Typography>
          </Heading>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {t('kanji.collectionsSubtitle')}
          </Typography>
          <Stack spacing={1.5}>{gradeTracks.map(renderTrackCard)}</Stack>
        </Box>

        <Box>
          <Heading scale="subsection" component="h2" sx={{ mb: 0.5 }}>
            {t('kanji.kankenHeading')}{' '}
            <Typography
              component="span"
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 400 }}
            >
              ({t('kanji.kanjiCount', { count: countKanji(kankenTracks) })})
            </Typography>
          </Heading>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {t('kanji.kankenSubtitle')}
          </Typography>
          <Stack spacing={1.5}>{kankenTracks.map(renderTrackCard)}</Stack>
        </Box>
      </Stack>

      <ScrollButton />
    </PageContainer>
  );
}
