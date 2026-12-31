import type { Lesson, LessonSentenceWriting, VocabItem } from '@/types/course.ts';
import { withoutBracketNotes } from '@/utils/japanese-display.ts';
import { rubyPlain, rubyReading, vocabKana } from '@/utils/ruby-text.ts';

/** Every grammar pattern has exactly this many sentences (per the user's choice). */
const ITEMS_PER_GRAMMAR = 2;

const PUNCTUATION = /[。、\s\u3000]/g;

/**
 * The parts of a phrase a sentence must hold, in order: without its `[ ]` notes, cut at the slot
 * `〜` (`もう〜ですね。`), and a verb only up to its ます, which the sentence may conjugate (`すきました`).
 */
function phraseParts(item: VocabItem): string[] {
  return withoutBracketNotes(vocabKana(item))
    .replace(/ます。?$/, '')
    .split(/[〜～]/)
    .map((part) => part.replace(PUNCTUATION, ''))
    .filter(Boolean);
}

/** A useful phrase counts as covered when its kana appears in some phrase prompt answer. */
function isPhraseCovered(item: VocabItem, answers: string[]): boolean {
  const parts = phraseParts(item);

  return (
    parts.length > 0 &&
    answers.some((answer) => {
      let from = 0;

      return parts.every((part) => {
        const at = answer.indexOf(part, from);

        from = at + part.length;

        return at >= 0;
      });
    })
  );
}

export type SentenceWritingCoverageIssue = {
  kind: 'missing-group' | 'extra-group' | 'wrong-item-count' | 'uncovered-phrase';
  detail: string;
};

export function auditSentenceWriting(
  lesson: Lesson,
  writing: LessonSentenceWriting | undefined
): SentenceWritingCoverageIssue[] {
  const issues: SentenceWritingCoverageIssue[] = [];
  const grammar = writing?.grammar ?? [];
  const phrases = writing?.phrases ?? [];
  // Patterns match on their plain text: a group may carry more or less ruby than its point.
  const groupsByPattern = new Map(grammar.map((group) => [rubyPlain(group.pattern), group]));

  for (const point of lesson.grammar) {
    const pattern = rubyPlain(point.pattern);
    const group = groupsByPattern.get(pattern);

    // A reference point is only to look up or to recognize, so it has nothing to write.
    if (point.reference) {
      if (group) {
        issues.push({
          kind: 'extra-group',
          detail: `${pattern} (reference)`
        });
      }
      continue;
    }

    if (!group) {
      issues.push({
        kind: 'missing-group',
        detail: pattern
      });
      continue;
    }

    if (group.items.length !== ITEMS_PER_GRAMMAR) {
      issues.push({
        kind: 'wrong-item-count',
        detail: `${pattern} (${group.items.length})`
      });
    }
  }

  for (const group of grammar) {
    const pattern = rubyPlain(group.pattern);
    if (!lesson.grammar.some((point) => rubyPlain(point.pattern) === pattern)) {
      issues.push({
        kind: 'extra-group',
        detail: pattern
      });
    }
  }

  const answers = phrases.map(({ ja }) => rubyReading(ja).replace(PUNCTUATION, ''));

  for (const item of lesson.phrases ?? []) {
    if (!isPhraseCovered(item, answers)) {
      issues.push({
        kind: 'uncovered-phrase',
        detail: vocabKana(item)
      });
    }
  }

  return issues;
}
