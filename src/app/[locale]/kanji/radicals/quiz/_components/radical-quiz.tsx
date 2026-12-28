'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useEffect, useRef, useState } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { ResultScore } from '@/components/result-score';
import { Heading } from '@/components/heading';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { QuizMissList, type QuizMiss } from '@/components/quiz-miss-list';
import { ResultNavLinks, ResultRetryButtons } from '@/features/course/result-actions';
import { QuizProgressBar, type QuizSegmentResult } from '@/components/quiz-progress-bar';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import { PageContainer } from '@/components/page-container';
import { ChoiceButton } from '@/features/course/choice-button';
import { radicalVariantCardId } from '@/constants/flashcards/collections.ts';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  COMMON_RADICAL_NUMBERS,
  formatRadicalMeaning,
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  type Radical
} from '@/constants/kanji/index.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import {
  radicalQuizDistractors,
  radicalQuizFromOptions,
  radicalQuizPrompts,
  radicalQuizToAfterFrom,
  radicalQuizToOptions,
  radicalsForQuizPool,
  type RadicalQuizPool
} from './radical-quiz-pool.ts';
import { useRadicalQuizPool } from './use-radical-quiz-pool.ts';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

type QuizChoice = {
  id: string;
  label: string;
};

type QuizQuestion = {
  id: string;
  prompt: string;
  /** Says which radical a shared or look-alike glyph is (阝: on the right of a kanji). */
  note?: string;
  /** The radical a variant glyph is a form of (乙 for 乚). */
  variantOf?: string;
  /** The flashcard of the glyph asked: a variant form has its own card. */
  cardId: string;
  choices: QuizChoice[];
  correctId: string;
};

function radicalChoice(question: QuizQuestion, choiceId: string) {
  const choice = question.choices.find((item) => item.id === choiceId);

  return { text: choice?.label ?? '' };
}

function radicalMiss(question: QuizQuestion, index: number, variantNote?: string): QuizMiss {
  return {
    id: `${index}:${question.id}`,
    prompt: [
      {
        text: question.prompt,
        japanese: true
      }
    ],
    answer: {
      ...radicalChoice(question, question.correctId),
      note: variantNote
    },
    card: {
      id: question.cardId,
      type: 'radical'
    }
  };
}

function buildQuestions(pool: Radical[], locale: Locale): QuizQuestion[] {
  return shuffle(radicalQuizPrompts(pool)).map((prompt) => {
    const { radical, glyph } = prompt;
    const options = shuffle([radical, ...radicalQuizDistractors(pool, prompt, locale, shuffle)]);
    const isVariant = glyph !== radical.char;

    return {
      id: `${radical.number}:${glyph}`,
      prompt: glyph,
      note: radical.variantNotes?.[glyph],
      variantOf: isVariant ? radical.char : undefined,
      cardId: isVariant ? radicalVariantCardId(radical.number, glyph) : `radical:${radical.number}`,
      choices: options.map((item) => ({
        id: String(item.number),
        label: formatRadicalMeaning(item)
      })),
      correctId: String(radical.number)
    };
  });
}

/** Back to the list at the first radical just practised (the top for the common ones). */
function radicalListPath(pool: RadicalQuizPool): string {
  return pool.common ? KANJI_RADICALS_PATH : `${KANJI_RADICALS_PATH}#radical-${pool.from}`;
}

type RadicalQuizProps = {
  pool: RadicalQuizPool;
};

