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

  it.each([
    ['りんごを1つください', 'りんごを一つください。', [{ base: '一', reading: 'ひと' }]],
    ['りんごを一つください', 'りんごを1つください。', [{ base: '1', reading: 'ひと' }]],
    [
      '弟が1人だけいます',
      '弟が一人だけいます。',
      [
        { base: '一', reading: 'ひと' },
        { base: '人', reading: 'り' }
      ]
    ],
    ['弟が一人います', '弟が1人います。', [{ base: '1人', reading: 'ひとり' }]],
    ['三人です', '3人です。', []],
    ['二台あります', '2台あります。', [{ base: '2', reading: 'に' }]],
    ['千二百円です', '1,200円です。', [{ base: '1,200', reading: 'せんにひゃく' }]],
    ['三十分です', '30分です。', [{ base: '30分', reading: 'さんじゅっぷん' }]]
  ])('accepts a number in digits or in kanji: %s', (input, answer, segments) => {
    expect(isSentenceCorrect(input, answer, segments)).toBe(true);
  });

  it.each(['1か月', '1ヶ月', '1ヵ月', '1カ月', '一ヶ月', 'いっかげつ'])(
    'accepts %s for 1か月',
    (input) => {
      const month = [
        { base: '1', reading: 'いっ' },
        { base: '月', reading: 'げつ' }
      ];

      expect(isSentenceCorrect(`${input}です`, '1か月です。', month)).toBe(true);
    }
  );

  it('accepts 1年1組 and 2次会, but not 10分 for 十分', () => {
    const group = [
      { base: '一', reading: 'いち' },
      { base: '年', reading: 'ねん' },
      { base: '一', reading: 'いち' },
      { base: '組', reading: 'くみ' }
    ];
    const party = [
      { base: '二', reading: 'に' },
      { base: '次', reading: 'じ' },
      { base: '会', reading: 'かい' }
    ];
    const enough = [
      { base: '十', reading: 'じゅう' },
      { base: '分', reading: 'ぶん' }
    ];

    expect(isSentenceCorrect('1年1組です', '一年一組です。', group)).toBe(true);
    expect(isSentenceCorrect('2次会です', '二次会です。', party)).toBe(true);
    expect(isSentenceCorrect('十分です', '十分です。', enough)).toBe(true);
    expect(isSentenceCorrect('10分です', '十分です。', enough)).toBe(false);
  });

  it('accepts 一番 for いちばん, and で for の中で beside it', () => {
    const answer = '1年の中でいつがいちばん暑いですか？';
    const segments = [
      { base: '1', reading: 'いち' },
      { base: '年', reading: 'ねん' },
      { base: '中', reading: 'なか' },
      { base: '暑', reading: 'あつ' }
    ];

    for (const input of [
      '1年の中でいつが一番暑いですか',
      '一年でいつがいちばんあついですか',
      '1年のなかでいつが一番暑いですか'
    ]) {
      expect(isSentenceCorrect(input, answer, segments)).toBe(true);
    }

    expect(isSentenceCorrect('1年にいつが一番暑いですか', answer, segments)).toBe(false);
    expect(
      isSentenceCorrect('箱であります', '箱の中であります。', [{ base: '中', reading: 'なか' }])
    ).toBe(false);
  });

  it('accepts 昨日 for きのう and では for じゃ', () => {
    const answer = 'きのうは静かじゃありませんでした。';

    expect(isSentenceCorrect('昨日は静かじゃありませんでした', answer)).toBe(true);
    expect(isSentenceCorrect('昨日は静かではありませんでした', answer)).toBe(true);
    expect(isSentenceCorrect('学生じゃありません', '学生ではありません。')).toBe(true);
    expect(isSentenceCorrect('昨日は静かでした', answer)).toBe(false);
    expect(isSentenceCorrect('学生ではなかった', '学生じゃなかった。')).toBe(true);
    expect(
      isSentenceCorrect(
        '町じゃなかなか見ることができません',
        '町ではなかなか見ることができません。'
      )
    ).toBe(false);
    expect(isSentenceCorrect('日本じゃ何を食べますか', '日本では何を食べますか？')).toBe(false);
  });

  it('accepts 誰 for だれ', () => {
    expect(isSentenceCorrect('あの人は誰ですか', 'あの人はだれですか？')).toBe(true);
    expect(isSentenceCorrect('あの人は何ですか', 'あの人はだれですか？')).toBe(false);
  });

  it('rejects another number, and digits in a word that counts nothing', () => {
    expect(isSentenceCorrect('四人です', '3人です。')).toBe(false);
    expect(
      isSentenceCorrect('2つください', '一つください。', [{ base: '一', reading: 'ひと' }])
    ).toBe(false);
    expect(
      isSentenceCorrect('1生忘れません', '一生忘れません。', [{ base: '一', reading: 'いっ' }])
    ).toBe(false);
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

  it('ignores upper and lower case in Latin words', () => {
    const answer = '「hand」は日本語で何ですか？';
    expect(isSentenceCorrect('「Hand」は日本語で何ですか', answer)).toBe(true);
    expect(isSentenceCorrect('「foot」は日本語で何ですか', answer)).toBe(false);
  });

  it('rejects a different sentence or an empty one', () => {
    expect(isSentenceCorrect('私は先生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('私が学生です', jp, ruby)).toBe(false);
    expect(isSentenceCorrect('   ', jp, ruby)).toBe(false);
  });
});
