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
    expect(
      isSentenceCorrect('3がいです', '3階です。', [{ base: '3階', reading: 'さんがい' }])
    ).toBe(true);
    expect(isSentenceCorrect('8じです', '9時です。', [{ base: '9時', reading: 'くじ' }])).toBe(
      false
    );
  });

  it('accepts 私は written or left out in a sentence about the speaker', () => {
    expect(isSentenceCorrect('学生です。', jp, ruby)).toBe(true);
    expect(isSentenceCorrect('がくせいです', jp, ruby)).toBe(true);

    const sleep = '10時に寝ます。';

    for (const prompt of ['Tôi ngủ lúc 10 giờ.', 'Tối nay tôi ngủ lúc 10 giờ.']) {
      expect(isSentenceCorrect('私は10時に寝ます', sleep, [], prompt)).toBe(true);
      expect(isSentenceCorrect('わたしは 10時に寝ます', sleep, [], prompt)).toBe(true);
    }
  });

  it.each([
    ['学校で昼ごはんを食べます。', 'Tôi ăn cơm trưa ở trường.'],
    ['日本語が少しわかります。', 'Tôi hiểu tiếng Nhật một chút.'],
    ['今大阪に住んでいます。', 'Bây giờ tôi sống ở Osaka.'],
    ['日曜日うちでビデオを見ます。', 'Chủ nhật tôi xem video ở nhà.'],
    ['毎朝パンを食べます。', 'Sáng nào tôi cũng ăn bánh mì.']
  ])('accepts 私は before %s', (answer, prompt) => {
    expect(isSentenceCorrect(`私は${answer}`, answer, [], prompt)).toBe(true);
  });

  it.each([
    ['私も学生です。', 'Tôi cũng là học sinh.'],
    ['今晩いっしょに飲みませんか？', 'Tối nay đi uống với tôi không?'],
    ['ただいま。', 'Tôi về rồi. (nói khi về nhà)'],
    ['かばんを持ちましょうか？', 'Tôi mang túi giúp anh/chị nhé?'],
    ['弟が一人だけいます。', 'Tôi chỉ có một em trai. (không dùng 私は)'],
    ['今日はいい天気だと思います。', 'Tôi nghĩ hôm nay trời đẹp.'],
    ['救急車の音がします。', 'Tôi nghe thấy tiếng xe cấp cứu.']
  ])('rejects 私は before %s', (answer, prompt) => {
    expect(isSentenceCorrect(`私は${answer}`, answer, [], prompt)).toBe(false);
  });

  it('rejects 私は where the speaker is not the topic', () => {
    expect(isSentenceCorrect('私は3時です', '3時です。', [], 'Bây giờ là 3 giờ.')).toBe(false);
    expect(
      isSentenceCorrect('私はこれは本です', 'これは本です。', [], 'Tôi nghĩ đây là sách.')
    ).toBe(false);
    expect(isSentenceCorrect('私は休みます', '休みます。', [], 'Hôm nay mẹ tôi nghỉ.')).toBe(false);
  });

  it('rejects a different sentence or an empty one', () => {
    expect(isSentenceCorrect('私は先生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('私が学生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('   ', jp, ruby)).toBe(false);
  });
});
