'use client';

import { memo, useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { ChoiceButton } from '@/features/course/choice-button';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import type { ListeningQuestion } from '@/types/listening.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';

type ListeningQuestionsProps = {
  questions: ListeningQuestion[];
};

type QuestionCardProps = {
  question: ListeningQuestion;
  number: number;
};

/**
 * One question: a wrong pick turns pink and stays locked while the learner tries again (the answer
 * is never shown on a miss); the right one turns green.
 */
function QuestionCard({ question, number }: QuestionCardProps) {
  const [wrong, setWrong] = useState<readonly number[]>([]);
  const [solved, setSolved] = useState(false);
  const prompt = rubyTextParts(question.prompt);

  const pick = (index: number) => {
    if (solved || wrong.includes(index)) {
      return;
    }

    if (index === question.answer) {
      setSolved(true);
    } else {
      setWrong((previous) => [...previous, index]);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={[
        elevatedSurfaceSx,
        {
          p: {
            xs: 2,
            md: 3
          }
        }
      ]}
    >
      <Typography
        variant="body1"
        lang="ja"
        sx={{
          fontWeight: 600,
          mb: 1.5
        }}
      >
        {number}. <FuriganaText text={prompt.text} ruby={prompt.ruby} />
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))'
          }
        }}
      >
        {question.choices.map((choice, index) => {
          const parts = rubyTextParts(choice);
          const state =
            solved && index === question.answer
              ? 'correct'
              : wrong.includes(index)
                ? 'wrong'
                : 'default';

          return (
            <ChoiceButton
              key={index}
              state={state}
              dimmed={solved && index !== question.answer}
              onClick={() => pick(index)}
              lang="ja"
            >
              <FuriganaText text={parts.text} ruby={parts.ruby} />
            </ChoiceButton>
          );
        })}
      </Box>
    </Paper>
  );
}

/** The exercise's multiple-choice questions, each answered on its own. */
/** Memoized: the player re-renders the page on every line, the questions never change. */
export const ListeningQuestions = memo(function ListeningQuestions({
  questions
}: ListeningQuestionsProps) {
  return (
    <Stack spacing={2}>
      {questions.map((question, index) => (
        <QuestionCard key={question.id} question={question} number={index + 1} />
      ))}
    </Stack>
  );
});
