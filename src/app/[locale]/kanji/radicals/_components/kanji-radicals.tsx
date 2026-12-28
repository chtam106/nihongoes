'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { storageKey } from '@/constants/site.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import {
  Box,
  Button,
  ButtonBase,
  Card,
  CardActionArea,
  CardContent,
  Collapse,
  FormControl,
  InputAdornment,
  InputLabel,
  Link,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { AppLink as RouterLink } from '@/components/app-link';
import { Heading } from '@/components/heading';
import { DetailsDialog, KanjiGlossList } from '@/components/kanji-gloss';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { RadicalInfoLines } from '@/components/radical-info-lines';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { SaveableCard, SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { ScrollButton } from '@/components/scroll-button';
import { useTranslation } from '@/i18n/use-translation.ts';
import { radicalAskContext } from '@/features/flashcards/study-menu.ts';
import {
  formatKanjiMeaning,
  getRadicalStrokeIndex,
  groupRadicalsByStrokes,
  isCommonRadical,
  KANJI_BASE_PATH,
  KANJI_RADICALS_QUIZ_PATH,
  radicalsIn,
  radicalsInStrokeOrder,
  type KanjiGlossMap,
  type Radical
} from '@/constants/kanji/index.ts';
import { searchKey } from '@/utils/search-key.ts';
import { elevatedSurfaceSx, subtleSurfaceSx, tonalSurfaceSx } from '@/theme/surfaces.ts';

type RadicalSort = 'default' | 'usage';

/** The sort picked on this page, kept between visits (and synced with the settings). */
const RADICAL_SORT_KEY = storageKey('RADICAL_SORT');

function sanitizeRadicalSort(value: unknown): RadicalSort {
  return value === 'usage' ? 'usage' : 'default';
}

// Colors that connect each part of the sample card to its explanation.
const PART_COLORS = {
  number: '#c2185b',
  char: '#1565c0',
  variant: '#e65100'
} as const;

/** A sample card + color legend for the parts of a radical card that have no label. */
function RadicalLegend() {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const [open, setOpen] = useState(false);
  // 犬 has a combining variant (犭), so the sample shows every colored part.
  const sample = radicalsIn(locale).find((radical) => radical.char === '犬');

  if (!sample) {
    return null;
  }

  const items = [
    {
      color: PART_COLORS.number,
      text: t('kanji.radicalsLegendNumber')
    },
    {
      color: PART_COLORS.char,
      text: t('kanji.radicalsLegendChar')
    },
    {
      color: PART_COLORS.variant,
      text: t('kanji.radicalsLegendVariant')
    }
  ];

  return (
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
      <ButtonBase
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-controls="radical-legend-content"
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
          textAlign: 'left',
          borderRadius: 1,
          color: 'text.primary'
        }}
      >
        <Heading scale="collapse" component="span">
          {t('kanji.radicalsLegendHeading')}
        </Heading>
        {open && <ExpandLessIcon />}
        {!open && <ExpandMoreIcon />}
      </ButtonBase>
      <Collapse in={open} unmountOnExit>
        <Stack id="radical-legend-content" spacing={2} sx={{ mt: 2 }}>
          <Paper
            elevation={0}
            sx={[
              elevatedSurfaceSx,
              {
                p: 2,
                alignSelf: 'stretch',
                maxWidth: 560
              }
            ]}
          >
            <RadicalCardContent
              radical={sample}
              index={getRadicalStrokeIndex(sample)}
              colors={PART_COLORS}
            />
          </Paper>

          <Stack spacing={1}>
            {items.map((item) => (
              <Stack key={item.color} direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    flexShrink: 0,
                    height: '1.5rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '3px',
                      bgcolor: item.color
                    }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  {item.text}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Collapse>
    </Paper>
  );
}

type RadicalCardProps = {
  radical: Radical;
  /** 1-based index in default stroke order (shown on the card). */
  index: number;
  highlighted: boolean;
  /** The kanji filed under the radical, in teaching order. */
  kanji: readonly string[];
  kanjiGlosses: KanjiGlossMap;
};

function RadicalCard({ radical, index, highlighted, kanji, kanjiGlosses }: RadicalCardProps) {
  const locale = usePageLocale();

  return (
    <SaveableCard
      cardId={`radical:${radical.number}`}
      cardType="radical"
      askText={radical.char}
      askContext={radicalAskContext(radical, locale)}
      sx={{
        height: '100%',
        minWidth: 0,
        alignSelf: 'stretch'
      }}
    >
      <Paper
        elevation={0}
        id={`radical-${index}`}
        sx={[
          elevatedSurfaceSx,
          {
            height: '100%',
            p: 2,
            transition: 'outline-color 0.2s, background-color 0.2s'
          },
          scrollMarginTopSx,
          highlighted && {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
            bgcolor: 'action.selected'
          }
        ]}
      >
        <RadicalCardContent
          radical={radical}
          index={index}
          kanji={kanji}
          kanjiGlosses={kanjiGlosses}
        />
      </Paper>
    </SaveableCard>
  );
}

type RadicalCardColors = Partial<Record<keyof typeof PART_COLORS, string>>;

/** How many kanji a radical card lists before its See all link. */
const RADICAL_KANJI_SHOWN = 8;

type RadicalKanjiLineProps = {
  radical: Radical;
  kanji: readonly string[];
  glosses: KanjiGlossMap;
};

/**
 * The first kanji filed under a radical, as a `Label: text` line: each shows its own meaning on
 * hover or click (`KanjiGlossList`), and a link opens the whole list when there are more.
 */
function RadicalKanjiLine({ radical, kanji, glosses }: RadicalKanjiLineProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const title = t('kanji.radicalKanjiDialogTitle', { char: radical.char });

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        columnGap: 1.5,
        rowGap: 0.5
      }}
    >
      <Typography component="span" variant="body1" sx={{ fontWeight: 600 }}>
        {t('kanji.radicalKanjiLabel')}:
      </Typography>
      <KanjiGlossList
        inline
        kanji={kanji.slice(0, RADICAL_KANJI_SHOWN).map((char) => glosses[char] ?? { char })}
      />
      {kanji.length > RADICAL_KANJI_SHOWN && (
        <Link
          component="button"
          type="button"
          variant="body1"
          underline="hover"
          onClick={() => setOpen(true)}
          sx={{ textAlign: 'left' }}
        >
          {t('kanji.radicalKanjiAll', { count: kanji.length })}
        </Link>
      )}
      <DetailsDialog open={open} onClose={() => setOpen(false)} label={title}>
        {open && (
          <Stack spacing={2}>
            <Heading scale="card" component="h2">
              {title}
            </Heading>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                alignItems: 'baseline',
                columnGap: 2,
                rowGap: 1
              }}
            >
              {kanji.map((char) => (
                <Box key={char} sx={{ display: 'contents' }}>
                  <Typography
                    lang="ja"
                    sx={{
                      fontSize: 24,
                      fontWeight: 600,
                      lineHeight: 1.3
                    }}
                  >
                    {char}
                  </Typography>
                  <Typography variant="body1">
                    {formatKanjiMeaning(glosses[char]?.meaning ?? '')}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Stack>
        )}
      </DetailsDialog>
    </Box>
  );
}

