'use client';

import { useEffect, useState } from 'react';
import { RubyProse } from '@/components/ruby-prose';
import { ClientOnly } from '@/components/client-only';
import { Box, Paper, Stack, Typography } from '@mui/material';
import { ChoiceButton } from '@/features/course/choice-button';
import { FuriganaText } from '@/components/furigana-text';
import { Heading } from '@/components/heading';
import { PageContainer } from '@/components/page-container';
import { QuizProgressBar, type QuizSegmentResult } from '@/components/quiz-progress-bar';
import { QuizStatus } from '@/components/quiz-status';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { ResultScreen } from '@/features/course/shared';
import { useQuizFocus } from '@/features/course/use-quiz-focus.ts';
import type { QuizMiss } from '@/components/quiz-miss-list';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { VerbMode, VerbPracticeGroup } from './verbs.ts';
import { createVerbQuizDeck, displayVerbChoice, displayVerbForm } from './verbs.ts';
import { VerbGuide } from './verb-guide.tsx';

const CHOOSE_KEY: Record<VerbMode, string> = {
  te: 'verbPractice.chooseTe',
  nai: 'verbPractice.chooseNai',
  dictionary: 'verbPractice.chooseDictionary'
};

/** About the height of a question, so the footer does not jump when the quiz appears. */
const QUIZ_PLACEHOLDER_HEIGHT = 420;

type VerbPracticePageProps = {
  mode: VerbMode;
  groups: VerbPracticeGroup[];
};

/** Drawn in the browser alone: a shuffle on the server is the same for everyone until the next build. */
function VerbQuiz({ mode, groups }: VerbPracticePageProps) {
  const { t } = useTranslation();
  const [deck, setDeck] = useState(() => createVerbQuizDeck(groups, mode));
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const { ref: focusRef, followFocus } = useQuizFocus(finished ? 'result' : current);
  const question = deck[current];
  const progressLabel = t('course.questionProgress', {
    current: current + 1,
    total: deck.length
  });
  const isLast = current === deck.length - 1;
  const promptForm = displayVerbForm(question.verb, question.verb.masu);
  const lastWrong = question.options.find((option) => option.id === wrongIds.at(-1));

  function startRound(next: typeof deck) {
    followFocus();
    setDeck(next);
    setCurrent(0);
    setResults([]);
    setWrongIds([]);
    setAnswered(false);
    setFinished(false);
  }

  function retry() {
    startRound(createVerbQuizDeck(groups, mode));
  }

  function retryMisses() {
    startRound(deck.filter((_item, index) => results[index] !== 'correct'));
  }

  function choose(optionId: string) {
    if (answered || wrongIds.includes(optionId)) return;
    if (optionId === question.correctId) {
      followFocus();
      setAnswered(true);
      setResults((previous) => {
        const next = [...previous];
        next[current] = wrongIds.length ? 'incorrect' : 'correct';
        return next;
      });
    } else {
      setWrongIds((previous) => [...previous, optionId]);
    }
  }

  useEffect(() => {
    if (!answered) return;
    const timer = window.setTimeout(() => {
      if (isLast) {
        setFinished(true);
        return;
      }
      setCurrent((previous) => previous + 1);
      setWrongIds([]);
      setAnswered(false);
    }, QUIZ_ADVANCE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [answered, isLast]);

  const score = results.filter((result) => result === 'correct').length;
  const misses: QuizMiss[] = deck.flatMap((item, index) =>
    results[index] === 'correct'
      ? []
      : [
          {
            id: `${item.verb.dictionary}-${index}`,
            prompt: [
              {
                ...displayVerbForm(item.verb, item.verb.masu),
                japanese: true
              }
            ],
            answer: {
              ...displayVerbForm(item.verb, item.verb[mode]),
              japanese: true
            }
          }
        ]
  );

  return (
    <Stack spacing={3}>
      {!finished && (
        <>
          <Box>
            <QuizProgressBar
              total={deck.length}
              current={current}
              results={results}
              label={progressLabel}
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
              <RubyProse text={t(CHOOSE_KEY[mode])} />
            </Typography>
            <Paper
              elevation={0}
              sx={[
                elevatedSurfaceSx,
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
                component="p"
                sx={{
                  fontSize: {
                    xs: '2.25rem',
                    md: '3rem'
                  },
                  lineHeight: 1.2,
                  fontWeight: 600,
                  fontFamily: 'var(--font-noto-sans-jp)'
                }}
              >
                <FuriganaText {...promptForm} />
              </Typography>
            </Paper>
          </Box>
          <Box
            ref={focusRef}
            role="group"
            aria-label={t(CHOOSE_KEY[mode])}
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)'
              },
              gap: 1.5
            }}
          >
            {question.options.map((option) => {
              const correctOption = option.id === question.correctId;
              const wrongOption = wrongIds.includes(option.id);
              return (
                <ChoiceButton
                  key={`${current}-${option.id}`}
                  onClick={() => choose(option.id)}
                  dimmed={answered || wrongOption}
                  state={answered && correctOption ? 'correct' : wrongOption ? 'wrong' : 'default'}
                  lang="ja"
                >
                  <FuriganaText {...displayVerbChoice(question.verb, option.label)} />
                </ChoiceButton>
              );
            })}
          </Box>
          <QuizStatus
            progress={progressLabel}
            prompt={{
              text: promptForm.text,
              japanese: true
            }}
            solved={answered}
            wrong={
              lastWrong && {
                text: displayVerbChoice(question.verb, lastWrong.label).text,
                japanese: true
              }
            }
            first={current === 0}
          />
        </>
      )}

      {finished && (
        <Box
          ref={focusRef}
          tabIndex={-1}
          role="group"
          aria-label={t('course.resultTitle')}
          sx={{ outline: 'none' }}
        >
          <ResultScreen
            score={score}
            total={deck.length}
            misses={misses}
            onRetry={retry}
            onRetryMisses={retryMisses}
          />
        </Box>
      )}
    </Stack>
  );
}

export function VerbPracticePage({ mode, groups }: VerbPracticePageProps) {
  const { t } = useTranslation();

  return (
    <PageContainer bottomGutter>
      <Heading component="h1" gutterBottom>
        {t(`verbPractice.${mode}Title`)}
      </Heading>
      <Stack spacing={3} sx={{ maxWidth: 760 }}>
        <VerbGuide mode={mode} />
        <ClientOnly fallback={<Box sx={{ minHeight: QUIZ_PLACEHOLDER_HEIGHT }} />}>
          <VerbQuiz mode={mode} groups={groups} />
        </ClientOnly>
      </Stack>
    </PageContainer>
  );
}