function RadicalQuiz({ pool: quizPool }: RadicalQuizProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const pool = radicalsForQuizPool(quizPool, locale);
  const [questions, setQuestions] = useState(() => buildQuestions(pool, locale));
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [correctPicked, setCorrectPicked] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [misses, setMisses] = useState<QuizMiss[]>([]);
  const [missedQuestions, setMissedQuestions] = useState<typeof questions>([]);
  const [finished, setFinished] = useState(false);

  const choicesRef = useRef<HTMLDivElement>(null);
  const answeredByKeyboard = useRef(false);

  const total = questions.length;
  const question = questions[index];
  const isLast = index === total - 1;

  useEffect(() => {
    if (!correctPicked) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (isLast) {
        setFinished(true);
        return;
      }

      setIndex((previous) => previous + 1);
      setWrongIds([]);
      setCorrectPicked(false);
    }, QUIZ_ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [correctPicked, isLast]);

  // The answered choice leaves the page with its question, and the focus with it: a learner using
  // the keyboard goes on from the first choice of the next question.
  useEffect(() => {
    if (answeredByKeyboard.current) {
      answeredByKeyboard.current = false;
      choicesRef.current?.querySelector<HTMLElement>('[role="button"]')?.focus();
    }
  }, [index]);

  const handleSelect = (choiceId: string) => {
    if (!question || correctPicked || wrongIds.includes(choiceId)) {
      return;
    }

    if (choiceId === question.correctId) {
      answeredByKeyboard.current = Boolean(document.activeElement?.matches(':focus-visible'));
      const firstTry = wrongIds.length === 0;
      setCorrectPicked(true);
      setResults((previous) => [...previous, firstTry ? 'correct' : 'incorrect']);

      if (firstTry) {
        setScore((previous) => previous + 1);
      } else {
        const variantNote = question.variantOf
          ? t('flashcards.radicalVariantOf', { char: question.variantOf })
          : undefined;
        setMisses((previous) => [...previous, radicalMiss(question, index, variantNote)]);
        setMissedQuestions((previous) => [...previous, question]);
      }
    } else {
      setWrongIds((previous) => [...previous, choiceId]);
    }
  };

  const startRound = (next: typeof questions) => {
    setQuestions(next);
    setMissedQuestions([]);
    setIndex(0);
    setWrongIds([]);
    setCorrectPicked(false);
    setScore(0);
    setResults([]);
    setMisses([]);
    setFinished(false);
  };
  const handleRetry = () => startRound(buildQuestions(pool, locale));
  const handleRetryMisses = () => startRound(missedQuestions);

  const ratio = total === 0 ? 0 : score / total;
  const resultMessage =
    ratio >= 0.8
      ? t('course.resultGreat')
      : ratio >= 0.5
        ? t('course.resultGood')
        : t('course.resultKeepGoing');

  if (finished) {
    return (
      <Paper
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          {
            p: {
              xs: 3,
              md: 4
            },
            textAlign: 'center'
          }
        ]}
      >
        <Heading scale="page" component="h2" gutterBottom>
          {t('course.resultTitle')}
        </Heading>
        <ResultScore score={score} total={total} />
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {resultMessage}
        </Typography>
        <ResultRetryButtons
          onRetry={handleRetry}
          onRetryMisses={handleRetryMisses}
          hasMisses={score < total}
        />
        {misses.length > 0 && <Box sx={{ mt: 3 }} />}
        <QuizMissList misses={misses} />
        <ResultNavLinks
          review={{
            to: radicalListPath(quizPool),
            label: t('kanji.radicalsQuizReview')
          }}
        />
      </Paper>
    );
  }

  if (!question) {
    return null;
  }

  return (
    <>
      <Box>
        <QuizProgressBar
          total={total}
          current={index}
          results={results}
          label={t('course.questionProgress', {
            current: index + 1,
            total
          })}
        />
      </Box>

      <Box>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{
            display: 'block',
            textAlign: 'center',
            lineHeight: 1.5,
            mb: 1
          }}
        >
          {t('kanji.radicalsQuizPrompt')}
        </Typography>
        <SaveableCard cardId={question.cardId} cardType="radical">
          <Paper
            elevation={0}
            sx={[
              subtleSurfaceSx,
              {
                p: {
                  xs: 2.5,
                  md: 3
                },
                textAlign: 'center'
              }
            ]}
          >
            <Typography
              lang="ja"
              sx={{
                fontWeight: 600,
                fontSize: '4rem',
                lineHeight: 1.1
              }}
            >
              {question.prompt}
            </Typography>
            {question.note && (
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                ({question.note})
              </Typography>
            )}
          </Paper>
        </SaveableCard>
      </Box>

      <Box
        ref={choicesRef}
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)'
          },
          gap: 1.5
        }}
      >
        {question.choices.map((choice) => {
          const isCorrectChoice = choice.id === question.correctId;
          const showCorrect = correctPicked && isCorrectChoice;
          const showWrong = wrongIds.includes(choice.id);
          const locked = correctPicked || showWrong;

          return (
            <ChoiceButton
              key={`${index}-${choice.id}`}
              onClick={() => handleSelect(choice.id)}
              dimmed={locked}
              state={showCorrect ? 'correct' : showWrong ? 'wrong' : 'default'}
            >
              {choice.label}
            </ChoiceButton>
          );
        })}
      </Box>
    </>
  );
}

