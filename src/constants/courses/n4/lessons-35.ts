import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, 疑問詞 + ばいいですか, ～ば～ほど). */
export const n4Lesson35: Lesson = {
  id: 'lesson-35',
  number: 35,
  title: { vi: 'Càng luyện tập càng giỏi' },
  focus: {
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi nên làm gì với từ nghi vấn + V-ば いいですか, và nói "càng... càng..." với ～ば ～ほど.'
  },
  vocab: [
    {
      word: '{咲|さ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nở [花が～: hoa]' }
    },
    {
      word: '{変|か}わります',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổi, thay đổi [色が～: màu]' }
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'khó khăn, lúng túng' }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đánh [dấu tròn], gắn' }
    },
    {
      word: '{治|なお}ります、{直|なお}ります',
      reading: 'なおります',
      partOfSpeech: 'verb',
      meaning: { vi: 'khỏi [bệnh] / được sửa xong [hỏng hóc ~]' }
    },
    {
      word: 'クリックします',
      partOfSpeech: 'verb',
      meaning: { vi: 'click chuột' }
    },
    {
      word: '{入|にゅう}{力|りょく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhập vào' }
    },
    {
      word: '{正|ただ}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đúng' }
    },
    {
      word: '{向|む}こう',
      partOfSpeech: 'noun',
      meaning: { vi: 'đằng ấy, phía đối diện' }
    },
    {
      word: '{島|しま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hòn đảo' }
    },
    {
      word: '{港|みなと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bến cảng, hải cảng' }
    },
    {
      word: '{近|きん}{所|じょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hàng xóm, khu phố' }
    },
    {
      word: '{屋|おく}{上|じょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tầng thượng' }
    },
    {
      word: '{海|かい}{外|がい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước ngoài' }
    },
    {
      word: '{山|やま}{登|のぼ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'leo núi' }
    },
    {
      word: '{歴|れき}{史|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lịch sử' }
    },
    {
      word: '{機|き}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cơ hội' }
    },
    {
      word: '{許|きょ}{可|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sự cho phép' }
    },
    {
      word: '{丸|まる}',
      partOfSpeech: 'noun',
      meaning: { vi: 'dấu tròn' }
    },
    {
      word: 'ふりがな',
      partOfSpeech: 'noun',
      meaning: { vi: 'furigana (chữ kana biểu thị cách đọc kanji)' }
    },
    {
      word: '{設|せつ}{備|び}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thiết bị' }
    },
    {
      word: 'レバー',
      partOfSpeech: 'noun',
      meaning: { vi: 'lever - cần, cần gạt' }
    },
    {
      word: 'キー',
      partOfSpeech: 'noun',
      meaning: { vi: 'key - phím (bàn phím)' }
    },
    {
      word: 'カーテン',
      partOfSpeech: 'noun',
      meaning: { vi: 'curtain - rèm cửa' }
    },
    {
      word: 'ひも',
      partOfSpeech: 'noun',
      meaning: { vi: 'sợi dây' }
    },
    {
      word: '{炊|すい}{飯|はん}{器|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nồi cơm điện' }
    },
    {
      word: '{葉|は}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lá cây' }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày xưa' }
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: { vi: 'hơn nữa' }
    },
    {
      word: 'それなら',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'nếu thế thì, nếu vậy thì' }
    },
    {
      word: '{夜|や}{行|こう}バス',
      partOfSpeech: 'noun',
      meaning: { vi: 'xe buýt đêm' }
    },
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'ờ, à (dùng khi không nắm rõ việc gì)' }
    },
    {
      word: '{旅|りょ}{行|こう}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'công ty du lịch' }
    },
    {
      word: '{詳|くわ}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'cụ thể, chi tiết' }
    },
    {
      word: 'スキー{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'khu trượt tuyết' }
    },
    {
      word: '{交|まじ}わります',
      partOfSpeech: 'verb',
      meaning: { vi: 'chơi với, quen với' }
    },
    {
      word: '{諺|ことわざ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tục ngữ, thành ngữ' }
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'quan hệ' }
    },
    {
      word: '{仲|なか}よくします',
      partOfSpeech: 'verb',
      meaning: { vi: 'chơi thân với, hòa thuận' }
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'cần thiết' }
    }
  ],
  phrases: [
    {
      word: 'いい {所|ところ}、{知|し}っていますか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/chị biết chỗ nào hay không?' }
    },
    {
      word: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.' }
    },
    {
      word: 'これで おわりましょう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúng ta dừng ở đây nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson35-ski',
      title: { vi: 'Lên kế hoạch đi trượt tuyết' },
      speakers: [
        { id: 'thawaphon', name: 'タワポン', gender: 'male' },
        { id: 'suzuki', name: '鈴木', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'thawaphon',
          ja: '{鈴|すず}{木|き}さん、{冬|ふゆ}{休|やす}みに スキーに {行|い}きたいんですが、いい {所|ところ}、{知|し}っていますか。',
          meaning: {
            vi: 'Anh Suzuki, tôi muốn đi trượt tuyết trong kỳ nghỉ đông. Anh biết chỗ nào hay không?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{何|なん}{日|にち}くらい {行|い}く つもりですか。',
          meaning: { vi: 'Anh định đi mấy ngày?' }
        },
        {
          speakerId: 'thawaphon',
          ja: '{3日|みっか}くらいです。',
          meaning: { vi: 'Khoảng 3 ngày.' }
        },
        {
          speakerId: 'suzuki',
          ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。{温|おん}{泉|せん}も ありますし。',
          meaning: {
            vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy. Ở đó còn có suối nước nóng nữa.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どうやって {行|い}けば いいですか。',
          meaning: { vi: 'Tôi phải đi như thế nào?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'JRの {電|でん}{車|しゃ}で {行|い}くか、{夜|や}{行|こう}バスで {行|い}くと {安|やす}いですよ。',
          meaning: { vi: 'Anh có thể đi bằng tàu điện JR, hoặc đi bằng xe buýt đêm thì rẻ hơn.' }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どちらが {安|やす}いですか。',
          meaning: { vi: 'Đi thế nào rẻ hơn?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'さあ、{旅|りょ}{行|こう}{社|しゃ}に {行|い}けば {詳|くわ}しい ことが わかりますよ。',
          meaning: { vi: 'Ờ, anh đến công ty du lịch thì sẽ biết cụ thể hơn đấy.' }
        },
        {
          speakerId: 'thawaphon',
          ja: 'そうですか。ありがとう ございます。',
          meaning: { vi: 'Thế à. Cảm ơn anh nhiều.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ば',
      flashcardSentences: [
        {
          ja: '{安|やす}ければ、{買|か}います。',
          meaning: { vi: 'Nếu rẻ thì tôi sẽ mua. (nêu điều kiện)' }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: { vi: 'Bấm nút thì cửa sổ sẽ mở. (nêu điều kiện)' }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に{合|あ}いません。',
          meaning: { vi: 'Không nhanh lên thì sẽ không kịp. (nêu điều kiện)' }
        }
      ],
      clozes: [
        {
          before: 'ボタンを ',
          answer: '{押|お}せば',
          after: '、{窓|まど}が {開|あ}きます。',
          distractors: ['{押|お}すれば', '{押|お}しば', '{押|お}えば'],
          meaning: { vi: 'Nếu ấn nút thì cửa sổ sẽ mở.' }
        },
        {
          before: '{天|てん}{気|き}が ',
          answer: 'よければ',
          after: '、{向|む}こうに {島|しま}が {見|み}えます。',
          distractors: ['いければ', 'いいければ', 'よくば'],
          meaning: { vi: 'Nếu trời đẹp thì có thể nhìn thấy hòn đảo ở phía bên kia.' }
        },
        {
          before: '',
          answer: '{急|いそ}がなければ',
          after: '、{間|ま}に {合|あ}いませんよ。',
          distractors: ['{急|いそ}ぎなければ', '{急|いそ}がないば', '{急|いそ}げば'],
          meaning: { vi: 'Nếu không nhanh lên thì không kịp đâu.' }
        }
      ],
      highlights: ['ば'],
      title: { vi: 'Thể điều kiện (V-ば)' },
      explanation: {
        vi: 'Thể ば (thể điều kiện) nêu điều kiện để vế sau xảy ra. Cách đổi từ thể ます: Nhóm I: đổi âm trước ます từ hàng い sang hàng え rồi thêm ば: {行|い}きます→{行|い}けば, {押|お}します→{押|お}せば. Nhóm II: bỏ ます, thêm れば: {食|た}べます→{食|た}べれば. Nhóm III: します→すれば, {来|き}ます→{来|く}れば (đọc là くれば). Phủ định: ない→なければ. Tính từ い: い→ければ (いい→よければ). Tính từ な và danh từ dùng なら.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。',
          meaning: { vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.' }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: { vi: 'Nếu bấm nút thì cửa sổ sẽ mở.' }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に {合|あ}いませんよ。',
          meaning: { vi: 'Nếu không nhanh lên thì sẽ không kịp đâu.' }
        }
      ]
    },
    {
      pattern: 'N なら',
      flashcardSentences: [
        {
          ja: '{温|おん}{泉|せん}なら、{箱|はこ}{根|ね}が いいですよ。',
          meaning: { vi: 'Nếu muốn đi suối nước nóng thì Hakone hay lắm đấy.' }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}',
          answer: 'なら',
          after: '、6{月|がつ}が いいですよ。',
          distractors: ['だら', 'でも', 'には'],
          meaning: { vi: 'Nếu là du lịch Hokkaido thì tháng 6 là đẹp nhất đấy.' }
        },
        {
          before: '「{温|おん}{泉|せん}に {行|い}きたいんですが。」「{温|おん}{泉|せん}',
          answer: 'なら',
          after: '、{白|はく}{馬|ば}が いいですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: { vi: 'Tôi muốn đi suối nước nóng. - Nếu là suối nước nóng thì Hakuba hay đấy.' }
        },
        {
          before: '「パソコンを {買|か}いたいんですが。」「パソコン',
          answer: 'なら',
          after: '、あの {店|みせ}が {安|やす}いですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: { vi: 'Tôi muốn mua máy tính. - Nếu là máy tính thì cửa hàng kia rẻ đấy.' }
        }
      ],
      highlights: ['なら'],
      title: { vi: 'Nếu là N thì (N なら)' },
      explanation: {
        vi: 'N なら dùng khi tiếp lời về điều đối phương vừa nhắc đến, rồi đưa ra lời khuyên hay thông tin về điều đó.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}なら、6{月|がつ}が いいですよ。',
          meaning: { vi: 'Nếu đi du lịch Hokkaido thì nên đi vào tháng 6.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{温|おん}{泉|せん}に {行|い}きたいんですが、いい {所|ところ}、{知|し}りませんか。',
            meaning: { vi: 'Tôi muốn đi suối nước nóng. Anh/chị có biết chỗ nào hay không?' },

            dialogueGroup: 'qa-35-2-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '……{温|おん}{泉|せん}なら、{白|はく}{馬|ば}が いいですよ。',
            meaning: { vi: '...Suối nước nóng thì Hakuba được đấy.' },

            dialogueGroup: 'qa-35-2-1',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} + V-ば いいですか',
      flashcardSentences: [
        {
          ja: '{何|なん}{時|じ}に {来|く}れば いいですか。',
          meaning: { vi: 'Tôi nên đến lúc mấy giờ? (xin chỉ dẫn, hơi trang trọng hơn)' }
        },
        {
          ja: '10{時|じ}に {来|く}れば いいですよ。',
          meaning: { vi: 'Bạn đến lúc 10 giờ là được. (trả lời câu "Tôi nên đến lúc mấy giờ?")' }
        }
      ],

      clozes: [
        {
          before: 'パソコンが {動|うご}かないんですが、どう',
          answer: 'すれば',
          after: ' いいですか。',
          distractors: ['せば', 'しれば', 'するば'],
          meaning: { vi: 'Máy tính không chạy, tôi nên làm thế nào?' }
        },
        {
          before: 'この {書|しょ}{類|るい}は だれに ',
          answer: '{出|だ}せば',
          after: ' いいですか。',
          distractors: ['{出|だ}しば', '{出|だ}すれば', '{出|だ}せても'],
          meaning: { vi: 'Giấy tờ này tôi nên nộp cho ai?' }
        },
        {
          before: '「どう すれば いいですか。」「この ボタンを ',
          answer: '{押|お}せば',
          after: ' いいですよ。」',
          distractors: ['{押|お}しても', '{押|お}しば', '{押|お}さなければ'],
          meaning: { vi: 'Tôi nên làm thế nào? - Bạn ấn nút này là được.' }
        }
      ],
      highlights: ['ば', 'いい', 'です', 'か'],
      title: { vi: 'Nên làm thế nào? (từ nghi vấn + V-ば いいですか)' },
      explanation: {
        vi: 'Hỏi nên làm thế nào bằng từ nghi vấn + thể ば + いいですか. Nghĩa giống ～たら いいですか ở bài 26.'
      },
      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng V-ば いいです.' },
        examples: [
          {
            ja: 'パソコンが {動|うご}かないんですが、どうすれば いいですか。',
            meaning: { vi: 'Máy tính không chạy, tôi nên làm thế nào?' },

            dialogueGroup: 'qa-35-3-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'この ボタンを {押|お}せば いいですよ。',
            meaning: { vi: 'Bạn bấm nút này là được.' },

            dialogueGroup: 'qa-35-3-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'この {書|しょ}{類|るい}は だれに {出|だ}せば いいですか。',
            meaning: { vi: 'Giấy tờ này tôi nên nộp cho ai?' },

            dialogueGroup: 'qa-35-3-2',
            speaker: { name: 'タワポン', gender: 'male' }
          },
          {
            ja: '{受|うけ}{付|つけ}に {出|だ}せば いいです。',
            meaning: { vi: 'Bạn nộp ở quầy lễ tân là được.' },

            dialogueGroup: 'qa-35-3-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: '～ば ～ほど',
      flashcardSentences: [
        {
          ja: '{練|れん}{習|しゅう}すれば するほど {上|じょう}{手|ず}に なります。',
          meaning: { vi: 'Càng luyện tập càng giỏi.' }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}は {勉|べん}{強|きょう}すれば ',
          answer: 'する',
          after: 'ほど おもしろく なります。',
          distractors: ['すれ', 'して', 'した'],
          meaning: { vi: 'Tiếng Nhật càng học càng thấy thú vị.' }
        },
        {
          before: 'パソコンは {軽|かる}ければ {軽|かる}い',
          answer: 'ほど',
          after: ' {便|べん}{利|り}です。',
          distractors: ['だけ', 'まで', 'ばかり'],
          meaning: { vi: 'Máy tính càng nhẹ càng tiện.' }
        },
        {
          before: '{練|れん}{習|しゅう}すれば するほど ',
          answer: '{上|じょう}{手|ず}に',
          after: ' なります。',
          distractors: ['{上|じょう}{手|ず}な', '{上|じょう}{手|ず}く', '{上|じょう}{手|ず}で'],
          meaning: { vi: 'Càng luyện tập thì càng giỏi.' }
        }
      ],
      highlights: ['ば', 'ほど'],
      title: { vi: 'Càng... càng... (～ば ～ほど)' },
      explanation: {
        vi: 'Lặp lại cùng một từ, lần đầu ở thể ば, lần sau ở thể từ điển + ほど, để nói "càng... càng...". Ví dụ với tính từ い: {安|やす}ければ {安|やす}いほど いいです.'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}は {勉|べん}{強|きょう}すれば するほど おもしろく なります。',
          meaning: { vi: 'Tiếng Nhật càng học càng thấy thú vị.' }
        },
        {
          ja: 'パソコンは {軽|かる}ければ {軽|かる}いほど {便|べん}{利|り}です。',
          meaning: { vi: 'Máy tính càng nhẹ càng tiện.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson35-proverbs',
      title: { vi: 'Những câu đi cùng cuộc sống' },
      titleJa: 'ことわざ',
      lines: [
        {
          ja: '{日|に}{本|ほん}には ことわざが たくさん あります。',
          meaning: { vi: 'Ở Nhật có rất nhiều tục ngữ.' }
        },
        {
          ja: '「{住|す}めば {都|みやこ}」は、どこに {住|す}んでも {慣|な}れれば その {所|じょ}が {一|いち}{番|ばん} よく なる、という {意|い}{味|み}です。',
          meaning: {
            vi: '"Ở đâu lâu cũng thành kinh đô" nghĩa là bất cứ đâu, cứ sống lâu và quen thì nơi đó trở thành nơi tốt nhất.'
          }
        },
        {
          ja: '{近|きん}{所|じょ}の {人|ひと}と {仲|なか}よく すると、{生|せい}{活|かつ}が {楽|らく}に なります。',
          meaning: { vi: 'Chơi thân với hàng xóm thì cuộc sống dễ chịu hơn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Tục ngữ trong bài nghĩa là gì?' },
          ja: '「{住|す}めば {都|みやこ}」は どんな {意|い}{味|み}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Quen nơi nào thì nơi đó trở nên tốt nhất' },
              ja: '{慣|な}れれば、その {所|ところ}が {一|いち}{番|ばん} よく なる'
            },
            {
              id: 'b',
              label: { vi: 'Nên luôn chuyển thành phố mới' },
              ja: 'いつも {新|あたら}しい {町|まち}へ {引|ひ}っ{越|こ}す'
            },
            {
              id: 'c',
              label: { vi: 'Thủ đô luôn tốt hơn' },
              ja: '{都|みやこ}の ほうが いつも いい'
            },
            {
              id: 'd',
              label: { vi: 'Hàng xóm không quan trọng' },
              ja: '{近|きん}{所|じょ}の {人|ひと}は {大|たい}{切|せつ}じゃ ない'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Theo bài, điều gì giúp cuộc sống dễ hơn?' },
          ja: '{生|せい}{活|かつ}が {楽|らく}に なるのは どんな ときですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Chơi thân với hàng xóm' },
              ja: '{近|きん}{所|じょ}の {人|ひと}と {仲|なか}よく する'
            },
            {
              id: 'b',
              label: { vi: 'Mua thiết bị mới' },
              ja: '{新|あたら}しい {道|どう}{具|ぐ}を {買|か}う'
            },
            {
              id: 'c',
              label: { vi: 'Bấm nút nhanh' },
              ja: 'ボタンを {速|はや}く {押|お}す'
            },
            {
              id: 'd',
              label: { vi: 'Leo núi một mình' },
              ja: '{一|ひと}{人|り}で {山|やま}に {登|のぼ}る'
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
      title: { vi: 'Tục ngữ Nhật' },
      introTerm: {
        ja: 'ことわざ'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{住|す}めば {都|みやこ}',

          meaning: {
            vi: 'Bất cứ chỗ nào cũng thế, cứ sống lâu và quen thì bạn cảm thấy nơi đó là nơi tốt nhất'
          }
        },
        {
          ja: '{三|さん}{人|にん} {寄|よ}れば {文|もん}{殊|じゅ}の {知|ち}{恵|え}',

          meaning: { vi: 'Tập trung trí tuệ của nhiều người bao giờ cũng tốt hơn' }
        },
        {
          ja: 'ちりも {積|つ}もれば {山|やま}と なる',

          meaning: { vi: 'Những cái tuy nhỏ nhưng tập hợp lại thì sẽ thành cái lớn' }
        },
        {
          ja: '{苦|く}あれば {楽|らく}あり',

          meaning: { vi: 'Cuộc đời có lúc này lúc khác, có lúc vui lúc buồn' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{箱|はこ}{根|ね}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Hakone (khu nghỉ dưỡng, tỉnh Kanagawa)' }
        },
        {
          word: '{日|にっ}{光|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Nikkō (địa điểm tham quan, tỉnh Tochigi)' }
        },
        {
          word: '{草|くさ}{津|つ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Kusatsu (khu nghỉ dưỡng, tỉnh Gunma)' }
        },
        {
          word: '{志|し}{賀|が}{高|こう}{原|げん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Shiga-Kogen (cao nguyên trong công viên quốc gia, tỉnh Nagano)' }
        }
      ]
    }
  ]
};