type RadicalCardContentProps = {
  radical: Radical;
  /** 1-based index in default stroke order (the tag in the top-left corner). */
  index: number;
  /** The kanji filed under the radical; left out on the legend sample card. */
  kanji?: readonly string[];
  kanjiGlosses?: KanjiGlossMap;
  /** Part colors, only on the legend sample card. */
  colors?: RadicalCardColors;
};

/**
 * The body of a radical card: the radical with its combining forms (to its right on a
 * phone, under it in a left column from `md`), then `Label: text` lines: the Hán-Việt reading (Vietnamese only), the meaning
 * and the sense as a building block (`formatRadicalComponentMeaning`), the kanji filed under it
 * and how many they are.
 */
function RadicalCardContent({
  radical,
  index,
  kanji,
  kanjiGlosses,
  colors
}: RadicalCardContentProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: {
          xs: 'column',
          md: 'row'
        },
        alignItems: {
          xs: 'flex-start',
          md: 'center'
        },
        gap: {
          xs: 1.5,
          md: 3
        },
        // Room for the #N tag in the top-left corner.
        pt: 2.5
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'flex',
          columnGap: 1,
          fontSize: 14,
          lineHeight: 1,
          fontWeight: 600
        }}
      >
        <Box component="span" sx={{ color: colors?.number ?? 'text.secondary' }}>
          #{index}
        </Box>
        {isCommonRadical(radical) && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {t('kanji.radicalsCommonTag')}
          </Box>
        )}
      </Box>
      <Box
        sx={{
          flexShrink: 0,
          display: 'flex',
          flexDirection: {
            xs: 'row',
            md: 'column'
          },
          alignItems: {
            xs: 'baseline',
            md: 'center'
          },
          gap: {
            xs: 2,
            md: 0.5
          },
          minWidth: { md: 96 }
        }}
      >
        <Typography
          lang="ja"
          sx={{
            fontWeight: 600,
            fontSize: {
              xs: 40,
              md: 56
            },
            lineHeight: 1.1,
            color: colors?.char
          }}
        >
          {radical.char}
        </Typography>
        {radical.variants && (
          <Typography
            lang="ja"
            sx={{
              fontSize: {
                xs: 28,
                md: 36
              },
              lineHeight: 1.1,
              color: colors?.variant ?? 'text.secondary',
              display: 'flex',
              justifyContent: 'center',
              columnGap: 1.5,
              flexWrap: 'wrap'
            }}
          >
            {radical.variants.map((variant) => (
              <span key={variant}>{variant}</span>
            ))}
          </Typography>
        )}
      </Box>
      <Stack
        spacing={1}
        sx={{
          flex: 1,
          minWidth: 0,
          pr: { md: 4 }
        }}
      >
        <RadicalInfoLines radical={radical} variants="noted" />
        {kanji && kanjiGlosses && kanji.length > 0 && (
          <RadicalKanjiLine radical={radical} kanji={kanji} glosses={kanjiGlosses} />
        )}
        {kanji && kanji.length > 0 && (
          <Typography
            variant="body1"
            sx={{
              fontWeight: 600,
              color: 'primary.main'
            }}
          >
            {t('kanji.radicalsUsageCount', { count: kanji.length })}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}

type KanjiRadicalsPageProps = {
  /** The kanji filed under each radical, keyed by radical number (computed server-side). */
  kanji: Record<number, string[]>;
  /** Meaning (and Hán-Việt) of those kanji, for their hover and click details. */
  kanjiGlosses: KanjiGlossMap;
  defaults: readonly DefaultCollection[];
};

const radicalCardGridSx = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 1.5
} as const;

