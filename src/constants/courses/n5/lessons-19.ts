import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 19 (た形, たことがある, たりたり, なる). */
export const n5Lesson19: Lesson = {
  id: 'lesson-19',
  number: 19,
  title: { vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' },
  focus: {
    vi: 'Nói về việc đã từng làm với ～たことがあります, liệt kê hoạt động với ～たり～たり, và miêu tả sự thay đổi với ～く/～に なります.'
  },
  vocab: [
    {
      word: '{登|のぼ}ります／{上|のぼ}ります',
      reading: 'のぼります',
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
      meaning: { vi: 'dọn dẹp, dọn vệ sinh (căn phòng)' }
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
      meaning: { vi: 'trà đạo (～を します: làm trà đạo, cũng là từ chỉ trà để uống)' }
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
      word: '{体|からだ}にいい',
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
      id: 'conv-lesson19-genki',
      title: { vi: 'Chị khỏe lại rồi nhỉ' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{乾|かん}{杯|ぱい}！{佐|さ}{藤|とう}さん、{元|げん}{気|き}になりましたね。',
          meaning: { vi: 'Cạn ly! Chị Sato khỏe lại rồi nhỉ.' }
        },
        {
          speakerId: 'sato',
          ja: '{乾|かん}{杯|ぱい}！おかげさまで、{調|ちょう}{子|し}がよくなりました。',
          meaning: { vi: 'Cạn ly! Nhờ trời, tôi khỏe hơn rồi.' }
        },
        {
          speakerId: 'miller',
          ja: '{病|びょう}{気|き}でしたか？',
          meaning: { vi: 'Chị bị ốm ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ。{先|せん}{月|げつ}、{無|む}{理|り}なダイエットをしました。{毎|まい}{晩|ばん}ジョギングをしたり、プールで{泳|およ}いだりしました。とても{疲|つか}れました。',
          meaning: {
            vi: 'Không. Tháng trước tôi ăn kiêng quá sức. Tối nào tôi cũng chạy bộ, bơi ở bể bơi các thứ. Mệt lắm.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{大|たい}{変|へん}でしたね。{今|いま}もダイエットをしていますか？',
          meaning: { vi: 'Vất vả quá nhỉ. Bây giờ chị vẫn ăn kiêng à?' }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ。でも、{毎|まい}{朝|あさ}、{30分|さんじゅっぷん}ぐらい{散|さん}{歩|ぽ}しています。',
          meaning: { vi: 'Không. Nhưng mỗi sáng tôi đi dạo khoảng 30 phút.' }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{散|さん}{歩|ぽ}は{体|からだ}にいいですよ。',
          meaning: { vi: 'Hay quá. Đi dạo tốt cho sức khỏe đấy.' }
        },
        {
          speakerId: 'sato',
          ja: 'そうですね。',
          meaning: { vi: 'Đúng vậy nhỉ.' }
        }
      ]
    },
    {
      id: 'conv-lesson19-ocha',
      title: { vi: 'Chị đã từng thử trà đạo chưa?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'kimura', name: '木村', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{木|き}{村|むら}さん、{休|やす}みの{日|ひ}は{何|なに}をしますか？',
          meaning: { vi: 'Chị Kimura, ngày nghỉ chị làm gì?' }
        },
        {
          speakerId: 'kimura',
          ja: '{掃|そう}{除|じ}したり、お{茶|ちゃ}の{練|れん}{習|しゅう}をしたりします。リンさんはお{茶|ちゃ}をしたことがありますか？',
          meaning: { vi: 'Tôi dọn dẹp, tập trà đạo các thứ. Chị Lin đã từng thử trà đạo chưa?' }
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{一|いち}{度|ど}もありません。{難|むずか}しいですか？',
          meaning: { vi: 'Chưa, chưa lần nào. Có khó không ạ?' }
        },
        {
          speakerId: 'kimura',
          ja: 'ええ、{少|すこ}し{難|むずか}しいです。でも、だんだん{上|じょう}{手|ず}になりますよ。',
          meaning: { vi: 'Ừ, hơi khó. Nhưng rồi sẽ giỏi dần lên thôi.' }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。{木|き}{村|むら}さんはお{茶|ちゃ}の{先|せん}{生|せい}になりたいですか？',
          meaning: { vi: 'Vậy à. Chị Kimura có muốn trở thành cô giáo dạy trà đạo không?' }
        },
        {
          speakerId: 'kimura',
          ja: 'はい。ですから、{毎|まい}{日|にち}{練|れん}{習|しゅう}しています。{土|ど}{曜|よう}{日|び}に{家|うち}でお{茶|ちゃ}をします。いっしょにいかがですか？',
          meaning: {
            vi: 'Có. Vì vậy ngày nào tôi cũng tập. Thứ bảy tôi có buổi trà đạo ở nhà. Chị đến cùng nhé?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ありがとうございます。ぜひ{行|い}きたいです。',
          meaning: { vi: 'Cảm ơn chị. Tôi rất muốn đến.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た',
      flashcardSentences: [
        {
          ja: 'きのう{友|とも}{達|だち}に{会|あ}った。',
          meaning: { vi: 'Hôm qua tôi gặp một người bạn. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{相|す}{撲|もう}を',
          answer: '{見|み}た',
          after: '。',
          distractors: ['{見|み}った', '{見|み}て', '{見|み}る'],
          meaning: { vi: 'Tôi đã xem vật Sumo. (nói thân mật)' }
        },
        {
          before: 'きのう{友|とも}{達|だち}に',
          answer: '{会|あ}った',
          after: '。',
          distractors: ['{会|あ}いた', '{会|あ}んだ', '{会|あ}う'],
          meaning: { vi: 'Hôm qua tôi gặp một người bạn. (nói thân mật)' }
        },
        {
          before: 'きのうこの{本|ほん}を',
          answer: '{読|よ}んだ',
          after: '。',
          distractors: ['{読|よ}みた', '{読|よ}った', '{読|よ}むた'],
          meaning: { vi: 'Hôm qua tôi đọc cuốn sách này. (nói thân mật)' }
        }
      ],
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
          ja: '{相|す}{撲|もう}を{見|み}ました。',
          meaning: { vi: 'Tôi đã xem vật Sumo. (nói lịch sự)' }
        },
        {
          ja: '{相|す}{撲|もう}を{見|み}た。',
          meaning: { vi: 'Tôi đã xem vật Sumo. (nói thân mật)' }
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',
      flashcardSentences: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがあります。',
          meaning: { vi: 'Tôi đã từng leo núi Phú Sĩ.' }
        },
        {
          ja: 'はい、{2|に}{回|かい}あります。',
          meaning: { vi: 'Rồi, 2 lần. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")' }
        },
        {
          ja: 'いいえ、{一|いち}{度|ど}もありません。',
          meaning: { vi: 'Chưa, chưa lần nào. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")' }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがありますか？',
          meaning: { vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' }
        }
      ],

      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}へ',
          answer: '{行|い}った',
          after: 'ことがありますか？',
          distractors: ['{行|い}いた', '{行|い}きた', '{行|い}く'],
          meaning: { vi: 'Bạn đã từng đi Hokkaido chưa?' }
        },
        {
          before: '{馬|うま}に{乗|の}った',
          answer: 'こと',
          after: 'がありますか？',
          distractors: ['の', 'もの', 'が'],
          meaning: { vi: 'Bạn đã từng cưỡi ngựa chưa?' }
        },
        {
          before: '「{馬|うま}に{乗|の}ったことがありますか？」「いいえ、',
          answer: '{一|いち}{度|ど}も',
          after: 'ありません。」',
          distractors: ['{一|いち}{度|ど}', 'もう', 'いつも'],
          meaning: { vi: 'Bạn đã từng cưỡi ngựa chưa? - Chưa, chưa lần nào.' }
        }
      ],
      title: { vi: 'Việc đã từng làm (～たことがあります)' },
      explanation: {
        vi: 'Thể た + ことが あります nói mình từng có kinh nghiệm làm việc gì, giống "đã từng". Chưa từng thì dùng ことが ありません. Nếu chỉ kể một việc đã làm vào lúc nào đó (hôm qua, năm ngoái) thì dùng ～ました, không dùng mẫu này. Tiếng Việt có chữ "đã" nhưng cuối câu vẫn là あります, không đổi thành ありました.'
      },

      examples: [
        {
          ja: '{馬|うま}に{乗|の}ったことがあります。',
          meaning: { vi: 'Tôi đã từng cưỡi ngựa. (乗ります dùng cho cả xe và ngựa)' }
        },
        {
          ja: '{去|きょ}{年|ねん}、{北|ほっ}{海|かい}{道|どう}で{馬|うま}に{乗|の}りました。',
          meaning: { vi: 'Năm ngoái tôi cưỡi ngựa ở Hokkaido.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng ～た ことが ありますか. Trả lời ngắn: はい、あります (rồi) hoặc いいえ、ありません (chưa). Muốn nói rõ số lần thì nói はい、{一|いち}{度|ど} あります (rồi, một lần). Hai, ba lần trở lên thì đếm bằng ～{回|かい} ({3|さん}{回|かい} あります). Chưa lần nào thì nói いいえ、{一|いち}{度|ど}も ありません. {一|いち}{度|ど}も chỉ đi với phủ định.'
        },
        examples: [
          {
            ja: '{北|ほっ}{海|かい}{道|どう}へ{行|い}ったことがありますか？',
            meaning: { vi: 'Chị đã từng đi Hokkaido chưa?' },

            dialogueGroup: 'qa-19-2-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'はい、{一|いち}{度|ど}あります。',
            meaning: { vi: 'Rồi, một lần.' },

            dialogueGroup: 'qa-19-2-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{馬|うま}に{乗|の}ったことがありますか？',
            meaning: { vi: 'Bạn đã từng cưỡi ngựa chưa?' },

            dialogueGroup: 'qa-19-2-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'いいえ、{一|いち}{度|ど}もありません。',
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
          ja: '{週|しゅう}{末|まつ}は{掃|そう}{除|じ}したり、{洗|せん}{濯|たく}したりします。',
          meaning: { vi: 'Cuối tuần tôi dọn dẹp, giặt giũ, v.v. (liệt kê vài việc làm tiêu biểu)' }
        }
      ],
      clozes: [
        {
          before: '{休|やす}みの{日|ひ}はテニスを',
          answer: 'したり',
          after: '、{散|さん}{歩|ぽ}したりします。',
          distractors: ['して', 'した', 'しり'],
          meaning: { vi: 'Ngày nghỉ tôi chơi quần vợt, đi dạo, v.v.' }
        },
        {
          before:
            '{冬|ふゆ}{休|やす}みはお{寺|てら}を{見|み}たり、{友|とも}{達|だち}とパーティーをしたり',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しませんでした', 'して'],
          meaning: { vi: 'Kỳ nghỉ đông tôi đã đi thăm chùa, tổ chức tiệc với bạn bè, v.v.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は{掃|そう}{除|じ}したり、',
          answer: '{洗|せん}{濯|たく}したり',
          after: 'します。',
          distractors: [
            '{洗|せん}{濯|たく}して',
            '{洗|せん}{濯|たく}した',
            '{洗|せん}{濯|たく}しったり'
          ],
          meaning: { vi: 'Chủ nhật tôi dọn dẹp, giặt giũ, v.v.' }
        }
      ],
      title: { vi: 'Liệt kê hoạt động (～たり～たり)' },
      explanation: {
        vi: 'V-たり、V-たり します kể ra hai, ba việc làm ví dụ, ngoài ra còn việc khác, không theo thứ tự nào. Kể vài danh từ làm ví dụ thì dùng や (bài 10), còn kể vài việc làm thì dùng mẫu này. Lấy thể た thêm り cho mọi động từ, kể cả động từ cuối, rồi kết thúc bằng します. Chỉ します ở cuối đổi theo thời gian: chuyện đã qua thì nói たり しました.\nCòn nối bằng thể て (bài 16) là kể các việc theo thứ tự xảy ra. Không dùng たり cho việc ai cũng làm mỗi ngày như thức dậy, đi ngủ.'
      },
      examples: [
        {
          ja: '{休|やす}みの{日|ひ}はテニスをしたり、{散|さん}{歩|ぽ}したりします。',
          meaning: { vi: 'Ngày nghỉ tôi chơi quần vợt, đi dạo, v.v.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}はテニスをして、{映|えい}{画|が}を{見|み}ました。',
          meaning: { vi: 'Chủ nhật tôi đã chơi quần vợt rồi xem phim.' }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みはお{寺|てら}を{見|み}たり、{友|とも}{達|だち}とパーティーをしたりしました。',
          meaning: { vi: 'Kỳ nghỉ đông tôi đã đi thăm chùa, tổ chức tiệc với bạn bè, v.v.' }
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      flashcardSentences: [
        {
          ja: '{弟|おとうと}は{来|らい}{年|ねん}、{医|い}{者|しゃ}になります。',
          meaning: { vi: 'Năm sau em trai tôi sẽ trở thành bác sĩ.' }
        },
        { ja: '{寒|さむ}くなりましたね。', meaning: { vi: 'Trời trở lạnh rồi nhỉ.' } },
        {
          ja: '{部|へ}{屋|や}がきれいになりました。',
          meaning: { vi: 'Căn phòng đã sạch sẽ rồi.' }
        }
      ],
      clozes: [
        {
          before: 'だんだん',
          answer: '{暖|あたた}かく',
          after: 'なります。',
          distractors: ['{暖|あたた}かい', '{暖|あたた}かに', '{暖|あたた}かくて'],
          meaning: { vi: 'Trời sẽ ấm dần lên.' }
        },
        {
          before: 'おかげさまで、もう',
          answer: '{元|げん}{気|き}に',
          after: 'なりました。',
          distractors: ['{元|げん}{気|き}く', '{元|げん}{気|き}な', '{元|げん}{気|き}で'],
          meaning: { vi: 'Nhờ trời, tôi đã khỏe lại rồi.' }
        },
        {
          before: '{医|い}{者|しゃ}',
          answer: 'に',
          after: 'なりたいです。',
          distractors: ['を', 'が', 'く'],
          meaning: { vi: 'Tôi muốn trở thành bác sĩ.' }
        }
      ],
      title: { vi: 'Trở nên (～く/～に なります)' },
      explanation: {
        vi: 'なります nói sự việc đổi sang trạng thái mới, giống "trở nên, trở thành".\n- Tính từ い: đổi い cuối thành く ({寒|さむ}い → {寒|さむ}く). Riêng いい đổi thành よく.\n- Tính từ な: thêm に ({元|げん}{気|き}に).\n- Danh từ: thêm に ({医|い}{者|しゃ}に).\nThay đổi từ từ thì thêm だんだん.'
      },

      examples: [
        { ja: 'だんだん{暖|あたた}かくなります。', meaning: { vi: 'Trời sẽ ấm dần lên.' } },
        {
          ja: 'おかげさまで、{調|ちょう}{子|し}がよくなりました。',
          meaning: { vi: 'Nhờ trời, tôi đã khỏe hơn rồi.' }
        },
        { ja: '{医|い}{者|しゃ}になりたいです。', meaning: { vi: 'Tôi muốn trở thành bác sĩ.' } },
        { ja: '{25|にじゅうご}{歳|さい}になります。', meaning: { vi: 'Tôi sẽ sang tuổi 25.' } }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi thay đổi ra sao thì nói どう なりますか. Hỏi muốn trở thành gì thì nói {何|なに}に なりたいですか.'
        },
        examples: [
          {
            ja: 'リンさんは{何|なに}になりたいですか？',
            meaning: { vi: 'Lin, bạn muốn trở thành gì?' },

            dialogueGroup: 'qa-19-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}になりたいです。',
            meaning: { vi: 'Tôi muốn trở thành giáo viên tiếng Nhật.' },

            dialogueGroup: 'qa-19-4-1',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    }
  ]
};
