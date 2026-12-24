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
      word: '{思|おも}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to think', vi: 'nghĩ' }
    },
    {
      word: '{言|い}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to say', vi: 'nói' }
    },
    {
      word: '{足|た}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be enough, to be sufficient', vi: 'đủ, đủ dùng' }
    },
    {
      word: '{勝|か}ちます',
      partOfSpeech: 'verb',
      meaning: { en: 'to win (試合に～: win a match)', vi: 'thắng (試合に～: thắng trận đấu)' }
    },
    {
      word: '{負|ま}けます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to lose, to be beaten (試合に～: lose a match)',
        vi: 'thua (試合に～: thua trận đấu)'
      }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be held, to take place (お祭りが～: a festival is held)',
        vi: 'được tổ chức, diễn ra (お祭りが～: lễ hội được tổ chức)'
      }
    },
    {
      word: '{役|やく}に{立|た}ちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be useful, to be helpful', vi: 'có ích, giúp được việc' }
    },
    {
      word: '{動|うご}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to move, to run (a clock, a machine)',
        vi: 'chuyển động, chạy (đồng hồ, máy móc)'
      }
    },
    {
      word: '{辞|や}めます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to quit, to stop (会社を～: quit a company)',
        vi: 'bỏ, nghỉ hẳn (会社を～: nghỉ việc ở công ty)'
      }
    },
    {
      word: '{気|き}をつけます',
      partOfSpeech: 'verb',
      meaning: { en: 'to be careful, to watch out', vi: 'cẩn thận, chú ý' }
    },
    {
      word: '{留|りゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to study abroad', vi: 'du học' }
    },
    {
      word: '{無|む}{駄|だ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'wasteful, useless', vi: 'lãng phí, vô ích' }
    },
    {
      word: '{不|ふ}{便|べん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'inconvenient', vi: 'bất tiện' }
    },
    {
      word: '{同|おな}じ',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'the same',
        vi: 'giống nhau, cùng một (同じ 本: cùng một cuốn sách, không thêm な)'
      }
    },
    {
      word: 'すごい',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'amazing (surprise or admiration)',
        vi: 'tuyệt, giỏi thật, ghê thật (ngạc nhiên hoặc thán phục)'
      }
    },
    {
      word: '{本|ほん}{当|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'truth, real', vi: 'sự thật, điều có thật' }
    },
    {
      word: '{嘘|うそ}',
      partOfSpeech: 'noun',
      meaning: { en: 'lie', vi: 'lời nói dối' }
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'car, automobile (formal)', vi: 'ô tô, xe hơi (cách nói trang trọng)' }
    },
    {
      word: '{物|ぶっ}{価|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'prices, cost of living', vi: 'giá cả, mức giá, vật giá' }
    },
    {
      word: '{放|ほう}{送|そう}',
      partOfSpeech: 'noun',
      meaning: { en: 'broadcast', vi: 'buổi phát sóng, chương trình (tivi, radio)' }
    },
    {
      word: 'アニメ',
      partOfSpeech: 'noun',
      meaning: { en: 'anime (Japanese animation)', vi: 'animation - phim hoạt hình (Nhật Bản)' }
    },
    {
      word: 'マンガ',
      partOfSpeech: 'noun',
      meaning: { en: 'comic, manga', vi: 'truyện tranh (Nhật Bản)' }
    },
    {
      word: '{夢|ゆめ}',
      partOfSpeech: 'noun',
      meaning: { en: 'dream', vi: 'giấc mơ, ước mơ' }
    },
    {
      word: '{天|てん}{才|さい}',
      partOfSpeech: 'noun',
      meaning: { en: 'genius', vi: 'thiên tài' }
    },
    {
      word: '{首|しゅ}{相|しょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'prime minister', vi: 'thủ tướng' }
    },
    {
      word: '{大|だい}{統|とう}{領|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'president', vi: 'tổng thống' }
    },
    {
      word: '{政|せい}{治|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'politics', vi: 'chính trị' }
    },
    {
      word: 'ニュース',
      partOfSpeech: 'noun',
      meaning: { en: 'news, news broadcast', vi: 'news - tin tức, bản tin' }
    },
    {
      word: 'スピーチ',
      partOfSpeech: 'noun',
      meaning: {
        en: 'speech (～を します: make a speech)',
        vi: 'speech - bài phát biểu (～を します: phát biểu)'
      }
    },
    {
      word: '{試|し}{合|あい}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'game, match (～を します: play a match)',
        vi: 'trận đấu (～を します: thi đấu)'
      }
    },
    {
      word: 'アルバイト',
      partOfSpeech: 'noun',
      meaning: {
        en: 'part-time job (～を します: work part-time)',
        vi: 'việc làm thêm (～を します: làm thêm)'
      }
    },
    {
      word: '{意|い}{見|けん}',
      partOfSpeech: 'noun',
      meaning: { en: 'opinion', vi: 'ý kiến' }
    },
    {
      word: '{話|はなし}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'talk, story (～を します: talk, tell a story)',
        vi: 'câu chuyện, bài nói chuyện (～を します: nói chuyện)'
      }
    },
    {
      word: '{地|ち}{球|きゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'the earth', vi: 'trái đất' }
    },
    {
      word: '{月|つき}',
      partOfSpeech: 'noun',
      meaning: { en: 'the moon', vi: 'mặt trăng, trăng' }
    },
    {
      word: 'ユーモア',
      partOfSpeech: 'noun',
      meaning: { en: 'humor', vi: 'humor - sự hài hước' }
    },
    {
      word: 'デザイン',
      partOfSpeech: 'noun',
      meaning: { en: 'design', vi: 'design - kiểu dáng, bản thiết kế' }
    },
    {
      word: '{交|こう}{通|つう}',
      partOfSpeech: 'noun',
      meaning: { en: 'transportation, traffic', vi: 'giao thông, việc đi lại' }
    },
    {
      word: 'ラッシュ',
      partOfSpeech: 'noun',
      meaning: { en: 'rush hour', vi: 'rush - giờ cao điểm' }
    },
    {
      word: '{最|さい}{近|きん}',
      partOfSpeech: 'adverb',
      meaning: { en: 'recently, these days', vi: 'dạo này, gần đây (thời gian)' }
    },
    {
      word: 'たぶん',
      partOfSpeech: 'adverb',
      meaning: { en: 'probably, perhaps', vi: 'có lẽ, chắc là' }
    },
    {
      word: 'きっと',
      partOfSpeech: 'adverb',
      meaning: { en: 'surely, definitely', vi: 'chắc chắn, nhất định' }
    },
    {
      word: '{本|ほん}{当|とう}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'really, truly', vi: 'thật sự' }
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'not so much (with negatives)',
        vi: 'không ... đến thế, không ... lắm (dùng với phủ định)'
      }
    },
    {
      word: '～について',
      partOfSpeech: 'particle',
      meaning: { en: 'about ~ (a topic)', vi: 'về ~ (chủ đề nói tới)' }
    },
    {
      word: 'もちろん',
      partOfSpeech: 'adverb',
      meaning: { en: 'of course', vi: 'tất nhiên' }
    }
  ],
  phrases: [
    {
      word: '{仕|し}{方|かた}がありません。',
      partOfSpeech: 'expression',
      meaning: { en: 'There is no other choice.', vi: 'Không còn cách nào khác.' }
    },
    {
      word: 'しばらくですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Long time no see. (a little formal)',
        vi: 'Lâu rồi không gặp nhỉ. (hơi trang trọng)'
      }
    },
    {
      word: '{久|ひさ}しぶりですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: "It's been a long time. (the most common)",
        vi: 'Lâu lắm mới gặp nhỉ. (hay dùng nhất)'
      }
    },
    {
      word: '～でも {飲|の}みませんか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How about drinking ~ or something?', vi: 'Mình uống ~ hay gì đó nhé?' }
    },
    {
      word: '{見|み}ないと。',
      partOfSpeech: 'expression',
      meaning: { en: 'I have to watch it.', vi: 'Tôi phải xem mới được.' }
    },
    {
      word: 'もう {帰|かえ}らないと……。',
      partOfSpeech: 'expression',
      meaning: { en: 'I have to go home now...', vi: 'Tôi phải về rồi...' }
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
          ja: '{今日|きょう}、{日|に}{本|ほん}と {韓|かん}{国|こく}の サッカーの {試|し}{合|あい}を {見|み}に {行|い}くでしょう？',
          meaning: {
            en: 'You are going to watch the Japan-Korea soccer match today, right?',
            vi: 'Hôm nay anh đi xem trận bóng đá Nhật - Hàn đúng không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ええ、もちろん。{見|み}ないと。',
          meaning: {
            en: 'Yes, of course. I have to watch it.',
            vi: 'Vâng, tất nhiên. Phải xem mới được.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'どちらが {勝|か}つと {思|おも}いますか。',
          meaning: { en: 'Which team do you think will win?', vi: 'Anh nghĩ đội nào thắng?' }
        },
        {
          speakerId: 'miller',
          ja: 'たぶん {日|に}{本|ほん}が {勝|か}つと {思|おも}います。',
          meaning: { en: 'I think Japan will probably win.', vi: 'Tôi nghĩ có lẽ Nhật sẽ thắng.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ と{思|おも}います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは もう {帰|かえ}ったと {思|おも}います。',
          meaning: {
            en: 'I think Mr. Tanaka has already gone home.',
            vi: 'Tôi nghĩ anh Tanaka đã về rồi.'
          }
        },
        {
          ja: 'あしたは {雨|あめ}が {降|ふ}らないと {思|おも}います。',
          meaning: {
            en: "I think it won't rain tomorrow.",
            vi: 'Tôi nghĩ ngày mai trời sẽ không mưa.'
          }
        },
        {
          ja: 'この {町|まち}に ついて どう {思|おも}いますか。',
          meaning: {
            en: 'What do you think about this town?',
            vi: 'Bạn nghĩ thế nào về thị trấn này?'
          }
        },
        {
          ja: 'にぎやかで、{楽|たの}しいと {思|おも}います。',
          meaning: {
            en: 'I think it is lively and fun. (answer to "What do you think about this town?")',
            vi: 'Tôi thấy ở đây nhộn nhịp và vui. (trả lời câu "Bạn nghĩ thế nào về thị trấn này?")'
          }
        },
        {
          ja: 'わたしも そう {思|おも}います。',
          meaning: { en: 'I think so too.', vi: 'Tôi cũng nghĩ vậy.' }
        }
      ],

      clozes: [
        {
          before: '{明|あ}{日|した} {雨|あめ}が ',
          answer: '{降|ふ}る',
          after: 'と {思|おも}います。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}りる'],
          meaning: { en: 'I think it will rain tomorrow.', vi: 'Tôi nghĩ ngày mai trời sẽ mưa.' }
        },
        {
          before: '{山|やま}{田|だ}さんは パーティーに {来|こ}ない',
          answer: 'と',
          after: ' {思|おも}います。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            en: "I don't think Mr. Yamada will come to the party.",
            vi: 'Tôi nghĩ anh Yamada sẽ không đến bữa tiệc.'
          }
        },
        {
          before: 'この {町|まち}は にぎやか',
          answer: 'だ',
          after: 'と {思|おも}います。',
          distractors: ['な', 'です', 'の'],
          meaning: { en: 'I think this town is lively.', vi: 'Tôi nghĩ thị trấn này nhộn nhịp.' }
        }
      ],
      highlights: ['と', '思います'],
      title: { en: 'Expressing opinions (〜と思います)', vi: 'Nói ý kiến (〜と思います)' },
      explanation: {
        en: "Plain form + と{思|おも}います says what you guess or what you think. Plain forms are in Lesson 20.\n- Verbs and い-adjectives: add と{思|おも}います directly, with no だ.\n- な-adjectives and nouns: keep だ ({便|べん}{利|り}だと {思|おも}います, {雨|あめ}だと {思|おも}います).\n- Negative guesses: make the part before と negative ({来|こ}ないと {思|おも}います), not {思|おも}います.\nA sentence ending in と{思|おも}います is the speaker's own view, not what somebody else thinks. For somebody else use と{思|おも}って います.",
        vi: 'Thể thường (bài 20) + と{思|おも}います nói điều mình đoán hoặc ý kiến của mình.\n- Động từ, tính từ い: thêm thẳng と{思|おも}います, không thêm だ.\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だと {思|おも}います, {雨|あめ}だと {思|おも}います).\n- Ý phủ định: chia phủ định ở vế trước と ({来|こ}ないと {思|おも}います), không phủ định {思|おも}います.\nCâu kết thúc bằng と{思|おも}います là ý của người nói, không dùng để kể người khác nghĩ gì. Kể ý của người khác thì dùng と{思|おも}って います.'
      },

      examples: [
        {
          ja: '{明|あ}{日|した} {雨|あめ}が {降|ふ}ると {思|おも}います。',
          meaning: { en: 'I think it will rain tomorrow.', vi: 'Tôi nghĩ ngày mai trời sẽ mưa.' }
        },
        {
          ja: 'この デザインは すごいと {思|おも}います。',
          meaning: {
            en: 'I think this design is amazing.',
            vi: 'Tôi nghĩ kiểu dáng này tuyệt vời.'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんは パーティーに {来|こ}ないと {思|おも}います。',
          meaning: {
            en: "I think Mr. Yamada won't come to the party.",
            vi: 'Tôi nghĩ anh Yamada sẽ không đến bữa tiệc.'
          }
        },
        {
          ja: '{日|に}{本|ほん}の {交|こう}{通|つう}は {便|べん}{利|り}だと {思|おも}います。',
          meaning: {
            en: 'I think transportation in Japan is convenient.',
            vi: 'Tôi nghĩ giao thông ở Nhật tiện lợi.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'To ask what someone thinks about something, use N に ついて どう {思|おも}いますか, with no と after どう. To agree, say わたしも そう {思|おも}います.',
          vi: 'Hỏi ý kiến về điều gì thì dùng N に ついて どう {思|おも}いますか, sau どう không có と. Đồng ý với ý kiến đó thì nói わたしも そう {思|おも}います.'
        },

        examples: [
          {
            ja: 'この {町|まち}に ついて どう {思|おも}いますか。',
            meaning: {
              en: 'What do you think about this town?',
              vi: 'Bạn nghĩ thế nào về thị trấn này?'
            },

            dialogueGroup: 'qa-21-1-1'
          },
          {
            ja: '……にぎやかで、{楽|たの}しいと {思|おも}います。',
            meaning: {
              en: "...I think it's lively and fun.",
              vi: '...Tôi thấy ở đây nhộn nhịp và vui.'
            },

            dialogueGroup: 'qa-21-1-1'
          },
          {
            ja: 'この {映|えい}{画|が}、おもしろいですね。',
            meaning: { en: "This movie is interesting, isn't it?", vi: 'Bộ phim này hay nhỉ.' },

            dialogueGroup: 'qa-21-1-2'
          },
          {
            ja: '……わたしも そう {思|おも}います。',
            meaning: { en: '...I think so too.', vi: '...Tôi cũng nghĩ vậy.' },

            dialogueGroup: 'qa-21-1-2'
          }
        ]
      }
    },
    {
      pattern: '「～」／Plain form ＋ と{言|い}います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは あした {休|やす}むと {言|い}いました。',
          meaning: {
            en: "Mr. Tanaka said he'll take tomorrow off. (report what was said)",
            vi: 'Anh Tanaka nói ngày mai sẽ nghỉ. (thuật lại lời đã nói)'
          }
        },
        {
          ja: '{寝|ね}る {前|まえ}に 「おやすみなさい」と {言|い}います。',
          meaning: {
            en: 'Before going to bed, we say "Oyasuminasai".',
            vi: 'Trước khi đi ngủ, người ta nói "Oyasuminasai".'
          }
        },
        {
          ja: '{先|せん}{生|せい}に {宿|しゅく}{題|だい}を {忘|わす}れたと {言|い}いました。',
          meaning: {
            en: 'I told the teacher I forgot my homework.',
            vi: 'Tôi đã nói với thầy là tôi quên bài tập.'
          }
        }
      ],

      clozes: [
        {
          before: '{先|せん}{生|せい}は 「あした 9{時|じ}に {来|き}て ください」',
          answer: 'と',
          after: ' {言|い}いました。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            en: 'The teacher said, "Please come at 9 tomorrow."',
            vi: 'Thầy giáo đã nói: "Ngày mai các em đến lúc 9 giờ nhé."'
          }
        },
        {
          before: 'ミラーさんは {来|らい}{週|しゅう} {試|し}{合|あい}に ',
          answer: '{行|い}く',
          after: 'と {言|い}いました。',
          distractors: ['{行|い}って', '{行|い}きる', '{行|い}った'],
          meaning: {
            en: 'Mr. Miller said he will go to the match next week.',
            vi: 'Anh Miller nói tuần sau sẽ đi xem trận đấu.'
          }
        },
        {
          before: '{母|はは}',
          answer: 'に',
          after: ' {日|に}{本|ほん}で {働|はたら}きたいと {言|い}いました。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            en: 'I told my mother that I want to work in Japan.',
            vi: 'Tôi đã nói với mẹ là tôi muốn làm việc ở Nhật.'
          }
        }
      ],
      highlights: ['と', '言います'],
      title: { en: 'Reporting speech (〜と言います)', vi: 'Trích dẫn lời nói (〜と言います)' },
      explanation: {
        en: "Quote someone's exact words with 「...」と{言|い}います. To report the gist, use plain form + と{言|い}います. The quoted part keeps its own tense: to report that he will go, say {行|い}くと {言|い}いました, not {行|い}った. Mark the person spoken to with に. To ask what someone said, use {何|なん}と {言|い}いましたか.",
        vi: 'Trích dẫn nguyên văn lời nói thì dùng 「...」と{言|い}います. Thuật lại ý chính thì dùng thể thường + と{言|い}います. Phần trích dẫn giữ thì của lúc nói: anh ấy bảo là sẽ đi thì nói {行|い}くと {言|い}いました, không đổi thành {行|い}った. Người nghe lời nói đó thì thêm に. Hỏi ai đó nói gì thì dùng {何|なん}と {言|い}いましたか.'
      },

      examples: [
        {
          ja: '{先|せん}{生|せい}は 「あした 9{時|じ}に {来|き}て ください」と {言|い}いました。',
          meaning: {
            en: 'The teacher said, "Please come at 9 tomorrow."',
            vi: 'Thầy giáo nói: "Ngày mai các em đến lúc 9 giờ nhé."'
          }
        },
        {
          ja: 'ミラーさんは {来|らい}{週|しゅう} {試|し}{合|あい}に {行|い}くと {言|い}いました。',
          meaning: {
            en: 'Mr. Miller said he will go to the game next week.',
            vi: 'Anh Miller nói tuần sau sẽ đi đấu.'
          }
        },
        {
          ja: '{母|はは}に {日|に}{本|ほん}で {働|はたら}きたいと {言|い}いました。',
          meaning: {
            en: 'I told my mother I want to work in Japan.',
            vi: 'Tôi đã nói với mẹ là tôi muốn làm việc ở Nhật.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      flashcardSentences: [
        {
          ja: 'パーティーに {行|い}くでしょう？',
          meaning: {
            en: "You're going to the party, right? (checking, with rising intonation)",
            vi: 'Bạn sẽ đi dự tiệc đúng không? (hỏi để xác nhận, lên giọng cuối câu)'
          }
        },
        {
          ja: 'きのうは {暑|あつ}かったでしょう？',
          meaning: {
            en: "It was hot yesterday, wasn't it? (checking, with rising intonation)",
            vi: 'Hôm qua trời nóng đúng không? (hỏi để xác nhận, lên giọng cuối câu)'
          }
        }
      ],
      clozes: [
        {
          before: 'パーティーに {行|い}く',
          answer: 'でしょう',
          after: '？',
          distractors: ['ですか', 'ましょう', 'ません'],
          meaning: {
            en: "You're going to the party, right? (checking)",
            vi: 'Bạn sẽ đi dự tiệc chứ? (hỏi để xác nhận)'
          }
        },
        {
          before: 'きのうは ',
          answer: '{暑|あつ}かった',
          after: 'でしょう？',
          distractors: ['{暑|あつ}いだった', '{暑|あつ}かったです', '{暑|あつ}く'],
          meaning: {
            en: 'It was hot yesterday, right? (checking)',
            vi: 'Hôm qua trời nóng nhỉ? (hỏi để xác nhận)'
          }
        },
        {
          before: '「パーティーに {行|い}くでしょう？」「ええ、',
          answer: '{行|い}きます',
          after: 'よ。」',
          distractors: ['{行|い}くでしょう', '{行|い}きましょう', '{行|い}きません'],
          meaning: {
            en: "You're going to the party, right? - Yes, I am.",
            vi: 'Bạn sẽ đi dự tiệc chứ? - Vâng, tôi đi chứ.'
          }
        }
      ],
      highlights: ['でしょう'],
      title: {
        en: 'Checking and guessing (〜でしょう)',
        vi: 'Xác nhận và phỏng đoán (〜でしょう)'
      },
      explanation: {
        en: 'Plain form + でしょう has two uses.\n- With a rising voice (でしょう？): you check something you think the listener knows or agrees with, like "..., right?". Avoid it with your superiors: ask with ～ですか or ～ますか.\n- With a falling voice (でしょう。): you make a guess, like "probably". It often goes with たぶん or きっと, and you hear it in weather forecasts.\nWith a noun or な-adjective drop だ: {暇|ひま}でしょう, not {暇|ひま}だでしょう.',
        vi: 'Thể thường + でしょう có hai cách dùng.\n- Lên giọng (でしょう？): xác nhận điều mình nghĩ người nghe cũng biết hoặc cũng đồng ý, giống "... đúng không?". Không nên dùng với người trên, khi đó hỏi bằng ～ですか, ～ますか.\n- Xuống giọng (でしょう。): phỏng đoán, giống "chắc là". Hay đi với たぶん, きっと và hay nghe trong dự báo thời tiết.\nVới danh từ và tính từ な thì bỏ だ: nói {暇|ひま}でしょう, không nói {暇|ひま}だでしょう.'
      },

      examples: [
        {
          ja: 'あしたは たぶん {雨|あめ}でしょう。',
          meaning: {
            en: 'It will probably rain tomorrow.',
            vi: 'Ngày mai có lẽ trời sẽ mưa.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'パーティーに {行|い}くでしょう？',
            meaning: {
              en: "You're going to the party, right?",
              vi: 'Bạn sẽ đi dự tiệc đúng không?'
            },

            dialogueGroup: 'qa-21-3-1'
          },
          {
            ja: 'ええ、{行|い}きますよ。',
            meaning: { en: 'Yes, I am.', vi: 'Ừ, tôi đi chứ.' },

            dialogueGroup: 'qa-21-3-1'
          },
          {
            ja: 'きのうは {暑|あつ}かったでしょう？',
            meaning: {
              en: "It was hot yesterday, wasn't it?",
              vi: 'Hôm qua trời nóng đúng không?'
            },

            dialogueGroup: 'qa-21-3-2'
          },
          {
            ja: '……いいえ、そんなに {暑|あつ}くなかったです。',
            meaning: { en: "...No, it wasn't that hot.", vi: '...Không, cũng không nóng lắm.' },

            dialogueGroup: 'qa-21-3-2'
          }
        ]
      }
    },
    {
      pattern: 'N1 で N2 が あります',
      flashcardSentences: [
        {
          ja: '{大|だい}{学|がく}で コンサートが あります。',
          meaning: {
            en: "There's a concert at the university.",
            vi: 'Có buổi hòa nhạc ở trường đại học.'
          }
        }
      ],
      clozes: [
        {
          before: '{明|あ}{日|した} {雪|ゆき}ちゃんの うち',
          answer: 'で',
          after: ' パーティーが あります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            en: "There is a party at Yuki's house tomorrow.",
            vi: 'Ngày mai có bữa tiệc ở nhà bé Yuki.'
          }
        },
        {
          before: '{大|だい}{学|がく}',
          answer: 'で',
          after: ' {試|し}{合|あい}が あります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            en: 'There is a match at the university.',
            vi: 'Ở trường đại học có trận đấu.'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}に {公|こう}{園|えん}で お{祭|まつ}りが ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'ありました', 'します'],
          meaning: {
            en: 'There is a festival in the park on Sunday.',
            vi: 'Chủ nhật này có lễ hội ở công viên.'
          }
        }
      ],
      highlights: ['で', 'が', 'あります'],
      title: {
        en: 'Events at a place (N で 〜が あります)',
        vi: 'Sự kiện ở địa điểm (N で 〜が あります)'
      },
      explanation: {
        en: 'Event N2 takes place at N1. Use で for where an event (a party, a meeting, a festival, a match) takes place, and に for where a person, animal or thing is. For example: うちで パーティーが あります (we are having a party at home), うちに {犬|いぬ}が います (we have a dog at home).',
        vi: 'Sự kiện N2 diễn ra ở N1. Nói sự kiện (bữa tiệc, cuộc họp, lễ hội, trận đấu) diễn ra ở đâu thì dùng で, còn nói người, con vật hay đồ vật ở đâu thì dùng に. Ví dụ: うちで パーティーが あります (nhà tôi tổ chức tiệc), うちに {犬|いぬ}が います (nhà tôi có nuôi chó).'
      },

      examples: [
        {
          ja: '{明|あ}{日|した} {雪|ゆき}ちゃんの うちで パーティーが あります。',
          meaning: {
            en: "There is a party at Yuki's place tomorrow.",
            vi: 'Ngày mai có tiệc ở nhà bé Yuki.'
          }
        }
      ]
    },
    {
      pattern: 'N で (situation)',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}で {何|なに}も {言|い}いませんでした。',
          meaning: {
            en: "I didn't say anything in the meeting.",
            vi: 'Trong cuộc họp, tôi không nói gì cả.'
          }
        }
      ],
      clozes: [
        {
          before: 'スピーチ',
          answer: 'で',
          after: ' {夢|ゆめ}の {話|はなし}を しました。',
          distractors: ['に', 'を', 'が'],
          meaning: {
            en: 'In my speech, I talked about my dream.',
            vi: 'Trong bài phát biểu, tôi đã nói về ước mơ của mình.'
          }
        },
        {
          before: 'きのうの {試|し}{合|あい}',
          answer: 'で',
          after: ' {負|ま}けました。',
          distractors: ['を', 'が', 'へ'],
          meaning: { en: "I lost in yesterday's match.", vi: 'Tôi đã thua ở trận đấu hôm qua.' }
        },
        {
          before: '{会|かい}{議|ぎ}',
          answer: 'で',
          after: ' {意|い}{見|けん}を {言|い}いました。',
          distractors: ['に', 'を', 'が'],
          meaning: {
            en: 'I gave my opinion at the meeting.',
            vi: 'Tôi đã nêu ý kiến trong cuộc họp.'
          }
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
          ja: 'スピーチで {夢|ゆめ}の {話|はなし}を しました。',
          meaning: {
            en: 'In my speech, I talked about my dream.',
            vi: 'Trong bài phát biểu, tôi đã nói về ước mơ của mình.'
          }
        },
        {
          ja: 'きのうの {試|し}{合|あい}で {負|ま}けました。',
          meaning: {
            en: "We lost in yesterday's match.",
            vi: 'Chúng tôi đã thua trong trận đấu hôm qua.'
          }
        }
      ]
    },
    {
      pattern: 'N でも V',
      flashcardSentences: [
        {
          ja: 'お{茶|ちゃ}でも {飲|の}みませんか。',
          meaning: { en: 'How about some tea or something?', vi: 'Mình uống trà hay gì đó nhé?' }
        },
        {
          ja: '{週|しゅう}{末|まつ}は {映|えい}{画|が}でも {見|み}たいです。',
          meaning: {
            en: 'At the weekend I would like to see a movie or something.',
            vi: 'Cuối tuần tôi muốn đi xem phim hay gì đó.'
          }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: {
            en: 'Yes, that sounds good. (answer to "How about some tea or something?")',
            vi: 'Vâng, hay đấy. (trả lời câu "Mình uống trà hay gì đó nhé?")'
          }
        }
      ],
      clozes: [
        {
          before: 'お{茶|ちゃ}',
          answer: 'でも',
          after: ' {飲|の}みませんか。',
          distractors: ['も', 'だけ', 'を'],
          meaning: {
            en: 'How about some tea or something? (a light suggestion)',
            vi: 'Uống trà hay gì đó không? (gợi ý nhẹ nhàng)'
          }
        },
        {
          before: '{週|しゅう}{末|まつ}は {映|えい}{画|が}',
          answer: 'でも',
          after: ' {見|み}たいです。',
          distractors: ['も', 'だけ', 'まで'],
          meaning: {
            en: "This weekend I'd like to see a movie or something. (a light suggestion)",
            vi: 'Cuối tuần tôi muốn xem phim hay gì đó. (gợi ý nhẹ nhàng)'
          }
        },
        {
          before: '「コーヒーでも {飲|の}みませんか。」「ええ、',
          answer: 'いいですね',
          after: '。」',
          distractors: ['いいですか', 'いけません', 'そうですか'],
          meaning: {
            en: 'How about a coffee or something? - Sure, sounds good.',
            vi: 'Uống cà phê hay gì đó không? - Vâng, hay đấy.'
          }
        }
      ],
      highlights: ['でも'],
      title: { en: 'Suggesting one example (N でも)', vi: 'Gợi ý một ví dụ (N でも)' },
      explanation: {
        en: 'When you invite, suggest or say what you would like, N でも gives N as one example without insisting on it, like "N or something". This でも comes right after a noun, unlike でも (but) at the start of a sentence.',
        vi: 'Khi mời, đề nghị hay nói điều mình muốn, N でも đưa N ra làm một ví dụ, không nhất thiết phải là N, giống "N hay gì đó". でも này đứng ngay sau danh từ, khác với でも (nhưng) đứng đầu câu.'
      },
      examples: [
        {
          ja: '{週|しゅう}{末|まつ}は {映|えい}{画|が}でも {見|み}たいです。',
          meaning: {
            en: 'At the weekend I would like to see a movie or something.',
            vi: 'Cuối tuần tôi muốn đi xem phim hay gì đó.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{茶|ちゃ}でも {飲|の}みませんか。',
            meaning: { en: 'How about some tea or something?', vi: 'Mình uống trà hay gì đó nhé?' },

            dialogueGroup: 'qa-21-6-1'
          },
          {
            ja: 'ええ、いいですね。',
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
          ja: 'もう {寝|ね}ないと。',
          meaning: {
            en: 'I have to go to bed now. (casual)',
            vi: 'Phải đi ngủ thôi. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: 'あしたは {早|はや}く ',
          answer: '{起|お}きないと',
          after: '……。',
          distractors: ['{起|お}きると', '{起|お}かないと', '{起|お}きなくても'],
          meaning: { en: 'I have to get up early tomorrow...', vi: 'Ngày mai tôi phải dậy sớm...' }
        },
        {
          before: '{宿|しゅく}{題|だい}を ',
          answer: 'しないと',
          after: '……。',
          distractors: ['すると', 'さないと', 'しなくても'],
          meaning: { en: 'I have to do my homework...', vi: 'Tôi phải làm bài tập...' }
        },
        {
          before: 'もう ',
          answer: '{帰|かえ}らないと',
          after: '……。',
          distractors: ['{帰|かえ}りないと', '{帰|かえ}ると', '{帰|かえ}らなくても'],
          meaning: { en: 'I have to go home now...', vi: 'Tôi phải về rồi...' }
        }
      ],
      highlights: ['ないと'],
      title: { en: 'Must (V-ないと)', vi: 'Phải làm (V-ないと)' },
      explanation: {
        en: 'Take the ない form and add と. It is V-ないと いけません with いけません left off. It means about the same as V-なければ なりません (Lesson 17) and is common in speech, for example to say you have to leave.',
        vi: 'Lấy thể ない rồi thêm と. Đây là cách nói tắt của V-ないと いけません, bỏ phần いけません. Nghĩa gần giống V-なければ なりません (bài 17), hay dùng khi nói chuyện, chẳng hạn để báo mình phải đi.'
      },
      examples: [
        {
          ja: 'あしたは {早|はや}く {起|お}きないと……。',
          meaning: { en: 'I have to get up early tomorrow...', vi: 'Mai tôi phải dậy sớm...' }
        },
        {
          ja: '{宿|しゅく}{題|だい}を しないと……。',
          meaning: { en: 'I have to do my homework...', vi: 'Tôi phải làm bài tập...' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson21-news',
      title: { en: 'Life in Tokyo', vi: 'Cuộc sống ở Tokyo' },
      titleJa: '{東|とう}{京|きょう}の {生|せい}{活|かつ}',
      lines: [
        {
          ja: 'きのう {田|た}{中|なか}さんと {東|とう}{京|きょう}の {生|せい}{活|かつ}に ついて {話|はな}しました。',
          meaning: {
            en: 'Yesterday I talked with Mr. Tanaka about life in Tokyo.',
            vi: 'Hôm qua tôi đã nói chuyện với anh Tanaka về cuộc sống ở Tokyo.'
          }
        },
        {
          ja: '{田|た}{中|なか}さんは {交|こう}{通|つう}が {便|べん}{利|り}だと {言|い}いました。わたしも そう {思|おも}います。',
          meaning: {
            en: 'He said that transportation is convenient. I think so too.',
            vi: 'Anh Tanaka nói giao thông tiện lợi. Tôi cũng nghĩ vậy.'
          }
        },
        {
          ja: 'でも、{物|ぶっ}{価|か}が {高|たか}いと {思|おも}います。{朝|あさ}の ラッシュも {大|たい}{変|へん}です。',
          meaning: {
            en: 'But I think prices are high. The morning rush hour is tough too.',
            vi: 'Nhưng tôi nghĩ giá cả cao. Giờ cao điểm buổi sáng cũng vất vả.'
          }
        },
        {
          ja: '{田|た}{中|なか}さんは 「{仕|し}{方|かた}が ありませんね。」と {言|い}いました。',
          meaning: {
            en: 'He said, "It cannot be helped."',
            vi: 'Anh Tanaka nói: "Không còn cách nào khác nhỉ."'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What did the two talk about?', vi: 'Hai người nói chuyện về gì?' },
          ja: '{二人|ふたり}は {何|なに}に ついて {話|はな}しましたか。',
          choices: [
            { id: 'a', label: { en: 'Politics', vi: 'Chính trị' }, ja: '{政|せい}{治|じ}' },
            {
              id: 'b',
              label: { en: 'Life in Tokyo', vi: 'Cuộc sống ở Tokyo' },
              ja: '{東|とう}{京|きょう}の {生|せい}{活|かつ}'
            },
            {
              id: 'c',
              label: { en: 'Work at the company', vi: 'Công việc ở công ty' },
              ja: '{会|かい}{社|しゃ}の {仕|し}{事|ごと}'
            },
            {
              id: 'd',
              label: { en: 'A soccer match', vi: 'Trận bóng đá' },
              ja: 'サッカーの {試|し}{合|あい}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'What did Mr. Tanaka say?', vi: 'Anh Tanaka đã nói gì?' },
          ja: '{田|た}{中|なか}さんは {何|なん}と {言|い}いましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'That prices are low', vi: 'Giá cả rẻ' },
              ja: '{物|ぶっ}{価|か}が {安|やす}いと {言|い}いました'
            },
            {
              id: 'b',
              label: { en: 'That transportation is inconvenient', vi: 'Giao thông bất tiện' },
              ja: '{交|こう}{通|つう}が {不|ふ}{便|べん}だと {言|い}いました'
            },
            {
              id: 'c',
              label: { en: 'That transportation is convenient', vi: 'Giao thông tiện lợi' },
              ja: '{交|こう}{通|つう}が {便|べん}{利|り}だと {言|い}いました'
            },
            {
              id: 'd',
              label: { en: 'That there is no rush hour', vi: 'Không có giờ cao điểm' },
              ja: 'ラッシュが ないと {言|い}いました'
            }
          ],
          correctId: 'c'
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
          word: 'カンガルー',
          partOfSpeech: 'noun',
          meaning: { en: 'kangaroo', vi: 'kangaroo' }
        },
        {
          word: 'キャプテンクック',
          partOfSpeech: 'noun',
          meaning: { en: 'Captain Cook (1728-79)', vi: 'Captain Cook (1728-79)' }
        },
        {
          word: 'アインシュタイン',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Albert Einstein (1879-1955), physicist',
            vi: 'Albert Einstein (1879-1955), nhà vật lý'
          }
        },
        {
          word: 'ガガーリン',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Yuri Gagarin (1934-1968), the first person in space',
            vi: 'Yuri Gagarin (1934-1968), người đầu tiên bay vào vũ trụ'
          }
        },
        {
          word: 'ガリレオ',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Galileo Galilei (1564-1642), astronomer',
            vi: 'Galileo Galilei (1564-1642), nhà thiên văn học'
          }
        },
        {
          word: 'キング{牧|ぼく}{師|し}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Martin Luther King, Jr. (1929-1968), pastor',
            vi: 'mục sư Martin Luther King, Jr. (1929-1968)'
          }
        },
        {
          word: 'フランクリン',
          partOfSpeech: 'noun',
          meaning: { en: 'Benjamin Franklin (1706-1790)', vi: 'Benjamin Franklin (1706-1790)' }
        },
        {
          word: 'かぐや{姫|ひめ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Princess Kaguya (heroine of a Japanese folk tale)',
            vi: 'công chúa Kaguya (nhân vật trong truyện cổ tích Nhật Bản)'
          }
        },
        {
          word: '{天|てん}{神|じん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tenjin Festival (in Osaka)', vi: 'lễ hội Tenjin (ở Osaka)' }
        },
        {
          word: '{吉|よし}{野|の}{山|やま}',
          partOfSpeech: 'noun',
          meaning: { en: 'Mount Yoshino (in Nara Prefecture)', vi: 'núi Yoshino (ở tỉnh Nara)' }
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
          word: '{知|ち}{事|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'prefectural governor', vi: 'tỉnh trưởng, thống đốc tỉnh' }
        },
        {
          word: '{市|し}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'mayor (of a city)', vi: 'thị trưởng' }
        },
        {
          word: '{町|ちょう}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'mayor (of a town)', vi: 'trưởng thị trấn' }
        },
        {
          word: '{村|そん}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'village head', vi: 'trưởng thôn' }
        },
        {
          word: '{学|がく}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'university president', vi: 'hiệu trưởng (đại học)' }
        },
        {
          word: '{校|こう}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'school principal', vi: 'hiệu trưởng (trường phổ thông)' }
        },
        {
          word: '{園|えん}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'kindergarten head', vi: 'hiệu trưởng (trường mẫu giáo)' }
        },
        {
          word: '{会|かい}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'chairman (of a company)', vi: 'chủ tịch (công ty)' }
        },
        {
          word: '{社|しゃ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'company president', vi: 'giám đốc điều hành, giám đốc công ty' }
        },
        {
          word: '{重|じゅう}{役|やく}',
          partOfSpeech: 'noun',
          meaning: { en: 'board member, executive', vi: 'thành viên ban giám đốc' }
        },
        {
          word: '{部|ぶ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'department head', vi: 'trưởng phòng' }
        },
        {
          word: '{課|か}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'section head', vi: 'trưởng nhóm, tổ trưởng' }
        },
        {
          word: '{頭|とう}{取|どり}',
          partOfSpeech: 'noun',
          meaning: { en: 'bank president', vi: 'giám đốc ngân hàng' }
        },
        {
          word: '{支|し}{店|てん}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'branch manager', vi: 'giám đốc chi nhánh' }
        },
        {
          word: '{院|いん}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'hospital director', vi: 'giám đốc bệnh viện' }
        },
        {
          word: '{看|かん}{護|ご}{師|し}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'head nurse', vi: 'y tá trưởng' }
        },
        {
          word: '{駅|えき}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'stationmaster', vi: 'trưởng ga' }
        },
        {
          word: '{署|しょ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'police chief (of a station)', vi: 'trưởng đồn cảnh sát' }
        }
      ]
    }
  ]
};
