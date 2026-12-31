/**
 * Links from a grammar explanation to another grammar point.
 *
 * In the data a link is `[label](n5-9: S1 から、S2)`: the level and lesson number, then the exact
 * `pattern` of the target point. The course loader swaps that target for the page path
 * (`[label](/n5/lesson-9#grammar-2)`), so a component only has to split the text.
 */

/** `[label](target)`. The label holds no `]`; the target may hold one level of parentheses (`V (bỏ ます) に`). */
const GRAMMAR_LINK = /\[([^\]]+)\]\(((?:[^()]|\([^()]*\))+)\)/g;

/** `n5-9: S1 から、S2` → level, lesson number, pattern. */
const LINK_TARGET = /^(n\d)-(\d+):\s*(.+)$/;

export type GrammarTextPart = {
  text: string;
  /** Page path of the linked point, once the target has been resolved. */
  href?: string;
};

export type GrammarLinkTarget = {
  level: string;
  lessonNumber: number;
  pattern: string;
};

/** Every `[label](target)` in a text, with the target as written. */
export function grammarLinksIn(text: string): { label: string; target: string }[] {
  return [...text.matchAll(GRAMMAR_LINK)].map((match) => ({
    label: match[1],
    target: match[2]
  }));
}

/** Reads a target as written in the data, or `undefined` when it is not `n5-9: pattern`. */
export function parseGrammarLinkTarget(target: string): GrammarLinkTarget | undefined {
  const match = LINK_TARGET.exec(target.trim());

  return match
    ? {
        level: match[1],
        lessonNumber: Number(match[2]),
        pattern: match[3].trim()
      }
    : undefined;
}

/** Swaps each link target for what `resolve` returns; a target it cannot resolve stays as is. */
export function resolveGrammarLinks(
  text: string,
  resolve: (target: GrammarLinkTarget) => string | undefined
): string {
  return text.replace(GRAMMAR_LINK, (whole: string, label: string, target: string) => {
    const parsed = parseGrammarLinkTarget(target);
    const href = parsed && resolve(parsed);

    return href ? `[${label}](${href})` : whole;
  });
}

/**
 * Splits a text into plain runs and links. Only a resolved link (a path) gets an `href`; one that
 * did not resolve shows its label as plain text.
 */
export function splitGrammarLinks(text: string): GrammarTextPart[] {
  const parts: GrammarTextPart[] = [];
  let last = 0;

  for (const match of text.matchAll(GRAMMAR_LINK)) {
    const index = match.index ?? 0;

    if (index > last) {
      parts.push({ text: text.slice(last, index) });
    }

    const [, label, target] = match;

    parts.push(
      target.startsWith('/')
        ? {
            text: label,
            href: target
          }
        : { text: label }
    );
    last = index + match[0].length;
  }

  if (last < text.length) {
    parts.push({ text: text.slice(last) });
  }

  return parts;
}
