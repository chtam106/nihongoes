import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 21 (と思います, と言います, でしょう). */
export const n5Lesson21: Lesson = {
  id: 'lesson-21',
  number: 21,
  title: {
    en: 'What do you think?',
    vi: 'Anh nghĩ sao?'
  },
  focus: {
    en: 'Share opinions with 〜と思います, report speech with 〜と言います, and seek agreement with 〜でしょう.',
    vi: 'Nói ý kiến với 〜と思います, trích dẫn lời nói với 〜と言います, và xác nhận với 〜でしょう.'
  },
  vocab: [
    {
      kana: 'おもいます',
      partOfSpeech: 'verb',
      kanji: '思います',
      romaji: 'omoimasu',
      meaning: { en: 'to think', vi: 'nghĩ' },
      ruby: [{ base: '思', reading: 'おも' }]
    },
    {
      kana: 'いいます',
      partOfSpeech: 'verb',
      kanji: '言います',
      romaji: 'iimasu',
      meaning: { en: 'to say', vi: 'nói' },
      ruby: [{ base: '言', reading: 'い' }]
    },
    {
      kana: 'たります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '足ります',
      romaji: 'tarimasu',
      meaning: { en: 'to be enough, to be sufficient', vi: 'đủ' },
      ruby: [{ base: '足', reading: 'た' }]
    },
    {
      kana: 'かちます',
      partOfSpeech: 'verb',
      kanji: '勝ちます',
      romaji: 'kachimasu',
      meaning: { en: 'to win', vi: 'thắng' },
      ruby: [{ base: '勝', reading: 'か' }]
    },
    {
      kana: 'まけます',
      partOfSpeech: 'verb',
      kanji: '負けます',
      romaji: 'makemasu',
      meaning: { en: 'to lose, to be beaten', vi: 'thua' },
      ruby: [{ base: '負', reading: 'ま' }]
    },
    {
      kana: 'あります',
      partOfSpeech: 'verb',
      romaji: 'arimasu',
      meaning: {
        en: 'to be held, to take place (お祭りが～: a festival is held)',
        vi: 'được tổ chức, diễn ra (お祭りが～: lễ hội được tổ chức)'
      }
    },
    {
      kana: 'やくにたちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '役に立ちます',
      romaji: 'yaku ni tachimasu',
      meaning: { en: 'to be useful, to be helpful', vi: 'hữu ích, giúp ích' },
      ruby: [
        { base: '役', reading: 'やく' },
        { base: '立', reading: 'た' }
      ]
    },
    {
      kana: 'うごきます',
      partOfSpeech: 'verb',
      kanji: '動きます',
      romaji: 'ugokimasu',
      meaning: { en: 'to move, to run (a machine)', vi: 'chuyển động, chạy' },
      ruby: [{ base: '動', reading: 'うご' }]
    },
    {
      kana: 'やめます',
      partOfSpeech: 'verb',
      kanji: '辞めます',
      romaji: 'yamemasu',
      meaning: {
        en: 'to quit, to stop (会社を～: quit a company)',
        vi: 'bỏ, thôi (会社を～: việc công ty)'
      },
      ruby: [{ base: '辞', reading: 'や' }]
    },
    {
      kana: 'きをつけます',
      partOfSpeech: 'verb',
      kanji: '気をつけます',
      romaji: 'ki o tsukemasu',
      meaning: { en: 'to be careful, to watch out', vi: 'chú ý, bảo trọng' },
      ruby: [{ base: '気', reading: 'き' }]
    },
    {
      kana: 'りゅうがくします',
      partOfSpeech: 'verb',
      kanji: '留学します',
      romaji: 'ryūgaku shimasu',
      meaning: { en: 'to study abroad', vi: 'du học' },
      ruby: [
        { base: '留', reading: 'りゅう' },
        { base: '学', reading: 'がく' }
      ]
    },
    {
      kana: 'むだ [な]',
      partOfSpeech: 'adjective',
      kanji: '無駄 [な]',
      romaji: 'muda [na]',
      meaning: { en: 'wasteful', vi: 'lãng phí, vô ích' },
      ruby: [
        { base: '無', reading: 'む' },
        { base: '駄', reading: 'だ' }
      ]
    },
    {
      kana: 'ふべん [な]',
      partOfSpeech: 'adjective',
      kanji: '不便 [な]',
      romaji: 'fuben [na]',
      meaning: { en: 'inconvenient', vi: 'bất tiện' },
      ruby: [
        { base: '不', reading: 'ふ' },
        { base: '便', reading: 'べん' }
      ]
    },
    {
      kana: 'おなじ',
      partOfSpeech: 'adjective',
      kanji: '同じ',
      romaji: 'onaji',
      meaning: { en: 'the same', vi: 'giống nhau' },
      ruby: [{ base: '同', reading: 'おな' }]
    },
    {
      kana: 'すごい',
      partOfSpeech: 'adjective',
      romaji: 'sugoi',
      meaning: {
        en: 'amazing (surprise or admiration)',
        vi: 'ghê quá, giỏi quá (ngạc nhiên hoặc thán phục)'
      }
    },
    {
      kana: 'ほんとう',
      partOfSpeech: 'noun',
      kanji: '本当',
      romaji: 'hontō',
      meaning: { en: 'truth', vi: 'sự thật' },
      ruby: [
        { base: '本', reading: 'ほん' },
        { base: '当', reading: 'とう' }
      ]
    },
    {
      kana: 'うそ',
      partOfSpeech: 'noun',
      kanji: '嘘',
      romaji: 'uso',
      meaning: { en: 'lie, falsehood', vi: 'sự giả dối, giả dối' },
      ruby: [{ base: '嘘', reading: 'うそ' }]
    },
    {
      kana: 'じどうしゃ',
      partOfSpeech: 'noun',
      kanji: '自動車',
      romaji: 'jidōsha',
      meaning: { en: 'car, automobile', vi: 'ô tô, xe hơi' },
      ruby: [
        { base: '自', reading: 'じ' },
        { base: '動', reading: 'どう' },
        { base: '車', reading: 'しゃ' }
      ]
    },
    {
      kana: 'ぶっか',
      partOfSpeech: 'noun',
      kanji: '物価',
      romaji: 'bukka',
      meaning: { en: 'prices, cost of living', vi: 'giá cả, mức giá, vật giá' },
      ruby: [
        { base: '物', reading: 'ぶっ' },
        { base: '価', reading: 'か' }
      ]
    },
    {
      kana: 'ほうそう',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '放送',
      romaji: 'hōsō',
      meaning: { en: 'broadcast', vi: 'phát sóng, phát thanh' },
      ruby: [
        { base: '放', reading: 'ほう' },
        { base: '送', reading: 'そう' }
      ]
    },
    {
      kana: 'アニメ',
      partOfSpeech: 'noun',
      romaji: 'anime',
      meaning: { en: 'anime (Japanese animation)', vi: 'phim hoạt hình (Nhật Bản)' }
    },
    {
      kana: 'マンガ',
      partOfSpeech: 'noun',
      romaji: 'manga',
      meaning: { en: 'comic, manga', vi: 'truyện tranh' }
    },
    {
      kana: 'ゆめ',
      partOfSpeech: 'noun',
      kanji: '夢',
      romaji: 'yume',
      meaning: { en: 'dream', vi: 'giấc mơ' },
      ruby: [{ base: '夢', reading: 'ゆめ' }]
    },
    {
      kana: 'てんさい',
      partOfSpeech: 'noun',
      kanji: '天才',
      romaji: 'tensai',
      meaning: { en: 'genius', vi: 'thiên tài' },
      ruby: [
        { base: '天', reading: 'てん' },
        { base: '才', reading: 'さい' }
      ]
    },
    {
      kana: 'しゅしょう',
      partOfSpeech: 'noun',
      kanji: '首相',
      romaji: 'shushō',
      meaning: { en: 'prime minister', vi: 'thủ tướng' },
      ruby: [
        { base: '首', reading: 'しゅ' },
        { base: '相', reading: 'しょう' }
      ]
    },
    {
      kana: 'だいとうりょう',
      partOfSpeech: 'noun',
      kanji: '大統領',
      romaji: 'daitōryō',
      meaning: { en: 'president', vi: 'tổng thống' },
      ruby: [
        { base: '大', reading: 'だい' },
        { base: '統', reading: 'とう' },
        { base: '領', reading: 'りょう' }
      ]
    },
    {
      kana: 'せいじ',
      partOfSpeech: 'noun',
      kanji: '政治',
      romaji: 'seiji',
      meaning: { en: 'politics', vi: 'chính trị' },
      ruby: [
        { base: '政', reading: 'せい' },
        { base: '治', reading: 'じ' }
      ]
    },
    {
      kana: 'ニュース',
      partOfSpeech: 'noun',
      romaji: 'nyūsu',
      meaning: { en: 'news, news broadcast', vi: 'tin tức, bản tin' }
    },
    {
      kana: 'スピーチ',
      partOfSpeech: 'noun',
      romaji: 'supīchi',
      meaning: {
        en: 'speech (～を します: make a speech)',
        vi: 'bài phát biểu (～を します: phát biểu)'
      }
    },
    {
      kana: 'しあい',
      partOfSpeech: 'noun',
      kanji: '試合',
      romaji: 'shiai',
      meaning: {
        en: 'game, match (～を します: have a match)',
        vi: 'trận đấu (～を します: có trận đấu)'
      },
      ruby: [
        { base: '試', reading: 'し' },
        { base: '合', reading: 'あい' }
      ]
    },
    {
      kana: 'アルバイト',
      partOfSpeech: 'noun',
      romaji: 'arubaito',
      meaning: {
        en: 'part-time job (～を します: work part-time)',
        vi: 'việc làm thêm (～を します: làm thêm)'
      }
    },
    {
      kana: 'いけん',
      partOfSpeech: 'noun',
      kanji: '意見',
      romaji: 'iken',
      meaning: { en: 'opinion', vi: 'ý kiến' },
      ruby: [
        { base: '意', reading: 'い' },
        { base: '見', reading: 'けん' }
      ]
    },
    {
      kana: 'はなし',
      partOfSpeech: 'noun',
      kanji: '話',
      romaji: 'hanashi',
      meaning: {
        en: 'talk, story (～を します: talk, tell a story)',
        vi: 'câu chuyện, bài nói chuyện (～を します: nói chuyện)'
      },
      ruby: [{ base: '話', reading: 'はなし' }]
    },
    {
      kana: 'ちきゅう',
      partOfSpeech: 'noun',
      kanji: '地球',
      romaji: 'chikyū',
      meaning: { en: 'the earth', vi: 'trái đất' },
      ruby: [
        { base: '地', reading: 'ち' },
        { base: '球', reading: 'きゅう' }
      ]
    },
    {
      kana: 'つき',
      partOfSpeech: 'noun',
      kanji: '月',
      romaji: 'tsuki',
      meaning: { en: 'the moon', vi: 'mặt trăng, trăng' },
      ruby: [{ base: '月', reading: 'つき' }]
    },
    {
      kana: 'ユーモア',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      romaji: 'yūmoa',
      meaning: { en: 'humor', vi: 'hài hước' }
    },
    {
      kana: 'デザイン',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      romaji: 'dezain',
      meaning: { en: 'design', vi: 'thiết kế' }
    },
    {
      kana: 'こうつう',
      partOfSpeech: 'noun',
      kanji: '交通',
      romaji: 'kōtsū',
      meaning: { en: 'transportation, traffic', vi: 'giao thông, đi lại' },
      ruby: [
        { base: '交', reading: 'こう' },
        { base: '通', reading: 'つう' }
      ]
    },
    {
      kana: 'ラッシュ',
      partOfSpeech: 'noun',
      romaji: 'rasshu',
      meaning: { en: 'rush hour', vi: 'giờ cao điểm' }
    },
    {
      kana: 'さいきん',
      partOfSpeech: 'adverb',
      kanji: '最近',
      romaji: 'saikin',
      meaning: { en: 'recently, these days', vi: 'gần đây' },
      ruby: [
        { base: '最', reading: 'さい' },
        { base: '近', reading: 'きん' }
      ]
    },
    {
      kana: 'たぶん',
      partOfSpeech: 'adverb',
      romaji: 'tabun',
      meaning: { en: 'probably, perhaps', vi: 'chắc, có thể' }
    },
    {
      kana: 'きっと',
      partOfSpeech: 'adverb',
      romaji: 'kitto',
      meaning: { en: 'surely, definitely', vi: 'chắc chắn, nhất định' }
    },
    {
      kana: 'ほんとうに',
      partOfSpeech: 'adverb',
      kanji: '本当に',
      romaji: 'hontō ni',
      meaning: { en: 'really, truly', vi: 'thật sự' },
      ruby: [
        { base: '本', reading: 'ほん' },
        { base: '当', reading: 'とう' }
      ]
    },
    {
      kana: 'そんなに',
      partOfSpeech: 'adverb',
      romaji: 'sonna ni',
      meaning: { en: 'not so much (with negatives)', vi: 'không ... lắm (với phủ định)' }
    },
    {
      kana: '～について',
      partOfSpeech: 'particle',
      romaji: '~ni tsuite',
      meaning: { en: 'about ~, concerning ~', vi: 'về ~' }
    }
  ],
  phrases: [
    {
      kana: 'しかたがありません。',
      partOfSpeech: 'expression',
      kanji: '仕方がありません。',
      romaji: 'Shikata ga arimasen.',
      meaning: { en: 'There is no other choice.', vi: 'Không còn cách nào khác.' },
      ruby: [
        { base: '仕', reading: 'しか' },
        { base: '方', reading: 'た' }
      ]
    },
    {
      kana: 'しばらくですね。',
      partOfSpeech: 'expression',
      romaji: 'Shibaraku desu ne.',
      meaning: { en: 'Long time no see.', vi: 'Lâu rồi không gặp nhỉ.' }
    },
    {
      kana: '～でも のみませんか。',
      partOfSpeech: 'expression',
      kanji: '～でも 飲みませんか。',
      romaji: '~demo nomimasen ka.',
      meaning: { en: 'How about drinking ~ or something?', vi: 'Uống ~ hay gì đó không?' },
      ruby: [{ base: '飲', reading: 'の' }]
    },
    {
      kana: 'みないと。',
      partOfSpeech: 'expression',
      kanji: '見ないと。',
      romaji: 'Minai to.',
      meaning: { en: 'I have to watch it.', vi: 'Phải xem thôi.' },
      ruby: [{ base: '見', reading: 'み' }]
    },
    {
      kana: 'もちろん',
      partOfSpeech: 'adverb',
      romaji: 'mochiron',
      meaning: { en: 'of course', vi: 'tất nhiên' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson21-opinion',
      title: { en: 'Who will win?', vi: 'Ai sẽ thắng?' },
      speakers: [
        { id: 'yamada', name: '山田' },
        { id: 'miller', name: 'ミラー' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          jp: '今日 試合 見に 行くでしょう。',
          romaji: 'Kyō shiai mi ni iku deshō.',
          meaning: {
            en: 'You are going to watch the game today, right?',
            vi: 'Hôm nay anh đi xem trận đấu phải không?'
          },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '試', reading: 'し' },
            { base: '合', reading: 'あい' },
            { base: '見', reading: 'み' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'ええ、もちろん。見ないと。',
          romaji: 'Ee, mochiron. Minai to.',
          meaning: {
            en: 'Yes, of course. I have to watch it.',
            vi: 'Ừ, tất nhiên. Phải xem thôi.'
          },
          ruby: [{ base: '見', reading: 'み' }]
        },
        {
          speakerId: 'yamada',
          jp: 'どちらが 勝つと 思いますか。',
          romaji: 'Dochira ga katsu to omoimasu ka.',
          meaning: { en: 'Which team do you think will win?', vi: 'Anh nghĩ đội nào thắng?' },
          ruby: [
            { base: '勝', reading: 'か' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'たぶん 日本が 勝つと 思います。',
          romaji: 'Tabun Nihon ga katsu to omoimasu.',
          meaning: { en: 'I think Japan will probably win.', vi: 'Tôi nghĩ có lẽ Nhật thắng.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '勝', reading: 'か' },
            { base: '思', reading: 'おも' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ と思います',
      flashcardSentences: [
        {
          jp: '田中さんは もう 帰ったと 思います。',
          romaji: 'Tanaka-san wa mō kaetta to omoimasu.',
          meaning: {
            en: 'I think Mr. Tanaka has already gone home.',
            vi: 'Tôi nghĩ anh Tanaka đã về rồi.'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '帰', reading: 'かえ' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          jp: 'あしたは 雨が 降らないと 思います。',
          romaji: 'Ashita wa ame ga furanai to omoimasu.',
          meaning: {
            en: "I think it won't rain tomorrow.",
            vi: 'Tôi nghĩ ngày mai trời sẽ không mưa.'
          },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '思', reading: 'おも' }
          ]
        }
      ],
      patternRuby: [{ base: '思', reading: 'おも' }],
      highlights: ['と', '思います'],
      title: { en: 'Expressing opinions (〜と思います)', vi: 'Nói ý kiến (〜と思います)' },
      explanation: {
        en: "Plain form + と思います states your opinion or judgment. For example: 雨が 降ると思います. For others' opinions, use と言います.",
        vi: 'Thể thường + と思います nói ý kiến hoặc đoán. Ví dụ: 雨が 降ると思います. Với ý kiến người khác dùng と言います.'
      },
      explanationRuby: [
        { base: '雨', reading: 'あめ' },
        { base: '降', reading: 'ふ' },
        { base: '思', reading: 'おも' },
        { base: '言', reading: 'い' }
      ],
      examples: [
        {
          jp: '明日 雨が 降ると 思います。',
          romaji: 'Ashita ame ga furu to omoimasu.',
          meaning: { en: 'I think it will rain tomorrow.', vi: 'Tôi nghĩ mai trời mưa.' },
          ruby: [
            { base: '明', reading: 'あ' },
            { base: '日', reading: 'した' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          jp: 'この デザインは すごいと 思います。',
          romaji: 'Kono dezain wa sugoi to omoimasu.',
          meaning: { en: 'I think this design is amazing.', vi: 'Tôi nghĩ thiết kế này tuyệt.' },
          ruby: [{ base: '思', reading: 'おも' }]
        }
      ]
    },
    {
      pattern: '「引用」／Plain form ＋ と言います',
      flashcardSentences: [
        {
          jp: '田中さんは あした 休むと 言いました。',
          romaji: 'Tanaka-san wa ashita yasumu to iimashita.',
          meaning: {
            en: "Mr. Tanaka said he'll take tomorrow off. (report what was said)",
            vi: 'Anh Tanaka nói ngày mai sẽ nghỉ. (thuật lại lời đã nói)'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '休', reading: 'やす' },
            { base: '言', reading: 'い' }
          ]
        },
        {
          jp: '寝る 前に 「おやすみなさい」と 言います。',
          romaji: 'Neru mae ni "oyasuminasai" to iimasu.',
          meaning: {
            en: 'Before going to bed, we say "Oyasuminasai".',
            vi: 'Trước khi đi ngủ, người ta nói "Oyasuminasai".'
          },
          ruby: [
            { base: '寝', reading: 'ね' },
            { base: '前', reading: 'まえ' },
            { base: '言', reading: 'い' }
          ]
        }
      ],
      patternRuby: [{ base: '言', reading: 'い' }],
      highlights: ['と', '言います'],
      title: { en: 'Reporting speech (〜と言います)', vi: 'Trích dẫn lời nói (〜と言います)' },
      explanation: {
        en: 'Quote directly with 「...」と言います, or use plain form + と言います for indirect speech. For example: 首相は 来月 来ると言いました.',
        vi: 'Trích dẫn trực tiếp: 「...」と言います; gián tiếp: thể thường + と言います, ví dụ 首相は 来月 来ると言いました.'
      },
      explanationRuby: [
        { base: '言', reading: 'い' },
        { base: '言', reading: 'い' },
        { base: '首', reading: 'しゅ' },
        { base: '相', reading: 'しょう' },
        { base: '来', reading: 'らい' },
        { base: '月', reading: 'げつ' },
        { base: '来', reading: 'く' },
        { base: '言', reading: 'い' },
        { base: '言', reading: 'い' }
      ],
      examples: [
        {
          jp: '先生は 「頑張って ください」 と 言いました。',
          romaji: 'Sensei wa "Ganbatte kudasai" to iimashita.',
          meaning: {
            en: 'The teacher said, "Please do your best."',
            vi: 'Thầy nói: "Cố lên nhé."'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '頑', reading: 'がん' },
            { base: '張', reading: 'ば' },
            { base: '言', reading: 'い' }
          ]
        },
        {
          jp: 'ミラーさんは 来週 試合に 行くと 言いました。',
          romaji: 'Mirā-san wa raishū shiai ni iku to iimashita.',
          meaning: {
            en: 'Mr. Miller said he will go to the game next week.',
            vi: 'Anh Miller nói tuần sau đi xem trận đấu.'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '週', reading: 'しゅう' },
            { base: '試', reading: 'し' },
            { base: '合', reading: 'あい' },
            { base: '行', reading: 'い' },
            { base: '言', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      answers: {
        examples: [
          {
            jp: 'パーティーに 行くでしょう？',
            romaji: 'Pātī ni iku deshō?',
            meaning: {
              en: "You're going to the party, right?",
              vi: 'Bạn sẽ đi dự tiệc đúng không?'
            },
            ruby: [{ base: '行', reading: 'い' }]
          },
          {
            jp: 'ええ、行きますよ。',
            romaji: 'Ee, ikimasu yo.',
            meaning: { en: 'Yes, I am.', vi: 'Ừ, tôi đi chứ.' },
            ruby: [{ base: '行', reading: 'い' }]
          },
          {
            jp: 'いいえ、今度は 行きません。',
            romaji: 'Iie, kondo wa ikimasen.',
            meaning: { en: 'No, not this time.', vi: 'Không, lần này tôi không đi.' },
            ruby: [
              { base: '今', reading: 'こん' },
              { base: '度', reading: 'ど' },
              { base: '行', reading: 'い' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: 'パーティーに 行くでしょう？',
          romaji: 'Pātī ni iku deshō?',
          meaning: {
            en: "You're going to the party, right? (checking, with rising intonation)",
            vi: 'Bạn sẽ đi dự tiệc đúng không? (hỏi để xác nhận, lên giọng cuối câu)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        }
      ],
      highlights: ['でしょう'],
      title: { en: 'Seeking agreement (〜でしょう)', vi: 'Xác nhận (〜でしょう)' },
      explanation: {
        en: 'Plain form + でしょう, said with a rising tone, checks that the listener agrees with something you think they already know, like "..., right?". For example: 日曜日 映画を 見に 行くでしょう (you are going to see a movie on Sunday, right?). With a noun or な-adjective drop だ. For example: 暇でしょう (not 暇だでしょう).',
        vi: 'Thể thường + でしょう, đọc lên giọng, dùng để xác nhận điều mình nghĩ người nghe cũng biết, giống "... phải không?". Ví dụ: 日曜日 映画を 見に 行くでしょう (Chủ nhật bạn đi xem phim phải không?). Với danh từ và tính từ な thì bỏ だ. Ví dụ: 暇でしょう (không nói 暇だでしょう).'
      },
      explanationRuby: [
        { base: '日', reading: 'にち' },
        { base: '曜', reading: 'よう' },
        { base: '日', reading: 'び' },
        { base: '映', reading: 'えい' },
        { base: '画', reading: 'が' },
        { base: '見', reading: 'み' },
        { base: '行', reading: 'い' },
        { base: '暇', reading: 'ひま' },
        { base: '暇', reading: 'ひま' }
      ],
      examples: [
        {
          jp: '日曜日 映画を 見に 行くでしょう。',
          romaji: 'Nichiyōbi eiga o mi ni iku deshō.',
          meaning: {
            en: 'You are going to watch a movie on Sunday, right?',
            vi: 'Chủ nhật anh đi xem phim phải không?'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 で N2 が あります',
      flashcardSentences: [
        {
          jp: '体育館で コンサートが あります。',
          romaji: 'Taiikukan de konsāto ga arimasu.',
          meaning: { en: "There's a concert at the gym.", vi: 'Có buổi hòa nhạc ở nhà thi đấu.' },
          ruby: [
            { base: '体', reading: 'たい' },
            { base: '育', reading: 'いく' },
            { base: '館', reading: 'かん' }
          ]
        }
      ],
      highlights: ['で', 'が', 'あります'],
      title: {
        en: 'Events at a place (N で 〜が あります)',
        vi: 'Sự kiện ở địa điểm (N で 〜が あります)'
      },
      explanation: {
        en: 'N1 で N2 が あります: event N2 takes place at N1. When N2 is an event (a party, a meeting, a festival, an accident), the place takes で, not に. Compare うちに 犬が います (a dog is at home) with うちで パーティーが あります (there is a party at home).',
        vi: 'N1 で N2 が あります: sự kiện N2 diễn ra ở N1. Khi N2 là một sự kiện (bữa tiệc, cuộc họp, lễ hội, tai nạn) thì nơi chốn dùng で, không dùng に. So sánh うちに 犬が います (ở nhà có con chó) với うちで パーティーが あります (ở nhà có tiệc).'
      },
      explanationRuby: [
        { base: '犬', reading: 'いぬ' },
        { base: '犬', reading: 'いぬ' }
      ],
      examples: [
        {
          jp: '明日 雪ちゃんの うちで パーティーが あります。',
          romaji: 'Ashita Yuki-chan no uchi de pātī ga arimasu.',
          meaning: {
            en: "There is a party at Yuki's place tomorrow.",
            vi: 'Ngày mai có tiệc ở nhà Yuki.'
          },
          ruby: [
            { base: '明', reading: 'あ' },
            { base: '日', reading: 'した' },
            { base: '雪', reading: 'ゆき' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson21-news',
      title: { en: 'Talking about the news', vi: 'Bàn về tin tức' },
      titleJp: 'ニュースの 話',
      titleRuby: [{ base: '話', reading: 'はなし' }],
      lines: [
        {
          jp: '最近 友達と 政治について 話しました。',
          romaji: 'Saikin tomodachi to seiji ni tsuite hanashimashita.',
          meaning: {
            en: 'Recently I talked about politics with a friend.',
            vi: 'Gần đây tôi nói chuyện chính trị với bạn.'
          },
          ruby: [
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'きん' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '政', reading: 'せい' },
            { base: '治', reading: 'じ' },
            { base: '話', reading: 'はな' }
          ]
        },
        {
          jp: '私は 交通が 不便だと 思います。でも きっと よく なるでしょう。',
          romaji: 'Watashi wa kōtsū ga fuben da to omoimasu. Demo kitto yoku naru deshō.',
          meaning: {
            en: 'I think traffic is inconvenient. But it will surely get better.',
            vi: 'Tôi nghĩ giao thông bất tiện. Nhưng chắc sẽ tốt hơn.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '交', reading: 'こう' },
            { base: '通', reading: 'つう' },
            { base: '不', reading: 'ふ' },
            { base: '便', reading: 'べん' },
            { base: '思', reading: 'おも' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What topic did they discuss?', vi: 'Họ bàn về gì?' },
          jp: '何について 話しましたか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '話', reading: 'はな' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Politics', vi: 'Chính trị' },
              jp: '政治',
              ruby: [
                { base: '政', reading: 'せい' },
                { base: '治', reading: 'じ' }
              ]
            },
            { id: 'b', label: { en: 'Sports only', vi: 'Chỉ thể thao' }, jp: 'スポーツだけ' },
            {
              id: 'c',
              label: { en: 'Food', vi: 'Ẩm thực' },
              jp: '食べ物',
              ruby: [
                { base: '食', reading: 'た' },
                { base: '物', reading: 'もの' }
              ]
            },
            { id: 'd', label: { en: 'Fashion', vi: 'Thời trang' }, jp: 'ファッション' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does the speaker think about traffic?',
            vi: 'Người nói nghĩ gì về giao thông?'
          },
          jp: '交通について どう 思いますか。',
          ruby: [
            { base: '交', reading: 'こう' },
            { base: '通', reading: 'つう' },
            { base: '思', reading: 'おも' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Inconvenient', vi: 'Bất tiện' },
              jp: '不便です',
              ruby: [
                { base: '不', reading: 'ふ' },
                { base: '便', reading: 'べん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Perfect', vi: 'Hoàn hảo' },
              jp: '完璧です',
              ruby: [
                { base: '完', reading: 'かん' },
                { base: '璧', reading: 'ぺき' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Not mentioned', vi: 'Không nhắc' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            {
              id: 'd',
              label: { en: 'Too cheap', vi: 'Quá rẻ' },
              jp: '安すぎます',
              ruby: [{ base: '安', reading: 'やす' }]
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'カンガルー',
          partOfSpeech: 'noun',
          romaji: 'kangarū',
          meaning: { en: 'kangaroo', vi: 'kangaroo' }
        },
        {
          kana: 'キャプテンクック',
          partOfSpeech: 'noun',
          romaji: 'Kyaputen Kukku',
          meaning: { en: 'Captain Cook (1728-79)', vi: 'Captain Cook (1728-79)' }
        }
      ]
    }
  ]
};
