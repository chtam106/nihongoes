'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import {
  memo,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore
} from 'react';
import { storageKey } from '@/constants/site.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Divider,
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
import { GROUP_GAP, RadicalInfoLines } from '@/components/radical-info-lines';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { SaveableCard, SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { ScrollButton } from '@/components/scroll-button';
import { useTranslation } from '@/i18n/use-translation.ts';
import { radicalAskContext } from '@/features/flashcards/study-menu.ts';
import {
  COMMON_RADICAL_NUMBERS,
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
import { elevatedSurfaceSx, tonalSurfaceSx } from '@/theme/surfaces.ts';

/** The whole list by stroke count or by usage, or the common radicals alone. */
type RadicalSort = 'default' | 'usage' | 'common';

/** The sort picked on this page, kept between visits (and synced with the settings). */
const RADICAL_SORT_KEY = storageKey('RADICAL_SORT');

function sanitizeRadicalSort(value: unknown): RadicalSort {
  return value === 'usage' || value === 'common' ? value : 'default';
}

type RadicalCardProps = {
  radical: Radical;
  /** 1-based index in stroke order: the card's `#radical-N` anchor, whatever the list shows. */
  index: number;
  /** The number on the card: its place in the list shown. */
  position: number;
  highlighted: boolean;
  /** The kanji filed under the radical, in teaching order. */
  kanji: readonly string[];
  kanjiGlosses: KanjiGlossMap;
};

/** Memoized: typing in the search field must not draw every card of the page again. */
const RadicalCard = memo(function RadicalCard({
  radical,
  index,
  position,
  highlighted,
  kanji,
  kanjiGlosses
}: RadicalCardProps) {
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
            transition: 'outline-color 0.2s'
          },
          scrollMarginTopSx,
          highlighted && {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2
          }
        ]}
      >
        <RadicalCardContent
          radical={radical}
          position={position}
          kanji={kanji}
          kanjiGlosses={kanjiGlosses}
        />
      </Paper>
    </SaveableCard>
  );
});

/** How many kanji a radical card lists before its See all link. */
const RADICAL_KANJI_SHOWN = 8;

/**
 * On a phone, a kanji line with a See more link is two lines of running text with the link in the
 * bottom-right corner. The empty float keeps that corner free: its shape lets the first line run
 * the whole width and stops the second one before the link. Kanji past the second line are cut off.
 */
const KANJI_ROW_PX = 32;
const twoLinesWithLinkSx = {
  display: {
    xs: 'block',
    md: 'flex'
  },
  position: 'relative',
  maxHeight: {
    xs: 2 * KANJI_ROW_PX,
    md: 'none'
  },
  overflow: {
    xs: 'clip',
    md: 'visible'
  },
  lineHeight: {
    xs: `${KANJI_ROW_PX}px`,
    md: 'inherit'
  },
  '&::before': {
    content: '""',
    display: {
      xs: 'block',
      md: 'none'
    },
    float: 'right',
    width: '5.5em',
    height: 2 * KANJI_ROW_PX,
    shapeOutside: `inset(${KANJI_ROW_PX}px 0 0 0)`
  },
  '& [role="button"]': {
    mr: {
      xs: 1.5,
      md: 0
    },
    py: 0
  }
} as const;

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
  const hasMore = kanji.length > RADICAL_KANJI_SHOWN;

  const list = (
    <KanjiGlossList
      inline
      kanji={kanji.slice(0, RADICAL_KANJI_SHOWN).map((char) => glosses[char] ?? { char })}
    />
  );

  return (
    <Box
      sx={[
        {
          display: 'flex',
          flexWrap: {
            xs: 'wrap',
            md: hasMore ? 'nowrap' : 'wrap'
          },
          alignItems: 'baseline',
          columnGap: 1.5,
          rowGap: {
            xs: 0,
            md: 0.5
          },
          // On a phone the kanji's own padding makes most of the gap.
          mt: {
            xs: 1,
            md: GROUP_GAP
          }
        },
        hasMore && twoLinesWithLinkSx
      ]}
    >
      <Typography
        component="span"
        variant="body1"
        sx={{
          flexShrink: 0,
          fontWeight: 600,
          lineHeight: hasMore ? { xs: 'inherit' } : undefined,
          mr: hasMore
            ? {
                xs: 1.5,
                md: 0
              }
            : 0
        }}
      >
        {t('kanji.radicalKanjiLabel')}:
      </Typography>
      {!hasMore && list}
      {/* From `md` the kanji keep to the label's line with the link at its end: those that do not fit
          wrap to a second line, which is cut off. */}
      {hasMore && (
        <Box
          sx={{
            typography: 'body1',
            display: {
              xs: 'contents',
              md: 'flex'
            },
            alignItems: 'baseline',
            columnGap: 1.5,
            minWidth: 0
          }}
        >
          <Box
            sx={{
              display: {
                xs: 'contents',
                md: 'flex'
              },
              flexWrap: 'wrap',
              columnGap: 1.5,
              minWidth: 0,
              maxHeight: '1lh',
              overflow: 'clip'
            }}
          >
            {list}
          </Box>
          <Link
            component="button"
            type="button"
            variant="body1"
            underline="hover"
            aria-haspopup="dialog"
            aria-label={`${t('kanji.radicalKanjiAll')}: ${title}`}
            onClick={() => setOpen(true)}
            sx={{
              flexShrink: 0,
              lineHeight: {
                xs: `${KANJI_ROW_PX}px`,
                md: 'inherit'
              },
              position: {
                xs: 'absolute',
                md: 'static'
              },
              right: 0,
              bottom: 0
            }}
          >
            {t('kanji.radicalKanjiAll')}
          </Link>
        </Box>
      )}
      <DetailsDialog open={open} onClose={() => setOpen(false)} title={title}>
        {open && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))'
              },
              columnGap: 3,
              rowGap: 1
            }}
          >
            {kanji.map((char) => (
              <Box
                key={char}
                sx={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 2
                }}
              >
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
        )}
      </DetailsDialog>
    </Box>
  );
}