type RadicalQuizScope = 'common' | 'range';

/**
 * Breadcrumb and heading alone: what the server HTML holds while `ClientOnly` waits for the
 * browser, which knows the range of radicals the learner picked (`seo.md`).
 */
export function RadicalQuizFallback() {
  const { t } = useTranslation();

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <PageBreadcrumb
            title={t('kanji.radicalsQuizTitle')}
            items={[
              {
                label: t('kanji.overviewTitle'),
                to: KANJI_BASE_PATH
              },
              {
                label: t('kanji.radicals'),
                to: KANJI_RADICALS_PATH
              }
            ]}
          />
        </Box>
      </Stack>
    </PageContainer>
  );
}

function RadicalQuizPage() {
  const { t } = useTranslation();
  const [pool, setPool] = useRadicalQuizPool();
  const fromOptions = radicalQuizFromOptions();
  const toOptions = radicalQuizToOptions().filter((option) => option >= pool.from);

  const handleScopeChange = (event: SelectChangeEvent<RadicalQuizScope>) => {
    setPool({
      ...pool,
      common: event.target.value === 'common'
    });
  };

  const handleFromChange = (event: SelectChangeEvent<number>) => {
    const from = Number(event.target.value);

    if (from > pool.to) {
      setPool({
        ...pool,
        from,
        to: radicalQuizToAfterFrom(from)
      });
      return;
    }

    setPool({
      ...pool,
      from
    });
  };

  const handleToChange = (event: SelectChangeEvent<number>) => {
    setPool({
      ...pool,
      to: Number(event.target.value)
    });
  };

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <PageBreadcrumb
            title={t('kanji.radicalsQuizTitle')}
            items={[
              {
                label: t('kanji.overviewTitle'),
                to: KANJI_BASE_PATH
              },
              {
                label: t('kanji.radicals'),
                to: radicalListPath(pool)
              }
            ]}
          />
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.5,
              mt: 2
            }}
          >
            <FormControl
              size="small"
              sx={{
                minWidth: 220,
                flex: {
                  xs: '1 1 100%',
                  md: 'none'
                }
              }}
            >
              <InputLabel id="radical-quiz-scope-label">{t('kanji.radicalsQuizScope')}</InputLabel>
              <Select<RadicalQuizScope>
                labelId="radical-quiz-scope-label"
                value={pool.common ? 'common' : 'range'}
                label={t('kanji.radicalsQuizScope')}
                onChange={handleScopeChange}
              >
                <MenuItem value="common">
                  {t('kanji.radicalsQuizScopeCommon', { count: COMMON_RADICAL_NUMBERS.length })}
                </MenuItem>
                <MenuItem value="range">{t('kanji.radicalsQuizScopeRange')}</MenuItem>
              </Select>
            </FormControl>
            {!pool.common && (
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  flex: {
                    xs: '1 1 100%',
                    md: 'none'
                  }
                }}
              >
                <FormControl
                  size="small"
                  sx={{
                    minWidth: 120,
                    flex: {
                      xs: 1,
                      md: 'none'
                    }
                  }}
                >
                  <InputLabel id="radical-quiz-from-label">
                    {t('kanji.radicalsQuizFrom')}
                  </InputLabel>
                  <Select<number>
                    labelId="radical-quiz-from-label"
                    value={pool.from}
                    label={t('kanji.radicalsQuizFrom')}
                    onChange={handleFromChange}
                    MenuProps={{ slotProps: { paper: { sx: { maxHeight: 320 } } } }}
                  >
                    {fromOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl
                  size="small"
                  sx={{
                    minWidth: 120,
                    flex: {
                      xs: 1,
                      md: 'none'
                    }
                  }}
                >
                  <InputLabel id="radical-quiz-to-label">{t('kanji.radicalsQuizTo')}</InputLabel>
                  <Select<number>
                    labelId="radical-quiz-to-label"
                    value={pool.to}
                    label={t('kanji.radicalsQuizTo')}
                    onChange={handleToChange}
                    MenuProps={{ slotProps: { paper: { sx: { maxHeight: 320 } } } }}
                  >
                    {toOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
            )}
          </Box>
        </Box>

        <RadicalQuiz key={`${pool.common}:${pool.from}:${pool.to}`} pool={pool} />
      </Stack>
    </PageContainer>
  );
}

export default RadicalQuizPage;
