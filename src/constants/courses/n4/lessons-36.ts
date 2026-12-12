import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 36 (V-dict ように, ようになりました, ように, ～から). */
export const n4Lesson36: Lesson = {
  id: 'lesson-36',
  number: 36,
  title: {
    en: 'Goals and effort',
    vi: 'Mục tiêu và nỗ lực'
  },
  focus: {
    en: 'State purpose with V-dictionary ように, describe change with ようになりました, make gentle requests with ように, and give reasons with na-adj ～から.',
    vi: 'Nói mục đích với V-nguyên dạng ように, mô tả thay đổi với ようになりました, nhờ nhẹ nhàng với ように, và nêu lý do với tính từ な ～から.'
  },
  vocab: [
    {
      kana: 'あいます',
      partOfSpeech: 'verb',
      romaji: 'aimasu',
      meaning: { en: 'to meet with [事故に～: an accident]', vi: 'gặp [tai nạn]' }
    },
    {
      kana: 'ちょきんします',
      partOfSpeech: 'verb',
      kanji: '貯金します',
      romaji: 'chokin shimasu',
      meaning: { en: 'to save money', vi: 'tiết kiệm tiền' },
      ruby: [
        { base: '貯', reading: 'ちょ' },
        { base: '金', reading: 'きん' }
      ]
    },
    {
      kana: 'すぎます',
      partOfSpeech: 'verb',
      kanji: '過ぎます',
      romaji: 'sugimasu',
      meaning: { en: "to pass, to exceed [7時を～: 7 o'clock]", vi: 'quá [7 giờ]' },
      ruby: [{ base: '過', reading: 'す' }]
    },
    {
      kana: 'なれます',
      partOfSpeech: 'verb',
      kanji: '慣れます',
      romaji: 'naremasu',
      meaning: { en: 'to get used to [仕事に～: work]', vi: 'quen với [công việc]' },
      ruby: [{ base: '慣', reading: 'な' }]
    },
    {
      kana: 'くさります',
      partOfSpeech: 'verb',
      kanji: '腐ります',
      romaji: 'kusarimasu',
      meaning: {
        en: 'to rot, to go bad [食べ物が～: food]',
        vi: 'bị hỏng, bị thiu [thức ăn ~]'
      },
      ruby: [{ base: '腐', reading: 'くさ' }]
    },
    {
      kana: 'けんどう',
      partOfSpeech: 'noun',
      kanji: '剣道',
      romaji: 'kendō',
      meaning: { en: 'kendo (Japanese fencing)', vi: 'kiếm đạo' },
      ruby: [
        { base: '剣', reading: 'けん' },
        { base: '道', reading: 'どう' }
      ]
    },
    {
      kana: 'じゅうどう',
      partOfSpeech: 'noun',
      kanji: '柔道',
      romaji: 'jūdō',
      meaning: { en: 'judo', vi: 'judo' },
      ruby: [
        { base: '柔', reading: 'じゅう' },
        { base: '道', reading: 'どう' }
      ]
    },
    {
      kana: 'ラッシュ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      romaji: 'rasshu',
      meaning: { en: 'rush hour, traffic jam', vi: 'giờ cao điểm' }
    },
    {
      kana: 'うちゅう',
      partOfSpeech: 'noun',
      kanji: '宇宙',
      romaji: 'uchū',
      meaning: { en: 'space, universe', vi: 'vũ trụ' },
      ruby: [
        { base: '宇', reading: 'う' },
        { base: '宙', reading: 'ちゅう' }
      ]
    },
    {
      kana: 'きょく',
      partOfSpeech: 'noun',
      kanji: '曲',
      romaji: 'kyoku',
      meaning: { en: 'piece of music, song', vi: 'ca khúc, bản nhạc' },
      ruby: [{ base: '曲', reading: 'きょく' }]
    },
    {
      kana: 'まいしゅう',
      partOfSpeech: 'noun',
      kanji: '毎週',
      romaji: 'maishū',
      meaning: { en: 'every week', vi: 'hàng tuần' },
      ruby: [
        { base: '毎', reading: 'まい' },
        { base: '週', reading: 'しゅう' }
      ]
    },
    {
      kana: 'まいつき',
      partOfSpeech: 'noun',
      kanji: '毎月',
      romaji: 'maitsuki',
      meaning: { en: 'every month', vi: 'hàng tháng' },
      ruby: [
        { base: '毎', reading: 'まい' },
        { base: '月', reading: 'つき' }
      ]
    },
    {
      kana: 'まいとし',
      partOfSpeech: 'noun',
      kanji: '毎年',
      romaji: 'maitoshi',
      meaning: { en: 'every year', vi: 'hàng năm' },
      ruby: [
        { base: '毎', reading: 'まい' },
        { base: '年', reading: 'とし' }
      ]
    },
    {
      kana: 'このごろ',
      partOfSpeech: 'noun',
      romaji: 'kono goro',
      meaning: { en: 'these days', vi: 'dạo này' }
    },
    {
      kana: 'やっと',
      partOfSpeech: 'adverb',
      romaji: 'yatto',
      meaning: { en: 'finally, at last', vi: 'cuối cùng thì cũng' }
    },
    {
      kana: 'かなり',
      partOfSpeech: 'adverb',
      romaji: 'kanari',
      meaning: { en: 'fairly, quite', vi: 'khá' }
    },
    {
      kana: 'かならず',
      partOfSpeech: 'adverb',
      kanji: '必ず',
      romaji: 'kanarazu',
      meaning: { en: 'without fail, certainly', vi: 'nhất định' },
      ruby: [{ base: '必', reading: 'かなら' }]
    },
    {
      kana: 'ぜったいに',
      partOfSpeech: 'adverb',
      kanji: '絶対に',
      romaji: 'zettai ni',
      meaning: { en: 'absolutely, definitely', vi: 'tuyệt đối' },
      ruby: [
        { base: '絶', reading: 'ぜっ' },
        { base: '対', reading: 'たい' }
      ]
    },
    {
      kana: 'じょうずに',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '上手に',
      romaji: 'jōzu ni',
      meaning: { en: 'skillfully, well', vi: 'giỏi, khéo' },
      ruby: [
        { base: '上', reading: 'じょう' },
        { base: '手', reading: 'ず' }
      ]
    },
    {
      kana: 'できるだけ',
      partOfSpeech: 'adverb',
      romaji: 'dekiru dake',
      meaning: { en: 'as much as possible', vi: 'trong khả năng có thể' }
    },
    {
      kana: 'ほとんど',
      partOfSpeech: 'adverb',
      romaji: 'hotondo',
      meaning: {
        en: 'most, almost (affirmative); hardly any (negative)',
        vi: 'hầu hết, phần lớn (khẳng định); gần như hoàn toàn (phủ định)'
      }
    },
    {
      kana: 'おきゃくさま',
      partOfSpeech: 'noun',
      kanji: 'お客様',
      romaji: 'o-kyaku-sama',
      meaning: { en: 'guest, customer (honorific)', vi: 'quý khách' },
      ruby: [
        { base: '客', reading: 'きゃく' },
        { base: '様', reading: 'さま' }
      ]
    },
    {
      kana: 'とくべつ [な]',
      partOfSpeech: 'adjective',
      kanji: '特別 [な]',
      romaji: 'tokubetsu [na]',
      meaning: { en: 'special', vi: 'đặc biệt' },
      ruby: [
        { base: '特', reading: 'とく' },
        { base: '別', reading: 'べつ' }
      ]
    },
    {
      kana: 'すいえい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '水泳',
      romaji: 'suiei',
      meaning: { en: 'swimming', vi: 'bơi lội' },
      ruby: [
        { base: '水', reading: 'すい' },
        { base: '泳', reading: 'えい' }
      ]
    },
    {
      kana: 'ちがいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '違います',
      romaji: 'chigaimasu',
      meaning: { en: 'to differ, to be different', vi: 'khác nhau' },
      ruby: [{ base: '違', reading: 'ちが' }]
    },
    {
      kana: 'チャレンジします',
      partOfSpeech: 'verb',
      romaji: 'charenji shimasu',
      meaning: { en: 'to challenge oneself, to try', vi: 'thử sức, thử làm' }
    },
    {
      kana: 'きもち',
      partOfSpeech: 'noun',
      kanji: '気持ち',
      romaji: 'kimochi',
      meaning: { en: 'feeling, mood', vi: 'tâm thế, cảm giác' },
      ruby: [
        { base: '気', reading: 'き' },
        { base: '持', reading: 'も' }
      ]
    },
    {
      kana: 'のりもの',
      partOfSpeech: 'noun',
      kanji: '乗り物',
      romaji: 'norimono',
      meaning: { en: 'vehicle, means of transport', vi: 'phương tiện đi lại' },
      ruby: [
        { base: '乗', reading: 'の' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'とおく',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      kanji: '遠く',
      romaji: 'tōku',
      meaning: { en: 'far away, distant place', vi: 'nơi xa' },
      ruby: [{ base: '遠', reading: 'とお' }]
    },
    {
      kana: 'めずらしい',
      partOfSpeech: 'adjective',
      kanji: '珍しい',
      romaji: 'mezurashii',
      meaning: { en: 'rare, unusual', vi: 'hiếm' },
      ruby: [{ base: '珍', reading: 'めずら' }]
    },
    {
      kana: 'きしゃ',
      partOfSpeech: 'noun',
      kanji: '汽車',
      romaji: 'kisha',
      meaning: { en: 'steam train', vi: 'tàu lửa chạy bằng hơi nước' },
      ruby: [
        { base: '汽', reading: 'き' },
        { base: '車', reading: 'しゃ' }
      ]
    },
    {
      kana: 'きせん',
      partOfSpeech: 'noun',
      kanji: '汽船',
      romaji: 'kisen',
      meaning: { en: 'steamship', vi: 'tàu thủy chạy bằng hơi nước' },
      ruby: [
        { base: '汽', reading: 'き' },
        { base: '船', reading: 'せん' }
      ]
    },
    {
      kana: 'おおぜい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'determiner', vi: 'adjective' },
      kanji: '大勢',
      romaji: 'ōzei',
      meaning: { en: 'many (people)', vi: 'nhiều (người)' },
      ruby: [
        { base: '大', reading: 'おお' },
        { base: '勢', reading: 'ぜい' }
      ]
    },
    {
      kana: 'はこびます',
      partOfSpeech: 'verb',
      kanji: '運びます',
      romaji: 'hakobimasu',
      meaning: { en: 'to carry, to transport', vi: 'vận chuyển' },
      ruby: [{ base: '運', reading: 'はこ' }]
    },
    {
      kana: 'りようします',
      partOfSpeech: 'verb',
      kanji: '利用します',
      romaji: 'riyō shimasu',
      meaning: { en: 'to use, to utilize', vi: 'sử dụng' },
      ruby: [
        { base: '利', reading: 'り' },
        { base: '用', reading: 'よう' }
      ]
    },
    {
      kana: 'じゆうに',
      partOfSpeech: 'adverb',
      kanji: '自由に',
      romaji: 'jiyū ni',
      meaning: { en: 'freely', vi: 'thoải mái, tự do' },
      ruby: [
        { base: '自', reading: 'じ' },
        { base: '由', reading: 'ゆう' }
      ]
    }
  ],
  phrases: [
    {
      kana: 'おきゃくさま、きょうは とくべつな ことを していらっしゃいますか。',
      partOfSpeech: 'expression',
      kanji: 'お客様、今日は 特別な ことを していらっしゃいますか。',
      romaji: 'O-kyaku-sama, kyō wa tokubetsu na koto o shite irasshaimasu ka.',
      meaning: {
        en: 'Guest, are you doing something special today?',
        vi: 'Quý khách hôm nay có làm điều gì đặc biệt không?'
      },
      ruby: [
        { base: '客', reading: 'きゃく' },
        { base: '様', reading: 'さま' },
        { base: '今', reading: 'きょ' },
        { base: '日', reading: 'う' },
        { base: '特', reading: 'とく' },
        { base: '別', reading: 'べつ' }
      ]
    },
    {
      kana: 'まいにち うんどう する ように しています。',
      partOfSpeech: 'expression',
      kanji: '毎日 運動 する ように しています。',
      romaji: 'Mainichi undō suru yō ni shite imasu.',
      meaning: {
        en: 'I make an effort to exercise every day.',
        vi: 'Tôi cố gắng vận động mỗi ngày.'
      },
      ruby: [
        { base: '毎', reading: 'まい' },
        { base: '日', reading: 'にち' },
        { base: '運', reading: 'うん' },
        { base: '動', reading: 'どう' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson36-radio',
      title: { en: 'Exercise at eighty', vi: 'Vận động lúc 80 tuổi' },
      speakers: [
        { id: 'host', name: '司会者' },
        { id: 'yone', name: '小川米' }
      ],
      lines: [
        {
          speakerId: 'host',
          jp: '今日の お客様は 小川米 さん、80歳です。',
          romaji: 'Kyō no o-kyaku-sama wa Ogawa Yone-san, hachijū-sai desu.',
          meaning: {
            en: "Today's guest is Ms. Ogawa Yone, 80 years old.",
            vi: 'Khách mời hôm nay là bà Ogawa Yone, 80 tuổi.'
          },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '客', reading: 'きゃく' },
            { base: '様', reading: 'さま' },
            { base: '小', reading: 'お' },
            { base: '川', reading: 'がわ' },
            { base: '米', reading: 'よね' },
            { base: '歳', reading: 'さい' }
          ]
        },
        {
          speakerId: 'yone',
          jp: 'こんにちは。',
          romaji: 'Konnichiwa.',
          meaning: { en: 'Hello.', vi: 'Xin chào quý vị.' }
        },
        {
          speakerId: 'host',
          jp: '毎日 何か 特別な ことを されていますか。',
          romaji: 'Mainichi nanika tokubetsu na koto o sarete imasu ka.',
          meaning: {
            en: 'Do you do anything special every day?',
            vi: 'Ba có làm điều gì đặc biệt mỗi ngày không?'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '何', reading: 'なに' },
            { base: '特', reading: 'とく' },
            { base: '別', reading: 'べつ' }
          ]
        },
        {
          speakerId: 'yone',
          jp: '毎日 運動する ように しています。水泳や 剣道などです。',
          romaji: 'Mainichi undō suru yō ni shite imasu. Suiei ya kendō nado desu.',
          meaning: {
            en: 'I make an effort to exercise every day - swimming, kendo, and so on.',
            vi: 'Tôi cố gắng vận động mỗi ngày. Bơi, kiếm đạo, v.v.'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '運', reading: 'うん' },
            { base: '動', reading: 'どう' },
            { base: '水', reading: 'すい' },
            { base: '泳', reading: 'およ' },
            { base: '剣', reading: 'けん' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          speakerId: 'host',
          jp: '最近 500メートル 泳げる ように なりました。',
          romaji: 'Saikin go-hyaku mētoru oyogeru yō ni narimashita.',
          meaning: {
            en: 'Recently you have become able to swim 500 meters.',
            vi: 'Gần đây bà đã có thể bơi xa được 500 mét.'
          },
          ruby: [
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'きん' },
            { base: '泳', reading: 'およ' }
          ]
        },
        {
          speakerId: 'yone',
          jp: '食事も 大切に しています。何でも 食べますが、特に 魚が 好きです。',
          romaji:
            'Shokuji mo taisetsu ni shite imasu. Nan demo tabemasu ga, toku ni sakana ga suki desu.',
          meaning: {
            en: 'I also take care with my meals. I eat everything, but I especially like fish.',
            vi: 'Tôi cũng chú ý chuyện ăn uống. Món gì tôi cũng ăn, nhưng đặc biệt thích cá.'
          },
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '大', reading: 'たい' },
            { base: '切', reading: 'せつ' },
            { base: '何', reading: 'なん' },
            { base: '食', reading: 'た' },
            { base: '特', reading: 'とく' },
            { base: '魚', reading: 'さかな' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          speakerId: 'host',
          jp: '本当に すごいですね。来年 フランスへ 行くんですか。',
          romaji: 'Hontō ni sugoi desu ne. Rainen Furansu e iku n desu ka.',
          meaning: {
            en: 'That is truly amazing. Are you going to France next year?',
            vi: 'Thật đáng khâm phục. Sang năm bà định đi đến Pháp à?'
          },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '当', reading: 'とう' },
            { base: '来', reading: 'らい' },
            { base: '年', reading: 'ねん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'yone',
          jp: 'はい。フランス語が 話せる ように 勉強しています。「チャレンジする 気持ち」が 大切です。',
          romaji:
            'Hai. Furansugo ga hanaseru yō ni benkyō shite imasu. 「Charenji suru kimochi」 ga taisetsu desu.',
          meaning: {
            en: 'Yes. I am studying so I can speak French. A spirit of challenge is important.',
            vi: 'Vâng. Tôi đang học để nói được tiếng Pháp. Tinh thần "cái gì cũng thử làm" rất quan trọng.'
          },
          ruby: [
            { base: '語', reading: 'ご' },
            { base: '話', reading: 'はな' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' },
            { base: '気', reading: 'き' },
            { base: '持', reading: 'も' },
            { base: '大', reading: 'おお' },
            { base: '切', reading: 'せつ' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict ように',
      flashcardSentences: [
        {
          jp: 'よく 見える ように、前に 座ります。',
          romaji: 'Yoku mieru yō ni, mae ni suwarimasu.',
          meaning: {
            en: 'I sit at the front so I can see well. (the goal is a state or ability, not a deliberate action)',
            vi: 'Tôi ngồi phía trước để nhìn cho rõ. (mục đích là một trạng thái hay khả năng, không phải hành động chủ ý)'
          },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '前', reading: 'まえ' },
            { base: '座', reading: 'すわ' }
          ]
        },
        {
          jp: '忘れない ように、メモします。',
          romaji: 'Wasurenai yō ni, memo shimasu.',
          meaning: { en: "I take notes so I won't forget.", vi: 'Tôi ghi chú lại để không quên.' },
          ruby: [{ base: '忘', reading: 'わす' }]
        }
      ],
      highlights: ['ように'],
      title: {
        en: 'Purpose with ように (V-dictionary)',
        vi: 'Mục đích với ように (V-nguyên dạng)'
      },
      explanation: {
        en: 'Dictionary form (or ない form) + ように expresses a purpose, usually with potential or non-volitional verbs: 速く 泳げる ように、毎日 練習しています, 忘れない ように、メモします.',
        vi: 'Thể từ điển (hoặc thể ない) + ように chỉ mục đích, thường đi với động từ khả năng hoặc động từ không ý chí: 速く 泳げる ように、毎日 練習しています, 忘れない ように、メモします.'
      },
      explanationRuby: [
        { base: '速', reading: 'はや' },
        { base: '泳', reading: 'およ' },
        { base: '毎', reading: 'まい' },
        { base: '日', reading: 'にち' },
        { base: '練', reading: 'れん' },
        { base: '習', reading: 'しゅう' },
        { base: '忘', reading: 'わす' }
      ],
      examples: [
        {
          jp: '毎日 練習して 泳げる ように しています。',
          romaji: 'Mainichi renshū shite oyogeru yō ni shite imasu.',
          meaning: {
            en: 'I practice every day so I can swim well.',
            vi: 'Hàng ngày tôi luyện tập để có thể bơi được.'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '練', reading: 'れん' },
            { base: '習', reading: 'しゅう' },
            { base: '泳', reading: 'およ' }
          ]
        },
        {
          jp: '忘れない ように メモします。',
          romaji: 'Wasurenai yō ni memo shimasu.',
          meaning: { en: 'I take notes so I will not forget.', vi: 'Tôi ghi chú để không quên.' },
          ruby: [{ base: '忘', reading: 'わす' }]
        }
      ]
    },
    {
      pattern: 'V-dict / ない ようになりました',
      answers: {
        examples: [
          {
            jp: 'はい、やっと 弾ける ようになりました。',
            romaji: 'Hai, yatto hikeru yō ni narimashita.',
            meaning: {
              en: 'Yes, I can finally play it.',
              vi: 'Rồi, cuối cùng tôi cũng chơi được.'
            },
            ruby: [{ base: '弾', reading: 'ひ' }]
          },
          {
            jp: 'いいえ、まだ 弾けません。',
            romaji: 'Iie, mada hikemasen.',
            meaning: { en: "No, I still can't play it.", vi: 'Chưa, tôi vẫn chưa chơi được.' },
            ruby: [{ base: '弾', reading: 'ひ' }]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '日本語が 話せる ように なりました。',
          romaji: 'Nihongo ga hanaseru yō ni narimashita.',
          meaning: { en: "I've become able to speak Japanese.", vi: 'Tôi đã nói được tiếng Nhật.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '話', reading: 'はな' }
          ]
        },
        {
          jp: '最近 朝ごはんを 食べなく なりました。',
          romaji: 'Saikin asagohan o tabenaku narimashita.',
          meaning: {
            en: "Lately I've stopped eating breakfast.",
            vi: 'Dạo này tôi không còn ăn sáng nữa.'
          },
          ruby: [
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'きん' },
            { base: '朝', reading: 'あさ' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      highlights: ['ように', 'なり', 'ました'],
      title: {
        en: 'Change of ability or habit (ようになりました)',
        vi: 'Thay đổi khả năng/thói quen (ようになりました)'
      },
      explanation: {
        en: 'ように なりました marks a change into a new ability or habit: やっと 自転車に 乗れる ように なりました. For "no longer", use ～なく なりました: 最近 あまり テレビを 見なく なりました.',
        vi: 'ように なりました đánh dấu sự thay đổi sang khả năng hoặc thói quen mới: やっと 自転車に 乗れる ように なりました. Muốn nói "không còn ~ nữa" thì dùng ～なく なりました: 最近 あまり テレビを 見なく なりました.'
      },
      explanationRuby: [
        { base: '自', reading: 'じ' },
        { base: '転', reading: 'てん' },
        { base: '車', reading: 'しゃ' },
        { base: '乗', reading: 'の' },
        { base: '最', reading: 'さい' },
        { base: '近', reading: 'きん' },
        { base: '見', reading: 'み' }
      ],
      examples: [
        {
          jp: 'やっと 自転車に 乗れる ようになりました。',
          romaji: 'Yatto jitensha ni noreru yō ni narimashita.',
          meaning: {
            en: 'I have finally become able to ride a bicycle.',
            vi: 'Cuối cùng tôi cũng đi được xe đạp.'
          },
          ruby: [
            { base: '自', reading: 'じ' },
            { base: '転', reading: 'てん' },
            { base: '車', reading: 'しゃ' },
            { base: '乗', reading: 'の' }
          ]
        },
        {
          jp: 'ショパンの 曲が 弾ける ようになりましたか。',
          romaji: 'Sho pan no kyoku ga hikeru yō ni narimashita ka.',
          meaning: {
            en: 'Have you become able to play Chopin pieces?',
            vi: 'Anh/chị đã đánh được bản nhạc của Chopin chưa?'
          },
          ruby: [
            { base: '曲', reading: 'きょく' },
            { base: '弾', reading: 'ひ' }
          ]
        },
        {
          jp: '……いいえ、まだ 弾けません。',
          romaji: '……Iie, mada hikemasen.',
          meaning: {
            en: '...No, I still cannot play them.',
            vi: '...Chưa, tôi vẫn chưa đánh được.'
          },
          ruby: [{ base: '弾', reading: 'ひ' }]
        }
      ]
    },
    {
      pattern: 'V-dict / ない ように (request)',
      flashcardSentences: [
        {
          jp: '甘い ものを 食べない ように して います。',
          romaji: 'Amai mono o tabenai yō ni shite imasu.',
          meaning: { en: 'I try not to eat sweets.', vi: 'Tôi cố gắng không ăn đồ ngọt.' },
          ruby: [
            { base: '甘', reading: 'あま' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: '毎日 野菜を 食べる ように して います。',
          romaji: 'Mainichi yasai o taberu yō ni shite imasu.',
          meaning: { en: 'I try to eat vegetables every day.', vi: 'Tôi cố gắng ăn rau mỗi ngày.' },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '野', reading: 'や' },
            { base: '菜', reading: 'さい' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      highlights: ['ように'],
      title: { en: 'Gentle request with ように', vi: 'Nhờ nhẹ nhàng với ように' },
      explanation: {
        en: 'ように asks someone to try to do (or not do) something - softer than てください for commands: 野菜を たくさん 食べる ように してください. Do not use for immediate on-the-spot requests like passing salt.',
        vi: 'ように nhờ cố gắng làm (hoặc không làm) - nhẹ hơn てください: 野菜を たくさん 食べる ように してください. Không dùng khi nhờ ngay tại chỗ như lấy muối.'
      },
      explanationRuby: [
        { base: '野', reading: 'や' },
        { base: '菜', reading: 'さい' },
        { base: '食', reading: 'しょく' },
        { base: '野', reading: 'や' },
        { base: '菜', reading: 'さい' },
        { base: '食', reading: 'しょく' }
      ],
      examples: [
        {
          jp: '遅刻しない ように してください。',
          romaji: 'Chikoku shinai yō ni shite kudasai.',
          meaning: { en: 'Please try not to be late.', vi: 'Xin đừng đến muộn.' },
          ruby: [
            { base: '遅', reading: 'ち' },
            { base: '刻', reading: 'こく' }
          ]
        },
        {
          jp: 'もっと 野菜を 食べる ように してください。',
          romaji: 'Motto yasai o taberu yō ni shite kudasai.',
          meaning: {
            en: 'Please try to eat more vegetables.',
            vi: 'Anh/chị cố gắng ăn nhiều rau hơn.'
          },
          ruby: [
            { base: '野', reading: 'や' },
            { base: '菜', reading: 'さい' },
            { base: '食', reading: 'しょく' }
          ]
        }
      ]
    },
    {
      pattern: 'na-adj / N + だから',
      flashcardSentences: [
        {
          jp: 'きょうは 日曜日だから、銀行は 休みです。',
          romaji: 'Kyō wa nichiyōbi da kara, ginkō wa yasumi desu.',
          meaning: {
            en: "It's Sunday today, so the bank is closed.",
            vi: 'Hôm nay là Chủ nhật nên ngân hàng nghỉ.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '休', reading: 'やす' }
          ]
        }
      ],
      highlights: ['だから', 'ですから'],
      title: {
        en: 'Reason with na-adjectives and nouns (だから)',
        vi: 'Nêu lý do với tính từ な và danh từ (だから)'
      },
      explanation: {
        en: 'A na-adjective or noun takes だ before から in plain speech and です in polite speech: 静かだから / 静かですから, 雨だから / 雨ですから. Do not say 静かなから. An い-adjective goes straight before から: 高いから.',
        vi: 'Tính từ な và danh từ thêm だ trước から khi nói thân mật, thêm です khi nói lịch sự: 静かだから / 静かですから, 雨だから / 雨ですから. Không nói 静かなから. Tính từ い thì đặt thẳng trước から: 高いから.'
      },
      explanationRuby: [
        { base: '静', reading: 'しず' },
        { base: '静', reading: 'しず' },
        { base: '雨', reading: 'あめ' },
        { base: '雨', reading: 'あめ' },
        { base: '静', reading: 'しず' },
        { base: '高', reading: 'たか' }
      ],
      examples: [
        {
          jp: 'この 図書館は 静かだから、よく ここで 勉強します。',
          romaji: 'Kono toshokan wa shizuka da kara, yoku koko de benkyō shimasu.',
          meaning: {
            en: 'This library is quiet, so I often study here.',
            vi: 'Thư viện này yên tĩnh nên tôi hay học ở đây.'
          },
          ruby: [
            { base: '図', reading: 'と' },
            { base: '書', reading: 'しょ' },
            { base: '館', reading: 'かん' },
            { base: '静', reading: 'しず' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' }
          ]
        },
        {
          jp: 'あしたは 休みですから、ゆっくり 寝ます。',
          romaji: 'Ashita wa yasumi desu kara, yukkuri nemasu.',
          meaning: {
            en: 'Tomorrow is a day off, so I will sleep in.',
            vi: 'Ngày mai được nghỉ nên tôi sẽ ngủ thoải mái.'
          },
          ruby: [
            { base: '休', reading: 'やす' },
            { base: '寝', reading: 'ね' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson36-transport',
      title: { en: 'How people traveled long ago', vi: 'Ngày xưa người ta đi lại thế nào' },
      titleJp: '昔の 乗り物',
      titleRuby: [
        { base: '昔', reading: 'むかし' },
        { base: '乗', reading: 'の' },
        { base: '物', reading: 'もの' }
      ],
      lines: [
        {
          jp: '昔は 汽車や 汽船が 大勢の 人を 運びました。',
          romaji: 'Mukashi wa kisha ya kisen ga ōzei no hito o hakobimashita.',
          meaning: {
            en: 'Long ago, steam trains and ships carried many people.',
            vi: 'Ngày xưa tàu hỏa và tàu thủy vận chuyển rất đông người.'
          },
          ruby: [
            { base: '昔', reading: 'むかし' },
            { base: '汽', reading: 'き' },
            { base: '車', reading: 'しゃ' },
            { base: '汽', reading: 'き' },
            { base: '船', reading: 'せん' },
            { base: '大', reading: 'おお' },
            { base: '勢', reading: 'ぜい' },
            { base: '人', reading: 'ひと' },
            { base: '運', reading: 'うん' }
          ]
        },
        {
          jp: '今は 新しい 乗り物を 自由に 利用できます。',
          romaji: 'Ima wa atarashii norimono o jiyū ni riyō dekimasu.',
          meaning: {
            en: 'Now we can use new vehicles freely.',
            vi: 'Bây giờ có thể sử dụng phương tiện mới một cách thoải mái.'
          },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '新', reading: 'あたら' },
            { base: '乗', reading: 'の' },
            { base: '物', reading: 'もの' },
            { base: '自', reading: 'じ' },
            { base: '由', reading: 'ゆう' },
            { base: '利', reading: 'り' },
            { base: '用', reading: 'よう' }
          ]
        },
        {
          jp: '遠くへ 行きたい 人は できるだけ 早く 出発する ように しています。',
          romaji: 'Tōku e ikitai hito wa dekiru dake hayaku shuppatsu suru yō ni shite imasu.',
          meaning: {
            en: 'People who want to go far try to leave as early as they can.',
            vi: 'Người muốn đi xa cố gắng xuất phát sớm nhất có thể.'
          },
          ruby: [
            { base: '遠', reading: 'とお' },
            { base: '行', reading: 'い' },
            { base: '人', reading: 'ひと' },
            { base: '早', reading: 'はや' },
            { base: '出', reading: 'しゅっ' },
            { base: '発', reading: 'ぱつ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What carried many people long ago?',
            vi: 'Ngày xưa phương tiện nào chở nhiều người?'
          },
          jp: '昔は 何が 大勢の 人を 運びましたか。',
          ruby: [
            { base: '昔', reading: 'むかし' },
            { base: '何', reading: 'なに' },
            { base: '大', reading: 'おお' },
            { base: '勢', reading: 'ぜい' },
            { base: '人', reading: 'ひと' },
            { base: '運', reading: 'はこ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Steam trains and ships', vi: 'Tàu hỏa và tàu thủy' },
              jp: '汽車や 汽船',
              ruby: [
                { base: '汽', reading: 'き' },
                { base: '車', reading: 'しゃ' },
                { base: '汽', reading: 'き' },
                { base: '船', reading: 'せん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Overnight buses only', vi: 'Chỉ xe buýt đêm' },
              jp: '夜行バスだけ',
              ruby: [
                { base: '夜', reading: 'や' },
                { base: '行', reading: 'こう' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Rice cookers', vi: 'Nồi cơm điện' },
              jp: '炊飯器',
              ruby: [
                { base: '炊', reading: 'すい' },
                { base: '飯', reading: 'はん' },
                { base: '器', reading: 'き' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Ski resorts', vi: 'Khu trượt tuyết' },
              jp: 'スキー場',
              ruby: [{ base: '場', reading: 'じょう' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What do people who want to go far try to do?',
            vi: 'Người muốn đi xa cố gắng làm gì?'
          },
          jp: '遠くへ 行きたい 人は どう しますか。',
          ruby: [
            { base: '遠', reading: 'とお' },
            { base: '行', reading: 'い' },
            { base: '人', reading: 'ひと' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Leave as early as possible', vi: 'Xuất phát sớm nhất có thể' },
              jp: 'できるだけ 早く 出発します',
              ruby: [
                { base: '早', reading: 'はや' },
                { base: '出', reading: 'しゅっ' },
                { base: '発', reading: 'ぱつ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Save money every week', vi: 'Tiết kiệm tiền mỗi tuần' },
              jp: '毎週 お金を ためます',
              ruby: [
                { base: '毎', reading: 'まい' },
                { base: '週', reading: 'しゅう' },
                { base: '金', reading: 'かね' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Eat rotten food', vi: 'Ăn thức ăn hỏng' },
              jp: '腐った 物を 食べます',
              ruby: [
                { base: '腐', reading: 'くさ' },
                { base: '物', reading: 'もの' },
                { base: '食', reading: 'た' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Study French', vi: 'Học tiếng Pháp' },
              jp: 'フランス語を 勉強します',
              ruby: [
                { base: '語', reading: 'ご' },
                { base: '勉', reading: 'べん' },
                { base: '強', reading: 'きょう' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Healthy habits', vi: 'Sinh hoạt lành mạnh' },
      introTerm: {
        jp: '健康',
        ruby: [
          { base: '健', reading: 'けん' },
          { base: '康', reading: 'こう' }
        ]
      },
      layout: 'stacked',
      rows: [
        {
          jp: '生活 リズム',
          ruby: [
            { base: '生', reading: 'せい' },
            { base: '活', reading: 'かつ' }
          ],
          meaning: { en: 'Regular daily rhythm', vi: 'Sinh hoạt đúng giờ giấc' }
        },
        {
          jp: '早寝 早起',
          ruby: [
            { base: '早', reading: 'はや' },
            { base: '寝', reading: 'ね' },
            { base: '早', reading: 'はや' },
            { base: '起', reading: 'お' }
          ],
          meaning: { en: 'Early to bed, early to rise', vi: 'Ngủ sớm, dậy sớm' }
        },
        {
          jp: '運動・スポーツ',
          ruby: [
            { base: '運', reading: 'うん' },
            { base: '動', reading: 'どう' }
          ],
          meaning: { en: 'Exercise and sports', vi: 'Vận động / chơi thể thao' }
        },
        {
          jp: 'よく 歩く',
          ruby: [{ base: '歩', reading: 'ある' }],
          meaning: { en: 'Walk a lot', vi: 'Đi bộ nhiều' }
        },
        {
          jp: 'バランスの いい 食事',
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' }
          ],
          meaning: { en: 'Balanced meals', vi: 'Ăn đảm bảo cân bằng dinh dưỡng' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          kana: 'ショパン',
          partOfSpeech: 'noun',
          romaji: 'Sho pan',
          meaning: {
            en: 'Chopin (Polish composer, 1810-1849)',
            vi: 'Chopin, nhà soạn nhạc người Ba Lan (1810-1849)'
          }
        }
      ]
    }
  ]
};
