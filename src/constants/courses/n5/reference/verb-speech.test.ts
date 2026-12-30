import { describe, expect, it } from 'vitest';
import { getN5Reference } from '@/constants/courses/n5/reference/index.ts';
import { verbSpeech } from '@/constants/courses/n5/reference/verb-speech.ts';

const verb = (surface: string, reading: string) => ({
  surface,
  reading
});

describe('verbSpeech', () => {
  it('gives each form the kanji of its verb', () => {
    expect(verbSpeech(verb('切ります', 'きり'))).toBe('{切ります|きります}');
    expect(verbSpeech(verb('切ります', 'きり'), 'きって')).toBe('{切って|きって}');
    expect(verbSpeech(verb('切ります', 'きり'), 'きる')).toBe('{切る|きる}');
  });

  it('keeps kana for a verb with no kanji and for a form that changes its stem', () => {
    expect(verbSpeech(verb('来ます', 'き'), 'きて')).toBe('{来て|きて}');
    expect(verbSpeech(verb('来ます', 'き'), 'くる')).toBe('くる');
    expect(verbSpeech(verb('します', 'し'), 'して')).toBe('して');
  });

  // The た form takes its kanji from the row of the same number in the ます table.
  it('has both tables of a group in the same order', () => {
    for (const { masu, nai } of Object.values(getN5Reference('vi').verbs)) {
      expect(nai.map(({ ta }) => ta)).toEqual(
        masu.map(({ te }) => te.replace(/て$/, 'た').replace(/で$/, 'だ'))
      );
    }
  });
});