/** Clear of the sticky header, like a card reached by its `#radical-N` link. */
const scrollMarginTopSx = {
  scrollMarginTop: {
    xs: 72,
    md: 88
  }
} as const;

type RadicalCardGridProps = {
  items: Radical[];
  activeIndex: number | null;
  kanji: Record<number, string[]>;
  kanjiGlosses: KanjiGlossMap;
};

function RadicalCardGrid({ items, activeIndex, kanji, kanjiGlosses }: RadicalCardGridProps) {
  return (
    <Box sx={radicalCardGridSx}>
      {items.map((radical) => {
        const index = getRadicalStrokeIndex(radical);

        return (
          <RadicalCard
            key={radical.number}
            radical={radical}
            index={index}
            highlighted={index === activeIndex}
            kanji={kanji[radical.number] ?? NO_KANJI}
            kanjiGlosses={kanjiGlosses}
          />
        );
      })}
    </Box>
  );
}

const NO_KANJI: readonly string[] = [];

/**
 * Whether a radical answers a search: its card number, one of its forms, a kanji filed under it,
 * or a part of its Hán-Việt reading or meaning (case and Vietnamese diacritics ignored).
 */
function radicalMatches(radical: Radical, kanji: readonly string[], query: string): boolean {
  if (/^\d+$/.test(query)) {
    return getRadicalStrokeIndex(radical) === Number(query);
  }

  const needle = searchKey(query);

  return (
    kanji.includes(query) ||
    [radical.char, ...(radical.variants ?? []), radical.hanViet, radical.meaning].some((text) =>
      searchKey(text).includes(needle)
    )
  );
}

function subscribeHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

/**
 * The URL hash (`#radical-N`). Read through a store so a client-side link from a
 * kanji card, where Next updates the URL after the first render, still
 * highlights the radical once the new URL is in place.
 */
function readHash() {
  return window.location.hash;
}

function readServerHash() {
  return '';
}

