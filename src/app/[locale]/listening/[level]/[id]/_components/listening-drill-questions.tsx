'use client';

import { memo, useState } from 'react';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { HintText } from '@/components/hint-text';
import { MockChoice } from '@/components/mock-choice';
import { MockPictureView } from '@/components/mock-picture';
import { ChoiceButton } from '@/features/course/choice-button';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import type { ListeningDrill, ListeningQuestion } from '@/types/listening.ts';
import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';

type RubyProps = {
  text: RubyText;
};

function Ruby({ text }: RubyProps) {
  const parts = rubyTextParts(text);

  return <FuriganaText text={parts.text} ruby={parts.ruby} />;
}

type DrillQuestionProps = {
  question: ListeningQuestion;
  /** `れい` or the question's number. */
  label: string;
  /** The worked example: its answer is printed as already marked. */
  example?: boolean;
  picked?: number;
  showResults: boolean;
  onPick?: (choice: number) => void;
};

/** One question as the booklet prints it: what is only heard is printed with the results. */
function DrillQuestion({
  question,
  label,
  example = false,
  picked,
  showResults,
  onPick
}: DrillQuestionProps) {
  const pictures = question.choicePictures;
  const showWords = !question.spoken || showResults;

  return (
    <Box component="section" aria-label={label}>
      <Typography
        component="div"
        lang="ja"
        sx={{
          fontWeight: 600,
          mb: 1.5
        }}
      >
        {label}
        {(question.promptShown || showResults) && (
          <Box component="span" sx={{ ml: 1.5 }}>
            <Ruby text={question.prompt} />
          </Box>
        )}
      </Typography>
      <Box
        role={example || showResults ? undefined : 'radiogroup'}
        aria-label={label}
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: pictures
            ? {
                xs: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(4, minmax(0, 1fr))'
              }
            : showWords
              ? {
                  xs: 'minmax(0, 1fr)',
                  sm: 'repeat(2, minmax(0, 1fr))'
                }
              : 'repeat(3, minmax(0, 1fr))',
          // Picture choices start at the top, so the numbers of one row line up.
          ...(pictures && {
            '& > [role=button]': { alignItems: 'flex-start' },
            '& > [role=button] > span': { width: '100%' }
          })
        }}
      >
        {question.choices.map((choice, index) => {
          const words = showWords ? <Ruby text={choice} /> : undefined;
          const content = pictures ? (
            <Stack
              spacing={0.5}
              sx={{
                alignItems: 'center',
                width: '100%'
              }}
            >
              <MockPictureView picture={pictures[index]} label={rubyTextParts(choice).text} />
              {/* One box: each ruby piece would else be its own row of the stack. */}
              {showResults && <Box sx={{ textAlign: 'center' }}>{words}</Box>}
            </Stack>
          ) : (
            words
          );

          if (example || !showResults) {
            return (
              <MockChoice
                key={index}
                number={index + 1}
                selected={index === (example ? question.answer : picked)}
                readOnly={example}
                onSelect={() => onPick?.(index)}
              >
                {content}
              </MockChoice>
            );
          }

          const state =
            index === question.answer ? 'correct' : index === picked ? 'wrong' : 'default';

          return (
            <ChoiceButton key={index} state={state} dimmed onClick={() => {}} lang="ja">
              {index + 1}. {content}
            </ChoiceButton>
          );
        })}
      </Box>
    </Box>
  );
}

type ListeningDrillQuestionsProps = {
  drill: ListeningDrill;
  questions: ListeningQuestion[];
  /** The recording has played to its end. */
  finished: boolean;
  showResults: boolean;
  onShowResults: (show: boolean) => void;
};

/**
 * A JLPT question type taken like the real test (per the user's choice): the instruction, the worked
 * example, then the questions; picking only marks an answer, right or wrong comes with the results.
 */
/** Memoized: the player re-renders the page on every line. */
export const ListeningDrillQuestions = memo(function ListeningDrillQuestions({
  drill,
  questions,
  finished,
  showResults,
  onShowResults
}: ListeningDrillQuestionsProps) {
  const { t } = useTranslation();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const correct = questions.filter((question) => answers[question.id] === question.answer).length;
  const canShow = finished || questions.every((question) => answers[question.id] !== undefined);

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
        component="div"
        lang="ja"
        sx={{
          fontWeight: 600,
          lineHeight: 1.9,
          mb: 3
        }}
      >
        <Ruby text={drill.instruction} />
      </Typography>
      <Stack spacing={4}>
        <DrillQuestion question={drill.example} label="れい" example showResults={showResults} />
        {questions.map((question, index) => (
          <DrillQuestion
            key={question.id}
            question={question}
            label={`${index + 1}ばん`}
            picked={answers[question.id]}
            showResults={showResults}
            onPick={(choice) =>
              setAnswers((previous) => ({
                ...previous,
                [question.id]: choice
              }))
            }
          />
        ))}
      </Stack>
      <Stack
        spacing={1.5}
        sx={{
          mt: 4,
          alignItems: 'center'
        }}
      >
        {showResults && (
          <>
            <Typography role="status" sx={{ fontWeight: 600 }}>
              {t('listening.score', {
                correct,
                total: questions.length
              })}
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setAnswers({});
                onShowResults(false);
              }}
            >
              {t('listening.retake')}
            </Button>
          </>
        )}
        {!showResults && (
          <>
            <Button variant="contained" disabled={!canShow} onClick={() => onShowResults(true)}>
              {t('listening.showResults')}
            </Button>
            {!canShow && <HintText>{t('listening.showResultsHint')}</HintText>}
          </>
        )}
      </Stack>
    </Paper>
  );
});
