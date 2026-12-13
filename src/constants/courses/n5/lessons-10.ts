import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 10 (あります/います existence, location に, position の). */
export const n5Lesson10: Lesson = {
  id: 'lesson-10',
  number: 10,
  title: {
    en: 'Things and places',
    vi: 'Sự vật và vị trí'
  },
  focus: {
    en: 'Say what or who exists somewhere with あります/います, and describe where things are with location words.',
    vi: 'Nói cái gì hoặc ai ở đâu bằng あります/います, và mô tả vị trí bằng từ chỉ hướng.'
  },
  vocab: [
    {
      kana: 'あります',
      partOfSpeech: 'verb',
      romaji: 'arimasu',
      meaning: { en: 'to exist, to be (things)', vi: 'ở (tồn tại, dùng cho đồ vật)' }
    },
    {
      kana: 'います',
      partOfSpeech: 'verb',
      romaji: 'imasu',
      meaning: {
        en: 'to exist, to be (people, animals)',
        vi: 'ở (tồn tại, dùng cho người và động vật)'
      }
    },
    {
      kana: 'いろいろ [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      romaji: 'iroiro [na]',
      meaning: { en: 'various', vi: 'nhiều loại, đa dạng' }
    },
    {
      kana: 'おとこの ひと',
      partOfSpeech: 'noun',
      kanji: '男の 人',
      romaji: 'otoko no hito',
      meaning: { en: 'man', vi: 'người đàn ông' },
      ruby: [
        { base: '男', reading: 'おとこ' },
        { base: '人', reading: 'ひと' }
      ]
    },
    {
      kana: 'おんなの ひと',
      partOfSpeech: 'noun',
      kanji: '女の 人',
      romaji: 'onna no hito',
      meaning: { en: 'woman', vi: 'người đàn bà' },
      ruby: [
        { base: '女', reading: 'おんな' },
        { base: '人', reading: 'ひと' }
      ]
    },
    {
      kana: 'おとこの こ',
      partOfSpeech: 'noun',
      kanji: '男の 子',
      romaji: 'otoko no ko',
      meaning: { en: 'boy', vi: 'cậu con trai' },
      ruby: [
        { base: '男', reading: 'おとこ' },
        { base: '子', reading: 'こ' }
      ]
    },
    {
      kana: 'おんなの こ',
      partOfSpeech: 'noun',
      kanji: '女の 子',
      romaji: 'onna no ko',
      meaning: { en: 'girl', vi: 'cô con gái' },
      ruby: [
        { base: '女', reading: 'おんな' },
        { base: '子', reading: 'こ' }
      ]
    },
    {
      kana: 'いぬ',
      partOfSpeech: 'noun',
      kanji: '犬',
      romaji: 'inu',
      meaning: { en: 'dog', vi: 'chó' },
      ruby: [{ base: '犬', reading: 'いぬ' }]
    },
    {
      kana: 'ねこ',
      partOfSpeech: 'noun',
      kanji: '猫',
      romaji: 'neko',
      meaning: { en: 'cat', vi: 'mèo' },
      ruby: [{ base: '猫', reading: 'ねこ' }]
    },
    {
      kana: 'パンダ',
      partOfSpeech: 'noun',
      romaji: 'panda',
      meaning: { en: 'panda', vi: 'gấu trúc' }
    },
    {
      kana: 'ぞう',
      partOfSpeech: 'noun',
      kanji: '象',
      romaji: 'zō',
      meaning: { en: 'elephant', vi: 'voi' },
      ruby: [{ base: '象', reading: 'ぞう' }]
    },
    {
      kana: 'き',
      partOfSpeech: 'noun',
      kanji: '木',
      romaji: 'ki',
      meaning: { en: 'tree, wood', vi: 'cây, gỗ' },
      ruby: [{ base: '木', reading: 'き' }]
    },
    {
      kana: 'もの',
      partOfSpeech: 'noun',
      kanji: '物',
      romaji: 'mono',
      meaning: { en: 'thing', vi: 'vật, đồ vật' },
      ruby: [{ base: '物', reading: 'もの' }]
    },
    {
      kana: 'でんち',
      partOfSpeech: 'noun',
      kanji: '電池',
      romaji: 'denchi',
      meaning: { en: 'battery', vi: 'pin' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '池', reading: 'ち' }
      ]
    },
    {
      kana: 'はこ',
      partOfSpeech: 'noun',
      kanji: '箱',
      romaji: 'hako',
      meaning: { en: 'box', vi: 'hộp' },
      ruby: [{ base: '箱', reading: 'はこ' }]
    },
    {
      kana: 'スイッチ',
      partOfSpeech: 'noun',
      romaji: 'suitchi',
      meaning: { en: 'switch', vi: 'công tắc' }
    },
    {
      kana: 'れいぞうこ',
      partOfSpeech: 'noun',
      kanji: '冷蔵庫',
      romaji: 'reizōko',
      meaning: { en: 'refrigerator', vi: 'tủ lạnh' },
      ruby: [
        { base: '冷', reading: 'れい' },
        { base: '蔵', reading: 'ぞう' },
        { base: '庫', reading: 'こ' }
      ]
    },
    {
      kana: 'テーブル',
      partOfSpeech: 'noun',
      romaji: 'tēburu',
      meaning: { en: 'table', vi: 'bàn ăn, bàn' }
    },
    {
      kana: 'ベッド',
      partOfSpeech: 'noun',
      romaji: 'beddo',
      meaning: { en: 'bed', vi: 'giường' }
    },
    {
      kana: 'たな',
      partOfSpeech: 'noun',
      kanji: '棚',
      romaji: 'tana',
      meaning: { en: 'shelf', vi: 'giá sách, kệ sách' },
      ruby: [{ base: '棚', reading: 'たな' }]
    },
    {
      kana: 'ドア',
      partOfSpeech: 'noun',
      romaji: 'doa',
      meaning: { en: 'door', vi: 'cửa' }
    },
    {
      kana: 'まど',
      partOfSpeech: 'noun',
      kanji: '窓',
      romaji: 'mado',
      meaning: { en: 'window', vi: 'cửa sổ' },
      ruby: [{ base: '窓', reading: 'まど' }]
    },
    {
      kana: 'ポスト',
      partOfSpeech: 'noun',
      romaji: 'posuto',
      meaning: { en: 'mailbox', vi: 'hộp thư, hòm thư' }
    },
    {
      kana: 'ビル',
      partOfSpeech: 'noun',
      romaji: 'biru',
      meaning: { en: 'building', vi: 'tòa nhà' }
    },
    {
      kana: 'ATM',
      partOfSpeech: 'noun',
      romaji: 'ATM',
      meaning: { en: 'ATM', vi: 'máy rút tiền tự động' }
    },
    {
      kana: 'コンビニ',
      partOfSpeech: 'noun',
      romaji: 'konbini',
      meaning: { en: 'convenience store', vi: 'cửa hàng tiện lợi' }
    },
    {
      kana: 'こうえん',
      partOfSpeech: 'noun',
      kanji: '公園',
      romaji: 'kōen',
      meaning: { en: 'park', vi: 'công viên' },
      ruby: [
        { base: '公', reading: 'こう' },
        { base: '園', reading: 'えん' }
      ]
    },
    {
      kana: 'きっさてん',
      partOfSpeech: 'noun',
      kanji: '喫茶店',
      romaji: 'kissaten',
      meaning: { en: 'coffee shop, cafe', vi: 'quán giải khát, quán cà phê' },
      ruby: [
        { base: '喫', reading: 'きっ' },
        { base: '茶', reading: 'さ' },
        { base: '店', reading: 'てん' }
      ]
    },
    {
      kana: '～や',
      partOfSpeech: 'suffix',
      kanji: '～屋',
      romaji: '~ya',
      meaning: { en: '~ shop (suffix)', vi: 'hiệu ~, cửa hàng ~' },
      ruby: [{ base: '屋', reading: 'や' }]
    },
    {
      kana: 'のりば',
      partOfSpeech: 'noun',
      kanji: '乗り場',
      romaji: 'noriba',
      meaning: { en: 'boarding place, stop', vi: 'điểm đón (tắc-xi, tàu...)' },
      ruby: [
        { base: '乗', reading: 'の' },
        { base: '場', reading: 'ば' }
      ]
    },
    {
      kana: 'けん',
      partOfSpeech: 'noun',
      kanji: '県',
      romaji: 'ken',
      meaning: { en: 'prefecture', vi: 'tỉnh (đơn vị hành chính)' },
      ruby: [{ base: '県', reading: 'けん' }]
    },
    {
      kana: 'うえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '上',
      romaji: 'ue',
      meaning: { en: 'on, above (position)', vi: 'phía trên, bên trên' },
      ruby: [{ base: '上', reading: 'うえ' }]
    },
    {
      kana: 'した',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '下',
      romaji: 'shita',
      meaning: { en: 'under, below (position)', vi: 'phía dưới, bên dưới' },
      ruby: [{ base: '下', reading: 'した' }]
    },
    {
      kana: 'まえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      kanji: '前',
      romaji: 'mae',
      meaning: { en: 'in front (position)', vi: 'phía trước, đằng trước' },
      ruby: [{ base: '前', reading: 'まえ' }]
    },
    {
      kana: 'うしろ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      romaji: 'ushiro',
      meaning: { en: 'behind (position)', vi: 'phía sau, đằng sau' }
    },
    {
      kana: 'みぎ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      kanji: '右',
      romaji: 'migi',
      meaning: { en: 'right', vi: 'bên phải' },
      ruby: [{ base: '右', reading: 'みぎ' }]
    },
    {
      kana: 'ひだり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      kanji: '左',
      romaji: 'hidari',
      meaning: { en: 'left', vi: 'bên trái' },
      ruby: [{ base: '左', reading: 'ひだり' }]
    },
    {
      kana: 'なか',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '中',
      romaji: 'naka',
      meaning: { en: 'inside (position)', vi: 'bên trong' },
      ruby: [{ base: '中', reading: 'なか' }]
    },
    {
      kana: 'そと',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '外',
      romaji: 'soto',
      meaning: { en: 'outside (position)', vi: 'bên ngoài' },
      ruby: [{ base: '外', reading: 'そと' }]
    },
    {
      kana: 'となり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'expression', vi: 'adverb' },
      kanji: '隣',
      romaji: 'tonari',
      meaning: { en: 'next to', vi: 'bên cạnh' },
      ruby: [{ base: '隣', reading: 'となり' }]
    },
    {
      kana: 'ちかく',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adjective' },
      kanji: '近く',
      romaji: 'chikaku',
      meaning: { en: 'nearby, the vicinity', vi: 'ở gần, khu vực gần' },
      ruby: [{ base: '近', reading: 'ちか' }]
    },
    {
      kana: 'あいだ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '間',
      romaji: 'aida',
      meaning: { en: 'between (two things)', vi: 'ở giữa (hai vật)' },
      ruby: [{ base: '間', reading: 'あいだ' }]
    },
    {
      kana: '～や ～[など]',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      romaji: '~ya ~[nado]',
      meaning: { en: '~ and ~, [and so on]', vi: '~ và ~, [v.v.]' }
    },
    {
      kana: 'ナンプラー',
      partOfSpeech: 'noun',
      romaji: 'nanpurā',
      meaning: { en: 'fish sauce (nampla)', vi: 'nước mắm' }
    },
    {
      kana: 'コーナー',
      partOfSpeech: 'noun',
      romaji: 'kōnā',
      meaning: { en: 'corner section (in a store)', vi: 'góc, khu vực (trong siêu thị)' }
    }
  ],
  phrases: [
    {
      kana: '[どうも] すみません。',
      partOfSpeech: 'expression',
      romaji: '[Dōmo] sumimasen.',
      meaning: { en: 'Thank you. / Excuse me.', vi: 'Cám ơn. / Xin lỗi.' }
    },
    {
      kana: 'いちばん した',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adverb' },
      kanji: '一番 下',
      romaji: 'Ichiban shita',
      meaning: { en: 'bottommost, on the lowest shelf', vi: 'ở dưới cùng' },
      ruby: [
        { base: '一', reading: 'いち' },
        { base: '番', reading: 'ばん' },
        { base: '下', reading: 'した' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson10-store-directions',
      title: { en: 'Finding the supermarket', vi: 'Hỏi đường đến siêu thị' },
      speakers: [
        { id: 'tom', name: 'トム' },
        { id: 'passerby', name: '通行人' }
      ],
      lines: [
        {
          speakerId: 'tom',
          jp: 'すみません。アジアストアは どこですか。',
          romaji: 'Sumimasen. Ajia Sutoa wa doko desu ka.',
          meaning: {
            en: 'Excuse me. Where is Asia Store?',
            vi: 'Xin lỗi. Siêu thị Asia ở đâu ạ?'
          }
        },
        {
          speakerId: 'passerby',
          jp: 'アジアストアですか。あそこに 白い ビルが ありますね。',
          romaji: 'Ajia Sutoa desu ka. Asoko ni shiroi biru ga arimasu ne.',
          meaning: {
            en: 'Asia Store? There is a white building over there, right?',
            vi: 'Siêu thị Asia ấy à? Anh thấy tòa nhà trắng ở đằng kia không?'
          },
          ruby: [{ base: '白', reading: 'しろ' }]
        },
        {
          speakerId: 'passerby',
          jp: 'その ビルの 中に あります。',
          romaji: 'Sono biru no naka ni arimasu.',
          meaning: { en: 'It is inside that building.', vi: 'Ở trong tòa nhà đó.' },
          ruby: [{ base: '中', reading: 'なか' }]
        },
        {
          speakerId: 'tom',
          jp: 'そうですか。どうも すみません。',
          romaji: 'Sō desu ka. Dōmo sumimasen.',
          meaning: { en: 'I see. Thank you very much.', vi: 'Thế ạ. Cám ơn chị.' }
        },
        {
          speakerId: 'passerby',
          jp: 'いいえ。',
          romaji: 'Iie.',
          meaning: { en: 'Not at all.', vi: 'Không có gì.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-nampla',
      title: { en: 'Looking for fish sauce', vi: 'Tìm nước mắm' },
      speakers: [
        { id: 'tom', name: 'トム' },
        { id: 'clerk', name: '店員' }
      ],
      lines: [
        {
          speakerId: 'tom',
          jp: 'すみません。ここに ナンプラーは ありますか。',
          romaji: 'Sumimasen. Koko ni nanpurā wa arimasu ka.',
          meaning: {
            en: 'Excuse me. Is there fish sauce here?',
            vi: 'Chị ơi, ở đây có nước mắm không ạ?'
          }
        },
        {
          speakerId: 'clerk',
          jp: 'はい、あります。あちらに タイの コーナーが あります。',
          romaji: 'Hai, arimasu. Achira ni Tai no kōnā ga arimasu.',
          meaning: {
            en: 'Yes, there is. Over there is a Thai food section.',
            vi: 'Có ạ. Ở đằng kia có góc bán đồ ăn Thái Lan.'
          }
        },
        {
          speakerId: 'clerk',
          jp: 'ナンプラーは 一番 下の 棚に あります。',
          romaji: 'Nanpurā wa ichiban shita no tana ni arimasu.',
          meaning: {
            en: 'Fish sauce is on the bottom shelf.',
            vi: 'Nước mắm ở kệ dưới cùng.'
          },
          ruby: [
            { base: '一', reading: 'いち' },
            { base: '番', reading: 'ばん' },
            { base: '下', reading: 'した' },
            { base: '棚', reading: 'たな' }
          ]
        },
        {
          speakerId: 'tom',
          jp: 'わかりました。ありがとう ございます。',
          romaji: 'Wakarimashita. Arigatō gozaimasu.',
          meaning: { en: 'I understand. Thank you.', vi: 'Tôi biết rồi. Cám ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-building',
      title: { en: 'ATM in the building', vi: 'ATM trong tòa nhà' },
      speakers: [
        { id: 'lin', name: 'リン' },
        { id: 'ken', name: 'ケン' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'この ビルに ATMは ありますか。',
          romaji: 'Kono biru ni ATM wa arimasu ka.',
          meaning: {
            en: 'Is there an ATM in this building?',
            vi: 'Trong tòa nhà này có ATM không?'
          }
        },
        {
          speakerId: 'ken',
          jp: 'はい、2階に あります。',
          romaji: 'Hai, ni-kai ni arimasu.',
          meaning: { en: 'Yes, on the 2nd floor.', vi: 'Có, ở tầng 2.' },
          ruby: [{ base: '階', reading: 'かい' }]
        },
        {
          speakerId: 'lin',
          jp: '事務所は どこですか。',
          romaji: 'Jimusho wa doko desu ka.',
          meaning: { en: 'Where is the office?', vi: 'Văn phòng ở đâu?' },
          ruby: [
            { base: '事', reading: 'じ' },
            { base: '務', reading: 'む' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          speakerId: 'ken',
          jp: '3階に あります。木村さんも いますよ。',
          romaji: 'San-kai ni arimasu. Kimura-san mo imasu yo.',
          meaning: {
            en: 'On the 3rd floor. Kimura-san is there too.',
            vi: 'Ở tầng 3. Chị Kimura cũng ở đó nhé.'
          },
          ruby: [
            { base: '階', reading: 'かい' },
            { base: '木', reading: 'き' },
            { base: '村', reading: 'むら' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が あります / います',
      flashcardSentences: [
        {
          jp: 'あ、猫が います。',
          romaji: 'A, neko ga imasu.',
          meaning: { en: "Oh, there's a cat.", vi: 'Ồ, có con mèo kìa.' },
          ruby: [{ base: '猫', reading: 'ねこ' }]
        },
        {
          jp: 'あ、コンビニが あります。',
          romaji: 'A, konbini ga arimasu.',
          meaning: { en: "Oh, there's a convenience store.", vi: 'Ồ, có cửa hàng tiện lợi kìa.' }
        }
      ],
      highlights: ['が', 'あります', 'います'],
      title: { en: 'Existence (あります / います)', vi: 'Sự tồn tại (あります / います)' },
      explanation: {
        en: 'Use あります for things, plants and places. Use います for people and animals. Both mean "there is" or "there are".',
        vi: 'Dùng あります cho đồ vật, cây cối, địa điểm. Dùng います cho người và động vật. Cả hai nghĩa "có" (tồn tại).'
      },
      examples: [
        {
          jp: 'コンビニが あります。',
          romaji: 'Konbini ga arimasu.',
          meaning: { en: 'There is a convenience store.', vi: 'Có cửa hàng tiện lợi.' }
        },
        {
          jp: '公園に 木が あります。',
          romaji: 'Kōen ni ki ga arimasu.',
          meaning: { en: 'There are trees in the park.', vi: 'Trong công viên có cây.' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '木', reading: 'き' }
          ]
        },
        {
          jp: '男の 人が います。',
          romaji: 'Otoko no hito ga imasu.',
          meaning: { en: 'There is a man.', vi: 'Có người đàn ông.' },
          ruby: [
            { base: '男', reading: 'おとこ' },
            { base: '人', reading: 'ひと' }
          ]
        },
        {
          jp: '犬が います。',
          romaji: 'Inu ga imasu.',
          meaning: { en: 'There is a dog.', vi: 'Có con chó.' },
          ruby: [{ base: '犬', reading: 'いぬ' }]
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      flashcardSentences: [
        {
          jp: '公園に 子供が います。',
          romaji: 'Kōen ni kodomo ga imasu.',
          meaning: { en: 'There are children in the park.', vi: 'Có mấy đứa trẻ ở công viên.' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' }
          ]
        },
        {
          jp: '公園に 木が あります。',
          romaji: 'Kōen ni ki ga arimasu.',
          meaning: { en: 'There are trees in the park.', vi: 'Trong công viên có cây.' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '木', reading: 'き' }
          ]
        },
        {
          jp: '箱の 中に 何が ありますか。',
          romaji: 'Hako no naka ni nani ga arimasu ka.',
          meaning: { en: "What's in the box?", vi: 'Trong hộp có gì?' },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '中', reading: 'なか' },
            { base: '何', reading: 'なに' }
          ]
        },
        {
          jp: '教室に だれが いますか。',
          romaji: 'Kyōshitsu ni dare ga imasu ka.',
          meaning: { en: 'Who is in the classroom?', vi: 'Trong lớp học có ai?' },
          ruby: [
            { base: '教', reading: 'きょう' },
            { base: '室', reading: 'しつ' }
          ]
        }
      ],
      highlights: ['に', 'が', 'あります', 'います', '何', 'だれ', 'か'],
      title: { en: 'Something at a place (に)', vi: 'Cái gì ở đâu (に)' },
      explanation: {
        en: 'Add に to mark where something exists. Ask about things with 何が ありますか; ask about people with だれが いますか. Question words take が, not は.',
        vi: 'Thêm に để chỉ nơi có sự vật. Hỏi đồ vật: 何が ありますか; hỏi người: だれが いますか. Từ nghi vấn đi với が, không dùng は.'
      },
      explanationRuby: [
        { base: '何', reading: 'なに' },
        { base: '何', reading: 'なに' }
      ],
      examples: [
        {
          jp: '私の 部屋に 机が あります。',
          romaji: 'Watashi no heya ni tsukue ga arimasu.',
          meaning: { en: 'There is a desk in my room.', vi: 'Trong phòng tôi có bàn.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '机', reading: 'つくえ' }
          ]
        },
        {
          jp: '事務所に ミラーさんが います。',
          romaji: 'Jimusho ni Mirā-san ga imasu.',
          meaning: { en: 'Mr. Miller is in the office.', vi: 'Anh Miller ở văn phòng.' },
          ruby: [
            { base: '事', reading: 'じ' },
            { base: '務', reading: 'む' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          jp: '地下に 何が ありますか。',
          romaji: 'Chika ni nani ga arimasu ka.',
          meaning: { en: 'What is in the basement?', vi: 'Ở tầng hầm có cái gì?' },
          dialogueGroup: 'basement',
          ruby: [
            { base: '地', reading: 'ち' },
            { base: '下', reading: 'か' },
            { base: '何', reading: 'なに' }
          ]
        },
        {
          jp: 'レストランが あります。',
          romaji: 'Resutoran ga arimasu.',
          meaning: { en: 'There is a restaurant.', vi: 'Có nhà hàng.' },
          dialogueGroup: 'basement'
        },
        {
          jp: '受付に だれが いますか。',
          romaji: 'Uketsuke ni dare ga imasu ka.',
          meaning: { en: 'Who is at reception?', vi: 'Ở quầy tiếp tân có ai?' },
          dialogueGroup: 'reception',
          ruby: [
            { base: '受', reading: 'う' },
            { base: '付', reading: 'け' }
          ]
        },
        {
          jp: '木村さんが います。',
          romaji: 'Kimura-san ga imasu.',
          meaning: { en: 'Kimura-san is there.', vi: 'Chị Kimura ở đó.' },
          dialogueGroup: 'reception',
          ruby: [
            { base: '木', reading: 'き' },
            { base: '村', reading: 'むら' }
          ]
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      flashcardSentences: [
        {
          jp: '田中さんは 事務所に います。',
          romaji: 'Tanaka-san wa jimusho ni imasu.',
          meaning: { en: 'Mr. Tanaka is in the office.', vi: 'Anh Tanaka đang ở văn phòng.' },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '事', reading: 'じ' },
            { base: '務', reading: 'む' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          jp: '本屋は 駅の 中に あります。',
          romaji: "Hon'ya wa eki no naka ni arimasu.",
          meaning: { en: 'The bookstore is inside the station.', vi: 'Hiệu sách ở trong nhà ga.' },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '屋', reading: 'や' },
            { base: '駅', reading: 'えき' },
            { base: '中', reading: 'なか' }
          ]
        },
        {
          jp: '田中さんは どこに いますか。',
          romaji: 'Tanaka-san wa doko ni imasu ka.',
          meaning: { en: 'Where is Mr. Tanaka?', vi: 'Anh Tanaka đang ở đâu?' },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' }
          ]
        }
      ],
      highlights: ['は', 'に', 'あります', 'います', 'どこ', 'か'],
      title: { en: 'Where something is (topic は)', vi: 'Cái đó ở đâu (は làm chủ đề)' },
      explanation: {
        en: 'When the thing or person is already known, mark it with は and state the place with に. Ask where with どこに ありますか / いますか. You can also answer with どこですか from Lesson 3.',
        vi: 'Khi sự vật hoặc người đã rõ, đánh dấu bằng は và nói nơi chốn với に. Hỏi vị trí: どこに ありますか / いますか. Cũng có thể trả lời bằng どこですか (Bài 3).'
      },
      examples: [
        {
          jp: '東京ディズニーランドは 千葉県に あります。',
          romaji: 'Tōkyō Dizunīrando wa Chiba-ken ni arimasu.',
          meaning: {
            en: 'Tokyo Disneyland is in Chiba Prefecture.',
            vi: 'Tokyo Disneyland ở tỉnh Chiba.'
          },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' },
            { base: '千', reading: 'ち' },
            { base: '葉', reading: 'ば' },
            { base: '県', reading: 'けん' }
          ]
        },
        {
          jp: 'ミラーさんは 事務所に います。',
          romaji: 'Mirā-san wa jimusho ni imasu.',
          meaning: { en: 'Mr. Miller is in the office.', vi: 'Anh Miller ở văn phòng.' },
          ruby: [
            { base: '事', reading: 'じ' },
            { base: '務', reading: 'む' },
            { base: '所', reading: 'しょ' }
          ]
        },
        {
          jp: '東京ディズニーランドは どこに ありますか。',
          romaji: 'Tōkyō Dizunīrando wa doko ni arimasu ka.',
          meaning: { en: 'Where is Tokyo Disneyland?', vi: 'Tokyo Disneyland ở đâu?' },
          dialogueGroup: 'disney',
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' }
          ]
        },
        {
          jp: '千葉県です。',
          romaji: 'Chiba-ken desu.',
          meaning: { en: 'In Chiba Prefecture.', vi: 'Ở tỉnh Chiba.' },
          dialogueGroup: 'disney',
          ruby: [
            { base: '千', reading: 'ち' },
            { base: '葉', reading: 'ば' },
            { base: '県', reading: 'けん' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',
      flashcardSentences: [
        {
          jp: '駅の 前に 銀行が あります。',
          romaji: 'Eki no mae ni ginkō ga arimasu.',
          meaning: {
            en: 'There is a bank in front of the station.',
            vi: 'Trước nhà ga có ngân hàng.'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '前', reading: 'まえ' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' }
          ]
        },
        {
          jp: '箱の 中に 猫が います。',
          romaji: 'Hako no naka ni neko ga imasu.',
          meaning: { en: 'There is a cat in the box.', vi: 'Có con mèo ở trong hộp.' },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '中', reading: 'なか' },
            { base: '猫', reading: 'ねこ' }
          ]
        },
        {
          jp: '机の 上に 本が あります。',
          romaji: 'Tsukue no ue ni hon ga arimasu.',
          meaning: { en: 'There is a book on the desk.', vi: 'Có quyển sách ở trên bàn.' },
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '本', reading: 'ほん' }
          ]
        },
        {
          jp: 'ミラーさんは 田中さんの 隣に います。',
          romaji: 'Mirā-san wa Tanaka-san no tonari ni imasu.',
          meaning: {
            en: 'Mr. Miller is next to Mr. Tanaka.',
            vi: 'Anh Miller đang ở bên cạnh anh Tanaka.'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '隣', reading: 'となり' }
          ]
        }
      ],
      patternRuby: [
        { base: '上', reading: 'うえ' },
        { base: '下', reading: 'した' },
        { base: '前', reading: 'まえ' },
        { base: '右', reading: 'みぎ' },
        { base: '左', reading: 'ひだり' },
        { base: '中', reading: 'なか' },
        { base: '外', reading: 'そと' },
        { base: '隣', reading: 'となり' },
        { base: '近', reading: 'ちか' },
        { base: '間', reading: 'あいだ' }
      ],
      highlights: ['の', 'に', 'あります'],
      title: { en: 'Relative position (N1 の N2)', vi: 'Vị trí tương đối (N1 の N2)' },
      explanation: {
        en: 'Use a location noun after の to show position: 机の上 (on the desk), 銀行の隣 (next to the bank). Add に before あります/います. With 近く you can also use で for where an action happened.',
        vi: 'Dùng danh từ vị trí sau の: 机の上 (trên bàn), 銀行の隣 (cạnh ngân hàng). Thêm に trước あります/います. Với 近く có thể dùng で để chỉ nơi hành động xảy ra.'
      },
      explanationRuby: [
        { base: '机', reading: 'つくえ' },
        { base: '上', reading: 'うえ' },
        { base: '銀', reading: 'ぎん' },
        { base: '行', reading: 'こう' },
        { base: '隣', reading: 'となり' },
        { base: '近', reading: 'ちか' }
      ],
      examples: [
        {
          jp: '机の 上に 写真が あります。',
          romaji: 'Tsukue no ue ni shashin ga arimasu.',
          meaning: { en: 'There is a photo on the desk.', vi: 'Trên bàn có ảnh.' },
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' }
          ]
        },
        {
          jp: '郵便局は 銀行の 隣に あります。',
          romaji: 'Yūbinkyoku wa ginkō no tonari ni arimasu.',
          meaning: { en: 'The post office is next to the bank.', vi: 'Bưu điện ở cạnh ngân hàng.' },
          ruby: [
            { base: '郵', reading: 'ゆう' },
            { base: '便', reading: 'びん' },
            { base: '局', reading: 'きょく' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '隣', reading: 'となり' }
          ]
        },
        {
          jp: '本屋は 花屋と スーパーの 間に あります。',
          romaji: "Hon'ya wa hanaya to sūpā no aida ni arimasu.",
          meaning: {
            en: 'The bookstore is between the flower shop and the supermarket.',
            vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.'
          },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '屋', reading: 'や' },
            { base: '花', reading: 'はな' },
            { base: '屋', reading: 'や' },
            { base: '間', reading: 'あいだ' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      flashcardSentences: [
        {
          jp: '冷蔵庫に 卵や 牛乳が あります。',
          romaji: 'Reizōko ni tamago ya gyūnyū ga arimasu.',
          meaning: {
            en: 'There are eggs, milk and so on in the fridge.',
            vi: 'Trong tủ lạnh có trứng, sữa và vài thứ khác.'
          },
          ruby: [
            { base: '冷', reading: 'れい' },
            { base: '蔵', reading: 'ぞう' },
            { base: '庫', reading: 'こ' },
            { base: '卵', reading: 'たまご' },
            { base: '牛', reading: 'ぎゅう' },
            { base: '乳', reading: 'にゅう' }
          ]
        }
      ],
      highlights: ['や', 'など', 'が', 'あります'],
      title: { en: 'Partial listing (や / など)', vi: 'Liệt kê một phần (や / など)' },
      explanation: {
        en: 'や lists a few examples, not everything (unlike と). Add など after the last item to mean "and things like that".',
        vi: 'や liệt kê vài ví dụ, không phải tất cả (khác と). Thêm など sau mục cuối nghĩa "v.v.".'
      },
      examples: [
        {
          jp: '箱の 中に 手紙や 写真が あります。',
          romaji: 'Hako no naka ni tegami ya shashin ga arimasu.',
          meaning: {
            en: 'There are letters and photos in the box.',
            vi: 'Trong hộp có thư và ảnh.'
          },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '中', reading: 'なか' },
            { base: '手', reading: 'て' },
            { base: '紙', reading: 'がみ' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' }
          ]
        },
        {
          jp: '箱の 中に 手紙や 写真などが あります。',
          romaji: 'Hako no naka ni tegami ya shashin nado ga arimasu.',
          meaning: {
            en: 'There are things like letters and photos in the box.',
            vi: 'Trong hộp có những thứ như thư, ảnh.'
          },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '中', reading: 'なか' },
            { base: '手', reading: 'て' },
            { base: '紙', reading: 'がみ' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' }
          ]
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      flashcardSentences: [
        {
          jp: '郵便局ですか。あの 銀行の 隣です。',
          romaji: 'Yūbinkyoku desu ka. Ano ginkō no tonari desu.',
          meaning: {
            en: "The post office? It's next to that bank.",
            vi: 'Bưu điện à? Ở cạnh ngân hàng kia.'
          },
          ruby: [
            { base: '郵', reading: 'ゆう' },
            { base: '便', reading: 'びん' },
            { base: '局', reading: 'きょく' },
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '隣', reading: 'となり' }
          ]
        }
      ],
      highlights: ['です', 'か'],
      title: { en: 'Confirming what you heard', vi: 'Xác nhận lại điều vừa nghe' },
      explanation: {
        en: 'Repeat the key word from the listener\u0027s question with ですか to confirm before you answer.',
        vi: 'Nhắc lại từ then chốt trong câu hỏi của đối phương kèm ですか để xác nhận trước khi trả lời.'
      },
      examples: [
        {
          jp: 'アジアストアは どこですか。',
          romaji: 'Ajia Sutoa wa doko desu ka.',
          meaning: { en: 'Where is Asia Store?', vi: 'Siêu thị Asia ở đâu?' },
          dialogueGroup: 'confirm-store'
        },
        {
          jp: 'アジアストアですか。あの ビルの 中です。',
          romaji: 'Ajia Sutoa desu ka. Ano biru no naka desu.',
          meaning: {
            en: 'Asia Store? It is in that building.',
            vi: 'Siêu thị Asia ấy à? Ở trong tòa nhà kia.'
          },
          dialogueGroup: 'confirm-store',
          ruby: [{ base: '中', reading: 'なか' }]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson10-park',
      title: { en: 'In the park', vi: 'Trong công viên' },
      titleJp: '公園で',
      titleRuby: [
        { base: '公', reading: 'こう' },
        { base: '園', reading: 'えん' }
      ],
      lines: [
        {
          jp: '公園に 男の 子と 女の 子が います。',
          romaji: 'Kōen ni otoko no ko to onna no ko ga imasu.',
          meaning: {
            en: 'In the park there are a boy and a girl.',
            vi: 'Trong công viên có cậu bé và cô bé.'
          },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '男', reading: 'おとこ' },
            { base: '子', reading: 'こ' },
            { base: '女', reading: 'おんな' },
            { base: '子', reading: 'こ' }
          ]
        },
        {
          jp: '木の 下に 犬が います。猫は いません。',
          romaji: 'Ki no shita ni inu ga imasu. Neko wa imasen.',
          meaning: {
            en: 'Under a tree there is a dog. There is no cat.',
            vi: 'Dưới cây có con chó. Không có mèo.'
          },
          ruby: [
            { base: '木', reading: 'き' },
            { base: '下', reading: 'した' },
            { base: '犬', reading: 'いぬ' },
            { base: '猫', reading: 'ねこ' }
          ]
        },
        {
          jp: 'ベンチの 近くに お年寄りが います。',
          romaji: 'Benchi no chikaku ni otoshiyori ga imasu.',
          meaning: {
            en: 'Near the bench there is an elderly person.',
            vi: 'Gần ghế dài có một cụ già.'
          },
          ruby: [
            { base: '近', reading: 'ちか' },
            { base: '年', reading: 'とし' },
            { base: '寄', reading: 'よ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Who is in the park?', vi: 'Trong công viên có ai?' },
          jp: '公園に だれが いますか。',
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A boy and a girl', vi: 'Một cậu bé và cô bé' },
              jp: '男の 子と 女の 子',
              ruby: [
                { base: '男', reading: 'おとこ' },
                { base: '子', reading: 'こ' },
                { base: '女', reading: 'おんな' },
                { base: '子', reading: 'こ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Only a dog', vi: 'Chỉ có chó' },
              jp: '犬だけ',
              ruby: [{ base: '犬', reading: 'いぬ' }]
            },
            {
              id: 'c',
              label: { en: 'A cat and a panda', vi: 'Mèo và gấu trúc' },
              jp: '猫と パンダ',
              ruby: [{ base: '猫', reading: 'ねこ' }]
            },
            { id: 'd', label: { en: 'Nobody', vi: 'Không ai' }, jp: 'だれも いません' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where is the dog?', vi: 'Con chó ở đâu?' },
          jp: '犬は どこに いますか。',
          ruby: [{ base: '犬', reading: 'いぬ' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Under a tree', vi: 'Dưới cây' },
              jp: '木の 下',
              ruby: [
                { base: '木', reading: 'き' },
                { base: '下', reading: 'した' }
              ]
            },
            {
              id: 'b',
              label: { en: 'On the bench', vi: 'Trên ghế dài' },
              jp: 'ベンチの 上',
              ruby: [{ base: '上', reading: 'うえ' }]
            },
            {
              id: 'c',
              label: { en: 'Inside a box', vi: 'Trong hộp' },
              jp: '箱の 中',
              ruby: [
                { base: '箱', reading: 'はこ' },
                { base: '中', reading: 'なか' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Behind the building', vi: 'Sau tòa nhà' },
              jp: 'ビルの 後ろ',
              ruby: [{ base: '後', reading: 'うし' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-room',
      title: { en: 'My room', vi: 'Phòng của tôi' },
      titleJp: '私の 部屋',
      titleRuby: [
        { base: '私', reading: 'わたし' },
        { base: '部', reading: 'へ' },
        { base: '屋', reading: 'や' }
      ],
      lines: [
        {
          jp: '私の 部屋に ベッドと 机が あります。',
          romaji: 'Watashi no heya ni beddo to tsukue ga arimasu.',
          meaning: {
            en: 'In my room there are a bed and a desk.',
            vi: 'Trong phòng tôi có giường và bàn.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '机', reading: 'つくえ' }
          ]
        },
        {
          jp: '机の 上に 本や ノートなどが あります。',
          romaji: 'Tsukue no ue ni hon ya nōto nado ga arimasu.',
          meaning: {
            en: 'On the desk there are books, notebooks and so on.',
            vi: 'Trên bàn có sách, vở và v.v.'
          },
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '本', reading: 'ほん' }
          ]
        },
        {
          jp: '窓の そとに 木が あります。',
          romaji: 'Mado no soto ni ki ga arimasu.',
          meaning: { en: 'Outside the window there is a tree.', vi: 'Ngoài cửa sổ có cây.' },
          ruby: [
            { base: '窓', reading: 'まど' },
            { base: '木', reading: 'き' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What furniture is in the room?', vi: 'Trong phòng có đồ nội thất gì?' },
          jp: '部屋に 何が ありますか。',
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A bed and a desk', vi: 'Giường và bàn' },
              jp: 'ベッドと 机',
              ruby: [{ base: '机', reading: 'つくえ' }]
            },
            {
              id: 'b',
              label: { en: 'A refrigerator', vi: 'Tủ lạnh' },
              jp: '冷蔵庫',
              ruby: [
                { base: '冷', reading: 'れい' },
                { base: '蔵', reading: 'ぞう' },
                { base: '庫', reading: 'こ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Only a shelf', vi: 'Chỉ có kệ' },
              jp: '棚だけ',
              ruby: [{ base: '棚', reading: 'たな' }]
            },
            { id: 'd', label: { en: 'An ATM', vi: 'ATM' }, jp: 'ATM' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is on the desk?', vi: 'Trên bàn có gì?' },
          jp: '机の 上に 何が ありますか。',
          ruby: [
            { base: '机', reading: 'つくえ' },
            { base: '上', reading: 'うえ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Books and notebooks', vi: 'Sách và vở' },
              jp: '本や ノート',
              ruby: [{ base: '本', reading: 'ほん' }]
            },
            {
              id: 'b',
              label: { en: 'A dog', vi: 'Con chó' },
              jp: '犬',
              ruby: [{ base: '犬', reading: 'いぬ' }]
            },
            {
              id: 'c',
              label: { en: 'Fish sauce', vi: 'Nước mắm' },
              jp: '魚の しょうゆ',
              ruby: [{ base: '魚', reading: 'さかな' }]
            },
            {
              id: 'd',
              label: { en: 'Nothing', vi: 'Không có gì' },
              jp: '何も ありません',
              ruby: [{ base: '何', reading: 'なに' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-town',
      title: { en: 'Around the station', vi: 'Quanh ga' },
      titleJp: '駅の まわり',
      titleRuby: [{ base: '駅', reading: 'えき' }],
      lines: [
        {
          jp: '駅の 前に コンビニが あります。',
          romaji: 'Eki no mae ni konbini ga arimasu.',
          meaning: {
            en: 'In front of the station there is a convenience store.',
            vi: 'Trước ga có cửa hàng tiện lợi.'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '前', reading: 'まえ' }
          ]
        },
        {
          jp: '銀行は 郵便局の 隣に あります。',
          romaji: 'Ginkō wa yūbinkyoku no tonari ni arimasu.',
          meaning: { en: 'The bank is next to the post office.', vi: 'Ngân hàng ở cạnh bưu điện.' },
          ruby: [
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' },
            { base: '郵', reading: 'ゆう' },
            { base: '便', reading: 'びん' },
            { base: '局', reading: 'きょく' },
            { base: '隣', reading: 'となり' }
          ]
        },
        {
          jp: '公園は 駅の 近くに あります。きのう 子どもが たくさん いました。',
          romaji: 'Kōen wa eki no chikaku ni arimasu. Kinō kodomo ga takusan imashita.',
          meaning: {
            en: 'The park is near the station. Yesterday there were many children.',
            vi: 'Công viên gần ga. Hôm qua có nhiều trẻ em.'
          },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '駅', reading: 'えき' },
            { base: '近', reading: 'ちか' },
            { base: '子', reading: 'こ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is in front of the station?', vi: 'Trước ga có gì?' },
          jp: '駅の 前に 何が ありますか。',
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '前', reading: 'まえ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A convenience store', vi: 'Cửa hàng tiện lợi' },
              jp: 'コンビニ'
            },
            {
              id: 'b',
              label: { en: 'A post office only', vi: 'Chỉ bưu điện' },
              jp: '郵便局だけ',
              ruby: [
                { base: '郵', reading: 'ゆう' },
                { base: '便', reading: 'びん' },
                { base: '局', reading: 'きょく' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Tokyo Disneyland', vi: 'Tokyo Disneyland' },
              jp: '東京ディズニーランド',
              ruby: [
                { base: '東', reading: 'とう' },
                { base: '京', reading: 'きょう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'An elephant', vi: 'Con voi' },
              jp: '象',
              ruby: [{ base: '象', reading: 'ぞう' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where is the bank?', vi: 'Ngân hàng ở đâu?' },
          jp: '銀行は どこに ありますか。',
          ruby: [
            { base: '銀', reading: 'ぎん' },
            { base: '行', reading: 'こう' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Next to the post office', vi: 'Cạnh bưu điện' },
              jp: '郵便局の 隣',
              ruby: [
                { base: '郵', reading: 'ゆう' },
                { base: '便', reading: 'びん' },
                { base: '局', reading: 'きょく' },
                { base: '隣', reading: 'となり' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Inside the park', vi: 'Trong công viên' },
              jp: '公園の 中',
              ruby: [
                { base: '公', reading: 'こう' },
                { base: '園', reading: 'えん' },
                { base: '中', reading: 'なか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'On the 3rd floor', vi: 'Tầng 3' },
              jp: '3階',
              ruby: [{ base: '階', reading: 'かい' }]
            },
            {
              id: 'd',
              label: { en: 'Behind the school', vi: 'Sau trường' },
              jp: '学校の 後ろ',
              ruby: [
                { base: '学', reading: 'がっ' },
                { base: '校', reading: 'こう' },
                { base: '後', reading: 'うし' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Who was at the park yesterday?', vi: 'Hôm qua ở công viên có ai?' },
          jp: 'きのう 公園に だれが いましたか。',
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Many children', vi: 'Nhiều trẻ em' },
              jp: '子どもが たくさん',
              ruby: [{ base: '子', reading: 'こ' }]
            },
            {
              id: 'b',
              label: { en: 'Only cats', vi: 'Chỉ mèo' },
              jp: '猫だけ',
              ruby: [{ base: '猫', reading: 'ねこ' }]
            },
            { id: 'c', label: { en: 'Nobody', vi: 'Không ai' }, jp: 'だれも いませんでした' },
            { id: 'd', label: { en: 'Mr. Miller', vi: 'Anh Miller' }, jp: 'ミラーさん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Inside the house', vi: 'Trong nhà' },
      includeInQuiz: false,
      items: [
        {
          kana: 'げんかん',
          partOfSpeech: 'noun',
          kanji: '玄関',
          romaji: 'genkan',
          meaning: { en: 'entrance', vi: 'cửa ra vào' },
          ruby: [
            { base: '玄', reading: 'げん' },
            { base: '関', reading: 'かん' }
          ]
        },
        {
          kana: 'トイレ',
          partOfSpeech: 'noun',
          romaji: 'toire',
          meaning: { en: 'toilet', vi: 'toilet' }
        },
        {
          kana: 'ふろば',
          partOfSpeech: 'noun',
          kanji: '風呂場',
          romaji: 'furoba',
          meaning: { en: 'bathroom (tub area)', vi: 'phòng tắm' },
          ruby: [
            { base: '風', reading: 'ふ' },
            { base: '呂', reading: 'ろ' },
            { base: '場', reading: 'ば' }
          ]
        },
        {
          kana: 'せんめんじょ',
          partOfSpeech: 'noun',
          kanji: '洗面所',
          romaji: 'senmenjo',
          meaning: { en: 'washroom, sink area', vi: 'bồn rửa' },
          ruby: [
            { base: '洗', reading: 'せん' },
            { base: '面', reading: 'めん' },
            { base: '所', reading: 'じょ' }
          ]
        },
        {
          kana: 'だいどころ',
          partOfSpeech: 'noun',
          kanji: '台所',
          romaji: 'daidokoro',
          meaning: { en: 'kitchen', vi: 'bếp' },
          ruby: [
            { base: '台', reading: 'だい' },
            { base: '所', reading: 'どころ' }
          ]
        },
        {
          kana: 'しょくどう',
          partOfSpeech: 'noun',
          kanji: '食堂',
          romaji: 'shokudō',
          meaning: { en: 'dining room', vi: 'phòng ăn' },
          ruby: [
            { base: '食', reading: 'しょく' },
            { base: '堂', reading: 'どう' }
          ]
        },
        {
          kana: 'いま',
          partOfSpeech: 'noun',
          kanji: '居間',
          romaji: 'ima',
          meaning: { en: 'living room', vi: 'phòng khách' },
          ruby: [
            { base: '居', reading: 'い' },
            { base: '間', reading: 'ま' }
          ]
        },
        {
          kana: 'しんしつ',
          partOfSpeech: 'noun',
          kanji: '寝室',
          romaji: 'shinshitsu',
          meaning: { en: 'bedroom', vi: 'phòng ngủ' },
          ruby: [
            { base: '寝', reading: 'しん' },
            { base: '室', reading: 'しつ' }
          ]
        },
        {
          kana: 'ろうか',
          partOfSpeech: 'noun',
          kanji: '廊下',
          romaji: 'rōka',
          meaning: { en: 'hallway', vi: 'hành lang' },
          ruby: [
            { base: '廊', reading: 'ろう' },
            { base: '下', reading: 'か' }
          ]
        },
        {
          kana: 'ベランダ',
          partOfSpeech: 'noun',
          romaji: 'beranda',
          meaning: { en: 'balcony', vi: 'ban công' }
        }
      ]
    },
    {
      kind: 'steps',
      title: { en: 'Using a Japanese bath', vi: 'Cách dùng phòng tắm Nhật' },
      intro: {
        en: 'In a typical Japanese home the tub is for soaking, not soaping.',
        vi: 'Trong nhà Nhật, bồn tắm để ngâm, không phải để xà phòng trực tiếp.'
      },
      steps: [
        {
          text: {
            en: 'Wash and rinse your body outside the tub first.',
            vi: 'Tắm sạch người bên ngoài bồn trước.'
          }
        },
        {
          text: {
            en: 'Do not use soap or a towel in the tub - soak and relax.',
            vi: 'Không dùng xà phòng hoặc khăn trong bồn - ngâm mình thư giãn.'
          }
        },
        {
          text: {
            en: 'When finished, cover the tub so the next person can reuse the water.',
            vi: 'Ngâm xong đậy nắp bồn để người sau còn dùng.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'とうきょうディズニーランド',
          partOfSpeech: 'noun',
          kanji: '東京ディズニーランド',
          romaji: 'Tōkyō Dizunīrando',
          meaning: { en: 'Tokyo Disneyland', vi: 'Tokyo Disneyland' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' }
          ]
        },
        {
          kana: 'アジアストア',
          partOfSpeech: 'noun',
          romaji: 'Ajia Sutoa',
          meaning: { en: 'Asia Store (fictional supermarket)', vi: 'Siêu thị Asia (giả định)' }
        },
        {
          kana: 'ちばけん',
          partOfSpeech: 'noun',
          kanji: '千葉県',
          romaji: 'Chiba-ken',
          meaning: { en: 'Chiba Prefecture', vi: 'Tỉnh Chiba' },
          ruby: [
            { base: '千', reading: 'ち' },
            { base: '葉', reading: 'ば' },
            { base: '県', reading: 'けん' }
          ]
        }
      ]
    }
  ]
};
