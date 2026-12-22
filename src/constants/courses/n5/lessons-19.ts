import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 19 (た形, たことがある, たりたり, なる). */
export const n5Lesson19: Lesson = {
  id: 'lesson-19',
  number: 19,
  title: {
    en: 'Have you ever climbed Mt. Fuji?',
    vi: 'Bạn đã từng leo núi Phú Sĩ chưa?'
  },
  focus: {
    en: 'Talk about past experiences with 〜たことがあります, list activities with 〜たり〜たり, and describe change with 〜く/〜に なります.',
    vi: 'Nói kinh nghiệm đã từng với 〜たことがあります, liệt kê hoạt động với 〜たり〜たり, và miêu tả sự thay đổi với 〜く/〜に なります.'
  },
  vocab: [
    {
      word: '{登|のぼ}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to climb, to go up (山に～: climb a mountain)',
        vi: 'leo, lên (山に～: leo núi)'
      }
    },
    {
      word: '{泊|と}まります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to stay (ホテルに～: stay at a hotel)',
        vi: 'trọ, ở lại (ホテルに～: ở khách sạn)'
      }
    },
    {
      word: '{掃|そう}{除|じ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to clean (a room)', vi: 'dọn vệ sinh (căn phòng)' }
    },
    {
      word: '{洗|せん}{濯|たく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to do laundry', vi: 'giặt (áo quần)' }
    },
    {
      word: 'なります',
      partOfSpeech: 'verb',
      meaning: { en: 'to become', vi: 'trở thành, trở nên' }
    },
    {
      word: '{眠|ねむ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'sleepy', vi: 'buồn ngủ' }
    },
    {
      word: '{強|つよ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'strong', vi: 'mạnh' }
    },
    {
      word: '{弱|よわ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'weak', vi: 'yếu' }
    },
    {
      word: '{練|れん}{習|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'practice (～を します: practice)',
        vi: 'sự luyện tập (～を します: luyện tập)'
      }
    },
    {
      word: 'ゴルフ',
      partOfSpeech: 'noun',
      meaning: { en: 'golf (～を します: play golf)', vi: 'golf - gôn (～を します: chơi gôn)' }
    },
    {
      word: '{相|す}{撲|もう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'sumo wrestling (～を します: do sumo)',
        vi: 'vật Sumo (～を します: đấu vật Sumo)'
      }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'tea ceremony', vi: 'trà đạo, trà' }
    },
    {
      word: '{日|ひ}',
      partOfSpeech: 'noun',
      meaning: { en: 'day, date', vi: 'ngày, ngày tháng' }
    },
    {
      word: '{調|ちょう}{子|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'condition, state', vi: 'tình trạng, trạng thái' }
    },
    {
      word: '{一|いち}{度|ど}',
      partOfSpeech: 'adverb',
      meaning: { en: 'once', vi: 'một lần' }
    },
    {
      word: '{一|いち}{度|ど}も',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'not once, never (with negative)',
        vi: 'chưa lần nào, chưa bao giờ (dùng với phủ định)'
      }
    },
    {
      word: 'だんだん',
      partOfSpeech: 'adverb',
      meaning: { en: 'gradually', vi: 'dần dần' }
    },
    {
      word: 'もうすぐ',
      partOfSpeech: 'adverb',
      meaning: { en: 'soon', vi: 'sắp, sắp sửa' }
    },
    {
      word: 'おかげさまで',
      partOfSpeech: 'expression',
      meaning: {
        en: 'thanks to you (express gratitude for help received)',
        vi: 'cảm ơn anh/chị, nhờ anh/chị mà ~'
      }
    },
    {
      word: 'でも',
      partOfSpeech: 'conjunction',
      meaning: {
        en: 'but, however (often starts a sentence to introduce a contrast)',
        vi: 'nhưng, tuy nhiên (thường đứng đầu câu để nêu ý trái ngược)'
      }
    }
  ],
  phrases: [
    {
      word: '{乾|かん}{杯|ぱい}',
      partOfSpeech: 'interjection',
      meaning: { en: 'Cheers!', vi: 'Cạn chén! / Nâng cốc!' }
    },
    {
      word: 'ダイエット',
      partOfSpeech: 'noun',
      meaning: {
        en: 'diet (～を します: go on a diet)',
        vi: 'diet - việc ăn kiêng, chế độ giảm cân (～を します: ăn kiêng)'
      }
    },
    {
      word: '{無|む}{理|り} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'excessive, impossible', vi: 'không thể, quá sức' }
    },
    {
      word: '{体|からだ}に いい',
      partOfSpeech: 'adjective',
      meaning: { en: "good for one's health", vi: 'tốt cho sức khỏe' }
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Yes, that is right. / I agree.',
        vi: 'Đúng thế ạ. / Vâng, phải.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson19-diet',
      title: { en: 'Starting a diet tomorrow', vi: 'Bắt đầu ăn kiêng từ ngày mai' },
      speakers: [
        { id: 'group', name: 'みんな', gender: 'male' },
        { id: 'matsumoto', name: '松本', gender: 'female' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'group',
          ja: '{乾|かん}{杯|ぱい}！',
          meaning: { en: 'Cheers!', vi: 'Cạn chén!' }
        },
        {
          speakerId: 'matsumoto',
          ja: 'マリアさん、あまり {食|た}べませんね。',
          meaning: {
            en: 'Ms. Maria, you are not eating much.',
            vi: 'Chị Maria không ăn mấy nhỉ.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'はい。きのうから ダイエットを しています。',
          meaning: {
            en: 'Yes. I have been on a diet since yesterday.',
            vi: 'Vâng. Từ hôm qua tôi bắt đầu chế độ ăn kiêng.'
          }
        },
        {
          speakerId: 'matsumoto',
          ja: 'そうですか。{私|わたし}も ダイエットを した ことが あります。',
          meaning: {
            en: 'I see. I have also been on a diet before.',
            vi: 'Thế à. Tôi cũng đã từng thực hiện chế độ ăn kiêng.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'どんな ダイエットでしたか。',
          meaning: { en: 'What kind of diet was it?', vi: 'Chế độ ăn kiêng của chị như thế nào ạ?' }
        },
        {
          speakerId: 'matsumoto',
          ja: '{毎|まい}{日|にち} りんごだけ {食|た}べて、{水|みず}を たくさん {飲|の}みました。でも {無|む}{理|り}な ダイエットは {体|からだ}に よくないですね。',
          meaning: {
            en: 'I ate only apples every day and drank lots of water. But an extreme diet is not good for your health, is it?',
            vi: 'Chẳng hạn mỗi ngày chỉ ăn táo, uống nhiều nước. Nhưng chế độ ăn kiêng quá thì không tốt cho cơ thể đâu nhỉ.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'そうですね。',
          meaning: { en: 'That is right.', vi: 'Đúng thế ạ.' }
        },
        {
          speakerId: 'matsumoto',
          ja: 'マリアさん、この ケーキ おいしいですよ。',
          meaning: { en: 'Ms. Maria, this cake is delicious.', vi: 'Chị Maria, kem này ngon đấy.' }
        },
        {
          speakerId: 'maria',
          ja: 'そうですか。…じゃ、{明|あ}{日|した}から ダイエットを {始|はじ}めます。',
          meaning: {
            en: 'Is that so? ... Then I will start my diet from tomorrow.',
            vi: 'Thế ạ. ... Thế thì tôi sẽ bắt đầu chế độ ăn kiêng từ ngày mai vậy.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson19-sumou',
      title: { en: 'Have you seen sumo?', vi: 'Anh đã xem vật Sumo chưa?' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: 'ミラーさんは {相|す}{撲|もう}を {見|み}た ことが ありますか。',
          meaning: {
            en: 'Mr. Miller, have you ever seen sumo?',
            vi: 'Anh Miller đã từng xem vật Sumo chưa?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{一|いち}{度|ど} あります。2{年|ねん}{前|まえ}に {友|とも}{達|だち}と {一|いっ}{緒|しょ}に {行|い}きました。',
          meaning: {
            en: 'Yes, once. I went with a friend two years ago.',
            vi: 'Rồi, tôi đã đi một lần. Hai năm trước tôi đi cùng với bạn bè.'
          }
        },
        {
          speakerId: 'kim',
          ja: '{馬|うま}に {乗|の}った ことは ありますか。',
          meaning: { en: 'Have you ever ridden a horse?', vi: 'Anh đã từng cưỡi ngựa chưa?' }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ、{一|いち}{度|ど}も ありません。ぜひ {乗|の}って みたいです。',
          meaning: {
            en: 'No, never. I really want to try riding one.',
            vi: 'Chưa, tôi chưa cưỡi ngựa lần nào cả. Tôi rất muốn cưỡi thử.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た',
      flashcardSentences: [
        {
          ja: 'きのう {友|とも}{達|だち}に {会|あ}った。',
          meaning: {
            en: 'I met a friend yesterday. (casual)',
            vi: 'Hôm qua tôi đã gặp một người bạn. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '{相|す}{撲|もう}を ',
          answer: '{見|み}た',
          after: '。',
          distractors: ['{見|み}った', '{見|み}て', '{見|み}る'],
          meaning: { en: 'I watched sumo. (casual)', vi: 'Tôi đã xem sumo. (nói thân mật)' }
        },
        {
          before: 'きのう {友|とも}{達|だち}に ',
          answer: '{会|あ}った',
          after: '。',
          distractors: ['{会|あ}いた', '{会|あ}んだ', '{会|あ}う'],
          meaning: {
            en: 'I met a friend yesterday. (casual)',
            vi: 'Hôm qua tôi đã gặp một người bạn. (nói thân mật)'
          }
        },
        {
          before: 'きのう この {本|ほん}を ',
          answer: '{読|よ}んだ',
          after: '。',
          distractors: ['{読|よ}みた', '{読|よ}った', '{読|よ}むた'],
          meaning: {
            en: 'I read this book yesterday. (casual)',
            vi: 'Hôm qua tôi đã đọc cuốn sách này. (nói thân mật)'
          }
        }
      ],
      highlights: ['た'],
      title: { en: 'Past plain form (V-た形)', vi: 'Thể た (quá khứ thân mật)' },
      explanation: {
        en: 'The た-form is the plain past tense. Form it like the て-form but replace て/で with た/だ: {書|か}いて→{書|か}いた, {飲|の}んで→{飲|の}んだ, {食|た}べて→{食|た}べた, {来|き}て→{来|き}た, して→した.',
        vi: 'Thể た là quá khứ thân mật. Làm giống thể て nhưng thay て/で bằng た/だ: {書|か}いて→{書|か}いた, {飲|の}んで→{飲|の}んだ, {食|た}べて→{食|た}べた, {来|き}て→{来|き}た, して→した.'
      },

      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: {
          en: 'How to change the ます form to the て form',
          vi: 'Xem cách đổi từ thể ます sang thể て'
        }
      },
      examples: [
        {
          ja: '{相|す}{撲|もう}を {見|み}ました。',
          meaning: { en: 'I watched sumo. (polite)', vi: 'Tôi đã xem vật Sumo. (lịch sự)' }
        },
        {
          ja: '{相|す}{撲|もう}を {見|み}た。',
          meaning: { en: 'I watched sumo. (plain)', vi: 'Tôi đã xem vật Sumo. (thân mật)' }
        }
      ]
    },
    {
      pattern: 'V-た {こと|こと}が あります',
      flashcardSentences: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}に {登|のぼ}った ことが あります。',
          meaning: { en: 'I have climbed Mt. Fuji.', vi: 'Tôi đã từng leo núi Phú Sĩ.' }
        },
        {
          ja: 'はい、2{回|かい} あります。',
          meaning: {
            en: 'Yes, twice. (answer to "Have you ever climbed Mount Fuji?")',
            vi: 'Có, tôi đã từng 2 lần. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")'
          }
        },
        {
          ja: 'いいえ、{一|いち}{度|ど}も ありません。',
          meaning: {
            en: 'No, not even once. (answer to "Have you ever climbed Mount Fuji?")',
            vi: 'Chưa, chưa lần nào. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}に {登|のぼ}った ことが ありますか。',
          meaning: {
            en: 'Have you ever climbed Mount Fuji?',
            vi: 'Bạn đã từng leo núi Phú Sĩ chưa?'
          }
        }
      ],

      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}へ ',
          answer: '{行|い}った',
          after: ' ことが ありますか。',
          distractors: ['{行|い}いた', '{行|い}きた', '{行|い}く'],
          meaning: {
            en: 'Have you ever been to Hokkaido?',
            vi: 'Bạn đã từng đi đến Hokkaido chưa?'
          }
        },
        {
          before: '{馬|うま}に {乗|の}った ',
          answer: 'こと',
          after: 'が ありますか。',
          distractors: ['の', 'もの', 'が'],
          meaning: { en: 'Have you ever ridden a horse?', vi: 'Bạn đã từng cưỡi ngựa chưa?' }
        },
        {
          before: '「{馬|うま}に {乗|の}った ことが ありますか。」「いいえ、',
          answer: '{一|いち}{度|ど}も',
          after: ' ありません。」',
          distractors: ['{一|いち}{度|ど}', 'もう', 'まだ'],
          meaning: {
            en: 'Have you ever ridden a horse? - No, never.',
            vi: 'Bạn đã từng cưỡi ngựa chưa? - Chưa, chưa lần nào.'
          }
        }
      ],
      highlights: ['た', 'が', 'あります', 'か'],
      title: {
        en: 'Past experience (〜たことがあります)',
        vi: 'Kinh nghiệm đã từng (〜たことがあります)'
      },
      explanation: {
        en: 'V-た ことが あります means you have done something before. For a specific past event at a known time, use plain past instead ({去|きょ}{年|ねん} {行|い}きました). {一|いち}{度|ど}も + negative = never.',
        vi: 'V-た ことが あります nghĩa là đã từng làm gì. Với sự việc xác định ở thời điểm cụ thể, dùng quá khứ thường ({去|きょ}{年|ねん} {行|い}きました). {一|いち}{度|ど}も + phủ định = chưa bao giờ.'
      },

      examples: [
        {
          ja: '{去|きょ}{年|ねん} {北|ほっ}{海|かい}{道|どう}で {馬|うま}に {乗|の}りました。',
          meaning: {
            en: 'Last year I rode a horse in Hokkaido.',
            vi: 'Năm ngoái tôi cưỡi ngựa ở Hokkaido.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask with 〜た ことが ありますか.',
          vi: 'Hỏi bằng 〜た ことが ありますか.'
        },
        examples: [
          {
            ja: '{北|ほっ}{海|かい}{道|どう}へ {行|い}った ことが ありますか。',
            meaning: {
              en: 'Have you ever been to Hokkaido?',
              vi: 'Anh/Chị đã từng đi đến Hokkaido bao giờ chưa?'
            },

            dialogueGroup: 'qa-19-2-1'
          },
          {
            ja: 'はい、{一|いち}{度|ど} あります。',
            meaning: { en: 'Yes, once.', vi: 'Rồi, tôi đã đi một lần.' },

            dialogueGroup: 'qa-19-2-1'
          },
          {
            ja: '{馬|うま}に {乗|の}った ことが ありますか。',
            meaning: { en: 'Have you ever ridden a horse?', vi: 'Anh/Chị đã từng cưỡi ngựa chưa?' },

            dialogueGroup: 'qa-19-2-2'
          },
          {
            ja: 'いいえ、{一|いち}{度|ど}も ありません。',
            meaning: { en: 'No, never.', vi: 'Chưa, tôi chưa cưỡi ngựa lần nào cả.' },

            dialogueGroup: 'qa-19-2-2'
          }
        ]
      }
    },
    {
      pattern: 'V-たり、V-たり します',
      flashcardSentences: [
        {
          ja: '{週|しゅう}{末|まつ}は {掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を したり します。',
          meaning: {
            en: 'On weekends I do things like cleaning and laundry. (list a few typical activities)',
            vi: 'Cuối tuần tôi dọn dẹp, giặt giũ, v.v. (liệt kê vài việc làm tiêu biểu)'
          }
        }
      ],
      clozes: [
        {
          before: '{休|やす}みの {日|ひ}は テニスを ',
          answer: 'したり',
          after: '、{散|さん}{歩|ぽ}を したり します。',
          distractors: ['して', 'した', 'しり'],
          meaning: {
            en: 'On my days off I play tennis, go for walks and so on.',
            vi: 'Ngày nghỉ tôi chơi tennis, đi dạo...'
          }
        },
        {
          before:
            '{冬|ふゆ}{休|やす}みは お{寺|てら}を {見|み}たり、{友|とも}{達|だち}と パーティーを したり ',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しませんでした', 'して'],
          meaning: {
            en: 'During the winter holidays I visited temples, had parties with friends and so on.',
            vi: 'Kỳ nghỉ đông tôi đã đi xem chùa, dự tiệc với bạn bè...'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は {掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を ',
          answer: 'したり',
          after: ' します。',
          distractors: ['して', 'した', 'しったり'],
          meaning: {
            en: 'On Sundays I clean, do the laundry and so on.',
            vi: 'Chủ nhật tôi dọn dẹp, giặt giũ...'
          }
        }
      ],
      highlights: ['たり', 'します'],
      title: { en: 'Listing activities (〜たり〜たり)', vi: 'Liệt kê hoạt động (〜たり〜たり)' },
      explanation: {
        en: 'V-たり、V-たり します lists representative actions (not necessarily in order). Contrast with て-form chaining (L16), which shows sequence. Avoid たり for daily routines like waking up or sleeping.',
        vi: 'V-たり、V-たり します liệt kê vài hoạt động tiêu biểu (không nhất thiết theo thứ tự). Khác với nối thể て (L16) chỉ trình tự. Không dùng たり cho thói quen hàng ngày như thức dậy hay ngủ.'
      },
      examples: [
        {
          ja: '{休|やす}みの {日|ひ}は テニスを したり、{散|さん}{歩|ぽ}を したり します。',
          meaning: {
            en: 'On days off I do things like play tennis and take walks.',
            vi: 'Ngày nghỉ thì tôi chơi quần vợt, đi dạo bộ, v.v.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は テニスを して、{映|えい}{画|が}を {見|み}ました。',
          meaning: {
            en: 'On Sunday I played tennis and then watched a movie.',
            vi: 'Chủ nhật tôi chơi quần vợt rồi xem phim.'
          }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みは お{寺|てら}を {見|み}たり、{友|とも}{達|だち}と パーティーを したり しました。',
          meaning: {
            en: 'During winter break I did things like visit temples and have parties with friends.',
            vi: 'Nghỉ đông tôi đi thăm chùa, liên hoan cùng bạn bè, v.v.'
          }
        }
      ]
    },
    {
      pattern: 'Adj / N に なります',
      flashcardSentences: [
        {
          ja: '{弟|おとうと}は {来|らい}{年|ねん} {医|い}{者|しゃ}に なります。',
          meaning: {
            en: 'My younger brother will become a doctor next year.',
            vi: 'Năm sau em trai tôi sẽ trở thành bác sĩ.'
          }
        },
        {
          ja: '{寒|さむ}く なりましたね。',
          meaning: { en: "It has gotten cold, hasn't it?", vi: 'Trời trở lạnh rồi nhỉ.' }
        },
        {
          ja: '{部|へ}{屋|や}が きれいに なりました。',
          meaning: { en: 'The room has become clean.', vi: 'Căn phòng đã trở nên sạch sẽ.' }
        }
      ],
      clozes: [
        {
          before: 'だんだん ',
          answer: '{暖|あたた}かく',
          after: ' なります。',
          distractors: ['{暖|あたた}かい', '{暖|あたた}かに', '{暖|あたた}かくて'],
          meaning: { en: 'It is getting warmer little by little.', vi: 'Trời dần dần ấm lên.' }
        },
        {
          before: 'おかげさまで、もう ',
          answer: '{元|げん}{気|き}に',
          after: ' なりました。',
          distractors: ['{元|げん}{気|き}く', '{元|げん}{気|き}な', '{元|げん}{気|き}で'],
          meaning: {
            en: "Thanks to you, I'm well again now.",
            vi: 'Nhờ trời, tôi đã khỏe lại rồi.'
          }
        },
        {
          before: '{医|い}{者|しゃ}',
          answer: 'に',
          after: ' なりたいです。',
          distractors: ['を', 'が', 'く'],
          meaning: { en: 'I want to become a doctor.', vi: 'Tôi muốn trở thành bác sĩ.' }
        }
      ],
      highlights: ['に', 'なります'],
      title: { en: 'Becoming (〜く/〜に なります)', vi: 'Trở nên (〜く/〜に なります)' },
      explanation: {
        en: 'なります expresses a change of state. i-adj: drop い, add く ({寒|さむ}い→{寒|さむ}く). na-adj/N: add に ({元|げん}{気|き}→{元|げん}{気|き}に, 25{歳|さい}→25{歳|さい}に). Use だんだん for gradual change.',
        vi: 'なります diễn tả sự thay đổi. Tính từ い: bỏ い, thêm く ({寒|さむ}い→{寒|さむ}く). Tính từ な/danh từ: thêm に ({元|げん}{気|き}→{元|げん}{気|き}に, 25{歳|さい}→25{歳|さい}に). Dùng だんだん cho thay đổi dần dần.'
      },

      examples: [
        {
          ja: 'だんだん {暖|あたた}かく なります。',
          meaning: { en: 'It is gradually getting warmer.', vi: 'Trời sẽ ấm dần lên.' }
        },
        {
          ja: '{調|ちょう}{子|し}が よく なりました。おかげさまで。',
          meaning: {
            en: 'I have gotten better. Thanks to you.',
            vi: 'Cảm ơn, tôi đã khỏe rồi.'
          }
        },
        {
          ja: '{医|い}{者|しゃ}に なりたいです。',
          meaning: { en: 'I want to become a doctor.', vi: 'Em muốn trở thành bác sĩ.' }
        },
        {
          ja: '25{歳|さい}に なります。',
          meaning: { en: 'I am turning 25.', vi: 'Tôi sang tuổi 25.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson19-weekend',
      title: { en: 'Weekend activities', vi: 'Hoạt động cuối tuần' },
      titleJa: '{休|やす}みの {日|ひ}',

      lines: [
        {
          ja: '{佐|さ}{藤|とう}さんは {休|やす}みの {日|ひ}、{掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を したり します。',
          meaning: {
            en: 'On days off Ms. Sato does things like cleaning and laundry.',
            vi: 'Ngày nghỉ chị Sato dọn phòng, giặt giũ, v.v.'
          }
        },
        {
          ja: 'ゴルフを した ことが ありますが、{相|す}{撲|もう}は {一|いち}{度|ど}も {見|み}た ことが ありません。',
          meaning: {
            en: 'She has played golf before, but she has never seen sumo.',
            vi: 'Chị ấy đã chơi gôn nhưng chưa bao giờ xem vật Sumo.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does she do on days off?', vi: 'Ngày nghỉ chị ấy làm gì?' },
          ja: '{休|やす}みの {日|ひ}、{何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Cleaning and laundry', vi: 'Dọn phòng và giặt' },
              ja: '{掃|そう}{除|じ}と {洗|せん}{濯|たく}'
            },
            { id: 'b', label: { en: 'Only golf', vi: 'Chỉ chơi gôn' }, ja: 'ゴルフだけ' },
            {
              id: 'c',
              label: { en: 'Only sumo', vi: 'Chỉ xem Sumo' },
              ja: '{相|す}{撲|もう}だけ'
            },
            {
              id: 'd',
              label: { en: 'Nothing', vi: 'Không làm gì' },
              ja: '{何|なに}も しません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Has she seen sumo?', vi: 'Chị ấy đã xem Sumo chưa?' },
          ja: '{相|す}{撲|もう}を {見|み}た ことが ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Never', vi: 'Chưa bao giờ' },
              ja: '{一|いち}{度|ど}も ありません'
            },
            {
              id: 'b',
              label: { en: 'Many times', vi: 'Nhiều lần' },
              ja: '{何|なん}{回|かい}も あります'
            },
            {
              id: 'c',
              label: { en: 'Once', vi: 'Một lần' },
              ja: '{一|いち}{度|ど} あります'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson19-change',
      title: { en: 'Getting warmer', vi: 'Trời ấm dần' },
      titleJa: '{暖|あたた}かく なる',

      lines: [
        {
          ja: 'もうすぐ {春|はる}です。だんだん {暖|あたた}かく なります。',
          meaning: {
            en: 'Spring is coming soon. It is gradually getting warmer.',
            vi: 'Sắp đến mùa xuân. Trời ấm dần lên.'
          }
        },
        {
          ja: 'ミラーさんの {日|に}{本|ほん}{語|ご}も だんだん {上|じょう}{手|ず}に なりましたね。',
          meaning: {
            en: "Mr. Miller's Japanese has gradually improved too, has it not?",
            vi: 'Tiếng Nhật của anh Miller cũng khá lên nhỉ.'
          }
        },
        {
          ja: 'でも まだ {練|れん}{習|しゅう}が {必|ひつ}{要|よう}です。',
          meaning: {
            en: 'But he still needs practice.',
            vi: 'Nhưng vẫn còn phải cố gắng nhiều.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What season is coming?', vi: 'Mùa nào sắp đến?' },
          ja: 'もうすぐ {何|なん}の {季|き}{節|せつ}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Spring', vi: 'Mùa xuân' },
              ja: '{春|はる}'
            },
            {
              id: 'b',
              label: { en: 'Winter', vi: 'Mùa đông' },
              ja: '{冬|ふゆ}'
            },
            {
              id: 'c',
              label: { en: 'Summer', vi: 'Mùa hè' },
              ja: '{夏|なつ}'
            },
            {
              id: 'd',
              label: { en: 'Autumn', vi: 'Mùa thu' },
              ja: '{秋|あき}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is happening to the weather?', vi: 'Thời tiết thay đổi thế nào?' },
          ja: '{天|てん}{気|き}は どう なりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Getting warmer', vi: 'Ấm dần' },
              ja: 'だんだん {暖|あたた}かく なります'
            },
            {
              id: 'b',
              label: { en: 'Getting colder', vi: 'Lạnh dần' },
              ja: 'だんだん {寒|さむ}く なります'
            },
            {
              id: 'c',
              label: { en: 'Staying the same', vi: 'Không đổi' },
              ja: '{同|おな}じです'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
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
      title: {
        en: 'Traditional culture and entertainment',
        vi: 'Văn hóa truyền thống và giải trí'
      },
      includeInQuiz: false,
      intro: {
        en: 'Classic Japanese arts, sports, and pastimes.',
        vi: 'Nghệ thuật, thể thao và giải trí truyền thống Nhật Bản.'
      },
      items: [
        {
          word: '{茶|さ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'tea ceremony', vi: 'trà đạo' }
        },
        {
          word: '{華|か}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'flower arrangement (ikebana)', vi: 'nghệ thuật cắm hoa' }
        },
        {
          word: '{書|しょ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'calligraphy', vi: 'thư pháp' }
        },
        {
          word: '{歌|か}{舞|ぶ}{伎|き}',
          partOfSpeech: 'noun',
          meaning: { en: 'kabuki theater', vi: 'kịch Kabuki' }
        },
        {
          word: '{能|のう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Noh theater', vi: 'kịch Nō' }
        },
        {
          word: '{文|ぶん}{楽|らく}',
          partOfSpeech: 'noun',
          meaning: { en: 'Bunraku puppet theater', vi: 'nghệ thuật Bunraku' }
        },
        {
          word: '{柔|じゅう}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'judo', vi: 'Judo' }
        },
        {
          word: '{剣|けん}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'kendo', vi: 'Kiếm đạo' }
        },
        {
          word: '{空|から}{手|て}',
          partOfSpeech: 'noun',
          meaning: { en: 'karate', vi: 'Karate' }
        },
        {
          word: '{囲|い}{碁|ご}',
          partOfSpeech: 'noun',
          meaning: { en: 'go (board game)', vi: 'cờ vây' }
        },
        {
          word: '{将|しょう}{棋|ぎ}',
          partOfSpeech: 'noun',
          meaning: { en: 'shogi (Japanese chess)', vi: 'cờ tướng Nhật' }
        },
        {
          word: 'カラオケ',
          partOfSpeech: 'noun',
          meaning: { en: 'karaoke', vi: 'Karaoke' }
        },
        {
          word: '{盆|ぼん}{踊|おど}り',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'Bon dance festival', vi: 'múa Bon' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}スカイツリー',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Tokyo Skytree (observation tower in Tokyo)',
            vi: 'Tokyo Skytree (tháp quan sát ở Tokyo)'
          }
        },
        {
          word: '{葛|かつ}{飾|しか}{北|ほく}{斎|さい}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Katsushika Hokusai (Edo-period artist, 1760-1849)',
            vi: 'Katsushika Hokusai (họa sĩ thời Edo, 1760-1849)'
          }
        }
      ]
    }
  ]
};
