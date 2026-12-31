import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 21 (と思います, と言います, でしょう). */
export const n5Lesson21: Lesson<Bilingual> = {
  id: 'lesson-21',
  number: 21,
  title: {
    vi: 'Tôi nghĩ ngày mai trời sẽ mưa',
    en: 'I think it will rain tomorrow'
  },
  focus: {
    vi: 'Nói ý kiến với 〜と思います, trích dẫn lời nói với 〜と言います, và xác nhận với 〜でしょう.',
    en: 'Give your opinion with 〜と思います, report what someone said with 〜と言います, and check something with 〜でしょう.'
  },
  vocab: [
    {
      word: '{思|おも}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghĩ, thấy (nêu ý kiến)',
        en: 'to think (to have an opinion)'
      }
    },
    {
      word: '{言|い}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói (một câu, một lời), nói là ~',
        en: 'to say (a sentence, a word), to say that ~'
      }
    },
    {
      word: '{足|た}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'đủ, đủ dùng',
        en: 'to be enough'
      }
    },
    {
      word: '{勝|か}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thắng (試合に〜: thắng trận đấu)',
        en: 'to win (試合に〜: win a match)'
      }
    },
    {
      word: '{負|ま}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thua (試合に〜: thua trận đấu)',
        en: 'to lose, to be beaten (試合に〜: lose a match)'
      }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được tổ chức, diễn ra (お祭りが〜: lễ hội được tổ chức)',
        en: 'to be held, to take place (お祭りが〜: a festival is held)'
      }
    },
    {
      word: '{役|やく}に{立|た}ちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'có ích, giúp được việc',
        en: 'to be useful, to be helpful'
      }
    },
    {
      word: '{動|うご}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuyển động, chạy (đồng hồ, máy móc, ...)',
        en: 'to move, to run (a clock, a machine, ...)'
      }
    },
    {
      word: '{辞|や}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bỏ, nghỉ hẳn (会社を〜: nghỉ việc ở công ty)',
        en: "to quit (会社を〜: quit one's job at a company)"
      }
    },
    {
      word: '{気|き}をつけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cẩn thận, chú ý (車に〜: coi chừng xe)',
        en: 'to be careful, to watch out (車に〜: watch out for cars)'
      }
    },
    {
      word: '{留|りゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'du học',
        en: 'to study abroad'
      }
    },
    {
      word: '{無|む}{駄|だ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'lãng phí, vô ích',
        en: 'wasteful, useless'
      }
    },
    {
      word: '{不|ふ}{便|べん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'bất tiện',
        en: 'inconvenient'
      }
    },
    {
      word: '{同|おな}じ',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'giống nhau, cùng một (同じ 本: cùng một quyển sách, không thêm な)',
        en: 'the same (同じ 本: the same book, without な)'
      }
    },
    {
      word: 'すごい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tuyệt, giỏi thật, ghê thật (ngạc nhiên hoặc thán phục)',
        en: 'amazing, great (surprise or admiration)'
      }
    },
    {
      word: '{本|ほん}{当|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự thật, điều có thật',
        en: 'truth, something true'
      }
    },
    {
      word: '{嘘|うそ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lời nói dối',
        en: 'a lie'
      }
    },
    {
      word: '{自|じ}{動|どう}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ô tô, xe hơi (cách nói trang trọng)',
        en: 'car, automobile (formal)'
      }
    },
    {
      word: '{物|ぶっ}{価|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giá cả, vật giá',
        en: 'prices, cost of living'
      }
    },
    {
      word: '{放|ほう}{送|そう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc phát sóng, buổi phát sóng (tivi, radio, ...)',
        en: 'broadcast (TV, radio, ...)'
      }
    },
    {
      word: 'アニメ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'animation - phim hoạt hình (Nhật Bản)',
        en: 'anime (Japanese animation)'
      }
    },
    {
      word: 'マンガ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'truyện tranh (Nhật Bản)',
        en: 'manga (Japanese comics)'
      }
    },
    {
      word: '{夢|ゆめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giấc mơ, ước mơ',
        en: 'dream'
      }
    },
    {
      word: '{天|てん}{才|さい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thiên tài',
        en: 'genius'
      }
    },
    {
      word: '{首|しゅ}{相|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thủ tướng',
        en: 'prime minister'
      }
    },
    {
      word: '{大|だい}{統|とう}{領|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tổng thống',
        en: 'president (of a country)'
      }
    },
    {
      word: '{政|せい}{治|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chính trị',
        en: 'politics'
      }
    },
    {
      word: 'ニュース',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'news - tin tức, bản tin',
        en: 'news, news program'
      }
    },
    {
      word: 'スピーチ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'speech - bài phát biểu (〜を します: phát biểu)',
        en: 'speech (〜を します: to give a speech)'
      }
    },
    {
      word: '{試|し}{合|あい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trận đấu (〜を します: thi đấu)',
        en: 'match, game (〜を します: play a match)'
      }
    },
    {
      word: 'アルバイト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc làm thêm (〜を します: làm thêm)',
        en: 'part-time job (〜を します: work part-time)'
      }
    },
    {
      word: '{意|い}{見|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ý kiến',
        en: 'opinion'
      }
    },
    {
      word: '{話|はなし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu chuyện, bài nói chuyện (〜を します: nói chuyện)',
        en: 'story, talk (〜を します: to talk)'
      }
    },
    {
      word: '{地|ち}{球|きゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trái đất',
        en: 'the earth'
      }
    },
    {
      word: '{月|つき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mặt trăng, trăng',
        en: 'the moon'
      }
    },
    {
      word: 'ユーモア',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'humor - sự hài hước',
        en: 'humor'
      }
    },
    {
      word: 'デザイン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'design - kiểu dáng, bản thiết kế',
        en: 'design'
      }
    },
    {
      word: '{交|こう}{通|つう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giao thông, việc đi lại',
        en: 'transportation, traffic'
      }
    },
    {
      word: 'ラッシュ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rush - giờ cao điểm',
        en: 'rush hour'
      }
    },
    {
      word: '{最|さい}{近|きん}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'dạo này, gần đây (thời gian)',
        en: 'recently, these days'
      }
    },
    {
      word: 'たぶん',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'có lẽ, chắc là',
        en: 'probably, perhaps'
      }
    },
    {
      word: 'きっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'chắc chắn là, thế nào cũng (khi phỏng đoán)',
        en: 'surely, definitely (when guessing)'
      }
    },
    {
      word: '{本|ほん}{当|とう}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thật sự',
        en: 'really, truly'
      }
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'không ... đến thế, không ... đến mức đó (dùng với phủ định)',
        en: 'not so ~, not that ~ (used with a negative)'
      }
    },
    {
      word: '〜について',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'về ~ (chủ đề nói tới)',
        en: 'about ~ (a topic)'
      }
    },
    {
      word: 'もちろん',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tất nhiên',
        en: 'of course'
      }
    }
  ],
  phrases: [
    {
      word: '{仕|し}{方|かた}がありません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không còn cách nào khác.',
        en: "There's no other way. / It can't be helped."
      }
    },
    {
      word: 'しばらくですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Lâu rồi không gặp nhỉ. (hơi trang trọng)',
        en: 'Long time no see. (a little formal)'
      }
    },
    {
      word: '{久|ひさ}しぶりですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Lâu lắm mới gặp nhỉ. (hay dùng nhất)',
        en: "It's been a long time. (the most common)"
      }
    },
    {
      word: '〜でも{飲|の}みませんか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Mình uống ~ hay gì đó nhé?',
        en: 'Would you like to drink ~ or something?'
      }
    },
    {
      word: '{見|み}ないと。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi phải xem mới được.',
        en: 'I have to watch it.'
      }
    },
    {
      word: 'もう{帰|かえ}らないと……。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi phải về rồi...',
        en: 'I have to go home now...'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson21-opinion',
      title: {
        vi: 'Ai sẽ thắng?',
        en: 'Who will win?'
      },
      summary: {
        vi: 'Anh Yamada và anh Miller đoán kết quả trận bóng đá Nhật - Hàn.',
        en: 'Mr. Yamada and Mr. Miller guess the result of the Japan-Korea soccer game.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: '{今日|きょう}、{日|に}{本|ほん}と{韓|かん}{国|こく}のサッカーの{試|し}{合|あい}を{見|み}に{行|い}くでしょう？',
          meaning: {
            vi: 'Hôm nay anh đi xem trận bóng đá Nhật - Hàn đúng không?',
            en: "You're going to see the soccer match between Japan and South Korea today, right?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'ええ、もちろん。{見|み}ないと。',
          meaning: {
            vi: 'Vâng, tất nhiên. Phải xem mới được.',
            en: 'Yes, of course. I have to watch it.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'どちらが{勝|か}つと{思|おも}いますか？',
          meaning: {
            vi: 'Anh nghĩ đội nào thắng?',
            en: 'Which team do you think will win?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'たぶん{日|に}{本|ほん}が{勝|か}つと{思|おも}います。',
          meaning: {
            vi: 'Tôi nghĩ có lẽ Nhật sẽ thắng.',
            en: 'I think Japan will probably win.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson21-speech',
      title: {
        vi: 'Bài phát biểu của Lin',
        en: "Ms. Lin's speech"
      },
      summary: {
        vi: 'Chị Sato hỏi Lin về bài phát biểu hôm qua ở trường đại học.',
        en: 'Ms. Sato asks Lin about the speech she gave at the university yesterday.'
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        },
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'リンさん、きのう{大|だい}{学|がく}でスピーチがあったでしょう？',
          meaning: {
            vi: 'Lin này, hôm qua chị có bài phát biểu ở trường đại học đúng không?',
            en: 'Ms. Lin, you had a speech at the university yesterday, right?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ええ。{私|わたし}はスピーチで{国|くに}の{話|はなし}をしました。',
          meaning: {
            vi: 'Vâng. Trong bài phát biểu, tôi đã nói về nước mình.',
            en: 'Yes. In my speech, I talked about my country.'
          }
        },
        {
          speakerId: 'sato',
          ja: '{先|せん}{生|せい}は{何|なん}と{言|い}いましたか？',
          meaning: {
            vi: 'Thầy giáo nói gì?',
            en: 'What did your teacher say?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'とてもおもしろいスピーチだったと{言|い}いました。',
          meaning: {
            vi: 'Thầy nói bài phát biểu rất hay.',
            en: 'He said it was a very interesting speech.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'よかったですね。コーヒーでも{飲|の}みませんか？',
          meaning: {
            vi: 'Tốt quá nhỉ. Mình uống cà phê hay gì đó nhé?',
            en: "That's great. Would you like to drink some coffee or something?"
          }
        },
        {
          speakerId: 'lin',
          ja: 'すみません。{今日|きょう}はアルバイトがありますから、もう{行|い}かないと……。',
          meaning: {
            vi: 'Xin lỗi chị. Hôm nay tôi có ca làm thêm nên phải đi rồi...',
            en: "I'm sorry. I have my part-time job today, so I have to go now..."
          }
        },
        {
          speakerId: 'sato',
          ja: 'そうですか。じゃ、{気|き}をつけてください。',
          meaning: {
            vi: 'Vậy à. Thế thì đi cẩn thận nhé.',
            en: 'I see. Well, take care on your way.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ と{思|おも}います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんはもう{帰|かえ}ったと{思|おも}います。',
          meaning: {
            vi: 'Tôi nghĩ anh Tanaka đã về rồi.',
            en: 'I think Mr. Tanaka has already gone home.'
          }
        },
        {
          ja: 'あしたは{雨|あめ}が{降|ふ}らないと{思|おも}います。',
          meaning: {
            vi: 'Tôi nghĩ ngày mai trời sẽ không mưa.',
            en: "I think it won't rain tomorrow."
          }
        },
        {
          ja: 'この{町|まち}についてどう{思|おも}いますか？',
          meaning: {
            vi: 'Anh/Chị nghĩ thế nào về thị trấn này?',
            en: 'What do you think about this town?'
          }
        },
        {
          ja: 'にぎやかで、{楽|たの}しいと{思|おも}います。',
          meaning: {
            vi: 'Tôi thấy ở đây nhộn nhịp và vui. (trả lời câu "Anh/Chị nghĩ thế nào về thị trấn này?")',
            en: 'I think it\'s lively and fun. (answer to "What do you think about this town?")'
          }
        },
        {
          ja: '{私|わたし}もそう{思|おも}います。',
          meaning: {
            vi: 'Tôi cũng nghĩ vậy.',
            en: 'I think so too.'
          }
        }
      ],

      clozes: [
        {
          before: 'あした{雨|あめ}が',
          answer: '{降|ふ}る',
          after: 'と{思|おも}います。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}りる'],
          meaning: {
            vi: 'Tôi nghĩ ngày mai trời sẽ mưa.',
            en: 'I think it will rain tomorrow.'
          }
        },
        {
          before: '{山|やま}{田|だ}さんはパーティーに{来|こ}ない',
          answer: 'と',
          after: '{思|おも}います。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            vi: 'Tôi nghĩ anh Yamada sẽ không đến bữa tiệc.',
            en: "I think Mr. Yamada won't come to the party."
          }
        },
        {
          before: 'この{町|まち}はにぎやか',
          answer: 'だ',
          after: 'と{思|おも}います。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            vi: 'Tôi thấy thị trấn này nhộn nhịp.',
            en: 'I think this town is lively.'
          }
        }
      ],
      title: {
        vi: 'Nói ý kiến, phỏng đoán',
        en: 'Opinions and guesses'
      },
      explanation: {
        vi: '[Thể thường](n5-20: Plain forms (V / Adj / N だ)) + と{思|おも}います nói điều mình đoán hoặc ý kiến của mình.\n- Động từ, tính từ い: thêm thẳng と{思|おも}います, không thêm だ.\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だと {思|おも}います, {雨|あめ}だと {思|おも}います).\n- Ý phủ định: chia phủ định ở vế trước と ({来|こ}ないと {思|おも}います), không phủ định {思|おも}います.\nCâu kết thúc bằng と{思|おも}います là ý của người nói, không dùng để kể người khác nghĩ gì. Kể ý của người khác thì dùng と{思|おも}って います.',
        en: '[The plain form](n5-20: Plain forms (V / Adj / N だ)) + と{思|おも}います gives your guess or your opinion.\n- Verbs and い-adjectives: add と{思|おも}います directly, with no だ.\n- な-adjectives and nouns: keep だ ({便|べん}{利|り}だと {思|おも}います, {雨|あめ}だと {思|おも}います).\n- Negative ideas: make the part before と negative ({来|こ}ないと {思|おも}います), not {思|おも}います. English often says "I don\'t think he\'ll come", but Japanese says "I think he won\'t come".\nA sentence ending in と{思|おも}います gives the speaker\'s own idea. It is not used to tell what someone else thinks. For that, use と{思|おも}って います.'
      },

      examples: [
        {
          ja: 'あした{雨|あめ}が{降|ふ}ると{思|おも}います。',
          meaning: {
            vi: 'Tôi nghĩ ngày mai trời sẽ mưa.',
            en: 'I think it will rain tomorrow.'
          }
        },
        {
          ja: 'このデザインはすごいと{思|おも}います。',
          meaning: {
            vi: 'Tôi thấy kiểu dáng này tuyệt vời.',
            en: 'I think this design is amazing.'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんはパーティーに{来|こ}ないと{思|おも}います。',
          meaning: {
            vi: 'Tôi nghĩ anh Yamada sẽ không đến bữa tiệc.',
            en: "I think Mr. Yamada won't come to the party."
          }
        },
        {
          ja: '{日|に}{本|ほん}の{交|こう}{通|つう}は{便|べん}{利|り}だと{思|おも}います。',
          meaning: {
            vi: 'Tôi thấy giao thông ở Nhật tiện lợi.',
            en: 'I think transportation in Japan is convenient.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ý kiến về điều gì thì dùng N に ついて どう {思|おも}いますか, sau どう không có と. Đồng ý với ý kiến đó thì nói {私|わたし}も そう {思|おも}います.',
          en: 'To ask for an opinion about something, use N に ついて どう {思|おも}いますか, with no と after どう. To agree with an opinion, say {私|わたし}も そう {思|おも}います.'
        },

        examples: [
          {
            ja: 'この{町|まち}についてどう{思|おも}いますか？',
            meaning: {
              vi: 'Anh nghĩ thế nào về thị trấn này?',
              en: 'What do you think about this town?'
            },

            dialogueGroup: 'qa-21-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'にぎやかで、{楽|たの}しいと{思|おも}います。',
            meaning: {
              vi: 'Tôi thấy ở đây nhộn nhịp và vui.',
              en: "I think it's lively and fun."
            },

            dialogueGroup: 'qa-21-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'この{映|えい}{画|が}、おもしろいですね。',
            meaning: {
              vi: 'Bộ phim này hay nhỉ.',
              en: "This movie is interesting, isn't it?"
            },

            dialogueGroup: 'qa-21-1-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{私|わたし}もそう{思|おも}います。',
            meaning: {
              vi: 'Tôi cũng nghĩ vậy.',
              en: 'I think so too.'
            },

            dialogueGroup: 'qa-21-1-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '「〜」／Plain form ＋ と{言|い}います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんはあした{休|やす}むと{言|い}いました。',
          meaning: {
            vi: 'Anh Tanaka nói ngày mai sẽ nghỉ. (thuật lại lời đã nói)',
            en: "Mr. Tanaka said he'll take tomorrow off. (reporting what was said)"
          }
        },
        {
          ja: '{寝|ね}る{前|まえ}に「おやすみなさい」と{言|い}います。',
          meaning: {
            vi: 'Trước khi đi ngủ, người ta nói: "Chúc ngủ ngon."',
            en: 'Before going to bed, people say "Good night."'
          }
        },
        {
          ja: '{先|せん}{生|せい}に{宿|しゅく}{題|だい}を{忘|わす}れたと{言|い}いました。',
          meaning: {
            vi: 'Tôi đã nói với thầy là tôi quên bài tập.',
            en: 'I told the teacher that I forgot my homework.'
          }
        }
      ],

      clozes: [
        {
          before: '{先|せん}{生|せい}は「あした{９時|くじ}に{来|き}てください」',
          answer: 'と',
          after: '{言|い}いました。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            vi: 'Thầy giáo nói: "Ngày mai các em đến lúc 9 giờ nhé."',
            en: 'The teacher said, "Please come at 9 tomorrow."'
          }
        },
        {
          before: 'ミラーさんは{来|らい}{週|しゅう}、{試|し}{合|あい}に',
          answer: '{行|い}く',
          after: 'と{言|い}いました。',
          distractors: ['{行|い}って', '{行|い}きる', '{行|い}った'],
          meaning: {
            vi: 'Anh Miller nói tuần sau sẽ đi thi đấu.',
            en: "Mr. Miller said he's going to a match next week."
          }
        },
        {
          before: '{母|はは}',
          answer: 'に',
          after: '{日|に}{本|ほん}で{働|はたら}きたいと{言|い}いました。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            vi: 'Tôi đã nói với mẹ là tôi muốn làm việc ở Nhật.',
            en: 'I told my mother that I want to work in Japan.'
          }
        }
      ],
      title: {
        vi: 'Trích dẫn lời nói',
        en: 'Reporting what someone said'
      },
      explanation: {
        vi: 'Trích dẫn nguyên văn lời nói thì dùng 「...」と{言|い}います. Thuật lại ý chính thì dùng thể thường + と{言|い}います.\nPhần trước と giữ đúng dạng lúc người đó nói, không đổi sang dạng quá khứ theo {言|い}いました. Ví dụ: anh ấy bảo "sẽ đi" thì viết {行|い}くと {言|い}いました, không đổi thành {行|い}った.\nNgười được nghe lời nói đó đi với に: {母|はは}に 〜と {言|い}いました (nói với mẹ là ...).',
        en: 'To quote someone\'s exact words, use 「...」と{言|い}います. To report the main idea, use the plain form + と{言|い}います.\nThe part before と keeps the form used at the time of speaking. It does not change to the past to match {言|い}いました. For example, if he said "I\'ll go", write {行|い}くと {言|い}いました, not {行|い}った.\nThe person who hears the words takes に: {母|はは}に 〜と {言|い}いました (told my mother that ...).'
      },

      examples: [
        {
          ja: '{先|せん}{生|せい}は「あした{９時|くじ}に{来|き}てください」と{言|い}いました。',
          meaning: {
            vi: 'Thầy giáo nói: "Ngày mai các em đến lúc 9 giờ nhé."',
            en: 'The teacher said, "Please come at 9 tomorrow."'
          }
        },
        {
          ja: 'ミラーさんは{来|らい}{週|しゅう}、{試|し}{合|あい}に{行|い}くと{言|い}いました。',
          meaning: {
            vi: 'Anh Miller nói tuần sau sẽ đi thi đấu.',
            en: "Mr. Miller said he's going to a match next week."
          }
        },
        {
          ja: '{母|はは}に{日|に}{本|ほん}で{働|はたら}きたいと{言|い}いました。',
          meaning: {
            vi: 'Tôi đã nói với mẹ là tôi muốn làm việc ở Nhật.',
            en: 'I told my mother that I want to work in Japan.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đó nói gì thì dùng {何|なん}と {言|い}いましたか.',
          en: 'To ask what someone said, use {何|なん}と {言|い}いましたか.'
        },
        examples: [
          {
            ja: '{山|やま}{田|だ}さんは{何|なん}と{言|い}いましたか？',
            meaning: {
              vi: 'Anh Yamada nói gì?',
              en: 'What did Mr. Yamada say?'
            },
            dialogueGroup: 'qa-21-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{来|らい}{週|しゅう}、{北|ほっ}{海|かい}{道|どう}へ{行|い}くと{言|い}いました。',
            meaning: {
              vi: 'Anh ấy nói tuần sau sẽ đi Hokkaido.',
              en: "He said he's going to Hokkaido next week."
            },
            dialogueGroup: 'qa-21-2-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ でしょう',
      flashcardSentences: [
        {
          ja: 'パーティーに{行|い}くでしょう？',
          meaning: {
            vi: 'Anh/Chị sẽ đi dự tiệc đúng không? (hỏi để xác nhận, lên giọng cuối câu)',
            en: "You're going to the party, right? (checking, with a rising voice at the end)"
          }
        },
        {
          ja: 'きのうは{暑|あつ}かったでしょう？',
          meaning: {
            vi: 'Hôm qua trời nóng đúng không? (hỏi để xác nhận, lên giọng cuối câu)',
            en: 'It was hot yesterday, right? (checking, with a rising voice at the end)'
          }
        }
      ],
      clozes: [
        {
          before: 'パーティーに{行|い}く',
          answer: 'でしょう',
          after: '？',
          distractors: ['ですか', 'ましょう', 'ません'],
          meaning: {
            vi: 'Anh/Chị sẽ đi dự tiệc đúng không?',
            en: "You're going to the party, right?"
          }
        },
        {
          before: 'きのうは',
          answer: '{暑|あつ}かった',
          after: 'でしょう？',
          distractors: ['{暑|あつ}いだった', '{暑|あつ}かったです', '{暑|あつ}く'],
          meaning: {
            vi: 'Hôm qua trời nóng đúng không?',
            en: 'It was hot yesterday, right?'
          }
        },
        {
          before: '「パーティーに{行|い}くでしょう？」「ええ、',
          answer: '{行|い}きます',
          after: 'よ。」',
          distractors: ['{行|い}くでしょう', '{行|い}きましょう', '{行|い}きません'],
          meaning: {
            vi: 'Anh/Chị sẽ đi dự tiệc đúng không? - Vâng, tôi đi chứ.',
            en: "You're going to the party, right? - Yes, I'm going."
          }
        }
      ],
      title: {
        vi: 'Xác nhận, phỏng đoán',
        en: 'Checking and guessing'
      },
      explanation: {
        vi: 'Thể thường + でしょう có hai cách dùng.\n- Lên giọng (でしょう？): xác nhận điều mình nghĩ người nghe cũng biết hoặc cũng đồng ý, giống "... đúng không?". Không nên dùng với người trên, khi đó hỏi bằng 〜ですか, 〜ますか.\n- Xuống giọng (でしょう。): phỏng đoán, giống "chắc là". Hay đi với たぶん, きっと và hay nghe trong dự báo thời tiết. Cùng là phỏng đoán, nhưng [と{思|おも}います](n5-21: Plain form ＋ と{思|おも}います) nói rõ đó là ý của mình, còn でしょう nghe khách quan hơn.\nVới danh từ và tính từ な thì bỏ だ: nói {暇|ひま}でしょう, không nói {暇|ひま}だでしょう.',
        en: 'Plain form + でしょう has two uses.\n- With a rising voice (でしょう？): you check something you think the listener also knows or agrees with, like "..., right?". It is better not to use it with your superiors. Ask them with 〜ですか or 〜ますか.\n- With a falling voice (でしょう。): you make a guess, like "probably". It often goes with たぶん or きっと, and you often hear it in weather forecasts. Both are guesses, but [と{思|おも}います](n5-21: Plain form ＋ と{思|おも}います) makes it clear that it is your own view, while でしょう sounds more objective.\nWith nouns and な-adjectives, drop だ: say {暇|ひま}でしょう, not {暇|ひま}だでしょう.'
      },

      examples: [
        {
          ja: 'あしたはたぶん{雨|あめ}でしょう。',
          meaning: {
            vi: 'Ngày mai có lẽ trời sẽ mưa.',
            en: 'It will probably rain tomorrow.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'パーティーに{行|い}くでしょう？',
            meaning: {
              vi: 'Anh sẽ đi dự tiệc đúng không?',
              en: "You're going to the party, right?"
            },

            dialogueGroup: 'qa-21-3-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、{行|い}きますよ。',
            meaning: {
              vi: 'Vâng, tôi đi chứ.',
              en: "Yes, I'm going."
            },

            dialogueGroup: 'qa-21-3-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          },
          {
            ja: 'きのうは{暑|あつ}かったでしょう？',
            meaning: {
              vi: 'Hôm qua trời nóng đúng không?',
              en: 'It was hot yesterday, right?'
            },

            dialogueGroup: 'qa-21-3-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、そんなに{暑|あつ}くなかったです。',
            meaning: {
              vi: 'Không, không nóng đến thế đâu.',
              en: "No, it wasn't that hot."
            },

            dialogueGroup: 'qa-21-3-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 で N2 が あります',
      flashcardSentences: [
        {
          ja: '{大|だい}{学|がく}でコンサートがあります。',
          meaning: {
            vi: 'Có buổi hòa nhạc ở trường đại học.',
            en: "There's a concert at the university."
          }
        }
      ],
      clozes: [
        {
          before: 'あした、{雪|ゆき}ちゃんの{家|うち}',
          answer: 'で',
          after: 'パーティーがあります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Ngày mai có tiệc ở nhà bé Yuki.',
            en: "There's a party at Yuki's house tomorrow."
          }
        },
        {
          before: '{大|だい}{学|がく}',
          answer: 'で',
          after: '{試|し}{合|あい}があります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Ở trường đại học có trận đấu.',
            en: "There's a match at the university."
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}、{公|こう}{園|えん}でお{祭|まつ}りが',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'ありました', 'します'],
          meaning: {
            vi: 'Chủ nhật này có lễ hội ở công viên.',
            en: "There's a festival in the park this Sunday."
          }
        }
      ],
      title: {
        vi: 'Sự kiện diễn ra ở đâu',
        en: 'Where an event takes place'
      },
      explanation: {
        vi: 'Sự kiện N2 diễn ra ở N1. Nói sự kiện (bữa tiệc, cuộc họp, lễ hội, trận đấu) diễn ra ở đâu thì dùng で, còn nói người, con vật hay đồ vật ở đâu thì dùng [に](n5-10: Place に N が あります / います). Ví dụ: {家|うち}で パーティーが あります (nhà tôi tổ chức tiệc), {家|うち}に {犬|いぬ}が います (nhà tôi có nuôi chó).',
        en: "The event N2 takes place at N1. Use で to say where an event (a party, a meeting, a festival, a match) takes place, and [に](n5-10: Place に N が あります / います) to say where a person, an animal or a thing is. For example: {家|うち}で パーティーが あります (there's a party at my house), {家|うち}に {犬|いぬ}が います (we have a dog at home)."
      },

      examples: [
        {
          ja: 'あした、{雪|ゆき}ちゃんの{家|うち}でパーティーがあります。',
          meaning: {
            vi: 'Ngày mai có tiệc ở nhà bé Yuki.',
            en: "There's a party at Yuki's house tomorrow."
          }
        }
      ]
    },
    {
      pattern: 'N で (situation)',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}で{何|なに}も{言|い}いませんでした。',
          meaning: {
            vi: 'Trong cuộc họp, tôi không nói gì cả.',
            en: "I didn't say anything at the meeting."
          }
        }
      ],
      clozes: [
        {
          before: 'スピーチ',
          answer: 'で',
          after: '{夢|ゆめ}の{話|はなし}をしました。',
          distractors: ['に', 'を', 'が'],
          meaning: {
            vi: 'Trong bài phát biểu, tôi đã nói về ước mơ của mình.',
            en: 'In my speech, I talked about my dream.'
          }
        },
        {
          before: 'きのうの{試|し}{合|あい}',
          answer: 'で',
          after: '{負|ま}けました。',
          distractors: ['を', 'が', 'へ'],
          meaning: {
            vi: 'Chúng tôi thua trong trận đấu hôm qua.',
            en: "We lost yesterday's match."
          }
        },
        {
          before: '{会|かい}{議|ぎ}',
          answer: 'で',
          after: '{意|い}{見|けん}を{言|い}いました。',
          distractors: ['に', 'を', 'が'],
          meaning: {
            vi: 'Tôi đã nêu ý kiến trong cuộc họp.',
            en: 'I gave my opinion at the meeting.'
          }
        }
      ],
      explanation: {
        vi: 'Dùng để nói một việc xảy ra trong một dịp, một sự kiện (cuộc họp, bài phát biểu, trận đấu), giống "trong ..." của tiếng Việt. で đứng ngay sau tên dịp đó.\nCách ghép giống [で](n5-6: N で V) chỉ nơi chốn (デパートで {靴|くつ}を {買|か}います), chỉ khác là danh từ trước で là một dịp chứ không phải một nơi.',
        en: 'Use this to say that something happens on an occasion or at an event (a meeting, a speech, a match), like "at ..." or "in ..." in English. で comes right after the name of the occasion.\nIt is attached the same way as the [で](n5-6: N で V) for a place (デパートで {靴|くつ}を {買|か}います). The only difference is that the noun before で is an occasion, not a place.'
      },
      examples: [
        {
          ja: 'スピーチで{夢|ゆめ}の{話|はなし}をしました。',
          meaning: {
            vi: 'Trong bài phát biểu, tôi đã nói về ước mơ của mình.',
            en: 'In my speech, I talked about my dream.'
          }
        },
        {
          ja: 'きのうの{試|し}{合|あい}で{負|ま}けました。',
          meaning: {
            vi: 'Chúng tôi thua trong trận đấu hôm qua.',
            en: "We lost yesterday's match."
          }
        }
      ]
    },
    {
      pattern: 'N でも V',
      flashcardSentences: [
        {
          ja: 'お{茶|ちゃ}でも{飲|の}みませんか？',
          meaning: {
            vi: 'Mình uống trà hay gì đó nhé?',
            en: 'Would you like to drink some tea or something?'
          }
        },
        {
          ja: '{週|しゅう}{末|まつ}は{映|えい}{画|が}でも{見|み}たいです。',
          meaning: {
            vi: 'Cuối tuần tôi muốn xem phim hay gì đó.',
            en: 'I want to see a movie or something this weekend.'
          }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: {
            vi: 'Vâng, hay đấy. (trả lời câu "Mình uống trà hay gì đó nhé?")',
            en: 'Yes, that sounds good. (answer to "Would you like to drink some tea or something?")'
          }
        }
      ],
      clozes: [
        {
          before: 'お{茶|ちゃ}',
          answer: 'でも',
          after: '{飲|の}みませんか？',
          distractors: ['も', 'だけ', 'を'],
          meaning: {
            vi: 'Mình uống trà hay gì đó nhé?',
            en: 'Would you like to drink some tea or something?'
          }
        },
        {
          before: '{週|しゅう}{末|まつ}は{映|えい}{画|が}',
          answer: 'でも',
          after: '{見|み}たいです。',
          distractors: ['も', 'だけ', 'まで'],
          meaning: {
            vi: 'Cuối tuần tôi muốn xem phim hay gì đó.',
            en: 'I want to see a movie or something this weekend.'
          }
        },
        {
          before: '「コーヒーでも{飲|の}みませんか？」「ええ、',
          answer: 'いいですね',
          after: '。」',
          distractors: ['いいですか', 'いけません', 'そうですか'],
          meaning: {
            vi: 'Mình uống cà phê hay gì đó nhé? - Vâng, hay đấy.',
            en: 'Would you like to drink some coffee or something? - Yes, that sounds good.'
          }
        }
      ],
      title: {
        vi: 'N hay gì đó',
        en: 'N or something'
      },
      explanation: {
        vi: 'Khi mời, đề nghị hay nói điều mình muốn, N でも đưa N ra làm một ví dụ, không nhất thiết phải là N, giống "N hay gì đó". でも này đứng ngay sau danh từ, khác với でも (nhưng) đứng đầu câu.',
        en: 'When you invite someone, suggest something or say what you want, N でも gives N as one example. It does not have to be N, like "N or something". This でも comes right after a noun, unlike でも (but) at the start of a sentence.'
      },
      examples: [
        {
          ja: '{週|しゅう}{末|まつ}は{映|えい}{画|が}でも{見|み}たいです。',
          meaning: {
            vi: 'Cuối tuần tôi muốn xem phim hay gì đó.',
            en: 'I want to see a movie or something this weekend.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{茶|ちゃ}でも{飲|の}みませんか？',
            meaning: {
              vi: 'Mình uống trà hay gì đó nhé?',
              en: 'Would you like to drink some tea or something?'
            },

            dialogueGroup: 'qa-21-6-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、いいですね。',
            meaning: {
              vi: 'Vâng, hay đấy.',
              en: 'Yes, that sounds good.'
            },
            dialogueGroup: 'qa-21-6-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-ないと',
      flashcardSentences: [
        {
          ja: 'もう{寝|ね}ないと。',
          meaning: {
            vi: 'Phải đi ngủ thôi. (nói thân mật)',
            en: 'I have to go to bed now. (casual)'
          }
        }
      ],
      clozes: [
        {
          before: 'あしたは{早|はや}く',
          answer: '{起|お}きないと',
          after: '……。',
          distractors: ['{起|お}きると', '{起|お}かないと', '{起|お}きなくても'],
          meaning: {
            vi: 'Mai tôi phải dậy sớm...',
            en: 'I have to get up early tomorrow...'
          }
        },
        {
          before: '{宿|しゅく}{題|だい}を',
          answer: 'しないと',
          after: '……。',
          distractors: ['すると', 'さないと', 'しなくても'],
          meaning: {
            vi: 'Tôi phải làm bài tập...',
            en: 'I have to do my homework...'
          }
        },
        {
          before: 'もう',
          answer: '{帰|かえ}らないと',
          after: '……。',
          distractors: ['{帰|かえ}りないと', '{帰|かえ}ると', '{帰|かえ}らなくても'],
          meaning: {
            vi: 'Tôi phải về rồi...',
            en: 'I have to go home now...'
          }
        }
      ],
      title: {
        vi: 'Phải làm ~',
        en: 'Have to ~'
      },
      explanation: {
        vi: 'Lấy thể ない rồi thêm と. Đây là cách nói tắt của V-ないと いけません, bỏ phần いけません. Nghĩa gần giống [V-なければ なりません](n5-17: V-なければ なりません), hay dùng khi nói chuyện, chẳng hạn để báo mình phải đi.',
        en: 'Take the ない form and add と. It is short for V-ないと いけません, with いけません left out. It means almost the same as [V-なければ なりません](n5-17: V-なければ なりません) and is common in conversation, for example to say that you have to leave.'
      },
      examples: [
        {
          ja: 'あしたは{早|はや}く{起|お}きないと……。',
          meaning: {
            vi: 'Mai tôi phải dậy sớm...',
            en: 'I have to get up early tomorrow...'
          }
        },
        {
          ja: '{宿|しゅく}{題|だい}をしないと……。',
          meaning: {
            vi: 'Tôi phải làm bài tập...',
            en: 'I have to do my homework...'
          }
        }
      ]
    }
  ]
};