type RadicalCardContentProps = {
  radical: Radical;
  /** The tag in the top-left corner: the radical's place in the list shown. */
  position: number;
  /** The kanji filed under the radical. */
  kanji: readonly string[];
  kanjiGlosses: KanjiGlossMap;
};

/**
 * The body of a radical card, two blocks with a divider between them. On top the radical,
 * with the Hán-Việt reading (Vietnamese only), the meaning and the variant forms beside it from
 * `md`, under it on a phone. Below, over the card's whole width, the sense as a
 * building block, the look-alikes and the kanji filed under it.
 */
function RadicalCardContent({ radical, position, kanji, kanjiGlosses }: RadicalCardContentProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        position: 'relative',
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
        <Box component="span" sx={{ color: 'text.secondary' }}>
          #{position}
        </Box>
        {isCommonRadical(radical) && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {t('kanji.radicalsCommonTag')}
          </Box>
        )}
      </Box>
      <Box
        sx={{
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
          }
        }}
      >
        <Typography
          lang="ja"
          sx={{
            flexShrink: 0,
            fontWeight: 600,
            fontSize: {
              xs: 40,
              md: 56
            },
            lineHeight: 1.1
          }}
        >
          {radical.char}
        </Typography>
        <RadicalInfoLines radical={radical} part="head" variants="all" sx={{ minWidth: 0 }} />
      </Box>
      <Divider
        sx={{
          my: 1.5,
          borderStyle: 'dashed',
          borderBottomWidth: 1,
          opacity: 0.8
        }}
      />
      <RadicalInfoLines radical={radical} part="details" />
      {kanji.length > 0 && (
        <RadicalKanjiLine radical={radical} kanji={kanji} glosses={kanjiGlosses} />
      )}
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
  /** Each radical's place in the list shown, by Kangxi number. */
  positions: ReadonlyMap<number, number>;
  activeIndex: number | null;
  kanji: Record<number, string[]>;
  kanjiGlosses: KanjiGlossMap;
};

