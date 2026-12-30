'use client';

import { Box, Paper, Stack, Typography } from '@mui/material';
import type { CourseLessonRef, CourseLevel, Lesson } from '@/constants/courses/index.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FuriganaText } from '@/components/furigana-text';
import { QuizProgressBar } from '@/components/quiz-progress-bar';
import { ChoiceButton } from '@/features/course/choice-button';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import { ResultScreen } from '@/features/course/shared';
import { useVocabQuiz } from './use-vocab-quiz.ts';
import type { VocabMode, VocabQuestion } from './vocab-quiz.ts';

type QuizPromptProps = {
  question: VocabQuestion;
  displayPrompt: string;
};

function QuizPrompt({ question, displayPrompt }: QuizPromptProps) {
  const paper = (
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
        variant={question.promptJa ? 'h3' : 'h5'}
        component="p"
        sx={{ fontWeight: 600 }}
        lang={question.promptJa ? 'ja' : undefined}
      >
        {question.promptJa && <FuriganaText text={displayPrompt} ruby={question.promptRuby} />}
        {!question.promptJa && displayPrompt}
      </Typography>
    </Paper>
  );

  if (!question.cardId || !question.cardType) {
    return paper;
  }

  return (
    <SaveableCard cardId={question.cardId} cardType={question.cardType}>
      {paper}
    </SaveableCard>
  );
}

type VocabMcqPanelProps = {
  lesson: Lesson;
  /** The words of every lesson, for the wrong choices. */
  lessons: readonly CourseLessonRef[];
  level: CourseLevel;

  mode: VocabMode;
  includeReference: boolean;
};

function VocabMcqPanel({ lesson, lessons, level, mode, includeReference }: VocabMcqPanelProps) {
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
  } = useVocabQuiz({
    lesson,
    lessons,
    level,

    mode,
    includeReference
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

  const promptLabel =
    mode === 'word-meaning' ? t('course.vocabPromptMeaning') : t('course.vocabPromptWord');
  const displayPrompt = question.promptText;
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
          {promptLabel}
        </Typography>
        <QuizPrompt question={question} displayPrompt={displayPrompt} />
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
              lang={option.ja ? 'ja' : undefined}
            >
              {option.ja ? <FuriganaText text={option.label} ruby={option.ruby} /> : option.label}
            </ChoiceButton>
          );
        })}
      </Box>
    </Stack>
  );
}

export default VocabMcqPanel;