function KanjiRadicalsPage({ kanji, kanjiGlosses, defaults }: KanjiRadicalsPageProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const hash = useSyncExternalStore(subscribeHash, readHash, readServerHash);
  const [sort, setSort] = usePersistentState<RadicalSort>(
    RADICAL_SORT_KEY,
    'default',
    sanitizeRadicalSort
  );
  const [search, setSearch] = useState('');
  const groups = useMemo(() => groupRadicalsByStrokes(locale), [locale]);
  const byUsage = useMemo(
    () =>
      [...radicalsIn(locale)].sort((a, b) => {
        const diff = (kanji[b.number]?.length ?? 0) - (kanji[a.number]?.length ?? 0);
        return diff !== 0 ? diff : a.number - b.number;
      }),
    [kanji, locale]
  );
  const query = search.trim();
  const found = useMemo(
    () =>
      query
        ? (sort === 'usage' ? byUsage : radicalsInStrokeOrder(locale)).filter((radical) =>
            radicalMatches(radical, kanji[radical.number] ?? NO_KANJI, query)
          )
        : [],
    [query, sort, byUsage, locale, kanji]
  );

  const activeIndex = hash.startsWith('#radical-') ? Number(hash.slice('#radical-'.length)) : null;

  const handleSortChange = (event: SelectChangeEvent<RadicalSort>) => {
    const next = event.target.value;
    if (next === 'default' || next === 'usage') {
      setSort(next);
    }
  };

  return (
    <SaveCardScope defaults={defaults}>
      <PageContainer bottomGutter>
        <Stack spacing={4}>
          <Box>
            <PageBreadcrumb
              title={t('kanji.radicalsTitle')}
              items={[
                {
                  label: t('kanji.overviewTitle'),
                  to: KANJI_BASE_PATH
                }
              ]}
            />
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              {t('kanji.radicalsIntro')}
            </Typography>
          </Box>

          <RadicalLegend />

          <Card elevation={0} sx={tonalSurfaceSx}>
            <CardActionArea
              component={RouterLink}
              to={KANJI_RADICALS_QUIZ_PATH}
              sx={{
                userSelect: 'text',
                width: '100%'
              }}
            >
              <CardContent
                sx={{
                  p: {
                    xs: 2.5,
                    md: 3
                  },
                  '&:last-child': {
                    pb: {
                      xs: 2.5,
                      md: 3
                    }
                  }
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    width: '100%'
                  }}
                >
                  <Box
                    sx={{
                      flex: '1 1 auto',
                      minWidth: 0
                    }}
                  >
                    <Heading scale="subsection" component="h2">
                      {t('kanji.radicalsQuizTitle')}
                    </Heading>
                    <Typography variant="body1" color="text.secondary">
                      {t('kanji.radicalsQuizBody')}
                    </Typography>
                  </Box>
                  <ArrowForwardIcon color="primary" aria-hidden sx={{ flex: '0 0 auto' }} />
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>

          <Stack spacing={1.5}>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1.5
              }}
            >
              <TextField
                size="small"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('kanji.radicalsSearchLabel')}
                aria-label={t('kanji.radicalsSearchLabel')}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchOutlined />
                      </InputAdornment>
                    )
                  }
                }}
                sx={{
                  flex: {
                    xs: '1 1 100%',
                    md: '0 1 320px'
                  }
                }}
              />
              <FormControl size="small" sx={{ minWidth: 220 }}>
                <InputLabel id="radical-sort-label">{t('kanji.radicalsSortLabel')}</InputLabel>
                <Select<RadicalSort>
                  labelId="radical-sort-label"
                  value={sort}
                  label={t('kanji.radicalsSortLabel')}
                  onChange={handleSortChange}
                >
                  <MenuItem value="default">{t('kanji.radicalsSortDefault')}</MenuItem>
                  <MenuItem value="usage">{t('kanji.radicalsSortUsage')}</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {!query && sort === 'default' && (
              <Box
                component="nav"
                aria-label={t('kanji.radicalsStrokeJumpLabel')}
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  columnGap: 0.5,
                  rowGap: 0.5
                }}
              >
                <Typography variant="body1" color="text.secondary" sx={{ mr: 0.5 }}>
                  {t('kanji.radicalsStrokeJumpLabel')}:
                </Typography>
                {groups.map((group) => (
                  <Button
                    key={group.strokes}
                    component="a"
                    href={`#strokes-${group.strokes}`}
                    size="small"
                    aria-label={t('kanji.radicalsStrokesGroup', { count: group.strokes })}
                    sx={{
                      minWidth: 40,
                      px: 1
                    }}
                  >
                    {group.strokes}
                  </Button>
                ))}
              </Box>
            )}
          </Stack>

          {query && (
            <Box>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
                {found.length > 0
                  ? t('kanji.radicalsCount', { count: found.length })
                  : t('kanji.radicalsSearchEmpty')}
              </Typography>
              <RadicalCardGrid
                items={found}
                activeIndex={activeIndex}
                kanji={kanji}
                kanjiGlosses={kanjiGlosses}
              />
            </Box>
          )}

          {!query && sort === 'usage' && (
            <RadicalCardGrid
              items={byUsage}
              activeIndex={activeIndex}
              kanji={kanji}
              kanjiGlosses={kanjiGlosses}
            />
          )}

          {!query &&
            sort === 'default' &&
            groups.map((group) => (
              <Box key={group.strokes}>
                <Heading
                  scale="subsection"
                  component="h2"
                  id={`strokes-${group.strokes}`}
                  sx={[scrollMarginTopSx, { mb: 1.5 }]}
                >
                  {t('kanji.radicalsStrokesGroup', { count: group.strokes })}
                </Heading>
                <RadicalCardGrid
                  items={group.items}
                  activeIndex={activeIndex}
                  kanji={kanji}
                  kanjiGlosses={kanjiGlosses}
                />
              </Box>
            ))}
        </Stack>

        <ScrollButton />
      </PageContainer>
    </SaveCardScope>
  );
}

export default KanjiRadicalsPage;
