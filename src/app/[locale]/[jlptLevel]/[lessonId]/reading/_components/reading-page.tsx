'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Box, Collapse, Link, Paper, Stack, Typography } from '@mui/material';
import {
  getLesson,
  type CourseLevel,
  type Lesson,
  type ReadingPassage,
  type ReadingQuestion
} from '@/constants/courses/index.ts';
import { Heading } from '@/components/heading';
import type { QuizMiss } from '@/components/quiz-miss-list';
import { QuizProgressBar, type QuizSegmentResult } from '@/components/quiz-progress-bar';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import { PageContainer } from '@/components/page-container';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { FuriganaText } from '@/components/furigana-text';
import { renderRubyText } from '@/utils/japanese-text.tsx';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { ChoiceButton } from '@/features/course/choice-button';
import { translationToggleSx } from '@/theme/translation-toggle.ts';
import { LessonNotFound, LessonQuizHeader, ResultScreen } from '@/features/course/shared';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

type FlatQuestion = ReadingQuestion & { flatId: string; passageId: string };

function flattenQuestions(passages: ReadingPassage[]): FlatQuestion[] {
  return passages.flatMap((passage) =>
    passage.questions.map((question) => ({
      ...question,
      flatId: `${passage.id}-${question.id}`,
      passageId: passage.id
    }))
  );
}

function readingChoice(question: FlatQuestion, choiceId: string) {
  const choice = question.choices.find((item) => item.id === choiceId);

  if (choice?.ja) {
    return {
      ...rubyTextParts(choice.ja),
      japanese: true,
      note: choice.label
    };
  }

  return { text: choice?.label ?? '' };
}

function readingMiss(question: FlatQuestion, index: number): QuizMiss {
  const promptJp = question.ja;

  return {
    id: `${index}:${question.flatId}`,
    prompt: promptJp
      ? [
          {
            ...rubyTextParts(promptJp),
            japanese: true
          }
        ]
      : [{ text: question.question }],
    note: promptJp ? question.question : undefined,
    answer: readingChoice(question, question.correctId)
  };
}

function shuffleQuestions(questions: FlatQuestion[]): FlatQuestion[] {
  return questions.map((question) => ({
    ...question,
    choices: shuffle(question.choices)
  }));
}

type PassageCardProps = {
  passage: ReadingPassage;
  showTitleTranslation: boolean;
};

