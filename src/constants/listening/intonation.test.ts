import { describe, expect, it } from 'vitest';
import { withRisingQuestions } from './intonation.ts';

describe('withRisingQuestions', () => {
  it('writes a question with ？ so the engine raises its end', () => {
    expect(withRisingQuestions('いくらですか。はい。')).toBe('いくらですか？はい。');
  });

  it('leaves the falling そうですか。 (I see) alone', () => {
    expect(withRisingQuestions('そうですか。じゃあ、いいですか。')).toBe(
      'そうですか。じゃあ、いいですか？'
    );
  });
});
