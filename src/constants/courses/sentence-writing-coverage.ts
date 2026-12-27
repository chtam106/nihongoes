import type {
  Lesson,
  LessonSentenceWriting,
  SentenceWritingItem,
  VocabItem
} from '@/types/course.ts';
import { rubyPlain, rubyReading, vocabKana } from '@/utils/ruby-text.ts';

/** Every grammar pattern has exactly this many sentences (per the user's choice). */
const ITEMS_PER_GRAMMAR = 2;

function stripNeedle(value: string): string {
  return value.replace(/[〜～。、\s\u3000]/g, '').replace(/\[な\]/g, '');
}

function spelledItems(items: SentenceWritingItem[]): string {
  return items.map((item) => rubyReading(item.ja).replace(/[。、\s\u3000]/g, '')).join('\n');
}

/** A useful phrase counts as covered when its kana appears in some phrase prompt answer. */
export function isPhraseCovered(item: VocabItem, spelled: string): boolean {
  const needle = stripNeedle(vocabKana(item));

  return needle.length > 0 && spelled.includes(needle);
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

  const spelledPhrases = spelledItems(phrases);

  for (const item of lesson.phrases ?? []) {
    if (!isPhraseCovered(item, spelledPhrases)) {
      issues.push({
        kind: 'uncovered-phrase',
        detail: vocabKana(item)
      });
    }
  }

  return issues;
}
