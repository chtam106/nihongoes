'use client';

import { useMemo, useState } from 'react';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { ScrollButton } from '@/components/scroll-button';
import { VocabCardGrid } from '@/components/vocab-card-grid';
import { KanjiGlossProvider } from '@/components/kanji-gloss';
import type { KanjiGlossMap } from '@/constants/kanji/index.ts';
import { allFlashcards } from '@/constants/flashcards/catalog.ts';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { AppLink } from '@/components/app-link';
import { getAllCourseLessons, getCourse, type Lesson } from '@/constants/courses/index.ts';
import { COURSE_LEVELS, coursePath, vocabularyPath } from '@/constants/courses/levels.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useCourseLessons } from '@/features/course/use-course-lessons.ts';
import { FlashcardDefaultsProvider } from '@/features/flashcards/flashcard-defaults.tsx';
import { SaveCardProvider } from '@/features/flashcards/save-card-gesture.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useVocabIndexPreferences } from './use-vocab-index-preferences.ts';
import { VocabPrintSheets } from './vocab-print-sheets.tsx';
import { matchesRomaji, romajiKeys, romajiQuery } from './romaji-search.ts';
import { searchKey } from '@/utils/search-key.ts';

type VocabIndexPageProps = {
  level: CourseLevel;
  defaults: readonly DefaultCollection[];
  /** Hán-Việt and meaning of the kanji in the course vocabulary (server-built). */
  kanjiGlosses: KanjiGlossMap;
};

/** Each word's romaji spellings, worked out once per kana. */
const romajiKeysByKana = new Map<string, string[]>();

function cachedRomajiKeys(kana: string): string[] {
  let keys = romajiKeysByKana.get(kana);
  if (!keys) {
    keys = romajiKeys(kana);
    romajiKeysByKana.set(kana, keys);
  }
  return keys;
}

function lessonVocabItems(lesson: Lesson) {
  return [...lesson.vocab, ...(lesson.phrases ?? [])];
}

