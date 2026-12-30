import { useEffect, useRef } from 'react';

/** The question on screen (its index), or the result screen. */
type QuizStep = number | 'result';

/**
 * Keeps a keyboard learner inside the quiz. The answered choice leaves the page with its question,
 * and the focus with it: go on from the first choice of the next question, then to the result.
 *
 * Put `ref` on the box of the choices, and on the box of the result (`tabIndex={-1}`) once it takes
 * their place. Call `followFocus` when an action is about to replace the step (a right answer, a
 * retry). It does nothing for a mouse or a finger, so the page neither scrolls nor shows a ring.
 */
export function useQuizFocus(step: QuizStep) {
  const ref = useRef<HTMLDivElement>(null);
  const byKeyboard = useRef(false);

  useEffect(() => {
    if (!byKeyboard.current) {
      return;
    }

    byKeyboard.current = false;

    if (step === 'result') {
      ref.current?.focus({ preventScroll: true });
      return;
    }

    ref.current?.querySelector<HTMLElement>('[role="button"]')?.focus();
  }, [step]);

  const followFocus = () => {
    byKeyboard.current = Boolean(document.activeElement?.matches(':focus-visible'));
  };

  return {
    ref,
    followFocus
  };
}
