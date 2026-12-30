'use client';

import { useState } from 'react';
import { Box, Link, Paper, Stack, Typography } from '@mui/material';
import { ChoiceButton } from '@/features/course/choice-button';
import { HintText } from '@/components/hint-text';
import type { MockMondai, MockQuestion } from '@/types/mock-test.ts';
import type { MockAnswers } from '@/constants/mock-tests/score.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { translationToggleSx } from '@/theme/translation-toggle.ts';
import { ListeningPlayer } from './listening-player.tsx';
import { MockChoice, MockChoiceGroup } from '@/components/mock-choice';
import { MockPictureChoice, MockSceneView, PICTURE_CHOICES_SX } from '@/components/mock-picture';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { mockQuestionAnchor } from './question-navigator.tsx';
import { MockText } from './mock-text.tsx';

export type MockMode = 'answer' | 'review';

type MockMondaiViewProps = {
  mondai: MockMondai;
  /** Number of the mondai's first question within its paper (the real test numbers them on). */
  startNumber: number;
  mode: MockMode;
  answers: MockAnswers;
  onAnswer?: (questionId: string, choice: number) => void;
};

/** One mondai (問題): its instruction, shared texts and questions. */
export function MockMondaiView({
  mondai,
  startNumber,
  mode,
  answers,
  onAnswer
}: MockMondaiViewProps) {
  // A reading paper instruction starts with its label and a full-width space: the label stands apart (the learner spacing would join it to the text). A listening one has no label, so it is all `label`.
  const [label, ...rest] = mondai.instruction.split('\u3000');
  const body = rest.join('\u3000');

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
        component="h3"
        lang="ja"
        sx={{
          fontWeight: 600,
          lineHeight: 1.6,
          mb: 2.5
        }}
      >
        <Box component="span" sx={{ mr: 1 }}>
          <MockText text={label} />
        </Box>
        <MockText text={body} blanks />
      </Typography>

      {mondai.passages && (
        <Stack spacing={2} sx={{ mb: 3 }}>
          {mondai.passages.map((passage, index) => (
            <Box
              key={index}
              lang="ja"
              sx={[
                subtleSurfaceSx,
                {
                  p: {
                    xs: 2,
                    md: 2.5
                  }
                }
              ]}
            >
              {passage.titleJa && (
                <Typography
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    textAlign: 'center'
                  }}
                >
                  <MockText text={passage.titleJa} />
                </Typography>
              )}
              <Stack spacing={1}>
                {passage.lines.map((line, lineIndex) => (
                  <Typography key={lineIndex} sx={{ lineHeight: 1.9 }}>
                    <MockText text={line} />
                  </Typography>
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      )}

      <Stack spacing={4}>
        {mondai.example && (
          <MockQuestionView
            question={mondai.example}
            mondai={mondai}
            number={0}
            example
            mode={mode}
            picked={undefined}
          />
        )}
        {mondai.questions.map((question, index) => (
          <MockQuestionView
            key={question.id}
            question={question}
            mondai={mondai}
            number={startNumber + index}
            mode={mode}
            picked={answers[question.id]}
            onAnswer={onAnswer}
          />
        ))}
      </Stack>
    </Paper>
  );
}

type MockQuestionViewProps = {
  question: MockQuestion;
  mondai: MockMondai;
  number: number;
  /** The worked example (れい): labelled れい, its answer printed as already marked, not scored. */
  example?: boolean;
  mode: MockMode;
  picked: number | undefined;
  onAnswer?: (questionId: string, choice: number) => void;
};

function MockQuestionView({
  question,
  mondai,
  number,
  example = false,
  mode,
  picked,
  onAnswer
}: MockQuestionViewProps) {
  const listening = Boolean(question.script);
  const printed = question.choices;
  const choices = printed ?? question.spokenChoices ?? [];
  // Spoken-only choices are just numbers while the test runs; the review prints them.
  const showChoiceText = Boolean(printed) || mode === 'review';
  const pictures = question.choicePictures;

  return (
    <Box
      component="section"
      aria-label={example ? 'れい' : String(number)}
      id={example ? undefined : mockQuestionAnchor(question.id)}
      sx={{
        scrollMarginTop: {
          xs: 72,
          md: 88
        }
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          // Beside a picture the number sits at its top, beside text on the first line.
          alignItems: question.situationPicture ? 'flex-start' : 'baseline',
          mb: 1.5
        }}
      >
        <Box
          component="span"
          sx={{
            flexShrink: 0,
            minWidth: 32,
            px: 0.75,
            border: 1,
            borderColor: 'text.primary',
            textAlign: 'center',
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums'
          }}
          lang={example ? 'ja' : undefined}
        >
          {example ? 'れい' : number}
        </Box>
        <Stack
          spacing={1.5}
          sx={{
            flex: 1,
            minWidth: 0
          }}
        >
          {/* The booklet draws the scene; its words show only in the review. */}
          {question.situationPicture && (
            <MockSceneView
              scene={question.situationPicture}
              label={rubyPlain(question.situation ?? '')}
            />
          )}
          {question.situation && (!question.situationPicture || mode === 'review') && (
            <Typography
              component="div"
              lang="ja"
              sx={{
                fontSize: '1.125rem',
                lineHeight: 1.9
              }}
            >
              <MockText text={question.situation} />
            </Typography>
          )}
          {/* While the test runs the paper's one tape plays everything; the review replays each. */}
          {listening && mode === 'review' && (
            <ListeningPlayer question={question} mondai={mondai} />
          )}
          {question.prompt && (
            <Typography
              component="div"
              lang="ja"
              sx={{
                fontSize: '1.125rem',
                lineHeight: 1.9
              }}
            >
              <MockText text={question.prompt} blanks />
            </Typography>
          )}
        </Stack>
      </Box>

      <MockChoiceGroup
        label={example ? 'れい' : String(number)}
        onSelect={
          mode === 'answer' && !example ? (index) => onAnswer?.(question.id, index) : undefined
        }
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: pictures
            ? {
                xs: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(4, minmax(0, 1fr))'
              }
            : showChoiceText
              ? {
                  xs: 'minmax(0, 1fr)',
                  sm: 'repeat(2, minmax(0, 1fr))'
                }
              : 'repeat(3, minmax(0, 1fr))',
          ...(pictures && PICTURE_CHOICES_SX)
        }}
      >
        {choices.map((choice, index) => {
          const picture = pictures?.[index];
          const words = showChoiceText ? <MockText text={choice} /> : undefined;
          // A picture choice shows only its picture while the test runs, its words under it in the review.
          const text = picture ? (
            <MockPictureChoice picture={picture} choice={choice}>
              {mode === 'review' && words}
            </MockPictureChoice>
          ) : (
            words
          );

          if (example) {
            return (
              <MockChoice
                key={index}
                number={index + 1}
                selected={index === question.answer}
                readOnly
              >
                {text}
              </MockChoice>
            );
          }

          if (mode === 'answer') {
            return (
              <MockChoice
                key={index}
                number={index + 1}
                selected={picked === index}
                tabStop={index === (picked ?? 0)}
                onSelect={() => onAnswer?.(question.id, index)}
              >
                {text}
              </MockChoice>
            );
          }

          const state =
            index === question.answer ? 'correct' : index === picked ? 'wrong' : 'default';

          return (
            <ChoiceButton key={index} state={state} dimmed onClick={() => {}} lang="ja">
              {index + 1}. {text}
            </ChoiceButton>
          );
        })}
      </MockChoiceGroup>

      {mode === 'review' && !example && (
        <MockReviewNotes question={question} mondai={mondai} picked={picked} />
      )}
    </Box>
  );
}

type MockReviewNotesProps = {
  question: MockQuestion;
  mondai: MockMondai;
  picked: number | undefined;
};

/** Under a question in the review: a note when it was skipped, the explanation, the script. */
function MockReviewNotes({ question, mondai, picked }: MockReviewNotesProps) {
  const { t } = useTranslation();
  const [showScript, setShowScript] = useState(false);
  const speakerLabel = (speakerId: string | undefined) => {
    const speaker = mondai.speakers?.find((candidate) => candidate.id === speakerId);

    if (!speaker) {
      return t('mockTest.narrator');
    }

    return speaker.gender === 'female' ? t('mockTest.speakerFemale') : t('mockTest.speakerMale');
  };

  return (
    <Stack spacing={1} sx={{ mt: 1.5 }}>
      {picked === undefined && <HintText>{t('mockTest.notAnswered')}</HintText>}
      <Typography variant="body2" color="text.secondary">
        {question.explanation}
      </Typography>
      {question.script && (
        <Box>
          <Link
            component="button"
            type="button"
            variant="body2"
            underline="none"
            onClick={() => setShowScript((previous) => !previous)}
            sx={translationToggleSx}
          >
            {showScript ? t('mockTest.hideScript') : t('mockTest.showScript')}
          </Link>
          {showScript && (
            <Stack
              spacing={0.75}
              sx={[
                subtleSurfaceSx,
                {
                  p: 2,
                  mt: 1
                }
              ]}
            >
              {[
                ...question.script,
                ...(question.scriptQuestion ? [{ ja: question.scriptQuestion }] : [])
              ].map((line, index) => (
                <Typography
                  key={index}
                  variant="body1"
                  sx={{
                    display: 'flex',
                    gap: 1
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      flexShrink: 0,
                      fontWeight: 600,
                      minWidth: 80
                    }}
                  >
                    {speakerLabel('speakerId' in line ? line.speakerId : undefined)}
                  </Box>
                  <Box component="span" lang="ja">
                    <MockText text={line.ja} />
                  </Box>
                </Typography>
              ))}
            </Stack>
          )}
        </Box>
      )}
    </Stack>
  );
}
