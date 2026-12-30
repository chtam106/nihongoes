import type { RubyText } from '@/utils/ruby-text.ts';

/** One kanji with its reading, or one other character. */
const UNIT = /\{[^{}|]+\|[^{}|]+\}|[\s\S]/gu;

/**
 * A conjugated form cut where it stops matching its base form: `{書|か}かない` against
 * `{書|か}きます` gives `{書|か}` and `かない`. Both parts keep their ruby markup. A kanji read
 * another way (`{来|こ}ない` against `{来|き}ます`) counts as changed.
 */
export function splitChangedEnding(
  form: RubyText,
  base: RubyText
): [same: string, changed: string] {
  const formUnits = form.match(UNIT) ?? [];
  const baseUnits = base.match(UNIT) ?? [];
  let shared = 0;

  while (
    shared < formUnits.length &&
    shared < baseUnits.length &&
    formUnits[shared] === baseUnits[shared]
  ) {
    shared += 1;
  }

  return [formUnits.slice(0, shared).join(''), formUnits.slice(shared).join('')];
}