export function VocabIndexPage({ level, defaults, kanjiGlosses }: VocabIndexPageProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const allLessons = useCourseLessons();
  const courseLessons = allLessons.filter((entry) => entry.level === level);
  const lessons = courseLessons
    .map(({ lesson }) => lesson)
    .filter((lesson) => lessonVocabItems(lesson).length > 0);
  const lessonNumbers = lessons.map((lesson) => lesson.number);
  const { prefs, setRange } = useVocabIndexPreferences(level, lessonNumbers);
  const [query, setQuery] = useState('');
  const needle = searchKey(query.trim());
  const romajiNeedle = romajiQuery(query);
  // The meanings in the other language: `cat` finds 猫 on the Vietnamese page too.
  const otherMeanings = useMemo(
    () =>
      new Map(
        allFlashcards(getAllCourseLessons(locale === 'vi' ? 'en' : 'vi')).map((card) => [
          card.id,
          card.item.meaning
        ])
      ),
    [locale]
  );
  // Search kana, kanji, romaji (spelled from the kana) and both meanings, inside the From/To range.
  const visibleCards = allFlashcards(courseLessons).filter(
    (card) =>
      card.lessonNumber >= prefs.from &&
      card.lessonNumber <= prefs.to &&
      (!needle ||
        [
          card.item.kana,
          card.item.kanji ?? '',
          card.item.meaning,
          otherMeanings.get(card.id) ?? ''
        ].some((text) => searchKey(text).includes(needle)) ||
        matchesRomaji(cachedRomajiKeys(card.item.kana), romajiNeedle))
  );
  const visibleItems = visibleCards.map((card) => card.item);
  const visibleCount = visibleItems.length;
  const toOptions = lessons.filter((lesson) => lesson.number >= prefs.from);

  const handleFromChange = (event: SelectChangeEvent<number>) => {
    const from = Number(event.target.value);

    if (from > prefs.to) {
      setRange({
        from,
        to: from
      });
      return;
    }

    setRange({
      from,
      to: prefs.to
    });
  };

  const handleToChange = (event: SelectChangeEvent<number>) => {
    setRange({
      from: prefs.from,
      to: Number(event.target.value)
    });
  };

  return (
    <FlashcardDefaultsProvider defaults={defaults}>
      <SaveCardProvider>
        <KanjiGlossProvider glosses={kanjiGlosses}>
          <PageContainer bottomGutter>
            <Stack className="no-print" spacing={2}>
              <Box>
                <PageBreadcrumb
                  items={[
                    {
                      label: `JLPT ${getCourse(level, locale).code}`,
                      to: coursePath(level)
                    }
                  ]}
                  title={t('course.vocabIndexHeading')}
                  pageName={`JLPT ${getCourse(level, locale).code}: ${t('course.vocabIndexHeading')}`}
                />
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  {t('course.vocabIndexIntro', { level: `JLPT ${getCourse(level, locale).code}` })}
                </Typography>
              </Box>

              {/* One page a course: these two links move between them. */}
              <Stack direction="row" spacing={1}>
                {COURSE_LEVELS.map((other) => (
                  <Button
                    key={other}
                    component={AppLink}
                    to={vocabularyPath(other)}
                    variant={other === level ? 'contained' : 'outlined'}
                    aria-current={other === level ? 'page' : undefined}
                    disableElevation
                  >
                    {`JLPT ${getCourse(other, locale).code}`}
                  </Button>
                ))}
              </Stack>

              {/* Search and lesson range on one row from md; stacked on a phone. */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 1.5
                }}
              >
                <TextField
                  size="small"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('course.vocabIndexSearch')}
                  aria-label={t('course.vocabIndexSearch')}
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
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{
                    flex: {
                      xs: '1 1 100%',
                      md: '0 0 auto'
                    }
                  }}
                >
                  <FormControl
                    size="small"
                    sx={{
                      flex: {
                        xs: 1,
                        md: 'none'
                      },
                      minWidth: 110
                    }}
                  >
                    <InputLabel id="vocab-index-from-label">
                      {t('course.vocabIndexFrom')}
                    </InputLabel>
                    <Select<number>
                      labelId="vocab-index-from-label"
                      value={prefs.from}
                      label={t('course.vocabIndexFrom')}
                      onChange={handleFromChange}
                      MenuProps={{ slotProps: { paper: { sx: { maxHeight: 320 } } } }}
                    >
                      {lessons.map((lesson) => (
                        <MenuItem key={lesson.id} value={lesson.number}>
                          {t('course.lessonLabel', { number: lesson.number })}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl
                    size="small"
                    sx={{
                      flex: {
                        xs: 1,
                        md: 'none'
                      },
                      minWidth: 110
                    }}
                  >
                    <InputLabel id="vocab-index-to-label">{t('course.vocabIndexTo')}</InputLabel>
                    <Select<number>
                      labelId="vocab-index-to-label"
                      value={prefs.to}
                      label={t('course.vocabIndexTo')}
                      onChange={handleToChange}
                      MenuProps={{ slotProps: { paper: { sx: { maxHeight: 320 } } } }}
                    >
                      {toOptions.map((lesson) => (
                        <MenuItem key={lesson.id} value={lesson.number}>
                          {t('course.lessonLabel', { number: lesson.number })}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Stack>
              </Box>

              {visibleCount > 0 && (
                <Typography variant="body1" color="text.secondary">
                  {t('course.vocabIndexCount', { count: visibleCount })}
                </Typography>
              )}
              {visibleCount === 0 && (
                <Typography variant="body1" color="text.secondary">
                  {t('course.vocabIndexNoMatch')}
                </Typography>
              )}
              {/* One block per lesson, headed by its number and title. */}
              {lessons.map((lesson) => {
                const cards = visibleCards.filter((card) => card.lessonNumber === lesson.number);

                if (cards.length === 0) {
                  return null;
                }

                return (
                  <Box component="section" key={lesson.id} sx={{ pt: 2 }}>
                    <Typography
                      variant="h6"
                      component="h2"
                      sx={{
                        fontWeight: 600,
                        mb: 1.5,
                        display: 'flex',
                        gap: 1,
                        flexWrap: 'wrap'
                      }}
                    >
                      {t('course.lessonLabel', { number: lesson.number })}: {lesson.title}
                      <Box
                        component="span"
                        sx={{
                          color: 'text.secondary',
                          fontWeight: 400
                        }}
                      >
                        ({cards.length})
                      </Box>
                    </Typography>
                    <VocabCardGrid cards={cards} />
                  </Box>
                );
              })}
            </Stack>

            <VocabPrintSheets items={visibleItems} />

            <ScrollButton />
          </PageContainer>
        </KanjiGlossProvider>
      </SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

export default VocabIndexPage;
