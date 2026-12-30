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
    expect(localizeGrammarPattern('Plain form ＋ と思います')).toBe('Thể thường ＋ と思います');
    expect(localizeGrammarPattern('Particle omission')).toBe('Lược trợ từ');
    expect(localizeGrammarPattern('V (dictionary form)')).toBe('V (thể nguyên dạng)');
    expect(localizeGrammarPattern('V-stem + たい')).toBe('V-gốc ます たい');
  });

  it('names a term the same way in every pattern', () => {
    expect(localizeGrammarPattern('疑問詞 ＋ V-ば いいですか', 'en')).toBe(
      'Question word ＋ V-ばいいですか'
    );
    expect(localizeGrammarPattern('疑問詞 ＋ V-ば いいですか', 'vi')).toBe(
      'Từ để hỏi ＋ V-ばいいですか'
    );
    expect(localizeGrammarPattern('V-dict ＋ ように なります', 'en')).toBe(
      'V-dictionary ＋ ようになります'
    );
    expect(localizeGrammarPattern('V-dictionary ＋ のは Adj です', 'en')).toContain(
      'V-dictionary ＋ のは'
    );
    expect(localizeGrammarPattern('i-adj さ / na-adj さ', 'en')).toBe('い-adj さ/な-adj さ');
    expect(localizeGrammarPattern('お V-ます-stem になります', 'en')).toBe('お V-stem になります');
    expect(localizeGrammarPattern('plain し、plain し、～', 'en')).toBe(
      'Plain form し、Plain form し、～'
    );
    expect(localizeGrammarPattern('Relative clause (plain form ＋ N)', 'en')).toBe(
      'Relative clause (plain form ＋ N)'
    );
  });

  it('spaces the ＋ alike on both sides', () => {
    expect(localizeGrammarPattern('まだ ＋ affirmative', 'en')).toBe('まだ ＋ affirmative');
    expect(localizeGrammarPattern('Particle ＋ も', 'en')).toBe('Particle ＋ も');
    expect(localizeGrammarPattern('この / その / あの ＋ N (position)', 'en')).toBe(
      'この/その/あの ＋ N (position)'
    );
  });
});
