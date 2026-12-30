import { getTranslations } from 'next-intl/server';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { CollapsibleSection } from '@/components/collapsible-section';
import { HintText } from '@/components/hint-text';
import { Heading } from '@/components/heading';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageContainer } from '@/components/page-container';
import {
  MOCK_LEVELS_WITH_TESTS,
  mockTestsIn,
  MOCK_TEST_PATH,
  mockLevelAnchor,
  mockLevelName,
  mockTestPath
} from '@/constants/mock-tests/index.ts';
import { MOCK_MONDAI_NAMES } from '@/constants/mock-tests/kinds.ts';
import { LastResultSummary } from '@/features/mock-test/last-result-summary.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';

type PaperKey =
  | 'paperVocabulary'
  | 'paperGrammarReading'
  | 'paperLanguageReading'
  | 'paperListening';

type JlptLevelFormat = {
  level: string;
  papers: readonly (readonly [PaperKey, number])[];
  pass: number;
};

/** The real JLPT papers (minutes) and pass marks (out of 180), easiest level first. */
const JLPT_LEVEL_FORMATS: readonly JlptLevelFormat[] = [
  {
    level: 'N5',
    papers: [
      ['paperVocabulary', 20],
      ['paperGrammarReading', 40],
      ['paperListening', 30]
    ],
    pass: 80
  },
  {
    level: 'N4',
    papers: [
      ['paperVocabulary', 25],
      ['paperGrammarReading', 55],
      ['paperListening', 35]
    ],
    pass: 90
  },
  {
    level: 'N3',
    papers: [
      ['paperVocabulary', 30],
      ['paperGrammarReading', 70],
      ['paperListening', 40]
    ],
    pass: 95
  },
  {
    level: 'N2',
    papers: [
      ['paperLanguageReading', 105],
      ['paperListening', 50]
    ],
    pass: 90
  },
  {
    level: 'N1',
    papers: [
      ['paperLanguageReading', 110],
      ['paperListening', 55]
    ],
    pass: 100
  }
];

export const generateMetadata = createMetadata(() => MOCK_TEST_PATH);

/** Every mock test, one group per JLPT level (there is no page per level). */
export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const t = await getTranslations('mockTest');

  return (
    <PageContainer>
      <Stack spacing={3} data-no-study-menu>
        <Heading component="h1">{t('hubTitle')}</Heading>
        <Typography variant="body1" color="text.secondary">
          <RubyProse text={t('hubIntro')} />
        </Typography>

        <Stack spacing={0.5}>
          <HintText>{t('timerHint')}</HintText>
          <HintText>{t('soundHint')}</HintText>
        </Stack>

        <Stack spacing={1.5}>
          <CollapsibleSection title={t('structureByLevelHeading')}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>{t('levelColumn')}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{t('papersColumn')}</TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {t('passColumn')}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {JLPT_LEVEL_FORMATS.map((format) => (
                  <TableRow key={format.level}>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        verticalAlign: 'top'
                      }}
                    >
                      {format.level}
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      {format.papers.map(([name, minutes]) => (
                        <Box key={name}>
                          {t('paperTime', {
                            name: t(name),
                            minutes
                          })}
                        </Box>
                      ))}
                    </TableCell>
                    <TableCell
                      sx={{
                        verticalAlign: 'top',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {t('passMark', { pass: format.pass })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CollapsibleSection>

          <CollapsibleSection title={t('scoringHeading')}>
            <Stack spacing={1}>
              <Typography variant="body1">
                <RubyProse text={t('scoringParts')} />
              </Typography>
              <Typography variant="body1">{t('scoringPass')}</Typography>
              <HintText>{t('siteNote')}</HintText>
            </Stack>
          </CollapsibleSection>

          {MOCK_LEVELS_WITH_TESTS.map((level) => {
            const sample = mockTestsIn(level, locale)[0];

            return (
              <CollapsibleSection
                key={level}
                title={t('paperDetailsHeading', { level: mockLevelName(level) })}
              >
                <Stack spacing={3}>
                  {sample.sections.map((section) => (
                    <Box key={section.id} component="section">
                      <Heading component="h3" scale="subsection" lang="ja">
                        {section.titleJa}
                      </Heading>
                      <Typography variant="body1" color="text.secondary">
                        {section.title} -{' '}
                        {t('paperDetailsLead', {
                          minutes: section.minutes,
                          questions: section.mondai.reduce(
                            (sum, mondai) => sum + mondai.questions.length,
                            0
                          )
                        })}
                      </Typography>
                      <Stack
                        component="ol"
                        spacing={1.5}
                        sx={{
                          listStyle: 'none',
                          p: 0,
                          m: 0,
                          mt: 1.5
                        }}
                      >
                        {section.mondai.map((mondai, index) => (
                          <Box component="li" key={mondai.id}>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              <Box component="span" lang="ja">
                                {MOCK_MONDAI_NAMES[mondai.kind]}
                              </Box>{' '}
                              <Box
                                component="span"
                                sx={{
                                  color: 'text.secondary',
                                  fontWeight: 400
                                }}
                              >
                                (
                                <RubyProse
                                  text={t('mondaiLine', {
                                    number: index + 1,
                                    count: mondai.questions.length
                                  })}
                                />
                                )
                              </Box>
                            </Typography>
                            <Typography variant="body1">{t(`kinds.${mondai.kind}`)}</Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  ))}
                </Stack>
                <HintText sx={{ mt: 2.5 }}>{t('higherLevelsNote')}</HintText>
              </CollapsibleSection>
            );
          })}
        </Stack>

        {MOCK_LEVELS_WITH_TESTS.map((level) => (
          <Box
            key={level}
            component="section"
            id={mockLevelAnchor(level)}
            sx={{
              scrollMarginTop: {
                xs: 72,
                sm: 80
              }
            }}
          >
            <Heading component="h2" scale="subsection" sx={{ mb: 1.5 }}>
              {t('testsHeading', { level: mockLevelName(level) })} (
              {mockTestsIn(level, locale).length})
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
              {mockTestsIn(level, locale).map((test) => (
                <Card key={test.id} elevation={0} sx={interactiveSurfaceSx}>
                  <CardActionArea
                    component={RouterLink}
                    to={mockTestPath(level, test.id)}
                    sx={{
                      userSelect: 'text',
                      height: '100%'
                    }}
                  >
                    <CardContent>
                      <Heading
                        component="h3"
                        sx={{
                          fontSize: '1rem',
                          fontWeight: 400
                        }}
                      >
                        {test.title}
                      </Heading>
                      <LastResultSummary path={mockTestPath(level, test.id)} />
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
