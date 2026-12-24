import { describe, expect, it } from 'vitest';
import { isSentenceCorrect } from './sentence-answer.ts';

const jp = '私は学生です。';
const ruby = [
  { base: '私', reading: 'わたし' },
  { base: '学', reading: 'がく' },
  { base: '生', reading: 'せい' }
];

describe('isSentenceCorrect', () => {
  it('accepts the answer as written', () => {
    expect(isSentenceCorrect('私は学生です。', jp, ruby)).toBe(true);
  });

  it('accepts kana, a kanji/kana mix, and no punctuation or spaces', () => {
    expect(isSentenceCorrect('わたしはがくせいです', jp, ruby)).toBe(true);
    expect(isSentenceCorrect('私は がくせい です', jp, ruby)).toBe(true);
    expect(isSentenceCorrect('私は学せいです！', jp, ruby)).toBe(true);
  });

  it('treats katakana and hiragana alike', () => {
    expect(isSentenceCorrect('アレックスさんです', 'アレックスさんです。')).toBe(true);
    expect(isSentenceCorrect('あれっくすさんです', 'アレックスさんです。')).toBe(true);
  });

  it('accepts digits with the unit in kana when one segment holds both', () => {
    const age = [{ base: '28歳', reading: 'にじゅうはっさい' }];

    for (const input of ['28歳です', '28さいです', '２８さいです', 'にじゅうはっさいです']) {
      expect(isSentenceCorrect(input, '28歳です。', age)).toBe(true);
    }

    expect(isSentenceCorrect('28いです', '28歳です。', age)).toBe(false);
    expect(isSentenceCorrect('9じです', '9時です。', [{ base: '9時', reading: 'くじ' }])).toBe(
      true
    );
    expect(isSentenceCorrect('8じです', '9時です。', [{ base: '9時', reading: 'くじ' }])).toBe(
      false
    );
  });

  it('rejects a different sentence or an empty one', () => {
    expect(isSentenceCorrect('私は先生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('私が学生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('   ', jp, ruby)).toBe(false);
  });
});
