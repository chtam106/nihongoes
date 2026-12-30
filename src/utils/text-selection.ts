/**
 * True when a drag highlighted text inside `within`, so the click that ends it should not count as
 * an answer. Text highlighted anywhere else does not block the click: a selection left from the
 * last question can spread over the new choices when they replace the old ones.
 */
export function hasTextSelection(within: Element): boolean {
  const selection = window.getSelection();

  return Boolean(
    selection?.toString().trim() &&
    within.contains(selection.anchorNode) &&
    within.contains(selection.focusNode)
  );
}

type AnswerClick = { detail: number; currentTarget: Element };

/**
 * True when a click only ends a drag that highlighted the answer's text, so it must not submit the
 * answer. Enter and Space (`detail` 0) never end a drag: they answer, whatever is highlighted.
 */
export function endsTextSelection({ detail, currentTarget }: AnswerClick): boolean {
  return detail > 0 && hasTextSelection(currentTarget);
}