function RadicalCardGrid({
  items,
  positions,
  activeIndex,
  kanji,
  kanjiGlosses
}: RadicalCardGridProps) {
  return (
    <Box sx={radicalCardGridSx}>
      {items.map((radical) => {
        const index = getRadicalStrokeIndex(radical);

        return (
          <RadicalCard
            key={radical.number}
            radical={radical}
            index={index}
            position={positions.get(radical.number) ?? index}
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
 * Whether a radical answers a search: the number on its card, one of its forms, a kanji filed under it,
 * or a part of its Hán-Việt reading or meaning (case and Vietnamese diacritics ignored).
 */
function radicalMatches(
  radical: Radical,
  position: number | undefined,
  kanji: readonly string[],
  query: string
): boolean {
  if (/^\d+$/.test(query)) {
    return position === Number(query);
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

/** How long the learner must pause before the list is searched. */
const SEARCH_DELAY_MS = 200;

type RadicalSearchFieldProps = {
  onSearch: (query: string) => void;
};

/**
 * The search field keeps its own text, so typing draws only the field; the page hears of it once
 * the learner stops typing (an emptied field at once).
 */
function RadicalSearchField({ onSearch }: RadicalSearchFieldProps) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleChange = (next: string) => {
    setText(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onSearch(next), next ? SEARCH_DELAY_MS : 0);
  };

  return (
    <TextField
      size="small"
      type="search"
      value={text}
      onChange={(event) => handleChange(event.target.value)}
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
          md: '1 1 240px'
        }
      }}
    />
  );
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
  // A `#radical-N` link to a radical outside the common ones shows the whole list, until the
  // learner picks what to show here.
  const [picked, setPicked] = useState(false);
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
  // A long list of matches is drawn without holding up the next letter.
  const query = useDeferredValue(search.trim());
  const activeIndex = hash.startsWith('#radical-') ? Number(hash.slice('#radical-'.length)) : null;

  const linkedOutside =
    !picked &&
    activeIndex !== null &&
    !byUsage.some(
      (radical) => isCommonRadical(radical) && getRadicalStrokeIndex(radical) === activeIndex
    );
  const shown = sort === 'common' && linkedOutside ? 'default' : sort;

  // The cards are numbered from 1 in the order shown. The common radicals are the first ones by
  // usage, so both lists give them the same numbers.
  const ordered = useMemo(
    () => (shown === 'default' ? radicalsInStrokeOrder(locale) : byUsage),
    [shown, byUsage, locale]
  );
  const positions = useMemo(
    () => new Map(ordered.map((radical, place) => [radical.number, place + 1])),
    [ordered]
  );
  const found = useMemo(
    () =>
      query
        ? ordered.filter((radical) =>
            radicalMatches(
              radical,
              positions.get(radical.number),
              kanji[radical.number] ?? NO_KANJI,
              query
            )
          )
        : [],
    [query, ordered, positions, kanji]
  );

  const handleSortChange = (event: SelectChangeEvent<RadicalSort>) => {
    setPicked(true);
    setSort(event.target.value);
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

          <Stack spacing={1.5}>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1.5
              }}
            >
              <RadicalSearchField onSearch={setSearch} />
              <FormControl
                size="small"
                sx={{
                  flex: {
                    xs: '1 1 100%',
                    md: '0 0 240px'
                  }
                }}
              >
                <InputLabel id="radical-sort-label">{t('kanji.radicalsSortLabel')}</InputLabel>
                <Select<RadicalSort>
                  labelId="radical-sort-label"
                  value={shown}
                  label={t('kanji.radicalsSortLabel')}
                  onChange={handleSortChange}
                >
                  <MenuItem value="default">{t('kanji.radicalsSortDefault')}</MenuItem>
                  <MenuItem value="usage">{t('kanji.radicalsSortUsage')}</MenuItem>
                  <MenuItem value="common">
                    {t('kanji.radicalsQuizScopeCommon', { count: COMMON_RADICAL_NUMBERS.length })}
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>

            {!query && shown === 'default' && (
              <Box
                component="nav"
                aria-label={t('kanji.radicalsStrokeJumpLabel')}
                sx={{
                  // Seven even columns under the label on a phone, one wrapping row from `md`.
                  display: {
                    xs: 'grid',
                    md: 'flex'
                  },
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}
              >
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    gridColumn: '1 / -1',
                    mr: 0.5
                  }}
                >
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
                      minHeight: {
                        xs: 44,
                        md: 36
                      },
                      px: 1,
                      fontSize: '1rem'
                    }}
                  >
                    {group.strokes}
                  </Button>
                ))}
              </Box>
            )}
            {/* Always here, so a screen reader hears it change. */}
            <Box role="status" sx={{ display: 'contents' }}>
              {query && (
                <Typography variant="body1" color="text.secondary">
                  {found.length > 0
                    ? t('kanji.radicalsCount', { count: found.length })
                    : t('kanji.radicalsSearchEmpty')}
                </Typography>
              )}
            </Box>
          </Stack>

          {/* Out of the way of the results while searching. */}
          {!query && (
            <Stack spacing={2}>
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
                        xs: 2,
                        md: 2.5
                      },
                      '&:last-child': {
                        pb: {
                          xs: 2,
                          md: 2.5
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
            </Stack>
          )}

          {query && (
            <RadicalCardGrid
              items={found}
              positions={positions}
              activeIndex={activeIndex}
              kanji={kanji}
              kanjiGlosses={kanjiGlosses}
            />
          )}

          {!query && shown !== 'default' && (
            <RadicalCardGrid
              items={shown === 'usage' ? byUsage : byUsage.filter(isCommonRadical)}
              positions={positions}
              activeIndex={activeIndex}
              kanji={kanji}
              kanjiGlosses={kanjiGlosses}
            />
          )}

          {!query &&
            shown === 'default' &&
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
                  positions={positions}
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
