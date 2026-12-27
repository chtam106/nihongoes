'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useEffect, useState } from 'react';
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
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  formatRadicalMeaning,
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  type Radical
} from '@/constants/kanji/index.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import {
  radicalQuizFromOptions,
  radicalQuizPrompts,
  radicalQuizToAfterFrom,
  radicalQuizToOptions,
  radicalsForQuizRange,
  type RadicalQuizRange
} from './radical-quiz-pool.ts';
import { useRadicalQuizRange } from './use-radical-quiz-pool.ts';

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
  choices: QuizChoice[];
  correctId: string;
};

function radicalChoice(question: QuizQuestion, choiceId: string) {
  const choice = question.choices.find((item) => item.id === choiceId);

  return { text: choice?.label ?? '' };
}

function radicalMiss(question: QuizQuestion, index: number): QuizMiss {
  return {
    id: `${index}:${question.id}`,
    prompt: [
      {
        text: question.prompt,
        japanese: true
      }
    ],
    answer: radicalChoice(question, question.correctId),
    card: {
      id: `radical:${question.correctId}`,
      type: 'radical'
    }
  };
}

function buildQuestions(pool: Radical[]): QuizQuestion[] {
  return shuffle(radicalQuizPrompts(pool)).map(({ radical, glyph }) => {
    const distractors = shuffle(pool.filter((item) => item.number !== radical.number)).slice(0, 3);
    const options = shuffle([radical, ...distractors]);

    return {
      id: `${radical.number}:${glyph}`,
      prompt: glyph,
      choices: options.map((item) => ({
        id: String(item.number),
        label: formatRadicalMeaning(item)
      })),
      correctId: String(radical.number)
    };
  });
}

type RadicalQuizProps = {
  range: RadicalQuizRange;
};

function RadicalQuiz({ range }: RadicalQuizProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const pool = radicalsForQuizRange(range, locale);
  const [questions, setQuestions] = useState(() => buildQuestions(pool));
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [correctPicked, setCorrectPicked] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [misses, setMisses] = useState<QuizMiss[]>([]);
  const [missedQuestions, setMissedQuestions] = useState<typeof questions>([]);
  const [finished, setFinished] = useState(false);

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

  const handleSelect = (choiceId: string) => {
    if (!question || correctPicked || wrongIds.includes(choiceId)) {
      return;
    }

    if (choiceId === question.correctId) {
      const firstTry = wrongIds.length === 0;
      setCorrectPicked(true);
      setResults((previous) => [...previous, firstTry ? 'correct' : 'incorrect']);

      if (firstTry) {
        setScore((previous) => previous + 1);
      } else {
        setMisses((previous) => [...previous, radicalMiss(question, index)]);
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
  const handleRetry = () => startRound(buildQuestions(pool));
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
            to: `${KANJI_RADICALS_PATH}#radical-${range.to}`,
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
        <SaveableCard cardId={`radical:${question.correctId}`} cardType="radical">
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
          </Paper>
        </SaveableCard>
      </Box>

      <Box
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
  const [range, setRange] = useRadicalQuizRange();
  const fromOptions = radicalQuizFromOptions();
  const toOptions = radicalQuizToOptions().filter((option) => option >= range.from);

  const handleFromChange = (event: SelectChangeEvent<number>) => {
    const from = Number(event.target.value);

    if (from > range.to) {
      setRange({
        from,
        to: radicalQuizToAfterFrom(from)
      });
      return;
    }

    setRange({
      ...range,
      from
    });
  };

  const handleToChange = (event: SelectChangeEvent<number>) => {
    setRange({
      ...range,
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
                to: `${KANJI_RADICALS_PATH}#radical-${range.to}`
              }
            ]}
          />
          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel id="radical-quiz-from-label">{t('kanji.radicalsQuizFrom')}</InputLabel>
              <Select<number>
                labelId="radical-quiz-from-label"
                value={range.from}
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
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel id="radical-quiz-to-label">{t('kanji.radicalsQuizTo')}</InputLabel>
              <Select<number>
                labelId="radical-quiz-to-label"
                value={range.to}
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
        </Box>

        <RadicalQuiz key={`${range.from}:${range.to}`} range={range} />
      </Stack>
    </PageContainer>
  );
}

export default RadicalQuizPage;
