'use client';

import type { ReactNode } from 'react';
import { Box, Button } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { QUIZ_CHOICE_COLOR } from '@/constants/quiz.ts';
import { quizChoiceSx } from '@/theme/quiz-choice.ts';
import { hasTextSelection } from '@/utils/text-selection.ts';

type MockChoiceProps = {
  /** The number printed before the choice (1-4), as on the answer sheet. */
  number: number;
  selected: boolean;
  /** Not chosen by the learner: the example (れい), printed with its answer marked. */
  readOnly?: boolean;
  onSelect?: () => void;
  children?: ReactNode;
};

/**
 * An answer of the mock test while it is being taken: picking it only marks it (dark outline and a
 * grey fill), with no right or wrong colour until the test is handed in. Neutral black like every
 * quiz choice, since pink reads as a wrong answer. A div, so its text can be selected.
 */
export function MockChoice({
  number,
  selected,
  readOnly = false,
  onSelect,
  children
}: MockChoiceProps) {
  return (
    <Button
      component="div"
      role={readOnly ? undefined : 'radio'}
      aria-checked={readOnly ? undefined : selected}
      tabIndex={readOnly ? -1 : 0}
      disableFocusRipple={readOnly}
      variant="outlined"
      fullWidth
      onClick={(event) => {
        // A drag that highlights the answer text should not also pick it.
        if (!readOnly && !hasTextSelection(event.currentTarget)) {
          onSelect?.();
        }
      }}
      onKeyDown={(event) => {
        if (!readOnly && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          onSelect?.();
        }
      }}
      sx={[
        quizChoiceSx,
        {
          justifyContent: children ? 'flex-start' : 'center',
          textAlign: 'left',
          gap: 1.5,
          minHeight: 56,
          px: 2,
          py: 1.25,
          fontSize: '1rem',
          userSelect: 'text',
          overflow: 'visible'
        },
        // Text stays selectable (no pointer-events: none), but nothing reacts to the pointer.
        readOnly &&
          !selected && {
            cursor: 'default',
            '&:hover': { bgcolor: 'transparent' }
          },
        readOnly && { cursor: 'default' },
        selected && {
          borderColor: QUIZ_CHOICE_COLOR,
          bgcolor: alpha(QUIZ_CHOICE_COLOR, 0.08),
          fontWeight: 600,
          '&:hover': {
            borderColor: QUIZ_CHOICE_COLOR,
            bgcolor: alpha(QUIZ_CHOICE_COLOR, 0.08)
          },
          '@media (hover: hover) and (pointer: fine)': {
            '&:hover': {
              borderColor: QUIZ_CHOICE_COLOR,
              bgcolor: alpha(QUIZ_CHOICE_COLOR, 0.1)
            }
          }
        }
      ]}
    >
      <Box
        component="span"
        aria-hidden={children ? true : undefined}
        sx={{
          flexShrink: 0,
          width: 28,
          height: 28,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1,
          border: 1,
          borderColor: selected ? QUIZ_CHOICE_COLOR : alpha(QUIZ_CHOICE_COLOR, 0.3),
          bgcolor: selected ? QUIZ_CHOICE_COLOR : 'transparent',
          color: selected ? 'common.white' : 'inherit',
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums'
        }}
      >
        {number}
      </Box>
      {children && (
        <Box
          component="span"
          lang="ja"
          sx={{
            flex: 1,
            minWidth: 0,
            overflow: 'visible'
          }}
        >
          {children}
        </Box>
      )}
    </Button>
  );
}
