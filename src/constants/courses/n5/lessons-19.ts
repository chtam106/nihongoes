import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 19 (た形, たことがある, たりたり, なる). */
export const n5Lesson19: Lesson = {
  id: 'lesson-19',
  number: 19,
  title: { vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' },
  focus: {
    vi: 'Nói kinh nghiệm đã từng với 〜たことがあります, liệt kê hoạt động với 〜たり〜たり, và miêu tả sự thay đổi với 〜く/〜に なります.'
  },
  vocab: [
    {
      word: '{登|のぼ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'leo, lên (山に～: leo núi)' }
    },
    {
      word: '{泊|と}まります',
      partOfSpeech: 'verb',
      meaning: { vi: 'ở lại, nghỉ lại qua đêm (ホテルに～: ở khách sạn)' }
    },
    {
      word: '{掃|そう}{除|じ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'dọn vệ sinh (căn phòng)' }
    },
    {
      word: '{洗|せん}{濯|たく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'giặt (áo quần)' }
    },
    {
      word: 'なります',
      partOfSpeech: 'verb',
      meaning: { vi: 'trở thành, trở nên' }
    },
    {
      word: '{眠|ねむ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'buồn ngủ' }
    },
    {
      word: '{強|つよ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'mạnh, khỏe (có sức lực)' }
    },
    {
      word: '{弱|よわ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'yếu' }
    },
    {
      word: '{練|れん}{習|しゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'việc luyện tập (～を します: luyện tập)' }
    },
    {
      word: 'ゴルフ',
      partOfSpeech: 'noun',
      meaning: { vi: 'golf - gôn (～を します: chơi gôn)' }
    },
    {
      word: '{相|す}{撲|もう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vật Sumo (～を します: đấu vật Sumo)' }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trà đạo (～を します: làm trà đạo, cùng từ với "trà" để uống)' }
    },
    {
      word: '{日|ひ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày (休みの 日: ngày nghỉ)' }
    },
    {
      word: '{調|ちょう}{子|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tình trạng (sức khỏe, máy móc)' }
    },
    {
      word: '{一|いち}{度|ど}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'một lần' }
    },
    {
      word: '{一|いち}{度|ど}も',
      partOfSpeech: 'adverb',
      meaning: { vi: 'chưa lần nào, chưa bao giờ (dùng với phủ định)' }
    },
    {
      word: 'だんだん',
      partOfSpeech: 'adverb',
      meaning: { vi: 'dần dần' }
    },
    {
      word: 'もうすぐ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'sắp, sắp sửa' }
    },
    {
      word: 'おかげさまで',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'nhờ trời, nhờ mọi người (nói khi báo tin tốt về mình, để cảm ơn người đã hỏi thăm)'
      }
    },
    {
      word: 'でも',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'nhưng, tuy nhiên (thường đứng đầu câu để nêu ý trái ngược)' }
    },
    {
      word: 'ダイエット',
      partOfSpeech: 'noun',
      meaning: { vi: 'diet - việc ăn kiêng, chế độ giảm cân (～を します: ăn kiêng)' }
    },
    {
      word: '{無|む}{理|り} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'quá sức, không làm nổi' }
    },
    {
      word: '{体|からだ}に いい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'tốt cho sức khỏe' }
    }
  ],
  phrases: [
    {
      word: '{乾|かん}{杯|ぱい}',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Cạn ly! / Nâng ly!' }
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson19-diet',
      title: { vi: 'Bắt đầu ăn kiêng từ ngày mai' },
      speakers: [
        { id: 'group', name: 'みんな', gender: 'male' },
        { id: 'matsumoto', name: '松本', gender: 'female' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'group',
          ja: '{乾|かん}{杯|ぱい}！',
          meaning: { vi: 'Cạn ly!' }
        },
        {
          speakerId: 'matsumoto',
          ja: 'マリアさん、あまり {食|た}べませんね。',
          meaning: { vi: 'Chị Maria không ăn mấy nhỉ.' }
        },
        {
          speakerId: 'maria',
          ja: 'はい。きのうから ダイエットを しています。',
          meaning: { vi: 'Vâng. Tôi đang ăn kiêng từ hôm qua.' }
        },
        {
          speakerId: 'matsumoto',
          ja: 'そうですか。{私|わたし}も ダイエットを した ことが あります。',
          meaning: { vi: 'Thế à. Tôi cũng từng ăn kiêng rồi.' }
        },
        {
          speakerId: 'maria',
          ja: 'どんな ダイエットでしたか。',
          meaning: { vi: 'Hồi đó chị ăn kiêng kiểu gì ạ?' }
        },
        {
          speakerId: 'matsumoto',
          ja: '{毎|まい}{日|にち} りんごだけ {食|た}べて、{水|みず}を たくさん {飲|の}みました。でも {無|む}{理|り}な ダイエットは {体|からだ}に よくないですね。',
          meaning: {
            vi: 'Hồi đó ngày nào tôi cũng chỉ ăn táo và uống nhiều nước. Nhưng ăn kiêng quá sức thì không tốt cho sức khỏe nhỉ.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'そうですね。',
          meaning: { vi: 'Đúng vậy nhỉ.' }
        },
        {
          speakerId: 'matsumoto',
          ja: 'マリアさん、この チョコレートは おいしいですよ。',
          meaning: { vi: 'Chị Maria ơi, sô cô la này ngon lắm.' }
        },
        {
          speakerId: 'maria',
          ja: 'そうですか。…じゃ、{明|あ}{日|した}から ダイエットを {始|はじ}めます。',
          meaning: { vi: 'Thế à. ... Vậy thì mai tôi mới bắt đầu ăn kiêng.' }
        }
      ]
    },
    {
      id: 'conv-lesson19-sumou',
      title: { vi: 'Anh đã từng xem vật Sumo chưa?' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: 'ミラーさんは {相|す}{撲|もう}を {見|み}た ことが ありますか。',
          meaning: { vi: 'Anh Miller đã từng xem vật Sumo chưa?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{一|いち}{度|ど} あります。2{年|ねん}{前|まえ}に {友|とも}{達|だち}と いっしょに {行|い}きました。',
          meaning: { vi: 'Rồi, một lần. Hai năm trước tôi đi xem cùng một người bạn.' }
        },
        {
          speakerId: 'kim',
          ja: '{馬|うま}に {乗|の}った ことが ありますか。',
          meaning: { vi: 'Anh đã từng cưỡi ngựa chưa?' }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ、{一|いち}{度|ど}も ありません。ぜひ {乗|の}りたいです。',
          meaning: { vi: 'Chưa, chưa lần nào. Tôi rất muốn cưỡi.' }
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
          meaning: { vi: 'Hôm qua tôi đã gặp một người bạn. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{相|す}{撲|もう}を ',
          answer: '{見|み}た',
          after: '。',
          distractors: ['{見|み}った', '{見|み}て', '{見|み}る'],
          meaning: { vi: 'Tôi đã xem sumo. (nói thân mật)' }
        },
        {
          before: 'きのう {友|とも}{達|だち}に ',
          answer: '{会|あ}った',
          after: '。',
          distractors: ['{会|あ}いた', '{会|あ}んだ', '{会|あ}う'],
          meaning: { vi: 'Hôm qua tôi đã gặp một người bạn. (nói thân mật)' }
        },
        {
          before: 'きのう この {本|ほん}を ',
          answer: '{読|よ}んだ',
          after: '。',
          distractors: ['{読|よ}みた', '{読|よ}った', '{読|よ}むた'],
          meaning: { vi: 'Hôm qua tôi đã đọc cuốn sách này. (nói thân mật)' }
        }
      ],
      highlights: ['た'],
      title: { vi: 'Thể た (V-た)' },
      explanation: {
        vi: 'Thể た là cách nói về việc đã qua khi nói thân mật với bạn bè, người nhà. Khi nói lịch sự vẫn dùng ～ました. Thể た còn dùng để tạo các mẫu たことが あります và たり trong bài này.\nCách đổi giống hệt thể て (bài 14), chỉ đổi て thành た, で thành だ: {書|か}いて→{書|か}いた, {飲|の}んで→{飲|の}んだ, {食|た}べて→{食|た}べた, {来|き}て→{来|き}た, して→した.'
      },

      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: { vi: 'Xem cách đổi từ thể ます sang thể て' }
      },
      examples: [
        {
          ja: '{相|す}{撲|もう}を {見|み}ました。',
          meaning: { vi: 'Tôi đã xem vật Sumo. (nói lịch sự)' }
        },
        {
          ja: '{相|す}{撲|もう}を {見|み}た。',
          meaning: { vi: 'Tôi đã xem vật Sumo. (nói thân mật)' }
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',
      flashcardSentences: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}に {登|のぼ}った ことが あります。',
          meaning: { vi: 'Tôi đã từng leo núi Phú Sĩ.' }
        },
        {
          ja: 'はい、2{回|かい} あります。',
          meaning: { vi: 'Rồi, 2 lần. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")' }
        },
        {
          ja: 'いいえ、{一|いち}{度|ど}も ありません。',
          meaning: { vi: 'Chưa, chưa lần nào. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")' }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}に {登|のぼ}った ことが ありますか。',
          meaning: { vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' }
        }
      ],

      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}へ ',
          answer: '{行|い}った',
          after: ' ことが ありますか。',
          distractors: ['{行|い}いた', '{行|い}きた', '{行|い}く'],
          meaning: { vi: 'Bạn đã từng đi Hokkaido chưa?' }
        },
        {
          before: '{馬|うま}に {乗|の}った ',
          answer: 'こと',
          after: 'が ありますか。',
          distractors: ['の', 'もの', 'が'],
          meaning: { vi: 'Bạn đã từng cưỡi ngựa chưa?' }
        },
        {
          before: '「{馬|うま}に {乗|の}った ことが ありますか。」「いいえ、',
          answer: '{一|いち}{度|ど}も',
          after: ' ありません。」',
          distractors: ['{一|いち}{度|ど}', 'もう', 'まだ'],
          meaning: { vi: 'Bạn đã từng cưỡi ngựa chưa? - Chưa, chưa lần nào.' }
        }
      ],
      highlights: ['た', 'が', 'あります', 'か'],
      title: { vi: 'Kinh nghiệm đã từng (〜たことがあります)' },
      explanation: {
        vi: 'Thể た + ことが あります nói mình từng có kinh nghiệm làm việc gì, giống "đã từng". Chưa từng thì dùng ことが ありません. Nếu nói rõ việc xảy ra lúc nào (hôm qua, năm ngoái) thì dùng ～ました, không dùng mẫu này. Tiếng Việt có chữ "đã" nhưng cuối câu vẫn là あります, không đổi thành ありました.'
      },

      examples: [
        {
          ja: '{馬|うま}に {乗|の}った ことが あります。',
          meaning: { vi: 'Tôi đã từng cưỡi ngựa. (乗ります dùng cho cả xe và ngựa)' }
        },
        {
          ja: '{去|きょ}{年|ねん} {北|ほっ}{海|かい}{道|どう}で {馬|うま}に {乗|の}りました。',
          meaning: { vi: 'Năm ngoái tôi đã cưỡi ngựa ở Hokkaido.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng 〜た ことが ありますか. Rồi thì trả lời kèm số lần (はい、{一|いち}{度|ど} あります), chưa lần nào thì nói {一|いち}{度|ど}も ありません. Hai, ba lần trở lên thì đếm bằng ～{回|かい} (3{回|かい} あります). {一|いち}{度|ど}も chỉ đi với phủ định.'
        },
        examples: [
          {
            ja: '{北|ほっ}{海|かい}{道|どう}へ {行|い}った ことが ありますか。',
            meaning: { vi: 'Anh/Chị đã từng đi Hokkaido chưa?' },

            dialogueGroup: 'qa-19-2-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'はい、{一|いち}{度|ど} あります。',
            meaning: { vi: 'Rồi, một lần.' },

            dialogueGroup: 'qa-19-2-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{馬|うま}に {乗|の}った ことが ありますか。',
            meaning: { vi: 'Anh/Chị đã từng cưỡi ngựa chưa?' },

            dialogueGroup: 'qa-19-2-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'いいえ、{一|いち}{度|ど}も ありません。',
            meaning: { vi: 'Chưa, chưa lần nào.' },

            dialogueGroup: 'qa-19-2-2',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-たり、V-たり します',
      flashcardSentences: [
        {
          ja: '{週|しゅう}{末|まつ}は {掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を したり します。',
          meaning: { vi: 'Cuối tuần tôi dọn dẹp, giặt giũ, v.v. (liệt kê vài việc làm tiêu biểu)' }
        }
      ],
      clozes: [
        {
          before: '{休|やす}みの {日|ひ}は テニスを ',
          answer: 'したり',
          after: '、{散|さん}{歩|ぽ}したり します。',
          distractors: ['して', 'した', 'しり'],
          meaning: { vi: 'Ngày nghỉ tôi chơi tennis, đi dạo...' }
        },
        {
          before:
            '{冬|ふゆ}{休|やす}みは お{寺|てら}を {見|み}たり、{友|とも}{達|だち}と パーティーを したり ',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しませんでした', 'して'],
          meaning: { vi: 'Kỳ nghỉ đông tôi đã đi xem chùa, dự tiệc với bạn bè...' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は {掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を ',
          answer: 'したり',
          after: ' します。',
          distractors: ['して', 'した', 'しったり'],
          meaning: { vi: 'Chủ nhật tôi dọn dẹp, giặt giũ...' }
        }
      ],
      highlights: ['たり', 'します'],
      title: { vi: 'Liệt kê hoạt động (〜たり〜たり)' },
      explanation: {
        vi: 'V-たり、V-たり します kể ra hai, ba việc làm ví dụ, ngoài ra còn việc khác, không theo thứ tự nào. Lấy thể た thêm り cho mọi động từ, kể cả động từ cuối, rồi kết thúc bằng します. Thì nằm ở します: chuyện đã qua thì nói たり しました.\nCòn nối bằng thể て (bài 16) là kể các việc theo thứ tự xảy ra. Không dùng たり cho việc ai cũng làm mỗi ngày như thức dậy, đi ngủ.'
      },
      examples: [
        {
          ja: '{休|やす}みの {日|ひ}は テニスを したり、{散|さん}{歩|ぽ}したり します。',
          meaning: { vi: 'Ngày nghỉ tôi chơi quần vợt, đi dạo, v.v.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は テニスを して、{映|えい}{画|が}を {見|み}ました。',
          meaning: { vi: 'Chủ nhật tôi chơi quần vợt rồi xem phim.' }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みは お{寺|てら}を {見|み}たり、{友|とも}{達|だち}と パーティーを したり しました。',
          meaning: { vi: 'Kỳ nghỉ đông tôi đã đi xem chùa, tổ chức tiệc với bạn bè, v.v.' }
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      flashcardSentences: [
        {
          ja: '{弟|おとうと}は {来|らい}{年|ねん} {医|い}{者|しゃ}に なります。',
          meaning: { vi: 'Năm sau em trai tôi sẽ trở thành bác sĩ.' }
        },
        { ja: '{寒|さむ}く なりましたね。', meaning: { vi: 'Trời trở lạnh rồi nhỉ.' } },
        {
          ja: '{部|へ}{屋|や}が きれいに なりました。',
          meaning: { vi: 'Căn phòng đã trở nên sạch sẽ.' }
        }
      ],
      clozes: [
        {
          before: 'だんだん ',
          answer: '{暖|あたた}かく',
          after: ' なります。',
          distractors: ['{暖|あたた}かい', '{暖|あたた}かに', '{暖|あたた}かくて'],
          meaning: { vi: 'Trời dần dần ấm lên.' }
        },
        {
          before: 'おかげさまで、もう ',
          answer: '{元|げん}{気|き}に',
          after: ' なりました。',
          distractors: ['{元|げん}{気|き}く', '{元|げん}{気|き}な', '{元|げん}{気|き}で'],
          meaning: { vi: 'Nhờ trời, tôi đã khỏe lại rồi.' }
        },
        {
          before: '{医|い}{者|しゃ}',
          answer: 'に',
          after: ' なりたいです。',
          distractors: ['を', 'が', 'く'],
          meaning: { vi: 'Tôi muốn trở thành bác sĩ.' }
        }
      ],
      highlights: [['く', 'に'], 'なります', 'なりました', 'なりたい'],
      title: { vi: 'Trở nên (〜く/〜に なります)' },
      explanation: {
        vi: 'なります nói sự việc đổi sang trạng thái mới, giống "trở nên, trở thành".\n- Tính từ い: đổi い cuối thành く ({寒|さむ}い → {寒|さむ}く). Riêng いい đổi thành よく.\n- Tính từ な: thêm に ({元|げん}{気|き}に).\n- Danh từ: thêm に ({医|い}{者|しゃ}に).\nThay đổi từ từ thì thêm だんだん. Hỏi thay đổi ra sao thì nói どう なりますか.'
      },

      examples: [
        { ja: 'だんだん {暖|あたた}かく なります。', meaning: { vi: 'Trời sẽ ấm dần lên.' } },
        {
          ja: 'おかげさまで、{調|ちょう}{子|し}が よく なりました。',
          meaning: { vi: 'Nhờ trời, tôi đã khỏe hơn rồi.' }
        },
        { ja: '{医|い}{者|しゃ}に なりたいです。', meaning: { vi: 'Tôi muốn trở thành bác sĩ.' } },
        { ja: '25{歳|さい}に なります。', meaning: { vi: 'Tôi sẽ sang tuổi 25.' } }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson19-weekend',
      title: { vi: 'Hoạt động cuối tuần' },
      titleJa: '{休|やす}みの {日|ひ}',

      lines: [
        {
          ja: '{佐|さ}{藤|とう}さんは {休|やす}みの {日|ひ}、{掃|そう}{除|じ}を したり、{洗|せん}{濯|たく}を したり します。',
          meaning: { vi: 'Ngày nghỉ, chị Sato dọn dẹp, giặt giũ, v.v.' }
        },
        {
          ja: 'ゴルフを した ことが ありますが、{相|す}{撲|もう}は {一|いち}{度|ど}も {見|み}た ことが ありません。',
          meaning: { vi: 'Chị ấy đã từng chơi gôn nhưng chưa bao giờ xem vật Sumo.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Ngày nghỉ chị ấy làm gì?' },
          ja: '{休|やす}みの {日|ひ}、{何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Dọn dẹp và giặt giũ' },
              ja: '{掃|そう}{除|じ}と {洗|せん}{濯|たく}'
            },
            { id: 'b', label: { vi: 'Chỉ chơi gôn' }, ja: 'ゴルフだけ' },
            {
              id: 'c',
              label: { vi: 'Chỉ xem Sumo' },
              ja: '{相|す}{撲|もう}だけ'
            },
            {
              id: 'd',
              label: { vi: 'Không làm gì' },
              ja: '{何|なに}も しません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Chị ấy đã từng xem vật Sumo chưa?' },
          ja: '{相|す}{撲|もう}を {見|み}た ことが ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Chưa bao giờ' },
              ja: '{一|いち}{度|ど}も ありません'
            },
            {
              id: 'b',
              label: { vi: 'Ba lần' },
              ja: '3{回|かい} あります'
            },
            {
              id: 'c',
              label: { vi: 'Một lần' },
              ja: '{一|いち}{度|ど} あります'
            },
            {
              id: 'd',
              label: { vi: 'Không biết' },
              ja: 'わかりません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson19-change',
      title: { vi: 'Sắp đến mùa xuân' },
      titleJa: 'もうすぐ {春|はる}です',

      lines: [
        {
          ja: 'もうすぐ {春|はる}です。だんだん {暖|あたた}かく なります。',
          meaning: { vi: 'Sắp đến mùa xuân. Trời ấm dần lên.' }
        },
        {
          ja: 'ミラーさんの {日|に}{本|ほん}{語|ご}も だんだん {上|じょう}{手|ず}に なりましたね。',
          meaning: { vi: 'Tiếng Nhật của anh Miller cũng giỏi dần lên rồi nhỉ.' }
        },
        {
          ja: 'でも、{毎|まい}{日|にち} {練|れん}{習|しゅう}しなければ なりません。',
          meaning: { vi: 'Nhưng anh ấy phải luyện tập mỗi ngày.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Mùa nào sắp đến?' },
          ja: 'もうすぐ {何|なん}の {季|き}{節|せつ}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Mùa xuân' },
              ja: '{春|はる}'
            },
            {
              id: 'b',
              label: { vi: 'Mùa đông' },
              ja: '{冬|ふゆ}'
            },
            {
              id: 'c',
              label: { vi: 'Mùa hè' },
              ja: '{夏|なつ}'
            },
            {
              id: 'd',
              label: { vi: 'Mùa thu' },
              ja: '{秋|あき}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Thời tiết thay đổi thế nào?' },
          ja: '{天|てん}{気|き}は どう なりますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Ấm dần' },
              ja: 'だんだん {暖|あたた}かく なります'
            },
            {
              id: 'b',
              label: { vi: 'Lạnh dần' },
              ja: 'だんだん {寒|さむ}く なります'
            },
            {
              id: 'c',
              label: { vi: 'Mát dần' },
              ja: 'だんだん {涼|すず}しく なります'
            },
            {
              id: 'd',
              label: { vi: 'Không biết' },
              ja: 'わかりません'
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
      title: { vi: 'Văn hóa truyền thống và giải trí' },
      includeInQuiz: false,
      intro: { vi: 'Nghệ thuật, thể thao và giải trí truyền thống Nhật Bản.' },
      items: [
        {
          word: '{茶|さ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trà đạo' }
        },
        {
          word: '{華|か}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nghệ thuật cắm hoa' }
        },
        {
          word: '{書|しょ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thư pháp' }
        },
        {
          word: '{歌|か}{舞|ぶ}{伎|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'kịch Kabuki' }
        },
        {
          word: '{能|のう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'kịch Nō' }
        },
        {
          word: '{文|ぶん}{楽|らく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nghệ thuật Bunraku' }
        },
        {
          word: '{柔|じゅう}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Judo' }
        },
        {
          word: '{剣|けん}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Kiếm đạo' }
        },
        {
          word: '{空|から}{手|て}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Karate' }
        },
        {
          word: '{囲|い}{碁|ご}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cờ vây' }
        },
        {
          word: '{将|しょう}{棋|ぎ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cờ tướng Nhật' }
        },
        {
          word: 'カラオケ',
          partOfSpeech: 'noun',
          meaning: { vi: 'Karaoke' }
        },
        {
          word: '{盆|ぼん}{踊|おど}り',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'múa Bon' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}スカイツリー',
          partOfSpeech: 'noun',
          meaning: { vi: 'Tokyo Skytree (tháp quan sát ở Tokyo)' }
        },
        {
          word: '{葛|かつ}{飾|しか}{北|ほく}{斎|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Katsushika Hokusai (họa sĩ thời Edo, 1760-1849)' }
        }
      ]
    }
  ]
};