function PassageCard({ passage, showTitleTranslation }: PassageCardProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();
  const [showTranslation, setShowTranslation] = useState(preferences.showTranslationsByDefault);
  const japaneseTitle = Boolean(passage.titleJa);

  return (
    <Paper
      key={String(preferences.showTranslationsByDefault)}
      elevation={0}
      sx={[
        elevatedSurfaceSx,
        {
          p: {
            xs: 2.5,
            md: 3
          }
        }
      ]}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 1.5
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Heading scale="subsection" component="h2" lang={japaneseTitle ? 'ja' : undefined}>
            {japaneseTitle && <FuriganaText {...rubyTextParts(passage.titleJa!)} />}
            {!japaneseTitle && passage.title}
          </Heading>
          {showTitleTranslation && japaneseTitle && (
            <Typography variant="body2" color="text.secondary">
              {passage.title}
            </Typography>
          )}
        </Box>
        {preferences.showTranslation && (
          <Link
            className="no-print"
            component="button"
            type="button"
            underline="none"
            onClick={() => setShowTranslation((previous) => !previous)}
            sx={[
              translationToggleSx,
              {
                flexShrink: 0,
                whiteSpace: 'nowrap'
              }
            ]}
          >
            {showTranslation ? t('course.hideTranslation') : t('course.showTranslation')}
          </Link>
        )}
      </Stack>

      <Stack spacing={1.5}>
        {passage.lines.map((line) => (
          <Box key={line.ja}>
            <Typography variant="body1" lang="ja" sx={{ fontWeight: 500 }}>
              {renderRubyText(line.ja)}
            </Typography>
            <Collapse in={showTranslation}>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                {line.meaning}
              </Typography>
            </Collapse>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

type ReadingQuizProps = {
  level: CourseLevel;
  lesson: Lesson;
};

function ReadingQuiz({ level, lesson }: ReadingQuizProps) {
  const { t } = useTranslation();
  const passages = lesson.reading!;

  const [questions, setQuestions] = useState(() => shuffleQuestions(flattenQuestions(passages)));
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [correctPicked, setCorrectPicked] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [misses, setMisses] = useState<QuizMiss[]>([]);
  const [missedQuestions, setMissedQuestions] = useState<FlatQuestion[]>([]);
  const [finished, setFinished] = useState(false);
  const [preferences] = useUserPreferences();
  const [showQuestionTranslation, setShowQuestionTranslation] = useState(
    preferences.showTranslationsByDefault
  );
  const passageAnchorRef = useRef<HTMLDivElement>(null);
  const previousPassageIdRef = useRef<string | undefined>(undefined);

  const total = questions.length;
  const question = questions[index];
  const isLast = index === total - 1;
  const currentPassage = passages.find((passage) => passage.id === question?.passageId);
  const currentPassageId = question?.passageId;

  useEffect(() => {
    if (finished || !currentPassageId) {
      return;
    }

    if (previousPassageIdRef.current === currentPassageId) {
      return;
    }

    previousPassageIdRef.current = currentPassageId;
    passageAnchorRef.current?.scrollIntoView({ block: 'start' });
  }, [currentPassageId, finished]);

  // Auto-advance shortly after a correct answer; wrong answers let you retry.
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

  // For a wrong choice we only mark that option and let the user choose again.
  const handleSelect = (choiceId: string) => {
    if (correctPicked || wrongIds.includes(choiceId)) {
      return;
    }

    if (choiceId === question.correctId) {
      const firstTry = wrongIds.length === 0;
      setCorrectPicked(true);
      setResults((previous) => [...previous, firstTry ? 'correct' : 'incorrect']);

      if (firstTry) {
        setScore((previous) => previous + 1);
      } else {
        setMisses((previous) => [...previous, readingMiss(question, index)]);
        setMissedQuestions((previous) => [...previous, question]);
      }
    } else {
      setWrongIds((previous) => [...previous, choiceId]);
    }
  };

  const startRound = (next: FlatQuestion[]) => {
    setQuestions(next);
    setMissedQuestions([]);
    setIndex(0);
    setWrongIds([]);
    setCorrectPicked(false);
    setScore(0);
    setResults([]);
    setMisses([]);
    setFinished(false);
    previousPassageIdRef.current = undefined;
  };
  const handleRetry = () => startRound(shuffleQuestions(flattenQuestions(passages)));
  const handleRetryMisses = () => startRound(missedQuestions);

  return (
    <PageContainer>
      <Stack spacing={3}>
        <LessonQuizHeader level={level} lesson={lesson} section="reading" />

        {!finished && currentPassage && (
          <Box
            ref={passageAnchorRef}
            sx={{
              scrollMarginTop: {
                xs: 72,
                md: 88
              }
            }}
          >
            <PassageCard
              key={currentPassage.id}
              passage={currentPassage}
              showTitleTranslation={showQuestionTranslation}
            />
          </Box>
        )}

        {finished && (
          <ResultScreen
            score={score}
            total={total}
            misses={misses}
            onRetry={handleRetry}
            onRetryMisses={handleRetryMisses}
          />
        )}
        {!finished && (
          <>
            <Box>
              {/* The passage sits above; on a phone it scrolls out of view while answering. */}
              <QuizProgressBar
                total={total}
                current={index}
                results={results}
                label={t('course.questionProgress', {
                  current: index + 1,
                  total
                })}
                action={
                  <Link
                    className="no-print"
                    component="button"
                    type="button"
                    variant="body1"
                    underline="hover"
                    onClick={() => passageAnchorRef.current?.scrollIntoView({ block: 'start' })}
                  >
                    {t('course.readingBackToPassage')}
                  </Link>
                }
              />
            </Box>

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
              {question.ja && (
                <Typography variant="h6" component="p" lang="ja" sx={{ fontWeight: 600 }}>
                  <FuriganaText {...rubyTextParts(question.ja)} />
                </Typography>
              )}
              {!question.ja && (
                <Typography variant="h6" component="p" sx={{ fontWeight: 600 }}>
                  {question.question}
                </Typography>
              )}
              {question.ja && (
                <Link
                  className="no-print"
                  component="button"
                  type="button"
                  variant="body2"
                  underline="none"
                  onClick={() => setShowQuestionTranslation((previous) => !previous)}
                  sx={[
                    translationToggleSx,
                    {
                      display: 'block',
                      mt: 1,
                      mx: 'auto',
                      textAlign: 'center'
                    }
                  ]}
                >
                  {showQuestionTranslation
                    ? t('course.hideTranslation')
                    : t('course.showTranslation')}
                </Link>
              )}
              {showQuestionTranslation && question.ja && (
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  {question.question}
                </Typography>
              )}
            </Paper>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: 'repeat(2, 1fr)'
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
                    lang={choice.ja ? 'ja' : undefined}
                  >
                    {choice.ja && (
                      <Box
                        component="span"
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          gap: 0.25
                        }}
                      >
                        <Box component="span">
                          <FuriganaText {...rubyTextParts(choice.ja)} />
                        </Box>
                        {showQuestionTranslation && (
                          <Typography component="span" variant="body1" color="text.secondary">
                            {choice.label}
                          </Typography>
                        )}
                      </Box>
                    )}
                    {!choice.ja && choice.label}
                  </ChoiceButton>
                );
              })}
            </Box>
          </>
        )}
      </Stack>
    </PageContainer>
  );
}

type ReadingPageProps = {
  level: CourseLevel;
};

function ReadingPage({ level }: ReadingPageProps) {
  const { lessonId } = useParams<{ lessonId: string }>();
  const locale = usePageLocale();
  const lesson = lessonId ? getLesson(level, lessonId, locale) : undefined;

  if (!lesson || !lesson.reading || lesson.reading.length === 0) {
    return <LessonNotFound level={level} />;
  }

  return <ReadingQuiz key={`${level}:${lesson.id}`} level={level} lesson={lesson} />;
}

export default ReadingPage;
