import { getTranslations } from 'next-intl/server';
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { LinkRow } from '@/components/link-row';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import { KANJI_N4_COUNTS, KANJI_N4_PATH } from '@/constants/kanji-n4/index.ts';
import {
  KANJI_N5_KANJI_COUNT,
  kanjiN5UnitPath,
  kanjiN5Units,
  kanjiN5UnitsIn
} from '@/constants/kanji-n5/index.ts';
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
            {t('intro', {
              count: KANJI_N5_KANJI_COUNT,
              units: kanjiN5Units.length
            })}
          </Typography>
        </Box>
        <Stack spacing={1.5}>
          {kanjiN5UnitsIn(locale).map((unit) => (
            <Card key={unit.id} elevation={0} sx={interactiveSurfaceSx}>
              <CardActionArea
                component={RouterLink}
                to={kanjiN5UnitPath(unit.id)}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h2" scale="card">
                    {t('unitTitle', {
                      number: unit.number,
                      title: unit.title
                    })}
                  </Heading>
                  <Typography
                    lang="ja"
                    sx={{
                      mt: 0.75,
                      fontWeight: 600,
                      letterSpacing: 2,
                      // Two even lines on a phone, not one kanji left alone.
                      textWrap: 'balance'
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
                    {t.markup('afterLesson', {
                      lesson: unit.afterLesson,
                      link: (text) => text
                    })}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Stack>
        <LinkRow
          icon={<TranslateOutlinedIcon />}
          title="Kanji N4"
          subtitle={t('nextSeriesDetail', KANJI_N4_COUNTS)}
          to={KANJI_N4_PATH}
          stacked
        />
      </Stack>
      <ScrollButton />
    </PageContainer>
  );
}
