'use client';

import { Fragment, memo, useState } from 'react';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { HintText } from '@/components/hint-text';
import { MockChoice, MockChoiceGroup } from '@/components/mock-choice';
import { MockPictureChoice, PICTURE_CHOICES_SX } from '@/components/mock-picture';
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

/** The words under a picture: shown without their spaces, a narrow card still breaks at one. */
function PictureWords({ text }: RubyProps) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      <Ruby text={word} />
    </Fragment>
  ));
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
      <MockChoiceGroup
        label={label}
        onSelect={example || showResults ? undefined : onPick}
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
          ...(pictures && PICTURE_CHOICES_SX)
        }}
      >
        {question.choices.map((choice, index) => {
          const words = showWords ? <Ruby text={choice} /> : undefined;
          const content = pictures ? (
            <MockPictureChoice picture={pictures[index]} choice={choice}>
              {showResults && <PictureWords text={choice} />}
            </MockPictureChoice>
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
                tabStop={index === (picked ?? 0)}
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
      </MockChoiceGroup>
    </Box>
  );
}

type ListeningDrillQuestionsProps = {
  drill: ListeningDrill;
  questions: ListeningQuestion[];
  /** The recording has played to its end. */
  finished: boolean;
  showResults: boolean;
  onShowResults: () => void;
  /** Takes the exercise again from the start (the answers are cleared here). */
  onRetake: () => void;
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
  onShowResults,
  onRetake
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
                onRetake();
              }}
            >
              {t('listening.retake')}
            </Button>
          </>
        )}
        {!showResults && (
          <>
            <Button variant="contained" disabled={!canShow} onClick={onShowResults}>
              {t('listening.showResults')}
            </Button>
            {!canShow && <HintText>{t('listening.showResultsHint')}</HintText>}
          </>
        )}
      </Stack>
    </Paper>
  );
});
