import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 21 (と思います, と言います, でしょう). */
export const n5Lesson21: Lesson = {
  id: 'lesson-21',
  number: 21,
  title: {
    en: 'I think it will rain tomorrow',
    vi: 'Tôi nghĩ ngày mai trời sẽ mưa'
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
      meaning: { en: 'to be enough, to be sufficient', vi: 'đủ, đủ dùng' },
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
      meaning: { en: 'car, automobile (formal)', vi: 'ô tô, xe hơi (cách nói trang trọng)' },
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
      meaning: { en: 'anime (Japanese animation)', vi: 'animation - phim hoạt hình (Nhật Bản)' }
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
      meaning: { en: 'news, news broadcast', vi: 'news - tin tức, bản tin' }
    },
    {
      kana: 'スピーチ',
      partOfSpeech: 'noun',
      romaji: 'supīchi',
      meaning: {
        en: 'speech (～を します: make a speech)',
        vi: 'speech - bài phát biểu (～を します: phát biểu)'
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
      meaning: { en: 'humor', vi: 'humor - hài hước' }
    },
    {
      kana: 'デザイン',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      romaji: 'dezain',
      meaning: { en: 'design', vi: 'design - thiết kế' }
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
      meaning: { en: 'rush hour', vi: 'rush - giờ cao điểm' }
    },
    {
      kana: 'さいきん',
      partOfSpeech: 'adverb',
      kanji: '最近',
      romaji: 'saikin',
      meaning: { en: 'recently, these days', vi: 'dạo này, gần đây (thời gian)' },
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
      kana: 'ひさしぶりですね。',
      partOfSpeech: 'expression',
      kanji: '久しぶりですね。',
      romaji: 'Hisashiburi desu ne.',
      meaning: { en: "It's been a long time.", vi: 'Lâu lắm mới gặp nhỉ.' },
      ruby: [{ base: '久', reading: 'ひさ' }]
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
      kana: 'もう かえらないと……。',
      partOfSpeech: 'expression',
      kanji: 'もう 帰らないと……。',
      romaji: 'Mō kaeranai to...',
      meaning: { en: 'I have to go home now...', vi: 'Tôi phải về rồi...' },
      ruby: [{ base: '帰', reading: 'かえ' }]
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
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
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
        },
        {
          jp: 'この 町に ついて どう 思いますか。',
          romaji: 'Kono machi ni tsuite dō omoimasu ka.',
          meaning: {
            en: 'What do you think about this town?',
            vi: 'Bạn nghĩ thế nào về thị trấn này?'
          },
          ruby: [
            { base: '町', reading: 'まち' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          jp: 'にぎやかで、楽しいと 思います。',
          romaji: 'Nigiyaka de, tanoshii to omoimasu.',
          meaning: {
            en: 'I think it is lively and fun. (answer to "What do you think about this town?")',
            vi: 'Tôi thấy ở đây nhộn nhịp và vui. (trả lời câu "Bạn nghĩ thế nào về thị trấn này?")'
          },
          ruby: [
            { base: '楽', reading: 'たの' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          jp: 'わたしも そう 思います。',
          romaji: 'Watashi mo sō omoimasu.',
          meaning: { en: 'I think so too.', vi: 'Tôi cũng nghĩ vậy.' },
          ruby: [{ base: '思', reading: 'おも' }]
        }
      ],
      patternRuby: [{ base: '思', reading: 'おも' }],
      highlights: ['と', '思います'],
      title: { en: 'Expressing opinions (〜と思います)', vi: 'Nói ý kiến (〜と思います)' },
      explanation: {
        en: 'Plain form + と思います says what you guess or what you think. When the guess is negative, make the part before と negative (来ないと 思います), not 思います.',
        vi: 'Thể thường + と思います nói điều mình đoán hoặc ý kiến của mình. Khi điều đoán là phủ định thì chia phủ định ở vế trước と (来ないと 思います), không phủ định 思います.'
      },
      explanationRuby: [
        { base: '思', reading: 'おも' },
        { base: '来', reading: 'こ' },
        { base: '思', reading: 'おも' },
        { base: '思', reading: 'おも' }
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
        },
        {
          jp: '山田さんは パーティーに 来ないと 思います。',
          romaji: 'Yamada-san wa pātī ni konai to omoimasu.',
          meaning: {
            en: "I think Mr. Yamada won't come to the party.",
            vi: 'Tôi nghĩ anh Yamada sẽ không đến bữa tiệc.'
          },
          ruby: [
            { base: '山', reading: 'やま' },
            { base: '田', reading: 'だ' },
            { base: '来', reading: 'こ' },
            { base: '思', reading: 'おも' }
          ]
        }
      ],
      answers: {
        explanation: {
          en: 'To ask what someone thinks about something, use N に ついて どう 思いますか, with no と after どう. To agree, say わたしも そう 思います.',
          vi: 'Hỏi ý kiến về điều gì thì dùng N に ついて どう 思いますか, sau どう không có と. Đồng ý với ý kiến đó thì nói わたしも そう 思います.'
        },
        explanationRuby: [
          { base: '思', reading: 'おも' },
          { base: '思', reading: 'おも' }
        ],
        examples: [
          {
            jp: 'この 町に ついて どう 思いますか。',
            romaji: 'Kono machi ni tsuite dō omoimasu ka.',
            meaning: {
              en: 'What do you think about this town?',
              vi: 'Bạn nghĩ thế nào về thị trấn này?'
            },
            ruby: [
              { base: '町', reading: 'まち' },
              { base: '思', reading: 'おも' }
            ],
            dialogueGroup: 'qa-21-1-1'
          },
          {
            jp: '……にぎやかで、楽しいと 思います。',
            romaji: '...Nigiyaka de, tanoshii to omoimasu.',
            meaning: {
              en: "...I think it's lively and fun.",
              vi: '...Tôi thấy ở đây nhộn nhịp và vui.'
            },
            ruby: [
              { base: '楽', reading: 'たの' },
              { base: '思', reading: 'おも' }
            ],
            dialogueGroup: 'qa-21-1-1'
          },
          {
            jp: 'この 映画、おもしろいですね。',
            romaji: 'Kono eiga, omoshiroi desu ne.',
            meaning: { en: "This movie is interesting, isn't it?", vi: 'Bộ phim này hay nhỉ.' },
            ruby: [
              { base: '映', reading: 'えい' },
              { base: '画', reading: 'が' }
            ],
            dialogueGroup: 'qa-21-1-2'
          },
          {
            jp: '……わたしも そう 思います。',
            romaji: '...Watashi mo sō omoimasu.',
            meaning: { en: '...I think so too.', vi: '...Tôi cũng nghĩ vậy.' },
            ruby: [{ base: '思', reading: 'おも' }],
            dialogueGroup: 'qa-21-1-2'
          }
        ]
      }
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
        },
        {
          jp: '先生に 宿題を 忘れたと 言いました。',
          romaji: 'Sensei ni shukudai o wasureta to iimashita.',
          meaning: {
            en: 'I told the teacher I forgot my homework.',
            vi: 'Tôi đã nói với thầy là tôi quên bài tập.'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '宿', reading: 'しゅく' },
            { base: '題', reading: 'だい' },
            { base: '忘', reading: 'わす' },
            { base: '言', reading: 'い' }
          ]
        }
      ],
      patternRuby: [{ base: '言', reading: 'い' }],
      highlights: ['と', '言います'],
      title: { en: 'Reporting speech (〜と言います)', vi: 'Trích dẫn lời nói (〜と言います)' },
      explanation: {
        en: "Quote someone's exact words with 「...」と言います. To report the gist, use plain form + と言います. The tense of the quoted part does not follow the tense of the sentence. Mark the person spoken to with に.",
        vi: 'Trích dẫn nguyên văn lời nói thì dùng 「...」と言います. Thuật lại ý chính thì dùng thể thường + と言います. Thì của phần trích dẫn không đổi theo thì của cả câu. Người được nói với thì đánh dấu bằng に.'
      },
      explanationRuby: [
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
        },
        {
          jp: '母に 日本で 働きたいと 言いました。',
          romaji: 'Haha ni Nihon de hatarakitai to iimashita.',
          meaning: {
            en: 'I told my mother I want to work in Japan.',
            vi: 'Tôi đã nói với mẹ là tôi muốn làm việc ở Nhật.'
          },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '働', reading: 'はたら' },
            { base: '言', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      flashcardSentences: [
        {
          jp: 'パーティーに 行くでしょう？',
          romaji: 'Pātī ni iku deshō?',
          meaning: {
            en: "You're going to the party, right? (checking, with rising intonation)",
            vi: 'Bạn sẽ đi dự tiệc đúng không? (hỏi để xác nhận, lên giọng cuối câu)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'きのうは 暑かったでしょう？',
          romaji: 'Kinō wa atsukatta deshō?',
          meaning: {
            en: "It was hot yesterday, wasn't it? (checking, with rising intonation)",
            vi: 'Hôm qua trời nóng lắm đúng không? (hỏi để xác nhận, lên giọng cuối câu)'
          },
          ruby: [{ base: '暑', reading: 'あつ' }]
        }
      ],
      highlights: ['でしょう'],
      title: { en: 'Seeking agreement (〜でしょう)', vi: 'Xác nhận (〜でしょう)' },
      explanation: {
        en: 'Plain form + でしょう, said with a rising tone, checks that the listener agrees with something you think they already know, like "..., right?". With a noun or な-adjective drop だ. For example: 暇でしょう (not 暇だでしょう).',
        vi: 'Thể thường + でしょう, đọc lên giọng, dùng để xác nhận điều mình nghĩ người nghe cũng biết, giống "... phải không?". Với danh từ và tính từ な thì bỏ だ. Ví dụ: 暇でしょう (không nói 暇だでしょう).'
      },
      explanationRuby: [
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
      ],
      answers: {
        examples: [
          {
            jp: 'パーティーに 行くでしょう？',
            romaji: 'Pātī ni iku deshō?',
            meaning: {
              en: "You're going to the party, right?",
              vi: 'Bạn sẽ đi dự tiệc đúng không?'
            },
            ruby: [{ base: '行', reading: 'い' }],
            dialogueGroup: 'qa-21-3-1'
          },
          {
            jp: 'ええ、行きますよ。',
            romaji: 'Ee, ikimasu yo.',
            meaning: { en: 'Yes, I am.', vi: 'Ừ, tôi đi chứ.' },
            ruby: [{ base: '行', reading: 'い' }],
            dialogueGroup: 'qa-21-3-1'
          },
          {
            jp: 'きのうは 暑かったでしょう？',
            romaji: 'Kinō wa atsukatta deshō?',
            meaning: {
              en: "It was hot yesterday, wasn't it?",
              vi: 'Hôm qua trời nóng lắm đúng không?'
            },
            ruby: [{ base: '暑', reading: 'あつ' }],
            dialogueGroup: 'qa-21-3-2'
          },
          {
            jp: '……いいえ、そんなに 暑くなかったです。',
            romaji: '...Iie, sonna ni atsuku nakatta desu.',
            meaning: { en: "...No, it wasn't that hot.", vi: '...Không, cũng không nóng lắm.' },
            ruby: [{ base: '暑', reading: 'あつ' }],
            dialogueGroup: 'qa-21-3-2'
          }
        ]
      }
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
        en: 'N1 で N2 が あります: event N2 takes place at N1. Use で for where an event (a party, a meeting, a festival, an accident) takes place, and に for where a person, animal or thing is. For example: うちで パーティーが あります (we are having a party at home), うちに 犬が います (we have a dog at home).',
        vi: 'N1 で N2 が あります: sự kiện N2 diễn ra ở N1. Nói sự kiện (bữa tiệc, cuộc họp, lễ hội, tai nạn) diễn ra ở đâu thì dùng で, còn nói người, con vật hay đồ vật ở đâu thì dùng に. Ví dụ: うちで パーティーが あります (nhà tôi tổ chức tiệc), うちに 犬が います (nhà tôi có nuôi chó).'
      },
      explanationRuby: [{ base: '犬', reading: 'いぬ' }],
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
    },
    {
      pattern: 'N で (situation)',
      flashcardSentences: [
        {
          jp: '会議で 何も 言いませんでした。',
          romaji: 'Kaigi de nani mo iimasen deshita.',
          meaning: {
            en: "I didn't say anything in the meeting.",
            vi: 'Trong cuộc họp, tôi không nói gì cả.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '何', reading: 'なに' },
            { base: '言', reading: 'い' }
          ]
        }
      ],
      highlights: ['で'],
      title: { en: 'The occasion (N で)', vi: 'Tình huống (N で)' },
      explanation: {
        en: 'N で tells on what occasion something happens: in a meeting, in a speech, at a match.',
        vi: 'N で cho biết việc gì đó xảy ra trong tình huống hay dịp nào: trong cuộc họp, trong bài phát biểu, trong trận đấu.'
      },
      examples: [
        {
          jp: 'スピーチで 夢の 話を しました。',
          romaji: 'Supīchi de yume no hanashi o shimashita.',
          meaning: {
            en: 'In my speech, I talked about my dream.',
            vi: 'Trong bài phát biểu, tôi đã nói về ước mơ của mình.'
          },
          ruby: [
            { base: '夢', reading: 'ゆめ' },
            { base: '話', reading: 'はなし' }
          ]
        },
        {
          jp: 'きのうの 試合で 負けました。',
          romaji: 'Kinō no shiai de makemashita.',
          meaning: {
            en: "We lost in yesterday's match.",
            vi: 'Chúng tôi đã thua trong trận đấu hôm qua.'
          },
          ruby: [
            { base: '試', reading: 'し' },
            { base: '合', reading: 'あい' },
            { base: '負', reading: 'ま' }
          ]
        }
      ]
    },
    {
      pattern: 'N でも V',
      flashcardSentences: [
        {
          jp: 'お茶でも 飲みませんか。',
          romaji: 'Ocha demo nomimasen ka.',
          meaning: { en: 'How about some tea or something?', vi: 'Mình uống trà hay gì đó nhé?' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: '週末は 映画でも 見たいです。',
          romaji: 'Shūmatsu wa eiga demo mitai desu.',
          meaning: {
            en: 'At the weekend I would like to see a movie or something.',
            vi: 'Cuối tuần tôi muốn đi xem phim hay gì đó.'
          },
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: 'ええ、いいですね。',
          romaji: 'Ee, ii desu ne.',
          meaning: {
            en: 'Yes, that sounds good. (answer to "How about some tea or something?")',
            vi: 'Vâng, hay đấy. (trả lời câu "Mình uống trà hay gì đó nhé?")'
          }
        }
      ],
      highlights: ['でも'],
      title: { en: 'Suggesting one example (N でも)', vi: 'Gợi ý một ví dụ (N でも)' },
      explanation: {
        en: 'When you invite, suggest or say what you would like, N でも gives N as one example without insisting on it, like "N or something".',
        vi: 'Khi mời, đề nghị hay nói điều mình muốn, N でも đưa N ra làm một ví dụ, không nhất thiết phải là N, giống "N hay gì đó".'
      },
      examples: [
        {
          jp: '週末は 映画でも 見たいです。',
          romaji: 'Shūmatsu wa eiga demo mitai desu.',
          meaning: {
            en: 'At the weekend I would like to see a movie or something.',
            vi: 'Cuối tuần tôi muốn đi xem phim hay gì đó.'
          },
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: 'お茶でも 飲みませんか。',
            romaji: 'Ocha demo nomimasen ka.',
            meaning: { en: 'How about some tea or something?', vi: 'Mình uống trà hay gì đó nhé?' },
            ruby: [
              { base: '茶', reading: 'ちゃ' },
              { base: '飲', reading: 'の' }
            ],
            dialogueGroup: 'qa-21-6-1'
          },
          {
            jp: 'ええ、いいですね。',
            romaji: 'Ee, ii desu ne.',
            meaning: { en: 'Yes, that sounds good.', vi: 'Vâng, hay đấy.' },
            dialogueGroup: 'qa-21-6-1'
          }
        ]
      }
    },
    {
      pattern: 'V-ないと',
      flashcardSentences: [
        {
          jp: 'もう 寝ないと。',
          romaji: 'Mō nenai to.',
          meaning: {
            en: 'I have to go to bed now. (casual)',
            vi: 'Phải đi ngủ thôi. (nói thân mật)'
          },
          ruby: [{ base: '寝', reading: 'ね' }]
        }
      ],
      highlights: ['ないと'],
      title: { en: 'Must (V-ないと)', vi: 'Phải làm (V-ないと)' },
      explanation: {
        en: 'V-ないと is V-ないと いけません with いけません left off. It means about the same as V-なければ なりません (Lesson 17) and is common in speech, for example to say you have to leave.',
        vi: 'V-ないと là cách nói tắt của V-ないと いけません, bỏ phần いけません. Nghĩa gần giống V-なければ なりません (bài 17), hay dùng khi nói chuyện, chẳng hạn để báo mình phải đi.'
      },
      examples: [
        {
          jp: 'あしたは 早く 起きないと……。',
          romaji: 'Ashita wa hayaku okinai to...',
          meaning: { en: 'I have to get up early tomorrow...', vi: 'Mai tôi phải dậy sớm...' },
          ruby: [
            { base: '早', reading: 'はや' },
            { base: '起', reading: 'お' }
          ]
        },
        {
          jp: '宿題を しないと……。',
          romaji: 'Shukudai o shinai to...',
          meaning: { en: 'I have to do my homework...', vi: 'Tôi phải làm bài tập...' },
          ruby: [
            { base: '宿', reading: 'しゅく' },
            { base: '題', reading: 'だい' }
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
            vi: 'Gần đây tôi nói chuyện chính trị với bạn bè.'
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
        },
        {
          kana: 'アインシュタイン',
          partOfSpeech: 'noun',
          romaji: 'Ainshutain',
          meaning: {
            en: 'Albert Einstein (1879-1955), physicist',
            vi: 'Albert Einstein (1879-1955), nhà vật lý'
          }
        },
        {
          kana: 'ガガーリン',
          partOfSpeech: 'noun',
          romaji: 'Gagārin',
          meaning: {
            en: 'Yuri Gagarin (1934-1968), the first person in space',
            vi: 'Yuri Gagarin (1934-1968), người đầu tiên bay vào vũ trụ'
          }
        },
        {
          kana: 'ガリレオ',
          partOfSpeech: 'noun',
          romaji: 'Garireo',
          meaning: {
            en: 'Galileo Galilei (1564-1642), astronomer',
            vi: 'Galileo Galilei (1564-1642), nhà thiên văn học'
          }
        },
        {
          kana: 'キングぼくし',
          partOfSpeech: 'noun',
          kanji: 'キング牧師',
          romaji: 'Kingu bokushi',
          meaning: {
            en: 'Martin Luther King, Jr. (1929-1968), pastor',
            vi: 'mục sư Martin Luther King, Jr. (1929-1968)'
          },
          ruby: [
            { base: '牧', reading: 'ぼく' },
            { base: '師', reading: 'し' }
          ]
        },
        {
          kana: 'フランクリン',
          partOfSpeech: 'noun',
          romaji: 'Furankurin',
          meaning: { en: 'Benjamin Franklin (1706-1790)', vi: 'Benjamin Franklin (1706-1790)' }
        },
        {
          kana: 'かぐやひめ',
          partOfSpeech: 'noun',
          kanji: 'かぐや姫',
          romaji: 'Kaguya-hime',
          meaning: {
            en: 'Princess Kaguya (heroine of a Japanese folk tale)',
            vi: 'công chúa Kaguya (nhân vật trong truyện cổ tích Nhật Bản)'
          },
          ruby: [{ base: '姫', reading: 'ひめ' }]
        },
        {
          kana: 'てんじんまつり',
          partOfSpeech: 'noun',
          kanji: '天神祭',
          romaji: 'Tenjin Matsuri',
          meaning: { en: 'Tenjin Festival (in Osaka)', vi: 'lễ hội Tenjin (ở Osaka)' },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '神', reading: 'じん' },
            { base: '祭', reading: 'まつり' }
          ]
        },
        {
          kana: 'よしのやま',
          partOfSpeech: 'noun',
          kanji: '吉野山',
          romaji: 'Yoshino-yama',
          meaning: { en: 'Mount Yoshino (in Nara Prefecture)', vi: 'núi Yoshino (ở tỉnh Nara)' },
          ruby: [
            { base: '吉', reading: 'よし' },
            { base: '野', reading: 'の' },
            { base: '山', reading: 'やま' }
          ]
        },
        {
          kana: 'ヨーネン',
          partOfSpeech: 'noun',
          romaji: 'Yōnen',
          meaning: { en: 'Yonen (a made-up company)', vi: 'Yonen (tên một công ty giả định)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Job titles', vi: 'Chức danh' },
      intro: {
        en: 'Titles in government, schools and companies. Many end in ちょう, "head of".',
        vi: 'Chức danh trong cơ quan nhà nước, trường học và công ty. Nhiều chức danh kết thúc bằng ちょう, nghĩa là "người đứng đầu".'
      },
      includeInQuiz: false,
      items: [
        {
          kana: 'ちじ',
          partOfSpeech: 'noun',
          kanji: '知事',
          romaji: 'chiji',
          meaning: { en: 'prefectural governor', vi: 'tỉnh trưởng, thống đốc tỉnh' },
          ruby: [
            { base: '知', reading: 'ち' },
            { base: '事', reading: 'じ' }
          ]
        },
        {
          kana: 'しちょう',
          partOfSpeech: 'noun',
          kanji: '市長',
          romaji: 'shichō',
          meaning: { en: 'mayor (of a city)', vi: 'thị trưởng' },
          ruby: [
            { base: '市', reading: 'し' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'ちょうちょう',
          partOfSpeech: 'noun',
          kanji: '町長',
          romaji: 'chōchō',
          meaning: { en: 'mayor (of a town)', vi: 'trưởng thị trấn' },
          ruby: [
            { base: '町', reading: 'ちょう' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'そんちょう',
          partOfSpeech: 'noun',
          kanji: '村長',
          romaji: 'sonchō',
          meaning: { en: 'village head', vi: 'trưởng thôn' },
          ruby: [
            { base: '村', reading: 'そん' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'がくちょう',
          partOfSpeech: 'noun',
          kanji: '学長',
          romaji: 'gakuchō',
          meaning: { en: 'university president', vi: 'hiệu trưởng (đại học)' },
          ruby: [
            { base: '学', reading: 'がく' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'こうちょう',
          partOfSpeech: 'noun',
          kanji: '校長',
          romaji: 'kōchō',
          meaning: { en: 'school principal', vi: 'hiệu trưởng (trường phổ thông)' },
          ruby: [
            { base: '校', reading: 'こう' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'えんちょう',
          partOfSpeech: 'noun',
          kanji: '園長',
          romaji: 'enchō',
          meaning: { en: 'kindergarten head', vi: 'hiệu trưởng (trường mẫu giáo)' },
          ruby: [
            { base: '園', reading: 'えん' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'かいちょう',
          partOfSpeech: 'noun',
          kanji: '会長',
          romaji: 'kaichō',
          meaning: { en: 'chairman (of a company)', vi: 'chủ tịch (công ty)' },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'しゃちょう',
          partOfSpeech: 'noun',
          kanji: '社長',
          romaji: 'shachō',
          meaning: { en: 'company president', vi: 'giám đốc điều hành, giám đốc công ty' },
          ruby: [
            { base: '社', reading: 'しゃ' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'じゅうやく',
          partOfSpeech: 'noun',
          kanji: '重役',
          romaji: 'jūyaku',
          meaning: { en: 'board member, executive', vi: 'thành viên ban giám đốc' },
          ruby: [
            { base: '重', reading: 'じゅう' },
            { base: '役', reading: 'やく' }
          ]
        },
        {
          kana: 'ぶちょう',
          partOfSpeech: 'noun',
          kanji: '部長',
          romaji: 'buchō',
          meaning: { en: 'department head', vi: 'trưởng phòng' },
          ruby: [
            { base: '部', reading: 'ぶ' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'かちょう',
          partOfSpeech: 'noun',
          kanji: '課長',
          romaji: 'kachō',
          meaning: { en: 'section head', vi: 'trưởng nhóm, tổ trưởng' },
          ruby: [
            { base: '課', reading: 'か' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'とうどり',
          partOfSpeech: 'noun',
          kanji: '頭取',
          romaji: 'tōdori',
          meaning: { en: 'bank president', vi: 'giám đốc ngân hàng' },
          ruby: [
            { base: '頭', reading: 'とう' },
            { base: '取', reading: 'どり' }
          ]
        },
        {
          kana: 'してんちょう',
          partOfSpeech: 'noun',
          kanji: '支店長',
          romaji: 'shitenchō',
          meaning: { en: 'branch manager', vi: 'giám đốc chi nhánh' },
          ruby: [
            { base: '支', reading: 'し' },
            { base: '店', reading: 'てん' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'いんちょう',
          partOfSpeech: 'noun',
          kanji: '院長',
          romaji: 'inchō',
          meaning: { en: 'hospital director', vi: 'giám đốc bệnh viện' },
          ruby: [
            { base: '院', reading: 'いん' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'かんごしちょう',
          partOfSpeech: 'noun',
          kanji: '看護師長',
          romaji: 'kangoshichō',
          meaning: { en: 'head nurse', vi: 'y tá trưởng' },
          ruby: [
            { base: '看', reading: 'かん' },
            { base: '護', reading: 'ご' },
            { base: '師', reading: 'し' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'えきちょう',
          partOfSpeech: 'noun',
          kanji: '駅長',
          romaji: 'ekichō',
          meaning: { en: 'stationmaster', vi: 'trưởng ga' },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'しょちょう',
          partOfSpeech: 'noun',
          kanji: '署長',
          romaji: 'shochō',
          meaning: { en: 'police chief (of a station)', vi: 'trưởng đồn cảnh sát' },
          ruby: [
            { base: '署', reading: 'しょ' },
            { base: '長', reading: 'ちょう' }
          ]
        }
      ]
    }
  ]
};
