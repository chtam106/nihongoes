import { describe, expect, it } from 'vitest';
import {
  formatGrammarPatternDisplay,
  isGrammarTitleRedundant,
  localizeGrammarPattern
} from '@/utils/grammar-pattern.ts';

describe('formatGrammarPatternDisplay', () => {
  it('drops spaces between attached grammar in pattern display', () => {
    expect(formatGrammarPatternDisplay('N は ばしょ に あります / います')).toBe(
      'N はばしょにあります/います'
    );
    expect(formatGrammarPatternDisplay('ばしょ に N が あります / います')).toBe(
      'ばしょに N があります/います'
    );
    expect(formatGrammarPatternDisplay('N は N です')).toBe('N は N です');
  });

  it('keeps the 、 of a pattern', () => {
    expect(formatGrammarPatternDisplay('はい、そうです / いいえ、違います')).toBe(
      'はい、そうです/いいえ、違います'
    );
    expect(formatGrammarPatternDisplay('A が、 B')).toBe('A が、B');
  });
});

describe('isGrammarTitleRedundant', () => {
  it('returns true when the title repeats the pattern', () => {
    expect(isGrammarTitleRedundant('どこ / どちら', 'どこ / どちら')).toBe(true);
    expect(
      isGrammarTitleRedundant(
        'ここ / そこ / あそこ / こちら / そちら / あちら',
        'ここ / そこ / あそこ / こちら / そちら / あちら'
      )
    ).toBe(true);
  });

  it('returns false when the title adds context beyond the pattern', () => {
    expect(isGrammarTitleRedundant('N1 は N2 です', 'A is B (statement)')).toBe(false);
    expect(isGrammarTitleRedundant('どこ の N ですか', 'Where it is from (どこの)')).toBe(false);
    expect(isGrammarTitleRedundant('N も', 'も (also, too)')).toBe(false);
  });
});

describe('localizeGrammarPattern', () => {
  it('shows Vietnamese terms for the English ones in the data', () => {
    expect(localizeGrammarPattern('Plain form ＋ と思います')).toBe('Thể thường ＋と思います');
    expect(localizeGrammarPattern('Particle omission')).toBe('Lược trợ từ');
    expect(localizeGrammarPattern('V (dictionary form)')).toBe('V (thể nguyên dạng)');
    expect(localizeGrammarPattern('V-stem + たい')).toBe('V-gốc ます たい');
  });
});
