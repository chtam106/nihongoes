'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Box, Button } from '@mui/material';
import { pink } from '@mui/material/colors';
import { alpha } from '@mui/material/styles';
import { QUIZ_CORRECT_COLOR } from '@/constants/quiz.ts';
import { quizChoiceSx } from '@/theme/quiz-choice.ts';
import { hasTextSelection } from '@/utils/text-selection.ts';

type ChoiceState = 'default' | 'correct' | 'wrong';

type ChoiceButtonProps = {
  children: ReactNode;
  state: ChoiceState;
  dimmed: boolean;
  onClick: () => void;
  lang?: string;
  /** Centers a short answer (one kanji or word) instead of the usual left alignment. */
  centered?: boolean;
};

/**
 * A quiz answer button. It always uses the `outlined` variant so the border width stays
 * constant across states (correct/wrong only fill the background) - this avoids the layout
 * shift caused by switching between outlined and contained variants.
 * Rendered as a div: a native button does not let a text selection start inside it.
 */
export function ChoiceButton({
  children,
  state,
  dimmed,
  onClick,
  lang,
  centered = false
}: ChoiceButtonProps) {
  const filled = state === 'correct' || state === 'wrong';
  const buttonRef = useRef<HTMLDivElement>(null);
  const wasDimmed = useRef(dimmed);

  useEffect(() => {
    if (wasDimmed.current && !dimmed && buttonRef.current === document.activeElement) {
      buttonRef.current.blur();
    }

    wasDimmed.current = dimmed;
  }, [dimmed]);

  // A double click highlights the answer: without this the highlight moves on to the next question,
  // or over the whole result screen, when this button goes away.
  useLayoutEffect(() => {
    const button = buttonRef.current;

    return () => {
      const selection = window.getSelection();

      if (button && selection?.rangeCount && selection.containsNode(button, true)) {
        selection.removeAllRanges();
      }
    };
  }, []);

  return (
    <Button
      component="div"
      ref={buttonRef}
      role="button"
      tabIndex={dimmed ? -1 : 0}
      onPointerUp={(event) => {
        if (event.pointerType === 'touch') {
          event.currentTarget.blur();
        }
      }}
      onClick={(event) => {
        // A drag that highlights the answer text should not also submit it.
        if (hasTextSelection(event.currentTarget)) {
          event.preventDefault();
          return;
        }

        if (!dimmed) {
          onClick();

          // Touch browsers may leave a custom, tabindex-enabled div focused after a tap.
          // Keep keyboard focus intact, but clear focus after pointer or touch activation.
          if (event.detail > 0) {
            event.currentTarget.blur();
          }
        }
      }}
      aria-disabled={dimmed || undefined}
      variant="outlined"
      color="primary"
      fullWidth
      size="large"
      sx={() => {
        const feedbackMain = state === 'correct' ? QUIZ_CORRECT_COLOR : pink[400];
        const feedbackText = state === 'correct' ? '#067a28' : pink[700];

        return {
          // Left-aligned unless `centered` (per the user's choice); one min height so a choice with
          // furigana is not taller than its plain neighbours.
          justifyContent: centered ? 'center' : 'flex-start',
          textAlign: centered ? 'center' : 'left',
          px: centered ? 1 : 2,
          minHeight: 56,
          // MUI Button sets user-select: none, which blocks highlighting the answer.
          userSelect: 'text',
          // MUI Button defaults to overflow:hidden (ripple); that clips furigana.
          overflow: 'visible',
          py: 1,
          textTransform: 'none',
          fontSize: '1rem',
          borderWidth: 1,
          ...(!filled && quizChoiceSx),
          ...(dimmed &&
            !filled && {
              opacity: 0.6,
              cursor: 'default'
            }),
          ...(filled && {
            transition: 'none',
            bgcolor: alpha(feedbackMain, 0.14),
            borderColor: alpha(feedbackMain, 0.45),
            color: feedbackText,
            '&:hover': {
              bgcolor: alpha(feedbackMain, 0.2),
              borderColor: alpha(feedbackMain, 0.62)
            },
            ...(dimmed && {
              opacity: 1,
              cursor: 'default',
              color: feedbackText,
              borderColor: alpha(feedbackMain, 0.45),
              bgcolor: alpha(feedbackMain, 0.14),
              '&:hover': {
                bgcolor: alpha(feedbackMain, 0.14),
                borderColor: alpha(feedbackMain, 0.45)
              }
            })
          })
        };
      }}
    >
      <Box
        component="span"
        lang={lang}
        sx={{
          overflow: 'visible',
          userSelect: 'text'
        }}
      >
        {children}
      </Box>
    </Button>
  );
}
