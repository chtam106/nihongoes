'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { storageKey } from '@/constants/site.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  ButtonBase,
  Card,
  CardActionArea,
  CardContent,
  Collapse,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { LocaleLink as RouterLink } from '@/components/locale-link';
import { Heading } from '@/components/heading';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { SaveableCard, SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { ScrollButton } from '@/components/scroll-button';
import { useTranslation } from '@/i18n/use-translation.ts';
import { radicalAskContext } from '@/features/flashcards/study-menu.ts';
import {
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  getRadicalStrokeIndex,
  groupRadicalsByStrokes,
  KANJI_BASE_PATH,
  KANJI_RADICALS_QUIZ_PATH,
  radicals,
  type Radical
} from '@/constants/kanji/index.ts';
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
  variant: '#e65100',
  meaning: '#2e7d32',
  meaningNote: '#6a1b9a',
  usage: '#0277bd'
} as const;

/** Illustrative usage count on the legend sample card (not real frequency data). */
const LEGEND_SAMPLE_USAGE_COUNT = 42;

/** A color-coded sample card + matching legend explaining each field of a radical card. */
function RadicalLegend() {
  const { locale, t } = useTranslation();
  const [open, setOpen] = useState(false);
  // 犬 has a combining variant (犭) and a component-sense note - every card field in one sample.
  const sample = radicals.find((radical) => radical.char === '犬');

  if (!sample) {
    return null;
  }

  const meaningPrimary = formatRadicalMeaning(sample, locale);
  const meaningNote = formatRadicalComponentMeaning(sample, locale);

  const items = [
    { color: PART_COLORS.number, text: t('kanji.radicalsLegendNumber') },
    { color: PART_COLORS.char, text: t('kanji.radicalsLegendChar') },
    { color: PART_COLORS.variant, text: t('kanji.radicalsLegendVariant') },
    { color: PART_COLORS.meaning, text: t('kanji.radicalsLegendMeaning') },
    { color: PART_COLORS.meaningNote, text: t('kanji.radicalsLegendMeaningNote') },
    { color: PART_COLORS.usage, text: t('kanji.radicalsLegendUsage') }
  ];

  return (
    <Paper elevation={0} sx={[subtleSurfaceSx, { p: { xs: 2, md: 2.5 } }]}>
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
        <Heading scale="subsection" component="span">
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
                position: 'relative',
                p: 1.5,
                display: 'flex',
                gap: 1.5,
                alignItems: 'flex-start',
                alignSelf: 'flex-start',
                minWidth: 220
              }
            ]}
          >
            <Typography
              component="span"
              sx={{
                position: 'absolute',
                top: 6,
                left: 8,
                zIndex: 1,
                fontSize: 12,
                lineHeight: 1,
                fontWeight: 600,
                color: PART_COLORS.number
              }}
            >
              #{getRadicalStrokeIndex(sample)}
            </Typography>
            <Box sx={{ flexShrink: 0, textAlign: 'center', minWidth: 44, pt: 0.5 }}>
              <Typography
                lang="ja"
                sx={{ fontWeight: 600, fontSize: 36, lineHeight: 1.1, color: PART_COLORS.char }}
              >
                {sample.char}
              </Typography>
              {sample.variants && (
                <Typography
                  lang="ja"
                  variant="body2"
                  sx={{ lineHeight: 1.2, color: PART_COLORS.variant }}
                >
                  {sample.variants.join(' ')}
                </Typography>
              )}
            </Box>
            <Box sx={{ minWidth: 0, pt: 0.5 }}>
              <Typography variant="body1" sx={{ fontWeight: 600, color: PART_COLORS.meaning }}>
                {meaningPrimary}
              </Typography>
              {meaningNote && (
                <Typography
                  variant="body2"
                  sx={{ color: PART_COLORS.meaningNote, display: 'block' }}
                >
                  {meaningNote}
                </Typography>
              )}
              <Typography
                variant="caption"
                sx={{ display: 'block', fontWeight: 600, color: PART_COLORS.usage }}
              >
                {t('kanji.radicalsUsageCount', { count: LEGEND_SAMPLE_USAGE_COUNT })}
              </Typography>
            </Box>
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
                  <Box sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: item.color }} />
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
  usageCount?: number;
};

