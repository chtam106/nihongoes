import { describe, expect, it } from 'vitest';
import { isSentenceCorrect } from './sentence-answer.ts';

const jp = '私は学生です。';
const ruby = [
  {
    base: '私',
    reading: 'わたし'
  },
  {
    base: '学',
    reading: 'がく'
  },
  {
    base: '生',
    reading: 'せい'
  }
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
    const age = [
      {
        base: '28歳',
        reading: 'にじゅうはっさい'
      }
    ];

    for (const input of ['28歳です', '28さいです', '２８さいです', 'にじゅうはっさいです']) {
      expect(isSentenceCorrect(input, '28歳です。', age)).toBe(true);
    }

    expect(isSentenceCorrect('28いです', '28歳です。', age)).toBe(false);
    expect(
      isSentenceCorrect('9じです', '9時です。', [
        {
          base: '9時',
          reading: 'くじ'
        }
      ])
    ).toBe(true);
    expect(
      isSentenceCorrect('3がいです', '3階です。', [
        {
          base: '3階',
          reading: 'さんがい'
        }
      ])
    ).toBe(true);
    expect(
      isSentenceCorrect('8じです', '9時です。', [
        {
          base: '9時',
          reading: 'くじ'
        }
      ])
    ).toBe(false);
  });

  it.each([
    [
      'りんごを1つください',
      'りんごを一つください。',
      [
        {
          base: '一',
          reading: 'ひと'
        }
      ]
    ],
    [
      'りんごを一つください',
      'りんごを1つください。',
      [
        {
          base: '1',
          reading: 'ひと'
        }
      ]
    ],
    [
      '弟が1人だけいます',
      '弟が一人だけいます。',
      [
        {
          base: '一',
          reading: 'ひと'
        },
        {
          base: '人',
          reading: 'り'
        }
      ]
    ],
    [
      '弟が一人います',
      '弟が1人います。',
      [
        {
          base: '1人',
          reading: 'ひとり'
        }
      ]
    ],
    ['三人です', '3人です。', []],
    [
      '二台あります',
      '2台あります。',
      [
        {
          base: '2',
          reading: 'に'
        }
      ]
    ],
    [
      '千二百円です',
      '1,200円です。',
      [
        {
          base: '1,200',
          reading: 'せんにひゃく'
        }
      ]
    ],
    [
      '三十分です',
      '30分です。',
      [
        {
          base: '30分',
          reading: 'さんじゅっぷん'
        }
      ]
    ]
  ])('accepts a number in digits or in kanji: %s', (input, answer, segments) => {
    expect(isSentenceCorrect(input, answer, segments)).toBe(true);
  });

  it.each(['1か月', '1ヶ月', '1ヵ月', '1カ月', '一ヶ月', 'いっかげつ'])(
    'accepts %s for 1か月',
    (input) => {
      const month = [
        {
          base: '1',
          reading: 'いっ'
        },
        {
          base: '月',
          reading: 'げつ'
        }
      ];

      expect(isSentenceCorrect(`${input}です`, '1か月です。', month)).toBe(true);
    }
  );

  it('accepts 1年1組 and 2次会, but not 10分 for 十分', () => {
    const group = [
      {
        base: '一',
        reading: 'いち'
      },
      {
        base: '年',
        reading: 'ねん'
      },
      {
        base: '一',
        reading: 'いち'
      },
      {
        base: '組',
        reading: 'くみ'
      }
    ];
    const party = [
      {
        base: '二',
        reading: 'に'
      },
      {
        base: '次',
        reading: 'じ'
      },
      {
        base: '会',
        reading: 'かい'
      }
    ];
    const enough = [
      {
        base: '十',
        reading: 'じゅう'
      },
      {
        base: '分',
        reading: 'ぶん'
      }
    ];

    expect(isSentenceCorrect('1年1組です', '一年一組です。', group)).toBe(true);
    expect(isSentenceCorrect('2次会です', '二次会です。', party)).toBe(true);
    expect(isSentenceCorrect('十分です', '十分です。', enough)).toBe(true);
    expect(isSentenceCorrect('10分です', '十分です。', enough)).toBe(false);
  });

  it('accepts 一番 for いちばん, and で for の中で beside it', () => {
    const answer = '1年の中でいつがいちばん暑いですか？';
    const segments = [
      {
        base: '1',
        reading: 'いち'
      },
      {
        base: '年',
        reading: 'ねん'
      },
      {
        base: '中',
        reading: 'なか'
      },
      {
        base: '暑',
        reading: 'あつ'
      }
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
      isSentenceCorrect('箱であります', '箱の中であります。', [
        {
          base: '中',
          reading: 'なか'
        }
      ])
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
      {
        base: '金',
        reading: 'かね'
      },
      {
        base: '下',
        reading: 'お'
      }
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

    const house = [
      {
        base: '家',
        reading: 'いえ'
      }
    ];
    expect(isSentenceCorrect('いえを買います', '家を買います。', house)).toBe(true);
    expect(isSentenceCorrect('うちを買います', '家を買います。', house)).toBe(false);
  });

  it('accepts 明日 for あした and 喉 for のど', () => {
    expect(isSentenceCorrect('明日出張します', 'あした出張します。')).toBe(true);
    expect(isSentenceCorrect('明日も出張します', 'あした出張します。')).toBe(false);
    expect(isSentenceCorrect('喉が痛いです', 'のどが痛いです。')).toBe(true);
  });

  it.each([
    ['昼ごはんをいっしょに食べませんか', 'いっしょに昼ごはんを食べませんか？', ''],
    ['京都へいっしょに行きませんか', 'いっしょに京都へ行きませんか？', ''],
    ['テニスを一緒にしませんか', 'いっしょにテニスをしませんか？', ''],
    ['日曜日、友達といっしょにお花見をしました', '日曜日、友達とお花見をしました。', ''],
    ['宿題をいっしょにしましょう', 'いっしょに宿題をしましょう。', ''],
    ['朝は学校でテニスをします', '朝、学校でテニスをします。', ''],
    ['なにで東京へ行きますか', '何で東京へ行きますか？', ''],
    ['はい、見ましょう', 'ええ、見ましょう。', 'Ừ, mình xem nhé.']
  ])('accepts other right ways of lesson 6: %s', (input, answer, prompt) => {
    const ruby = input.startsWith('なにで')
      ? [
          {
            base: '何',
            reading: 'なん'
          }
        ]
      : [];

    expect(isSentenceCorrect(input, answer, ruby, prompt)).toBe(true);
  });

  it.each([
    ['いっしょを昼ごはんに食べませんか', 'いっしょに昼ごはんを食べませんか？'],
    ['昼ごはんいっしょにを食べませんか', 'いっしょに昼ごはんを食べませんか？'],
    ['いかがいっしょにですか', 'いっしょにいかがですか？'],
    ['なにでもできますね', '何でもできますね。'],
    ['クラスの友達といっしょに仲よくします', 'クラスの友達と仲よくします。'],
    ['彼といっしょに結婚します', '彼と結婚します。'],
    ['佐藤さんといっしょにも話しました', '佐藤さんとも話しました。'],
    ['飲みにいっしょに行きませんか', 'いっしょに飲みに行きませんか。'],
    ['朝はごはんを食べます', '朝ごはんを食べます。'],
    ['朝に学校でテニスをします', '朝、学校でテニスをします。'],
    ['山田さんといっしょに田中さんは来ました', '山田さんと田中さんは来ました。'],
    ['それはなにですか', 'それは何ですか？']
  ])('rejects wrong variants of lesson 6: %s', (input, answer) => {
    const ruby = answer.includes('何')
      ? [
          {
            base: '何',
            reading: 'なん'
          }
        ]
      : [];

    expect(isSentenceCorrect(input, answer, ruby)).toBe(false);
  });

  it.each([
    ['来週大阪へ新幹線で行きます', '来週、新幹線で大阪へ行きます。'],
    ['きのう学校にバスで行きました', 'きのう、バスで学校へ行きました。'],
    ['来月国へ家族と帰ります', '来月、家族と国へ帰ります。'],
    ['京都へ一人で行きます', '一人で京都へ行きます。'],
    ['何で東京へ行きますか', '東京へ何で行きますか？'],
    ['だれと東京へ行きますか', '東京へだれと行きますか？']
  ])('accepts the place before or after the way of going: %s', (input, answer) => {
    expect(isSentenceCorrect(input, answer)).toBe(true);
  });

  it.each([
    ['奈良へ京都と行きます', '京都と奈良へ行きます。'],
    ['大阪へ新幹線と行きます', '新幹線で大阪へ行きます。'],
    ['大阪で新幹線へ行きます', '新幹線で大阪へ行きます。'],
    ['国と家族へ帰ります', '家族と国へ帰ります。'],
    ['大阪へ行きます新幹線で', '新幹線で大阪へ行きます。'],
    ['朝ご飯を会社へ食べないで行きました', '朝ご飯を食べないで会社へ行きました。'],
    ['駅へ急いで行きました', '急いで駅へ行きました。']
  ])('keeps the particles when the place moves: %s', (input, answer) => {
    expect(isSentenceCorrect(input, answer)).toBe(false);
  });

  it.each([
    ['今日会社へ行かない', '今日は会社へ行かない。'],
    ['今週残業しない', '今週は残業しない。'],
    ['今日残業しなくてもいいです', '今日は残業しなくてもいいです。'],
    ['明日は出張しなければなりません', 'あした出張しなければなりません。'],
    ['今晩は宿題をしません', '今晩、宿題をしません。'],
    ['日曜日はどこへも行きませんでした', '日曜日どこへも行きませんでした。'],
    ['先週はどこへも行きませんでした', '先週どこへも行きませんでした。'],
    ['先月は京都へ行きました', '先月京都へ行きました。'],
    ['来年は日本の大学に入りたいです', '来年、日本の大学に入りたいです。'],
    ['去年は富士山に登った', '去年、富士山に登った。'],
    ['今年は国へ帰りません', '今年、国へ帰りません。'],
    ['きのうはだれも来ませんでした', 'きのうだれも来ませんでした。'],
    ['おとといは働きませんでした', 'おととい働きませんでした。'],
    ['一昨日は働きませんでした', 'おととい働きませんでした。'],
    ['けさは何時に起きましたか', 'けさ何時に起きましたか？'],
    ['あさっては働きます', 'あさって働きます。'],
    ['今日何をしますか', '今日は何をしますか？'],
    ['今日会議がありません', '今日は会議がありません。'],
    ['今週とても忙しい', '今週はとても忙しい。'],
    ['今日とても暑いです', '今日はとても暑いです。']
  ])('accepts は or none after the opening day: %s', (input, answer) => {
    expect(isSentenceCorrect(input, answer)).toBe(true);
  });

  it.each([
    ['今日休みです', '今日は休みです。'],
    ['あさって休みです', 'あさっては休みです。'],
    ['日曜日休みです', '日曜日は休みです。'],
    ['去年寒かった', '去年は寒かった。'],
    ['先週ずっと雨でした', '先週はずっと雨でした。'],
    ['去年は春は暖かかったです', '去年の春は暖かかったです。'],
    ['今月は終わりに国へ帰ります', '今月の終わりに国へ帰ります。'],
    ['日曜日も京都へ行きました', '日曜日、京都へ行きました。'],
    ['土曜日はと日曜日に働きます', '土曜日と日曜日に働きます。'],
    ['おとといも働きませんでした', 'おととい働きませんでした。'],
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
      {
        base: '私',
        reading: 'わたし'
      },
      {
        base: '趣',
        reading: 'しゅ'
      },
      {
        base: '味',
        reading: 'み'
      }
    ];
    expect(isSentenceCorrect('趣味は音楽です', '私の趣味は音楽です。', ruby)).toBe(true);
    expect(isSentenceCorrect('しゅみは音楽です', '私の趣味は音楽です。', ruby)).toBe(true);
    expect(isSentenceCorrect('趣味は音楽です', '父の趣味は音楽です。')).toBe(false);
    expect(isSentenceCorrect('本はこれです', '私の本はこれです。')).toBe(false);
  });

  it('accepts 今朝 for けさ', () => {
    expect(isSentenceCorrect('今朝は食べませんでした', 'けさは食べませんでした。')).toBe(true);
    expect(isSentenceCorrect('今日は食べませんでした', 'けさは食べませんでした。')).toBe(false);
  });

  it('accepts 履いて for はいて', () => {
    const answer = '新しい靴をはいて出かけます。';

    expect(isSentenceCorrect('新しい靴を履いて出かけます', answer)).toBe(true);
    expect(isSentenceCorrect('新しい靴を着て出かけます', answer)).toBe(false);

    const ruby = [
      {
        base: '履',
        reading: 'は'
      }
    ];
    expect(isSentenceCorrect('ズボンを履いてみます', 'ズボンを履いてみます。', ruby)).toBe(true);
    expect(isSentenceCorrect('ズボンをはいてみます', 'ズボンを履いてみます。', ruby)).toBe(true);
  });

  it('accepts 散歩をします after another verb, but not a second object', () => {
    const answer = '帽子をかぶって散歩します。';

    expect(isSentenceCorrect('帽子をかぶって散歩をします', answer)).toBe(true);
    expect(isSentenceCorrect('帽子をかぶって散歩します', answer)).toBe(true);
    expect(isSentenceCorrect('公園を散歩をします', '公園を散歩します。')).toBe(false);
    expect(isSentenceCorrect('犬の散歩します', '犬の散歩をします。')).toBe(false);
  });

  it('accepts 時 for とき after a clause or a noun', () => {
    expect(isSentenceCorrect('暇な時、本を読みます', '暇なとき、本を読みます。')).toBe(true);
    expect(isSentenceCorrect('暇なとき、本を読みます', '暇なとき、本を読みます。')).toBe(true);
    expect(isSentenceCorrect('学生の時、行きました', '学生のとき、行きました。')).toBe(true);
    expect(isSentenceCorrect('国へ行く時、買います', '国へ行くとき、買います。')).toBe(true);
    expect(isSentenceCorrect('薬を飲んだ時、寝ます', '薬を飲んだとき、寝ます。')).toBe(true);
    expect(isSentenceCorrect('物を選ぶ時は、見ます', '物を選ぶときは、見ます。')).toBe(true);
    expect(isSentenceCorrect('暇の時、本を読みます', '暇なとき、本を読みます。')).toBe(false);
    expect(isSentenceCorrect('時どき本を読みます', 'ときどき本を読みます。')).toBe(false);
  });

  it('accepts 分かる, 子供 and 下さい, but keeps 分 for minutes', () => {
    expect(isSentenceCorrect('道が分からない', '道がわからない。')).toBe(true);
    expect(isSentenceCorrect('分かりました', 'わかりました。')).toBe(true);
    expect(isSentenceCorrect('子供がいます', '子どもがいます。')).toBe(true);
    expect(isSentenceCorrect('見て下さい', '見てください。')).toBe(true);

    const minutes = [
      {
        base: '10分',
        reading: 'じゅっぷん'
      }
    ];
    expect(isSentenceCorrect('10分かかります', '10分かかります。', minutes)).toBe(true);
    expect(isSentenceCorrect('10分から', '10分から。', minutes)).toBe(true);
  });

  it('accepts いえ for 家 read うち, but not うち for いえ', () => {
    const home = [
      {
        base: '家',
        reading: 'うち'
      }
    ];
    const house = [
      {
        base: '家',
        reading: 'いえ'
      }
    ];

    expect(isSentenceCorrect('いえへ帰ります', '家へ帰ります。', home)).toBe(true);
    expect(isSentenceCorrect('うちへ帰ります', '家へ帰ります。', home)).toBe(true);
    expect(isSentenceCorrect('うちを買います', '家を買います。', house)).toBe(false);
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
      {
        base: '部',
        reading: 'へ'
      },
      {
        base: '屋',
        reading: 'や'
      }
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
    const what = [
      {
        base: '何',
        reading: 'なに'
      }
    ];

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

  it('accepts へ for に after a place, but not for a purpose', () => {
    const police = 'すぐ交番に行ってください。';
    expect(isSentenceCorrect('すぐ交番へ行ってください', police)).toBe(true);
    expect(isSentenceCorrect('すぐ交番で行ってください', police)).toBe(false);
    expect(isSentenceCorrect('友達が日本へ来ます', '友達が日本に来ます。')).toBe(true);
    expect(isSentenceCorrect('西の方へ行きました', '西の方に行きました。')).toBe(true);
    expect(isSentenceCorrect('買い物へ行きます', '買い物に行きます。')).toBe(false);
    expect(isSentenceCorrect('映画を見へ行きます', '映画を見に行きます。')).toBe(false);
  });

  it('accepts a dropped へ before も and a dropped を after とか', () => {
    expect(isSentenceCorrect('駅も行きました', '駅へも行きました。')).toBe(true);
    expect(isSentenceCorrect('駅でも行きました', '駅へも行きました。')).toBe(false);
    expect(isSentenceCorrect('掃除とか洗濯とかします', '掃除とか洗濯とかをします。')).toBe(true);
    expect(isSentenceCorrect('掃除とか洗濯とがします', '掃除とか洗濯とかをします。')).toBe(false);
  });

  it('accepts を after 準備 of 準備します, but not a second を', () => {
    expect(isSentenceCorrect('私も準備をしておかないと', '私も準備しておかないと。')).toBe(true);
    expect(isSentenceCorrect('資料を準備をしておきます', '資料を準備しておきます。')).toBe(false);
  });

  it('takes 私は when the prompt opens with a deadline', () => {
    const answer = '3時までに帰らなければなりません。';

    expect(isSentenceCorrect(`私は${answer}`, answer, [], 'Chậm nhất là 3 giờ tôi phải về.')).toBe(
      true
    );
    expect(
      isSentenceCorrect(`私は${answer}`, answer, [], 'Chậm nhất là 3 giờ mẹ tôi phải về.')
    ).toBe(false);
  });

  it('takes 私は when the prompt puts a place or a time before "tôi"', () => {
    const shop = 'Ở siêu thị, tôi đã mua trái cây.';
    const trip = 'Trước chuyến du lịch, tôi sẽ đặt sẵn khách sạn.';
    const booked = '旅行の前に、ホテルを予約しておきます。';

    expect(
      isSentenceCorrect('私はスーパーで果物を買いました', 'スーパーで果物を買いました。', [], shop)
    ).toBe(true);
    expect(
      isSentenceCorrect('母はスーパーで果物を買いました', 'スーパーで果物を買いました。', [], shop)
    ).toBe(false);
    expect(
      isSentenceCorrect(
        '私はスーパーで果物を買いました',
        'スーパーで果物を買いました。',
        [],
        'Ở siêu thị, mẹ tôi đã mua trái cây.'
      )
    ).toBe(false);
    expect(isSentenceCorrect('私は旅行の前に、ホテルを予約しておきます', booked, [], trip)).toBe(
      true
    );
    expect(isSentenceCorrect('旅行の前に、私はホテルを予約しておきます', booked, [], trip)).toBe(
      true
    );
  });

  it('lets まだ stand before or after the phrase next to it', () => {
    expect(isSentenceCorrect('雨がまだ降っています', 'まだ雨が降っています。')).toBe(true);
    expect(
      isSentenceCorrect('予定表は壁にまだ貼ってあります', '予定表はまだ壁にはってあります。')
    ).toBe(true);
    expect(isSentenceCorrect('雨が降っていますまだ', 'まだ雨が降っています。')).toBe(false);
  });

  it('takes the kanji of まちがえます and ふきます', () => {
    expect(isSentenceCorrect('名前を間違えました', '名前をまちがえました。')).toBe(true);
    expect(isSentenceCorrect('窓を拭きました', '窓をふきました。')).toBe(true);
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
      isSentenceCorrect('2つください', '一つください。', [
        {
          base: '一',
          reading: 'ひと'
        }
      ])
    ).toBe(false);
    expect(
      isSentenceCorrect('1生忘れません', '一生忘れません。', [
        {
          base: '一',
          reading: 'いっ'
        }
      ])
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

  it('accepts は after 来週 and 最近 at the start, and leaves other places alone', () => {
    expect(isSentenceCorrect('最近は物価が高いと思います', '最近、物価が高いと思います。')).toBe(
      true
    );
    const concert = '来週、美術館でコンサートがあります。';

    expect(isSentenceCorrect('来週は美術館でコンサートがあります', concert)).toBe(true);
    expect(isSentenceCorrect('来週が美術館でコンサートがあります', concert)).toBe(false);
    expect(isSentenceCorrect('来週は試験があります', '来週の試験があります。')).toBe(false);
  });

  it('accepts アルバイトする and 漫画', () => {
    const answer = 'マリアさんはアルバイトをすると言いました。';

    expect(isSentenceCorrect('マリアさんはアルバイトすると言いました', answer)).toBe(true);
    expect(isSentenceCorrect('マリアさんはアルバイトがすると言いました', answer)).toBe(false);
    expect(isSentenceCorrect('漫画が好きでしょう', 'マンガが好きでしょう？')).toBe(true);
  });

  it('rejects 私は where the speaker is not the topic', () => {
    expect(isSentenceCorrect('私は3時です', '3時です。', [], 'Bây giờ là 3 giờ.')).toBe(false);
    expect(
      isSentenceCorrect('私はこれは本です', 'これは本です。', [], 'Tôi nghĩ đây là sách.')
    ).toBe(false);
    expect(isSentenceCorrect('私は休みます', '休みます。', [], 'Hôm nay mẹ tôi nghỉ.')).toBe(false);
  });

  it('accepts は for the giver and leaves 私に free with くれます', () => {
    const answer = '母が私に弁当をくれました。';

    expect(isSentenceCorrect('母は私に弁当をくれました', answer)).toBe(true);
    expect(isSentenceCorrect('母が弁当をくれました', answer)).toBe(true);
    expect(isSentenceCorrect('母が私にお弁当をくれました', answer)).toBe(true);
    expect(isSentenceCorrect('母に弁当をくれました', answer)).toBe(false);
    expect(isSentenceCorrect('私は弁当をくれました', answer)).toBe(false);
    expect(isSentenceCorrect('母が妹に弁当をくれました', answer)).toBe(false);
    expect(
      isSentenceCorrect(
        'この写真が田中さんが撮ってくれました',
        'この写真は田中さんが撮ってくれました。'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect(
        'この写真は田中さんは撮ってくれました',
        'この写真は田中さんが撮ってくれました。'
      )
    ).toBe(false);
    expect(isSentenceCorrect('私は友達にもらいました', '私は友達に本をもらいました。')).toBe(false);
  });

  it('rejects 私に when someone else is given to or taken', () => {
    expect(
      isSentenceCorrect(
        '佐藤さんが私に妹にお菓子をくれました',
        '佐藤さんが妹にお菓子をくれました。'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect('佐藤さんは妹にお菓子をくれました', '佐藤さんが妹にお菓子をくれました。')
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '父が私に子どもを公園へ連れて行ってくれました',
        '父が子どもを公園へ連れて行ってくれました。'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect('田中さんが私に道を教えてくれました', '田中さんが道を教えてくれました。')
    ).toBe(true);
  });

  it('accepts 私の before my family and friends, when the prompt says "tôi"', () => {
    const answer = '父は工場で働いています。';
    const prompt = 'Bố tôi làm việc ở nhà máy.';

    expect(isSentenceCorrect('私の父は工場で働いています', answer, [], prompt)).toBe(true);
    expect(isSentenceCorrect('わたしの父は工場で働いています', answer, [], prompt)).toBe(true);
    expect(isSentenceCorrect('私の母は工場で働いています', answer, [], prompt)).toBe(false);
    expect(isSentenceCorrect('私の工場で父は働いています', answer, [], prompt)).toBe(false);
    expect(
      isSentenceCorrect('私の父は工場で働いています', answer, [], 'Bố làm việc ở nhà máy.')
    ).toBe(false);
  });

  it('adds no 私に to 来てくれます or 直してくれます, but takes 私の before what is mended', () => {
    const platform = '駅員が すぐ ホームに 来て くれました。';
    const accent = '先生が 発音を 直して くれます。';

    expect(isSentenceCorrect('駅員が私にすぐホームに来てくれました', platform)).toBe(false);
    expect(isSentenceCorrect('駅員はすぐホームに来てくれました', platform)).toBe(true);
    expect(isSentenceCorrect('先生が私の発音を直してくれます', accent)).toBe(true);
    expect(
      isSentenceCorrect('先生がわたしのはつおんをなおしてくれます', accent, [
        {
          base: '発音',
          reading: 'はつおん'
        },
        {
          base: '直',
          reading: 'なお'
        }
      ])
    ).toBe(true);
    expect(isSentenceCorrect('先生が僕の発音を直してくれます', accent)).toBe(true);
    expect(isSentenceCorrect('妹は僕にお菓子をくれました', '妹が私にお菓子をくれました。')).toBe(
      true
    );
    expect(isSentenceCorrect('先生は発音を直してくれます', accent)).toBe(true);
    expect(isSentenceCorrect('先生が私に発音を直してくれます', accent)).toBe(false);
    expect(isSentenceCorrect('私の先生が発音を直してくれます', accent)).toBe(false);
  });

  it('accepts 私の only before the people the prompt calls "tôi", and once', () => {
    const busy = '家族の中でだれがいちばん忙しいですか？……父がいちばん忙しいです。';
    const prompt = 'Trong gia đình bạn, ai bận nhất? ...Bố tôi bận nhất.';

    expect(
      isSentenceCorrect(
        '家族の中でだれが一番忙しいですか。私の父が一番忙しいです',
        busy,
        [],
        prompt
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '私の家族の中でだれが一番忙しいですか。父が一番忙しいです',
        busy,
        [],
        prompt
      )
    ).toBe(false);
    expect(isSentenceCorrect('私の祖母は元気です', '祖母は元気です。', [], 'Bà tôi khỏe.')).toBe(
      true
    );
    expect(
      isSentenceCorrect(
        '私の姉は料理が上手です',
        '姉は料理が上手です。',
        [],
        'Chị tôi nấu ăn giỏi.'
      )
    ).toBe(true);
    expect(isSentenceCorrect('私の両親は元気です', '両親は元気です。', [], 'Bố mẹ tôi khỏe.')).toBe(
      true
    );
    expect(isSentenceCorrect('私の私の父は元気です', '父は元気です。', [], 'Bố tôi khỏe.')).toBe(
      false
    );
    expect(isSentenceCorrect('母が私に弁当を私にくれました', '母が私に弁当をくれました。')).toBe(
      false
    );
  });

  it('accepts 引越し, 入れます for coffee, おじいさん', () => {
    expect(
      isSentenceCorrect(
        '友達に引越しを手伝ってもらいました',
        '友達に引っ越しを手伝ってもらいました。'
      )
    ).toBe(true);
    const coffee = 'おじいちゃんがコーヒーをいれてくれました。';

    expect(isSentenceCorrect('おじいさんがコーヒーを淹れてくれました', coffee)).toBe(true);
    expect(isSentenceCorrect('おじいちゃんはコーヒーを入れてくれました', coffee)).toBe(true);
    expect(isSentenceCorrect('おばあさんがコーヒーを入れてくれました', coffee)).toBe(false);
    expect(isSentenceCorrect('お弁当を買いました', 'お弁当を買いました。')).toBe(true);
    expect(isSentenceCorrect('弁当を買いました', 'お弁当を買いました。')).toBe(true);
  });

  it('leaves もし free with たら when the prompt says "nếu", but not もしもし or いくら', () => {
    const answer = 'もしお金があったら、留学したいです。';
    const prompt = 'Nếu có tiền, tôi muốn đi du học.';
    const check = (input: string) => isSentenceCorrect(input, answer, [], prompt);

    expect(check('お金があったら、留学したいです')).toBe(true);
    expect(check('もし、お金があったら留学したいです')).toBe(true);
    expect(check('もしもしお金があったら、留学したいです')).toBe(false);
    expect(check('もしお金があっても、留学したいです')).toBe(false);
    expect(isSentenceCorrect('もし雨が降っても、行きます', '雨が降っても、行きます。')).toBe(false);
    expect(
      isSentenceCorrect(
        'もし空港に着いたら、メールを送ります',
        '空港に着いたら、メールを送ります。',
        [],
        'Khi đến sân bay, tôi sẽ gửi email.'
      )
    ).toBe(false);
  });

  it('keeps 私は and 私たちは apart, かけます when asked for, and 公園が', () => {
    expect(
      isSentenceCorrect(
        '母が忙しいとき、私たちは料理を作ります',
        '母が忙しいとき、私は料理を作ります。',
        [],
        'Khi mẹ bận, tôi nấu ăn.'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect(
        '父が帰ったら、私は晩ごはんを食べます',
        '父が帰ったら、晩ごはんを食べます。',
        [],
        'Khi bố về, chúng tôi sẽ ăn tối.'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect(
        'もう電話しました',
        'もう電話をかけました。',
        [],
        'Tôi đã gọi điện rồi. (dùng かけます)'
      )
    ).toBe(false);
    expect(isSentenceCorrect('後でお電話をかけます', '後でお電話します。')).toBe(false);
    expect(
      isSentenceCorrect('ちかくにこうえんがあります', '近くに公園があります。', [
        {
          base: '近',
          reading: 'ちか'
        },
        {
          base: '公',
          reading: 'こう'
        },
        {
          base: '園',
          reading: 'えん'
        }
      ])
    ).toBe(true);
    expect(
      isSentenceCorrect('いちおくえんがあったら、買います', '1億円あったら、買います。', [
        {
          base: '1',
          reading: 'いち'
        },
        {
          base: '億',
          reading: 'おく'
        },
        {
          base: '円',
          reading: 'えん'
        }
      ])
    ).toBe(true);
  });

  it('leaves 私は free after "Khi / Nếu / Dù ..., tôi"', () => {
    const airport = '空港に着いたら、メールを送ります。';
    const prompt = 'Khi đến sân bay, tôi sẽ gửi email.';

    expect(isSentenceCorrect('私は空港に着いたら、メールを送ります', airport, [], prompt)).toBe(
      true
    );
    expect(isSentenceCorrect('空港に着いたら、私はメールを送ります', airport, [], prompt)).toBe(
      true
    );
    expect(
      isSentenceCorrect(
        '私はもしお金があったら、留学したいです',
        'もしお金があったら、留学したいです。',
        [],
        'Nếu có tiền, tôi muốn đi du học.'
      )
    ).toBe(true);
    expect(isSentenceCorrect('空港に着いたら、私がメールを送ります', airport, [], prompt)).toBe(
      false
    );
    expect(isSentenceCorrect('私は空港に着いたら、私はメールを送ります', airport, [], prompt)).toBe(
      false
    );
    expect(
      isSentenceCorrect(
        '友達が来なくても、行きます',
        '友達が来なくても、私は行きます。',
        [],
        'Dù bạn tôi không đến, tôi vẫn đi.'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '父が帰ったら、私たちは晩ごはんを食べます',
        '父が帰ったら、晩ごはんを食べます。',
        [],
        'Khi bố về, chúng tôi sẽ ăn tối.'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '雨が降っても、私は行きます',
        '雨が降っても、行きます。',
        [],
        'Dù trời mưa, em gái tôi vẫn đi.'
      )
    ).toBe(false);
  });

  it('accepts 雨だったら, 雨でも, 電話をかけます and 1億円があったら', () => {
    expect(isSentenceCorrect('雨だったら、行きません', '雨が降ったら、行きません。')).toBe(true);
    expect(isSentenceCorrect('雨でも、試合はあります', '雨が降っても、試合はあります。')).toBe(
      true
    );
    expect(isSentenceCorrect('雨だったら、試合はあります', '雨が降っても、試合はあります。')).toBe(
      false
    );
    expect(
      isSentenceCorrect('駅に着いたら、電話をかけてください', '駅に着いたら、電話してください。')
    ).toBe(true);
    expect(isSentenceCorrect('友達に電話しました', '友達に電話をかけました。')).toBe(true);
    expect(
      isSentenceCorrect(
        '1億円があったら、家を買います',
        'もし1億円あったら、家を買います。',
        [],
        'Nếu có 100 triệu yên, tôi sẽ mua nhà.'
      )
    ).toBe(true);
  });

  it('takes 直接 and なかなか before or after the phrase next to them', () => {
    const parts = [
      {
        base: '事',
        reading: 'じ'
      },
      {
        base: '務',
        reading: 'む'
      },
      {
        base: '所',
        reading: 'しょ'
      },
      {
        base: '直',
        reading: 'ちょく'
      },
      {
        base: '接',
        reading: 'せつ'
      },
      {
        base: '持',
        reading: 'も'
      },
      {
        base: '行',
        reading: 'い'
      }
    ];
    const answer = '事務所へ直接持って行ってください。';
    expect(isSentenceCorrect('直接事務所へ持って行ってください', answer, parts)).toBe(true);
    expect(isSentenceCorrect('ちょくせつじむしょに持っていってください', answer, parts)).toBe(true);
    expect(isSentenceCorrect('事務所へ持って直接行ってください', answer, parts)).toBe(false);
    expect(isSentenceCorrect('なかなかバスが来ません', 'バスがなかなか来ません。')).toBe(true);
  });

  it('takes a statement with or without よ, unless the prompt asks for it', () => {
    const anytime = 'いつがいいですか？……いつでもいいですよ。';
    const prompt = 'Lúc nào thì được? ...Lúc nào cũng được.';
    expect(isSentenceCorrect('いつがいいですか。いつでもいいです。', anytime, [], prompt)).toBe(
      true
    );
    expect(isSentenceCorrect('ここは駅ですよ', 'ここは駅です。')).toBe(true);
    expect(isSentenceCorrect('ここは駅です', 'ここは駅ですよ。', [], 'Đây là nhà ga đấy.')).toBe(
      false
    );
    expect(isSentenceCorrect('ここは駅ですよか', 'ここは駅ですか？')).toBe(false);
  });

  it('takes よく for はっきり with 見えます and 聞こえます only', () => {
    expect(isSentenceCorrect('波がよく見えます', '波がはっきり見えます。')).toBe(true);
    expect(isSentenceCorrect('波の音がよく聞こえます', '波の音がはっきり聞こえます。')).toBe(true);
    expect(isSentenceCorrect('よく言ってください', 'はっきり言ってください。')).toBe(false);
  });

  it('takes 自由に before or after the place, and きのう with or without は', () => {
    const fly = 'いつか空を自由に飛びたいです。';

    expect(isSentenceCorrect('いつか自由に空を飛びたいです', fly)).toBe(true);
    expect(isSentenceCorrect('いつか自由を空に飛びたいです', fly)).toBe(false);
    expect(
      isSentenceCorrect('きのう3時間しか寝ませんでした', 'きのうは3時間しか寝ませんでした。')
    ).toBe(true);
    expect(
      isSentenceCorrect('きのうが3時間しか寝ませんでした', 'きのうは3時間しか寝ませんでした。')
    ).toBe(false);
  });

  it.each([
    'ありがとうございました。',
    '船便でお願いします。',
    'お先に 失礼します。',
    'お疲れさまでした。',
    'いろいろお世話になりました。',
    'かしこまりました。',
    'いただきます。',
    'どうもすみません。'
  ])('takes no よ after the set phrase %s', (phrase) => {
    expect(isSentenceCorrect(phrase, phrase)).toBe(true);
    expect(isSentenceCorrect(phrase.replace('。', 'よ。'), phrase)).toBe(false);
  });

  it('takes はい or ええ for "Vâng"', () => {
    const answer = '行きますか？……はい、行きます。';
    const prompt = 'Anh đi không? ...Vâng, tôi đi.';
    expect(isSentenceCorrect('行きますか。ええ、行きます。', answer, [], prompt)).toBe(true);
    expect(isSentenceCorrect('行きますか。いいえ、行きます。', answer, [], prompt)).toBe(false);
  });

  it('takes 片付 for 片づ', () => {
    const parts = [
      {
        base: '片',
        reading: 'かた'
      }
    ];
    expect(isSentenceCorrect('片付かないんです', '片づかないんです。', parts)).toBe(true);
    expect(isSentenceCorrect('かたづかないんです', '片づかないんです。', parts)).toBe(true);
    expect(isSentenceCorrect('片付けます', '片づきます。', parts)).toBe(false);
  });

  it('takes は, に or nothing after a weekend or holiday that opens the sentence', () => {
    const answer = '週末は子どもと動物園へ行こうと思っています。';
    expect(isSentenceCorrect('週末、子どもと動物園に行こうと思っています', answer)).toBe(true);
    expect(isSentenceCorrect('週末に子どもと動物園へ行こうと思っています', answer)).toBe(true);
    expect(isSentenceCorrect('週末が子どもと動物園へ行こうと思っています', answer)).toBe(false);
    expect(isSentenceCorrect('夏休みに国へ帰るつもりです', '夏休みは国へ帰るつもりです。')).toBe(
      true
    );
    expect(isSentenceCorrect('夏休みに七月に始まります', '夏休みは七月に始まります。')).toBe(false);
    expect(isSentenceCorrect('週末に暇です', '週末は暇です。')).toBe(false);
  });

  it('takes 来月は for 来月、 before a plan', () => {
    const answer = '来月、大阪の支店へ出張する予定です。';
    expect(isSentenceCorrect('来月は大阪支店に出張する予定です', answer)).toBe(true);
    expect(isSentenceCorrect('来月は大阪の支店で出張する予定です', answer)).toBe(false);
  });

  it('takes は for を in what is not done yet or not planned', () => {
    const answer = 'まだ昼ごはんを食べていません。';
    expect(isSentenceCorrect('昼ごはんはまだ食べていません', answer)).toBe(true);
    expect(isSentenceCorrect('昼ごはんをまだ食べていません', answer)).toBe(true);
    expect(isSentenceCorrect('まだ昼ごはんが食べていません', answer)).toBe(false);
    expect(
      isSentenceCorrect(
        '今年からたばこは吸わないつもりです',
        '今年からたばこを吸わないつもりです。'
      )
    ).toBe(true);
    expect(isSentenceCorrect('今日は残業をしないつもりです', '今日は残業しないつもりです。')).toBe(
      true
    );
    expect(isSentenceCorrect('昼ごはんは食べます', '昼ごはんを食べます。')).toBe(false);
  });

  it('takes お腹が空いた for おなかがすいた', () => {
    expect(isSentenceCorrect('お腹が空いたね', 'おなかがすいたね。')).toBe(true);
    expect(isSentenceCorrect('お腹が痛いね', 'おなかがすいたね。')).toBe(false);
  });

  it('takes a plain reason before から', () => {
    expect(isSentenceCorrect('外は寒いから、着ます', '外は寒いですから、着ます。')).toBe(true);
    expect(isSentenceCorrect('外は寒いだから、着ます', '外は寒いですから、着ます。')).toBe(false);
    expect(isSentenceCorrect('連休だから、込みます', '連休ですから、込みます。')).toBe(true);
    expect(isSentenceCorrect('連休から、込みます', '連休ですから、込みます。')).toBe(false);
    expect(isSentenceCorrect('きれいだから、買います', 'きれいですから、買います。')).toBe(true);
    expect(isSentenceCorrect('きれいから、買います', 'きれいですから、買います。')).toBe(false);
    expect(isSentenceCorrect('熱があるから、休みます', '熱がありますから、休みます。')).toBe(true);
    expect(
      isSentenceCorrect('せきが続いているから、休みます', 'せきが続いていますから、休みます。')
    ).toBe(true);
    expect(
      isSentenceCorrect('よく勉強したから、合格します', 'よく勉強しましたから、合格します。')
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '雨が降るかもしれないから、帰ります',
        '雨が降るかもしれませんから、帰ります。'
      )
    ).toBe(true);
  });

  it('drops です before から after a past adjective, but not after a noun in い', () => {
    expect(isSentenceCorrect('寒かったから、帰ります', '寒かったですから、帰ります。')).toBe(true);
    expect(isSentenceCorrect('寒かっただから、帰ります', '寒かったですから、帰ります。')).toBe(
      false
    );
    expect(isSentenceCorrect('お祝いだから、買います', 'お祝いですから、買います。')).toBe(true);
    expect(isSentenceCorrect('お祝いから、買います', 'お祝いですから、買います。')).toBe(false);
  });

  it('takes の中 for "từ trong" only, and 無理(を)します', () => {
    expect(
      isSentenceCorrect(
        '部屋の中から音が聞こえます',
        '部屋から音が聞こえます。',
        undefined,
        'Nghe thấy tiếng từ trong phòng.'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '部屋の中から音が聞こえます',
        '部屋から音が聞こえます。',
        undefined,
        'Nghe thấy tiếng từ phòng.'
      )
    ).toBe(false);
    expect(isSentenceCorrect('無理しないほうがいいです', '無理をしないほうがいいです。')).toBe(
      true
    );
  });

  it('takes ぐらい for ほど after a number, and あいさつ(を)します', () => {
    const time = [
      {
        base: '30分',
        reading: 'さんじゅっぷん'
      }
    ];
    expect(isSentenceCorrect('30分ぐらいで戻ります', '30分ほどで戻ります。', time)).toBe(true);
    expect(isSentenceCorrect('30分で戻ります', '30分ほどで戻ります。')).toBe(false);
    expect(isSentenceCorrect('先生にあいさつしなさい', '先生にあいさつをしなさい。')).toBe(true);
    expect(isSentenceCorrect('先生にあいさつがしなさい', '先生にあいさつをしなさい。')).toBe(false);
  });

  it('takes ぐらい for ほど only after a number', () => {
    expect(isSentenceCorrect('去年ぐらい寒くないです', '去年ほど寒くないです。')).toBe(false);
    expect(isSentenceCorrect('日本人ぐらい上手です', '日本人ほど上手です。')).toBe(false);
    expect(isSentenceCorrect('どのぐらいかかりますか', 'どのくらいかかりますか？')).toBe(true);
    expect(isSentenceCorrect('どのほどかかりますか', 'どのくらいかかりますか？')).toBe(false);
  });

  it('takes が for the topic inside what is passed on', () => {
    expect(
      isSentenceCorrect(
        'ミラーさんは式が10時に始まると言っていました',
        'ミラーさんは、式は10時に始まると言っていました。'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        'ミラーさんが式は10時に始まると言っていました',
        'ミラーさんは、式は10時に始まると言っていました。'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect(
        '田中さんに会議が3時からだと伝えていただけませんか',
        '田中さんに会議は3時からだと伝えていただけませんか？'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '先生は入ってがいけないと言っていました',
        '先生は入ってはいけないと言っていました。'
      )
    ).toBe(false);
  });

  it('keeps は that stands for を, and the phone someone buys', () => {
    expect(
      isSentenceCorrect(
        '田中さんは肉が食べないと言っていました',
        '田中さんは、肉は食べないと言っていました。'
      )
    ).toBe(false);
    expect(
      isSentenceCorrect(
        '先生はレポートの締め切りが金曜日だと言っていました',
        '先生は、レポートの締め切りは金曜日だと言っていました。'
      )
    ).toBe(true);
    expect(isSentenceCorrect('この電話してください', 'この電話をください。')).toBe(false);
    expect(isSentenceCorrect('この電話をください', 'この電話をください。')).toBe(true);
  });

  it('takes the other ways to ask, tell and warn of lesson 33', () => {
    expect(isSentenceCorrect('この漢字は何と読むんですか', 'この漢字は何と読みますか？')).toBe(
      true
    );
    expect(isSentenceCorrect('この漢字は何を読むんですか', 'この漢字は何と読みますか？')).toBe(
      false
    );
    expect(
      isSentenceCorrect('入口には「禁煙」と書いてあります', '入口に「禁煙」と書いてあります。')
    ).toBe(true);
    expect(isSentenceCorrect('あとで電話してください', 'あとで電話をください。')).toBe(true);
    expect(isSentenceCorrect('後で電話をください', 'あとで電話をください。')).toBe(true);
    expect(isSentenceCorrect('車に気をつけなさい', '車に注意しなさい。')).toBe(true);
    expect(isSentenceCorrect('車を注意しなさい', '車に注意しなさい。')).toBe(false);
    expect(isSentenceCorrect('授業がもうすぐ始まります', 'もうすぐ授業が始まります。')).toBe(true);
  });

  it('lets a limit with で stand before or after its place or object', () => {
    expect(isSentenceCorrect('20分で駅まで行けますか', '駅まで20分で行けますか？')).toBe(true);
    expect(isSentenceCorrect('20分に駅まで行けますか', '駅まで20分で行けますか？')).toBe(false);
    expect(isSentenceCorrect('3日でこの本を読みました', 'この本を3日で読みました。')).toBe(true);
    expect(
      isSentenceCorrect(
        'この店では昼ごはんが500円で食べられます',
        'この店では500円で昼ごはんが食べられます。'
      )
    ).toBe(true);
  });

  it('leaves out 私が in an offer with ましょう', () => {
    expect(
      isSentenceCorrect(
        '電気をつけましょう',
        '私が電気をつけましょう。',
        undefined,
        'Để tôi bật đèn cho.'
      )
    ).toBe(true);
    expect(
      isSentenceCorrect(
        '私は電気をつけましょう',
        '私が電気をつけましょう。',
        undefined,
        'Để tôi bật đèn cho.'
      )
    ).toBe(false);
    expect(isSentenceCorrect('電気をつけましょう', '私が電気をつけましょう。')).toBe(false);
  });

  it('takes を or が for what is wanted, but keeps を of a way passed', () => {
    expect(isSentenceCorrect('何か楽しいことがしたいです', '何か楽しいことをしたいです。')).toBe(
      true
    );
    expect(isSentenceCorrect('空が飛びたいです', '空を飛びたいです。')).toBe(false);
  });

  it('takes じゃあ, ちょっと and やけどする', () => {
    expect(isSentenceCorrect('じゃあ、帰ります', 'じゃ、帰ります。')).toBe(true);
    expect(isSentenceCorrect('ちょっと休みます', '少し休みます。')).toBe(true);
    expect(isSentenceCorrect('やけどするかもしれません', 'やけどをするかもしれません。')).toBe(
      true
    );
    expect(isSentenceCorrect('やけどがするかもしれません', 'やけどをするかもしれません。')).toBe(
      false
    );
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
