import { getTranslations } from 'next-intl/server';
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import {
  KANJI_N4_KANJI_COUNT,
  kanjiN4UnitPath,
  kanjiN4Units,
  kanjiN4UnitsIn
} from '@/constants/kanji-n4/index.ts';
import type { Locale } from '@/i18n/locale.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

type KanjiN4HubProps = {
  locale: Locale;
};

/** The list of units, in one language. */
export async function KanjiN4Hub({ locale }: KanjiN4HubProps) {
  const t = await getTranslations({ locale });

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <Box>
          <Heading component="h1">{t('kanjiN4.title')}</Heading>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('kanjiN4.intro', {
              count: KANJI_N4_KANJI_COUNT,
              units: kanjiN4Units.length
            })}
          </Typography>
        </Box>
        <Stack spacing={1.5}>
          {kanjiN4UnitsIn(locale).map((unit) => (
            <Card key={unit.id} elevation={0} sx={interactiveSurfaceSx}>
              <CardActionArea
                component={RouterLink}
                to={kanjiN4UnitPath(unit.id)}
                sx={{ userSelect: 'text' }}
              >
                <CardContent>
                  <Heading component="h2" scale="card">
                    {t('kanjiN5.unitTitle', {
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
                      textWrap: 'balance'
                    }}
                  >
                    {[...(unit.kanji ?? unit.parts ?? '')].join(' ')}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      display: 'block'
                    }}
                  >
                    {unit.kanji && t('kanjiN5.kanjiCount', { count: unit.kanji.length })}
                    {unit.parts && t('kanjiN4.partCount', { count: [...unit.parts].length })} -{' '}
                    {t.markup(
                      unit.afterLesson > 25 ? 'kanjiN4.afterLesson' : 'kanjiN5.afterLesson',
                      {
                        lesson: unit.afterLesson,
                        link: (text) => text
                      }
                    )}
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