function RadicalCard({ radical, index, highlighted, usageCount }: RadicalCardProps) {
  const { locale, t } = useTranslation();

  return (
    <SaveableCard
      cardId={`radical:${radical.number}`}
      cardType="radical"
      askText={radical.char}
      askContext={radicalAskContext(radical, locale)}
      sx={{ height: '100%', minWidth: 0, alignSelf: 'stretch' }}
    >
      <Paper
        elevation={0}
        id={`radical-${index}`}
        sx={[
          elevatedSurfaceSx,
          {
            height: '100%',
            // At least two lines of body text (2 x 24px) plus padding, so a
            // one-line card is as tall as a card with a component meaning.
            minHeight: 80,
            position: 'relative',
            p: 2,
            display: 'flex',
            gap: 1.5,
            alignItems: 'center',
            scrollMarginTop: { xs: 72, md: 88 },
            transition: 'outline-color 0.2s, background-color 0.2s'
          },
          highlighted && {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
            bgcolor: 'action.selected'
          }
        ]}
      >
        <Typography
          component="span"
          sx={{
            position: 'absolute',
            top: 6,
            left: 8,
            zIndex: 1,
            fontSize: 12,
            lineHeight: 1,
            fontWeight: 600,
            color: 'text.secondary'
          }}
        >
          #{index}
        </Typography>
        <Box sx={{ flexShrink: 0, textAlign: 'center', minWidth: 44 }}>
          <Typography lang="ja" sx={{ fontWeight: 600, fontSize: 36, lineHeight: 1.1 }}>
            {radical.char}
          </Typography>
          {radical.variants && (
            <Typography lang="ja" variant="body2" color="text.secondary" sx={{ lineHeight: 1.2 }}>
              {radical.variants.join(' ')}
            </Typography>
          )}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <RadicalMeaning radical={radical} />
          {typeof usageCount === 'number' && (
            <Typography
              variant="caption"
              color="primary.main"
              sx={{ display: 'block', fontWeight: 600 }}
            >
              {t('kanji.radicalsUsageCount', { count: usageCount })}
            </Typography>
          )}
        </Box>
      </Paper>
    </SaveableCard>
  );
}

type RadicalMeaningProps = {
  radical: Radical;
};

/**
 * The radical's meaning. Bold primary from `formatRadicalMeaning`; optional
 * lighter `componentMeaning` line from `formatRadicalComponentMeaning`.
 */
function RadicalMeaning({ radical }: RadicalMeaningProps) {
  const { locale } = useTranslation();
  const primary = formatRadicalMeaning(radical, locale);
  const note = formatRadicalComponentMeaning(radical, locale);

  return (
    <>
      <Typography variant="body1" sx={{ fontWeight: 600 }}>
        {primary}
      </Typography>
      {note && (
        <Typography variant="body2" color="text.secondary">
          {note}
        </Typography>
      )}
    </>
  );
}

type KanjiRadicalsPageProps = {
  /** How many kanji are headed by each radical, keyed by radical number (computed server-side). */
  usage: Record<number, number>;
  defaults: readonly DefaultCollection[];
};

const radicalCardGridSx = {
  display: 'grid',
  gridTemplateColumns: {
    xs: 'repeat(1, 1fr)',
    sm: 'repeat(2, 1fr)',
    md: 'repeat(3, 1fr)'
  },
  gap: 1.5
} as const;

type RadicalCardGridProps = {
  items: Radical[];
  activeIndex: number | null;
  usage?: Record<number, number>;
};

function RadicalCardGrid({ items, activeIndex, usage }: RadicalCardGridProps) {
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
            usageCount={usage ? (usage[radical.number] ?? 0) : undefined}
          />
        );
      })}
    </Box>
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

function KanjiRadicalsPage({ usage, defaults }: KanjiRadicalsPageProps) {
  const { t } = useTranslation();
  const hash = useSyncExternalStore(subscribeHash, readHash, readServerHash);
  const [sort, setSort] = usePersistentState<RadicalSort>(
    RADICAL_SORT_KEY,
    'default',
    sanitizeRadicalSort
  );
  const groups = useMemo(() => groupRadicalsByStrokes(), []);
  const byUsage = useMemo(
    () =>
      [...radicals].sort((a, b) => {
        const diff = (usage[b.number] ?? 0) - (usage[a.number] ?? 0);
        return diff !== 0 ? diff : a.number - b.number;
      }),
    [usage]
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
              items={[{ label: t('kanji.overviewTitle'), to: KANJI_BASE_PATH }]}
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
              sx={{ userSelect: 'text', width: '100%' }}
            >
              <CardContent
                sx={{
                  p: { xs: 2.5, md: 3 },
                  '&:last-child': { pb: { xs: 2.5, md: 3 } }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                  <Box sx={{ flex: '1 1 auto', minWidth: 0 }}>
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

          <FormControl size="small" sx={{ minWidth: 220, alignSelf: 'flex-start' }}>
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

          {sort === 'usage' && (
            <RadicalCardGrid items={byUsage} activeIndex={activeIndex} usage={usage} />
          )}

          {sort === 'default' &&
            groups.map((group) => (
              <Box key={group.strokes}>
                <Heading scale="subsection" component="h2" sx={{ mb: 1.5 }}>
                  {t('kanji.radicalsStrokesGroup', { count: group.strokes })}
                </Heading>
                <RadicalCardGrid items={group.items} activeIndex={activeIndex} />
              </Box>
            ))}
        </Stack>

        <ScrollButton />
      </PageContainer>
    </SaveCardScope>
  );
}

export default KanjiRadicalsPage;
