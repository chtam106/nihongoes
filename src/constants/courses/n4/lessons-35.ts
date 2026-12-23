import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, 疑問詞 + ばいいですか, ～ば～ほど). */
export const n4Lesson35: Lesson = {
  id: 'lesson-35',
  number: 35,
  title: {
    en: 'The more you practice, the better',
    vi: 'Càng luyện tập càng giỏi'
  },
  focus: {
    en: 'Make conditions with the ば form, pick up a topic with N なら, ask what to do with question word + V-ば いいですか, and say "the more..., the more..." with ～ば ～ほど.',
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi nên làm gì với từ nghi vấn + V-ば いいですか, và nói "càng... càng..." với ～ば ～ほど.'
  },
  vocab: [
    {
      word: '{咲|さ}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to bloom [花が～: flowers]', vi: 'nở [花が～: hoa]' }
    },
    {
      word: '{変|か}わります',
      partOfSpeech: 'verb',
      meaning: { en: 'to change [色が～: color]', vi: 'đổi, thay đổi [色が～: màu]' }
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be troubled, to be at a loss', vi: 'khó khăn, lúng túng' }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to mark, to put on [丸を～: a circle]', vi: 'đánh [dấu tròn], gắn' }
    },
    {
      word: '{治|なお}ります、{直|なお}ります',
      reading: 'なおります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be cured, to be fixed [病気が～ / 故障が～]',
        vi: 'khỏi [bệnh] / được sửa xong [hỏng hóc ~]'
      }
    },
    {
      word: 'クリックします',
      partOfSpeech: 'verb',
      meaning: { en: 'to click (a mouse)', vi: 'click chuột' }
    },
    {
      word: '{入|にゅう}{力|りょく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to enter, to input', vi: 'nhập vào' }
    },
    {
      word: '{正|ただ}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'correct, right', vi: 'đúng' }
    },
    {
      word: '{向|む}こう',
      partOfSpeech: 'noun',
      meaning: { en: 'over there, the other side', vi: 'đằng ấy, phía đối diện' }
    },
    {
      word: '{島|しま}',
      partOfSpeech: 'noun',
      meaning: { en: 'island', vi: 'hòn đảo' }
    },
    {
      word: '{港|みなと}',
      partOfSpeech: 'noun',
      meaning: { en: 'port, harbor', vi: 'bến cảng, hải cảng' }
    },
    {
      word: '{近|きん}{所|じょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'neighborhood', vi: 'hàng xóm, khu phố' }
    },
    {
      word: '{屋|おく}{上|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'rooftop', vi: 'tầng thượng' }
    },
    {
      word: '{海|かい}{外|がい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'overseas, abroad', vi: 'nước ngoài' }
    },
    {
      word: '{山|やま}{登|のぼ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'mountain climbing', vi: 'leo núi' }
    },
    {
      word: '{歴|れき}{史|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'history', vi: 'lịch sử' }
    },
    {
      word: '{機|き}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'chance, opportunity', vi: 'cơ hội' }
    },
    {
      word: '{許|きょ}{可|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'permission', vi: 'sự cho phép' }
    },
    {
      word: '{丸|まる}',
      partOfSpeech: 'noun',
      meaning: { en: 'circle (mark)', vi: 'dấu tròn' }
    },
    {
      word: 'ふりがな',
      partOfSpeech: 'noun',
      meaning: {
        en: 'furigana (kana showing kanji readings)',
        vi: 'furigana (chữ kana biểu thị cách đọc kanji)'
      }
    },
    {
      word: '{設|せつ}{備|び}',
      partOfSpeech: 'noun',
      meaning: { en: 'equipment, facilities', vi: 'thiết bị' }
    },
    {
      word: 'レバー',
      partOfSpeech: 'noun',
      meaning: { en: 'lever', vi: 'lever - cần, cần gạt' }
    },
    {
      word: 'キー',
      partOfSpeech: 'noun',
      meaning: { en: 'key (keyboard)', vi: 'key - phím (bàn phím)' }
    },
    {
      word: 'カーテン',
      partOfSpeech: 'noun',
      meaning: { en: 'curtain', vi: 'curtain - rèm cửa' }
    },
    {
      word: 'ひも',
      partOfSpeech: 'noun',
      meaning: { en: 'string, cord', vi: 'sợi dây' }
    },
    {
      word: '{炊|すい}{飯|はん}{器|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'rice cooker', vi: 'nồi cơm điện' }
    },
    {
      word: '{葉|は}',
      partOfSpeech: 'noun',
      meaning: { en: 'leaf', vi: 'lá cây' }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: { en: 'old days, long ago', vi: 'ngày xưa' }
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: { en: 'more', vi: 'hơn nữa' }
    },
    {
      word: 'それなら',
      partOfSpeech: 'conjunction',
      meaning: { en: 'in that case, then', vi: 'nếu thế thì, nếu vậy thì' }
    },
    {
      word: '{夜|や}{行|こう}バス',
      partOfSpeech: 'noun',
      meaning: { en: 'overnight bus', vi: 'xe buýt đêm' }
    },
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: {
        en: 'well, now (when unsure how to answer)',
        vi: 'ờ, à (dùng khi không nắm rõ việc gì)'
      }
    },
    {
      word: '{旅|りょ}{行|こう}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'travel agency', vi: 'công ty du lịch' }
    },
    {
      word: '{詳|くわ}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'detailed, well-informed', vi: 'cụ thể, chi tiết' }
    },
    {
      word: 'スキー{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'ski resort', vi: 'khu trượt tuyết' }
    },
    {
      word: '{交|まじ}わります',
      partOfSpeech: 'verb',
      meaning: { en: 'to associate with, to mingle with', vi: 'chơi với, quen với' }
    },
    {
      word: '{諺|ことわざ}',
      partOfSpeech: 'noun',
      meaning: { en: 'proverb', vi: 'tục ngữ, thành ngữ' }
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: { en: 'relation, relationship', vi: 'quan hệ' }
    },
    {
      word: '{仲|なか}よくします',
      partOfSpeech: 'verb',
      meaning: { en: 'to get along (well)', vi: 'chơi thân với, hòa thuận' }
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'necessary', vi: 'cần thiết' }
    }
  ],
  phrases: [
    {
      word: 'いい {所|ところ}、{知|し}っていますか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Do you know a good place?', vi: 'Anh/chị biết chỗ nào hay không?' }
    },
    {
      word: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'In that case, Kusatsu or Shiga-Kogen would be good.',
        vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.'
      }
    },
    {
      word: 'これで おわりましょう。',
      partOfSpeech: 'expression',
      meaning: { en: 'Let us stop here.', vi: 'Chúng ta dừng ở đây nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson35-ski',
      title: { en: 'Planning a ski trip', vi: 'Lên kế hoạch đi trượt tuyết' },
      speakers: [
        { id: 'thawaphon', name: 'タワポン', gender: 'male' },
        { id: 'suzuki', name: '鈴木', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'thawaphon',
          ja: '{鈴|すず}{木|き}さん、{冬|ふゆ}{休|やす}みに スキーに {行|い}きたいんですが、いい {所|ところ}、{知|し}っていますか。',
          meaning: {
            en: 'Mr. Suzuki, I want to go skiing during winter break. Do you know a good place?',
            vi: 'Anh Suzuki, tôi muốn đi trượt tuyết trong kỳ nghỉ đông. Anh biết chỗ nào hay không?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{何|なん}{日|にち}くらい {行|い}く つもりですか。',
          meaning: { en: 'About how many days do you plan to go?', vi: 'Anh định đi mấy ngày?' }
        },
        {
          speakerId: 'thawaphon',
          ja: '{3日|みっか}くらいです。',
          meaning: { en: 'About three days.', vi: 'Khoảng 3 ngày.' }
        },
        {
          speakerId: 'suzuki',
          ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。{温|おん}{泉|せん}も ありますし。',
          meaning: {
            en: 'In that case, Kusatsu or Shiga-Kogen would be good. There are hot springs too.',
            vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy. Ở đó còn có suối nước nóng nữa.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どうやって {行|い}けば いいですか。',
          meaning: { en: 'How should I get there?', vi: 'Tôi phải đi như thế nào?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'JRの {電|でん}{車|しゃ}で {行|い}くか、{夜|や}{行|こう}バスで {行|い}くと {安|やす}いですよ。',
          meaning: {
            en: 'You can go by JR train, or an overnight bus is cheaper.',
            vi: 'Anh có thể đi bằng tàu điện JR, hoặc đi bằng xe buýt đêm thì rẻ hơn.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どちらが {安|やす}いですか。',
          meaning: { en: 'Which is cheaper?', vi: 'Đi thế nào rẻ hơn?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'さあ、{旅|りょ}{行|こう}{社|しゃ}に {行|い}けば {詳|くわ}しい ことが わかりますよ。',
          meaning: {
            en: 'Well, if you go to a travel agency you can find out the details.',
            vi: 'Ờ, anh đến công ty du lịch thì sẽ biết cụ thể hơn đấy.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'そうですか。ありがとう ございます。',
          meaning: { en: 'I see. Thank you very much.', vi: 'Thế à. Cảm ơn anh nhiều.' }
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
          meaning: {
            en: "If it's cheap, I'll buy it. (state a condition)",
            vi: 'Nếu rẻ thì tôi sẽ mua. (nêu điều kiện)'
          }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: {
            en: 'If you press the button, the window opens. (stating a condition)',
            vi: 'Bấm nút thì cửa sổ sẽ mở. (nêu điều kiện)'
          }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に{合|あ}いません。',
          meaning: {
            en: "If you don't hurry, you won't make it. (stating a condition)",
            vi: 'Không nhanh lên thì sẽ không kịp. (nêu điều kiện)'
          }
        }
      ],
      clozes: [
        {
          before: 'ボタンを ',
          answer: '{押|お}せば',
          after: '、{窓|まど}が {開|あ}きます。',
          distractors: ['{押|お}すれば', '{押|お}しば', '{押|お}えば'],
          meaning: {
            en: 'If you press the button, the window opens.',
            vi: 'Nếu ấn nút thì cửa sổ sẽ mở.'
          }
        },
        {
          before: '{天|てん}{気|き}が ',
          answer: 'よければ',
          after: '、{向|む}こうに {島|しま}が {見|み}えます。',
          distractors: ['いければ', 'いいければ', 'よくば'],
          meaning: {
            en: 'If the weather is good, you can see an island over there.',
            vi: 'Nếu trời đẹp thì có thể nhìn thấy hòn đảo ở phía bên kia.'
          }
        },
        {
          before: '',
          answer: '{急|いそ}がなければ',
          after: '、{間|ま}に {合|あ}いませんよ。',
          distractors: ['{急|いそ}ぎなければ', '{急|いそ}がないば', '{急|いそ}げば'],
          meaning: {
            en: "If you don't hurry, you won't make it.",
            vi: 'Nếu không nhanh lên thì không kịp đâu.'
          }
        }
      ],
      highlights: ['ば'],
      title: { en: 'Conditional form (V-ば)', vi: 'Thể điều kiện (V-ば)' },
      explanation: {
        en: 'The ば form states a condition for what follows. From the ます form: Group I: change the sound before ます from the い row to the え row and add ば: {行|い}きます→{行|い}けば, {押|お}します→{押|お}せば. Group II: drop ます and add れば: {食|た}べます→{食|た}べれば. Group III: します→すれば, {来|き}ます→{来|く}れば (read くれば). Negative: ない→なければ. い-adjectives: い→ければ (いい→よければ); な-adjectives and nouns use なら.',
        vi: 'Thể ば (thể điều kiện) nêu điều kiện để vế sau xảy ra. Cách đổi từ thể ます: Nhóm I: đổi âm trước ます từ hàng い sang hàng え rồi thêm ば: {行|い}きます→{行|い}けば, {押|お}します→{押|お}せば. Nhóm II: bỏ ます, thêm れば: {食|た}べます→{食|た}べれば. Nhóm III: します→すれば, {来|き}ます→{来|く}れば (đọc là くれば). Phủ định: ない→なければ. Tính từ い: い→ければ (いい→よければ). Tính từ な và danh từ dùng なら.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。',
          meaning: {
            en: 'If the weather is good, you can see an island over there.',
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.'
          }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: {
            en: 'If you press the button, the window opens.',
            vi: 'Nếu bấm nút thì cửa sổ sẽ mở.'
          }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に {合|あ}いませんよ。',
          meaning: {
            en: 'If you do not hurry, you will not make it.',
            vi: 'Nếu không nhanh lên thì sẽ không kịp đâu.'
          }
        }
      ]
    },
    {
      pattern: 'N なら',
      flashcardSentences: [
        {
          ja: '{温|おん}{泉|せん}なら、{箱|はこ}{根|ね}が いいですよ。',
          meaning: {
            en: 'If you want hot springs, Hakone is good.',
            vi: 'Nếu muốn đi suối nước nóng thì Hakone hay lắm đấy.'
          }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}',
          answer: 'なら',
          after: '、6{月|がつ}が いいですよ。',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            en: "If it's a trip to Hokkaido, June is good.",
            vi: 'Nếu là du lịch Hokkaido thì tháng 6 là đẹp nhất đấy.'
          }
        },
        {
          before: '「{温|おん}{泉|せん}に {行|い}きたいんですが。」「{温|おん}{泉|せん}',
          answer: 'なら',
          after: '、{白|はく}{馬|ば}が いいですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            en: 'I want to go to a hot spring. - If it is a hot spring, Hakuba is good.',
            vi: 'Tôi muốn đi suối nước nóng. - Nếu là suối nước nóng thì Hakuba hay đấy.'
          }
        },
        {
          before: '「パソコンを {買|か}いたいんですが。」「パソコン',
          answer: 'なら',
          after: '、あの {店|みせ}が {安|やす}いですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            en: 'I want to buy a computer. - If it is a computer, that shop is cheap.',
            vi: 'Tôi muốn mua máy tính. - Nếu là máy tính thì cửa hàng kia rẻ đấy.'
          }
        }
      ],
      highlights: ['なら'],
      title: { en: 'If it is N (N なら)', vi: 'Nếu là N thì (N なら)' },
      explanation: {
        en: 'Use N なら to pick up a topic the other person just raised and give advice or information about it.',
        vi: 'N なら dùng khi tiếp lời về điều đối phương vừa nhắc đến, rồi đưa ra lời khuyên hay thông tin về điều đó.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}なら、6{月|がつ}が いいですよ。',
          meaning: {
            en: 'For a trip to Hokkaido, June is a good time.',
            vi: 'Nếu đi du lịch Hokkaido thì nên đi vào tháng 6.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{温|おん}{泉|せん}に {行|い}きたいんですが、いい {所|ところ}、{知|し}りませんか。',
            meaning: {
              en: 'I want to go to a hot spring. Do you know a good place?',
              vi: 'Tôi muốn đi suối nước nóng. Anh/chị có biết chỗ nào hay không?'
            },

            dialogueGroup: 'qa-35-2-1'
          },
          {
            ja: '……{温|おん}{泉|せん}なら、{白|はく}{馬|ば}が いいですよ。',
            meaning: {
              en: '...For hot springs, Hakuba is good.',
              vi: '...Suối nước nóng thì Hakuba được đấy.'
            },

            dialogueGroup: 'qa-35-2-1'
          }
        ]
      }
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} + V-ば いいですか',
      flashcardSentences: [
        {
          ja: '{何|なん}{時|じ}に {来|く}れば いいですか。',
          meaning: {
            en: 'What time should I come? (asking for instructions, a little more formal)',
            vi: 'Tôi nên đến lúc mấy giờ? (xin chỉ dẫn, hơi trang trọng hơn)'
          }
        },
        {
          ja: '10{時|じ}に {来|く}れば いいですよ。',
          meaning: {
            en: 'Come at ten and you\'ll be fine. (answer to "What time should I come?")',
            vi: 'Bạn đến lúc 10 giờ là được. (trả lời câu "Tôi nên đến lúc mấy giờ?")'
          }
        }
      ],

      clozes: [
        {
          before: 'パソコンが {動|うご}かないんですが、どう',
          answer: 'すれば',
          after: ' いいですか。',
          distractors: ['せば', 'しれば', 'するば'],
          meaning: {
            en: "My computer won't work. What should I do?",
            vi: 'Máy tính không chạy, tôi nên làm thế nào?'
          }
        },
        {
          before: 'この {書|しょ}{類|るい}は だれに ',
          answer: '{出|だ}せば',
          after: ' いいですか。',
          distractors: ['{出|だ}しば', '{出|だ}すれば', '{出|だ}せても'],
          meaning: {
            en: 'Who should I submit these papers to?',
            vi: 'Giấy tờ này tôi nên nộp cho ai?'
          }
        },
        {
          before: '「どう すれば いいですか。」「この ボタンを ',
          answer: '{押|お}せば',
          after: ' いいですよ。」',
          distractors: ['{押|お}しても', '{押|お}しば', '{押|お}さなければ'],
          meaning: {
            en: 'What should I do? - Just press this button.',
            vi: 'Tôi nên làm thế nào? - Bạn ấn nút này là được.'
          }
        }
      ],
      highlights: ['ば', 'いい', 'です', 'か'],
      title: {
        en: 'What should I do? (question word + V-ば いいですか)',
        vi: 'Nên làm thế nào? (từ nghi vấn + V-ば いいですか)'
      },
      explanation: {
        en: 'Ask what you should do with question word + ば form + いいですか. It means the same as ～たら いいですか from Lesson 26.',
        vi: 'Hỏi nên làm thế nào bằng từ nghi vấn + thể ば + いいですか. Nghĩa giống ～たら いいですか ở bài 26.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with the same V-ば いいです form.',
          vi: 'Trả lời bằng V-ば いいです.'
        },
        examples: [
          {
            ja: 'パソコンが {動|うご}かないんですが、どうすれば いいですか。',
            meaning: {
              en: 'My computer will not work. What should I do?',
              vi: 'Máy tính không chạy, tôi nên làm thế nào?'
            },

            dialogueGroup: 'qa-35-3-1'
          },
          {
            ja: 'この ボタンを {押|お}せば いいですよ。',
            meaning: { en: 'Just press this button.', vi: 'Bạn bấm nút này là được.' },

            dialogueGroup: 'qa-35-3-1'
          },
          {
            ja: 'この {書|しょ}{類|るい}は だれに {出|だ}せば いいですか。',
            meaning: {
              en: 'Who should I submit this document to?',
              vi: 'Giấy tờ này tôi nên nộp cho ai?'
            },

            dialogueGroup: 'qa-35-3-2'
          },
          {
            ja: '{受|うけ}{付|つけ}に {出|だ}せば いいです。',
            meaning: { en: 'Hand it in at reception.', vi: 'Bạn nộp ở quầy lễ tân là được.' },

            dialogueGroup: 'qa-35-3-2'
          }
        ]
      }
    },
    {
      pattern: '～ば ～ほど',
      flashcardSentences: [
        {
          ja: '{練|れん}{習|しゅう}すれば するほど {上|じょう}{手|ず}に なります。',
          meaning: {
            en: 'The more you practice, the better you get.',
            vi: 'Càng luyện tập càng giỏi.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}は {勉|べん}{強|きょう}すれば ',
          answer: 'する',
          after: 'ほど おもしろく なります。',
          distractors: ['すれ', 'して', 'した'],
          meaning: {
            en: 'The more you study Japanese, the more interesting it gets.',
            vi: 'Tiếng Nhật càng học càng thấy thú vị.'
          }
        },
        {
          before: 'パソコンは {軽|かる}ければ {軽|かる}い',
          answer: 'ほど',
          after: ' {便|べん}{利|り}です。',
          distractors: ['だけ', 'まで', 'ばかり'],
          meaning: {
            en: 'The lighter a computer is, the more convenient it is.',
            vi: 'Máy tính càng nhẹ càng tiện.'
          }
        },
        {
          before: '{練|れん}{習|しゅう}すれば するほど ',
          answer: '{上|じょう}{手|ず}に',
          after: ' なります。',
          distractors: ['{上|じょう}{手|ず}な', '{上|じょう}{手|ず}く', '{上|じょう}{手|ず}で'],
          meaning: {
            en: 'The more you practice, the better you get.',
            vi: 'Càng luyện tập thì càng giỏi.'
          }
        }
      ],
      highlights: ['ば', 'ほど'],
      title: { en: 'The more..., the more... (～ば ～ほど)', vi: 'Càng... càng... (～ば ～ほど)' },
      explanation: {
        en: 'Repeat the same word, first in the ば form, then in the dictionary form + ほど, to say "the more..., the more...". An example with an い-adjective: {安|やす}ければ {安|やす}いほど いいです.',
        vi: 'Lặp lại cùng một từ, lần đầu ở thể ば, lần sau ở thể từ điển + ほど, để nói "càng... càng...". Ví dụ với tính từ い: {安|やす}ければ {安|やす}いほど いいです.'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}は {勉|べん}{強|きょう}すれば するほど おもしろく なります。',
          meaning: {
            en: 'The more you study Japanese, the more interesting it gets.',
            vi: 'Tiếng Nhật càng học càng thấy thú vị.'
          }
        },
        {
          ja: 'パソコンは {軽|かる}ければ {軽|かる}いほど {便|べん}{利|り}です。',
          meaning: {
            en: 'The lighter a computer is, the more convenient it is.',
            vi: 'Máy tính càng nhẹ càng tiện.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson35-proverbs',
      title: { en: 'Words that travel with you', vi: 'Những câu đi cùng cuộc sống' },
      titleJa: 'ことわざ',
      lines: [
        {
          ja: '{日|に}{本|ほん}には ことわざが たくさん あります。',
          meaning: { en: 'Japan has many proverbs.', vi: 'Ở Nhật có rất nhiều tục ngữ.' }
        },
        {
          ja: '「{住|す}めば {都|みやこ}」は、どこに {住|す}んでも {慣|な}れれば その {所|じょ}が {一|いち}{番|ばん} よく なる、という {意|い}{味|み}です。',
          meaning: {
            en: '"If you live somewhere, it becomes your capital" means that wherever you live, once you get used to it, that place becomes the best.',
            vi: '"Ở đâu lâu cũng thành kinh đô" nghĩa là bất cứ đâu, cứ sống lâu và quen thì nơi đó trở thành nơi tốt nhất.'
          }
        },
        {
          ja: '{近|きん}{所|じょ}の {人|ひと}と {仲|なか}よく すると、{生|せい}{活|かつ}が {楽|らく}に なります。',
          meaning: {
            en: 'If you get along with neighbors, daily life becomes easier.',
            vi: 'Chơi thân với hàng xóm thì cuộc sống dễ chịu hơn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the proverb in the passage mean?',
            vi: 'Tục ngữ trong bài nghĩa là gì?'
          },
          ja: '「{住|す}めば {都|みやこ}」は どんな {意|い}{味|み}ですか。',

          choices: [
            {
              id: 'a',
              label: {
                en: 'Once you get used to a place, it feels like the best',
                vi: 'Quen nơi nào thì nơi đó trở nên tốt nhất'
              },
              ja: '{慣|な}れれば、その {所|ところ}が {一|いち}{番|ばん} よく なる'
            },
            {
              id: 'b',
              label: {
                en: 'You should always move to a new city',
                vi: 'Nên luôn chuyển thành phố mới'
              },
              ja: 'いつも {新|あたら}しい {町|まち}へ {引|ひ}っ{越|こ}す'
            },
            {
              id: 'c',
              label: { en: 'Capital cities are always better', vi: 'Thủ đô luôn tốt hơn' },
              ja: '{都|みやこ}の ほうが いつも いい'
            },
            {
              id: 'd',
              label: { en: 'Neighbors are not important', vi: 'Hàng xóm không quan trọng' },
              ja: '{近|きん}{所|じょ}の {人|ひと}は {大|たい}{切|せつ}じゃ ない'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'According to the passage, what helps daily life?',
            vi: 'Theo bài, điều gì giúp cuộc sống dễ hơn?'
          },
          ja: '{生|せい}{活|かつ}が {楽|らく}に なるのは どんな ときですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Getting along with neighbors', vi: 'Chơi thân với hàng xóm' },
              ja: '{近|きん}{所|じょ}の {人|ひと}と {仲|なか}よく する'
            },
            {
              id: 'b',
              label: { en: 'Buying new equipment', vi: 'Mua thiết bị mới' },
              ja: '{新|あたら}しい {道|どう}{具|ぐ}を {買|か}う'
            },
            {
              id: 'c',
              label: { en: 'Clicking buttons quickly', vi: 'Bấm nút nhanh' },
              ja: 'ボタンを {速|はや}く {押|お}す'
            },
            {
              id: 'd',
              label: { en: 'Climbing mountains alone', vi: 'Leo núi một mình' },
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
      title: { en: 'Japanese proverbs', vi: 'Tục ngữ Nhật' },
      introTerm: {
        ja: 'ことわざ'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{住|す}めば {都|みやこ}',

          meaning: {
            en: 'Wherever you live long enough, it feels like the best place',
            vi: 'Bất cứ chỗ nào cũng thế, cứ sống lâu và quen thì bạn cảm thấy nơi đó là nơi tốt nhất'
          }
        },
        {
          ja: '{三|さん}{人|にん} {寄|よ}れば {文|もん}{殊|じゅ}の {知|ち}{恵|え}',

          meaning: {
            en: 'Three heads are better than one',
            vi: 'Tập trung trí tuệ của nhiều người bao giờ cũng tốt hơn'
          }
        },
        {
          ja: 'ちりも {積|つ}もれば {山|やま}と なる',

          meaning: {
            en: 'Many small things add up to something big',
            vi: 'Những cái tuy nhỏ nhưng tập hợp lại thì sẽ thành cái lớn'
          }
        },
        {
          ja: '{苦|く}あれば {楽|らく}あり',

          meaning: {
            en: 'Life has both hard times and good times',
            vi: 'Cuộc đời có lúc này lúc khác, có lúc vui lúc buồn'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{箱|はこ}{根|ね}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Hakone (Kanagawa resort area)',
            vi: 'Hakone (khu nghỉ dưỡng, tỉnh Kanagawa)'
          }
        },
        {
          word: '{日|にっ}{光|こう}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Nikkō (Tochigi sightseeing area)',
            vi: 'Nikkō (địa điểm tham quan, tỉnh Tochigi)'
          }
        },
        {
          word: '{草|くさ}{津|つ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Kusatsu (Gunma hot-spring resort)',
            vi: 'Kusatsu (khu nghỉ dưỡng, tỉnh Gunma)'
          }
        },
        {
          word: '{志|し}{賀|が}{高|こう}{原|げん}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Shiga-Kogen (Nagano highland ski area)',
            vi: 'Shiga-Kogen (cao nguyên trong công viên quốc gia, tỉnh Nagano)'
          }
        }
      ]
    }
  ]
};
