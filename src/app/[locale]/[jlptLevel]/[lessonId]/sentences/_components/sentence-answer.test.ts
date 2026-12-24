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

  it('accepts 付け and 点け for つけ, but keeps 片付け', () => {
    const answer = 'エアコンをつけましょうか？';

    expect(isSentenceCorrect('エアコンを付けましょうか', answer)).toBe(true);
    expect(isSentenceCorrect('エアコンを点けましょうか', answer)).toBe(true);
    expect(isSentenceCorrect('エアコンを消しましょうか', answer)).toBe(false);
    expect(isSentenceCorrect('気を付けてください', '気をつけてください。')).toBe(true);
    expect(isSentenceCorrect('気を点けてください', '気をつけてください。')).toBe(false);
    expect(isSentenceCorrect('部屋を片付けます', '部屋を片付けます。')).toBe(true);
    expect(isSentenceCorrect('部屋を付けます', '部屋を片付けます。')).toBe(false);
  });

  it('accepts へ, に or まで before どうやって, and どうやって first', () => {
    const answer = '駅へどうやって行きますか？';

    expect(isSentenceCorrect('駅まで どうやって行きますか', answer)).toBe(true);
    expect(isSentenceCorrect('駅にどうやって行きますか', answer)).toBe(true);
    expect(isSentenceCorrect('どうやって駅まで行きますか', answer)).toBe(true);
    expect(isSentenceCorrect('駅でどうやって行きますか', answer)).toBe(false);
    expect(isSentenceCorrect('駅へ行きますどうやってか', answer)).toBe(false);

    const money = 'お金をどうやって下ろしますか？';
    const ruby = [
      { base: '金', reading: 'かね' },
      { base: '下', reading: 'お' }
    ];
    expect(isSentenceCorrect('どうやってお金を下ろしますか', money, ruby)).toBe(true);
    expect(isSentenceCorrect('どうやっておかねをおろしますか', money, ruby)).toBe(true);
    expect(isSentenceCorrect('お金がどうやって下ろしますか', money, ruby)).toBe(false);
    expect(
      isSentenceCorrect('どうやってこのカメラは使いますか', 'このカメラはどうやって使いますか？')
    ).toBe(false);
  });

  it('accepts ジョギングします and お祈りします, but keeps を of other nouns', () => {
    const answer = 'ジョギングをして、お茶を飲みます。';

    expect(isSentenceCorrect('ジョギングして、お茶を飲みます', answer)).toBe(true);
    expect(isSentenceCorrect('ジョギングをして、お茶飲みます', answer)).toBe(false);
    expect(isSentenceCorrect('寝る前にお祈りします', '寝る前に、お祈りをします。')).toBe(true);
    expect(isSentenceCorrect('サッカーします', 'サッカーをします。')).toBe(false);
  });

  it('accepts 掃除します with or without を, unless it has its own object', () => {
    const answer = '休みの日は掃除したり、洗濯したりします。';

    expect(isSentenceCorrect('休みの日は掃除をしたり、洗濯をしたりします', answer)).toBe(true);
    expect(isSentenceCorrect('休みの日は掃除したり、洗濯をしたりします', answer)).toBe(true);
    expect(isSentenceCorrect('毎日練習します', '毎日練習をします。')).toBe(true);
    expect(isSentenceCorrect('部屋を掃除をします', '部屋を掃除します。')).toBe(false);
    expect(isSentenceCorrect('部屋の掃除します', '部屋の掃除をします。')).toBe(false);
  });

  it('accepts ご飯 for ごはん, and 家 for うち only', () => {
    expect(isSentenceCorrect('朝ご飯を食べます', '朝ごはんを食べます。')).toBe(true);
    expect(isSentenceCorrect('家へ帰ります', 'うちへ帰ります。')).toBe(true);
    expect(isSentenceCorrect('家に帰ります', 'うちへ帰ります。')).toBe(true);
    expect(isSentenceCorrect('家族へ帰ります', 'うちへ帰ります。')).toBe(false);

    const house = [{ base: '家', reading: 'いえ' }];
    expect(isSentenceCorrect('いえを買います', '家を買います。', house)).toBe(true);
    expect(isSentenceCorrect('うちを買います', '家を買います。', house)).toBe(false);
  });

  it('accepts 明日 for あした and 喉 for のど', () => {
    expect(isSentenceCorrect('明日出張します', 'あした出張します。')).toBe(true);
    expect(isSentenceCorrect('明日も出張します', 'あした出張します。')).toBe(false);
    expect(isSentenceCorrect('喉が痛いです', 'のどが痛いです。')).toBe(true);
  });

  it.each([
    ['今日会社へ行かない', '今日は会社へ行かない。'],
    ['今週残業しない', '今週は残業しない。'],
    ['今日残業しなくてもいいです', '今日は残業しなくてもいいです。'],
    ['明日は出張しなければなりません', 'あした出張しなければなりません。'],
    ['今晩は宿題をしません', '今晩、宿題をしません。'],
    ['今日何をしますか', '今日は何をしますか？'],
    ['今日会議がありません', '今日は会議がありません。'],
    ['今週とても忙しい', '今週はとても忙しい。'],
    ['今日とても暑いです', '今日はとても暑いです。']
  ])('accepts は or none after the opening day: %s', (input, answer) => {
    expect(isSentenceCorrect(input, answer)).toBe(true);
  });

  it.each([
    ['今日休みです', '今日は休みです。'],
    ['今日寒くない', '今日は寒くない。'],
    ['今週がとても忙しい', '今週はとても忙しい。'],
    ['今日寒くありません', '今日は寒くありません。'],
    ['今日休みじゃありません', '今日は休みじゃありません。'],
    ['今日暇ではありませんでした', '今日は暇ではありませんでした。'],
    ['今日学生じゃない', '今日は学生じゃない。'],
    ['今日は会議は何時までありますか', '今日の会議は何時までありますか？'],
    ['今日が会社へ行かない', '今日は会社へ行かない。'],
    ['肉食べません', '肉は食べません。']
  ])('rejects a wrong or missing particle: %s', (input, answer) => {
    expect(isSentenceCorrect(input, answer)).toBe(false);
  });

  it('accepts ぜひ and なかなか right after the object or place next to them', () => {
    const kyoto = 'ぜひ京都へ行きたいです。';
    expect(isSentenceCorrect('京都へぜひ行きたいです', kyoto)).toBe(true);
    expect(isSentenceCorrect('京都にぜひ行きたいです', kyoto)).toBe(true);
    expect(isSentenceCorrect('京都へ行きたいですぜひ', kyoto)).toBe(false);
    expect(isSentenceCorrect('京都ぜひへ行きたいです', kyoto)).toBe(false);

    const horse = '町ではなかなか馬を見ることができません。';
    expect(isSentenceCorrect('町では馬をなかなか見ることができません', horse)).toBe(true);
    expect(isSentenceCorrect('町では馬を見ることがなかなかできません', horse)).toBe(false);
  });

  it('accepts 趣味は without 私の, but keeps 私の elsewhere', () => {
    const ruby = [
      { base: '私', reading: 'わたし' },
      { base: '趣', reading: 'しゅ' },
      { base: '味', reading: 'み' }
    ];
    expect(isSentenceCorrect('趣味は音楽です', '私の趣味は音楽です。', ruby)).toBe(true);
    expect(isSentenceCorrect('しゅみは音楽です', '私の趣味は音楽です。', ruby)).toBe(true);
    expect(isSentenceCorrect('趣味は音楽です', '父の趣味は音楽です。')).toBe(false);
    expect(isSentenceCorrect('本はこれです', '私の本はこれです。')).toBe(false);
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

  it('accepts に for へ before a verb of going', () => {
    const pool = 'プールへ泳ぎに行きます。';
    const room = [
      { base: '部', reading: 'へ' },
      { base: '屋', reading: 'や' }
    ];

    expect(isSentenceCorrect('プールに泳ぎに行きます', pool)).toBe(true);
    expect(isSentenceCorrect('プールへ泳ぎに行きます', pool)).toBe(true);
    expect(isSentenceCorrect('プールで泳ぎに行きます', pool)).toBe(false);
    expect(isSentenceCorrect('プールへ泳ぎへ行きます', pool)).toBe(false);
    expect(isSentenceCorrect('にやに帰ります', '部屋へ帰ります。', room)).toBe(false);
    expect(isSentenceCorrect('友達に電話します', '友達へ電話します。')).toBe(false);
    expect(isSentenceCorrect('友達に旅行の話をします', '友達へ旅行の話をします。')).toBe(false);
  });

  it('accepts どこか and 何か with or without their particle', () => {
    const what = [{ base: '何', reading: 'なに' }];

    for (const input of ['どこか行きたいです', 'どこかへ行きたいです', 'どこかに行きたいです']) {
      expect(isSentenceCorrect(input, 'どこか行きたいです。')).toBe(true);
      expect(isSentenceCorrect(input, 'どこかへ行きたいです。')).toBe(true);
    }

    expect(isSentenceCorrect('どこかを行きたいです', 'どこか行きたいです。')).toBe(false);
    expect(isSentenceCorrect('何かを食べたいです', '何か食べたいです。', what)).toBe(true);
    expect(isSentenceCorrect('なにかを食べたいです', '何か食べたいです。', what)).toBe(true);
    expect(isSentenceCorrect('何かを食べよう', '何か 食べよう。', what)).toBe(true);
    expect(isSentenceCorrect('どこかへ行こう', 'どこか 行こう。')).toBe(true);
    expect(isSentenceCorrect('何が食べたいです', '何か食べたいです。', what)).toBe(false);
  });

  it('accepts に for へ before 曲がる', () => {
    expect(isSentenceCorrect('信号を右に曲がってください', '信号を右へ曲がってください。')).toBe(
      true
    );
    expect(isSentenceCorrect('友達に曲を送ります', '友達へ曲を送ります。')).toBe(false);
  });

  it('accepts すみません without が before a request', () => {
    const answer = 'すみませんが、塩を取ってください。';

    expect(isSentenceCorrect('すみません、塩を取ってください', answer)).toBe(true);
    expect(isSentenceCorrect('すみませんが、塩を取ってください', answer)).toBe(true);
    expect(isSentenceCorrect('すみませんから、塩を取ってください', answer)).toBe(false);
    expect(isSentenceCorrect('塩を取ってください', answer)).toBe(false);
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

  it('accepts 僕は wherever 私は may stand', () => {
    const prompt = 'Tôi sẽ tra từ này. (nói thân mật)';

    expect(isSentenceCorrect('僕はこの言葉を調べる', 'この言葉を調べる。', [], prompt)).toBe(true);
    expect(isSentenceCorrect('ぼくは学生です', '私は学生です。')).toBe(true);
    expect(isSentenceCorrect('私はサラリーマンだ', '僕はサラリーマンだ。')).toBe(true);
    expect(isSentenceCorrect('僕がこの言葉を調べる', 'この言葉を調べる。', [], prompt)).toBe(false);
    expect(isSentenceCorrect('僕はこれは本です', 'これは本です。', [], 'Đây là sách.')).toBe(false);
  });

  it('accepts 一緒 for いっしょ', () => {
    expect(isSentenceCorrect('一緒に行かない？', 'いっしょに行かない？')).toBe(true);
  });

  it('accepts 私は before an answer that opens with a day', () => {
    const answer = '今日は会社へ行かない。';
    const prompt = 'Hôm nay tôi không đi làm. (thân mật)';

    expect(isSentenceCorrect('私は今日会社へ行かない', answer, [], prompt)).toBe(true);
    expect(isSentenceCorrect('私は今日は会社へ行かない', answer, [], prompt)).toBe(true);
    expect(isSentenceCorrect('私は今日が会社へ行かない', answer, [], prompt)).toBe(false);
    expect(
      isSentenceCorrect('私は今日は会議があります', '今日は会議があります。', [], 'Hôm nay có họp.')
    ).toBe(false);
    expect(isSentenceCorrect('私は今日暇です', '今日は暇です。', [], 'Hôm nay tôi rảnh.')).toBe(
      false
    );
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
