'use client';

import { Box, Paper, Stack, Typography } from '@mui/material';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import type { CourseLevel, Lesson } from '@/types/course.ts';
import { PageContainer } from '@/components/page-container';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FuriganaText } from '@/components/furigana-text';
import { QuizProgressBar } from '@/components/quiz-progress-bar';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { ChoiceButton } from '@/features/course/choice-button';
import { LessonQuizHeader, ResultScreen } from '@/features/course/shared';
import { useGrammarQuiz } from './use-grammar-quiz.ts';

type GrammarQuizProps = {
  lesson: Lesson;
  level: CourseLevel;
};

/** Fill-in-the-blank panel: a sentence with one grammar gap + choices. */
function GrammarQuiz({ lesson, level }: GrammarQuizProps) {
  const { t } = useTranslation();
  const {
    question,
    questionNumber,
    total,
    score,
    results,
    misses,
    finished,
    wrongIds,
    answeredCorrectly,
    handleSelect,
    handleRetry,
    handleRetryMisses
  } = useGrammarQuiz({
    lesson,
    level
  });

  if (finished) {
    return (
      <ResultScreen
        score={score}
        total={total}
        misses={misses}
        onRetry={handleRetry}
        onRetryMisses={handleRetryMisses}
      />
    );
  }

  const progressLabel = t('course.questionProgress', {
    current: questionNumber + 1,
    total
  });

  return (
    <Stack spacing={3}>
      <Box>
        <QuizProgressBar
          total={total}
          current={questionNumber}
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
          {t('course.grammarClozePrompt')}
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
          <Typography variant="h5" component="p" lang="ja" sx={{ fontWeight: 600 }}>
            <FuriganaText text={question.before} ruby={question.beforeRuby} />
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                minWidth: '2.5em',
                mx: 0.5,
                textAlign: 'center',
                borderBottom: '2px solid',
                borderColor: 'text.secondary'
              }}
            >
              {'\u3000'}
            </Box>
            <FuriganaText text={question.after} ruby={question.afterRuby} />
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {question.meaning}
          </Typography>
        </Paper>
      </Box>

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
        {question.options.map((option) => {
          const isCorrectOption = option.id === question.correctId;
          const showCorrect = answeredCorrectly && isCorrectOption;
          const showWrong = wrongIds.includes(option.id);
          const locked = answeredCorrectly || showWrong;

          return (
            <ChoiceButton
              key={`${questionNumber}-${option.id}`}
              onClick={() => handleSelect(option.id)}
              dimmed={locked}
              state={showCorrect ? 'correct' : showWrong ? 'wrong' : 'default'}
              lang="ja"
            >
              <FuriganaText text={option.label} ruby={option.ruby} />
            </ChoiceButton>
          );
        })}
      </Box>
    </Stack>
  );
}

type GrammarExerciseProps = {
  lesson: Lesson;
  level: CourseLevel;
};

function GrammarExercise({ lesson, level }: GrammarExerciseProps) {
  return (
    <PageContainer>
      <Stack spacing={3}>
        <LessonQuizHeader level={level} lesson={lesson} section="grammar" />

        <GrammarQuiz key={`${lesson.id}`} lesson={lesson} level={level} />
      </Stack>
    </PageContainer>
  );
}

type GrammarPageProps = {
  level: CourseLevel;
  lesson: Lesson;
  /** Built-in flashcard collections, for the bookmarks on the missed questions. */
  defaults: readonly DefaultCollection[];
};

function GrammarPage({ level, lesson, defaults }: GrammarPageProps) {
  return (
    <SaveCardScope defaults={defaults}>
      <GrammarExercise key={`${level}:${lesson.id}`} lesson={lesson} level={level} />
    </SaveCardScope>
  );
}

export default GrammarPage;
