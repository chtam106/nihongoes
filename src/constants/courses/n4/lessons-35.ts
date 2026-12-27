import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, 疑問詞 + ばいいですか, ～ば～ほど). */
export const n4Lesson35: Lesson<Bilingual> = {
  id: 'lesson-35',
  number: 35,
  title: {
    vi: 'Càng luyện tập càng giỏi',
    en: 'The more you practice, the better you get'
  },
  focus: {
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi nên làm gì với từ nghi vấn + V-ば いいですか, và nói "càng... càng..." với ～ば ～ほど.',
    en: 'State conditions with the ば form, pick up a topic with N なら, ask what to do with question word + V-ば いいですか, and say "the more..., the more..." with ～ば ～ほど.'
  },
  vocab: [
    {
      word: '{咲|さ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nở [花が～: hoa]',
        en: 'to bloom [花が～: flowers]'
      }
    },
    {
      word: '{変|か}わります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổi, thay đổi [色が～: màu]',
        en: 'to change [色が～: a color]'
      }
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'khó khăn, lúng túng',
        en: 'to be in trouble, to be at a loss'
      }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh [dấu tròn], gắn',
        en: 'to mark with [a circle], to attach'
      }
    },
    {
      word: '{治|なお}ります、{直|なお}ります',
      reading: 'なおります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khỏi [bệnh] / được sửa xong [hỏng hóc ~]',
        en: 'to get better [an illness] / to be fixed [a breakdown]'
      }
    },
    {
      word: 'クリックします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'click chuột',
        en: 'to click (a mouse)'
      }
    },
    {
      word: '{入|にゅう}{力|りょく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập vào',
        en: 'to enter, to input'
      }
    },
    {
      word: '{正|ただ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đúng',
        en: 'correct, right'
      }
    },
    {
      word: '{向|む}こう',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đằng ấy, phía đối diện',
        en: 'over there, the other side'
      }
    },
    {
      word: '{島|しま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hòn đảo',
        en: 'island'
      }
    },
    {
      word: '{港|みなと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bến cảng, hải cảng',
        en: 'port, harbor'
      }
    },
    {
      word: '{近|きん}{所|じょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hàng xóm, khu phố',
        en: 'neighborhood'
      }
    },
    {
      word: '{屋|おく}{上|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tầng thượng',
        en: 'rooftop'
      }
    },
    {
      word: '{海|かい}{外|がい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước ngoài',
        en: 'overseas, foreign countries'
      }
    },
    {
      word: '{山|やま}{登|のぼ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'leo núi',
        en: 'mountain climbing'
      }
    },
    {
      word: '{歴|れき}{史|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lịch sử',
        en: 'history'
      }
    },
    {
      word: '{機|き}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơ hội',
        en: 'chance, opportunity'
      }
    },
    {
      word: '{許|きょ}{可|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự cho phép',
        en: 'permission'
      }
    },
    {
      word: '{丸|まる}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dấu tròn',
        en: 'circle (mark)'
      }
    },
    {
      word: 'ふりがな',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'furigana (chữ kana biểu thị cách đọc kanji)',
        en: 'furigana (kana that show how to read kanji)'
      }
    },
    {
      word: '{設|せつ}{備|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thiết bị',
        en: 'equipment, facilities'
      }
    },
    {
      word: 'レバー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lever - cần, cần gạt',
        en: 'lever'
      }
    },
    {
      word: 'キー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'key - phím (bàn phím)',
        en: 'key (on a keyboard)'
      }
    },
    {
      word: 'カーテン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'curtain - rèm cửa',
        en: 'curtain'
      }
    },
    {
      word: 'ひも',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sợi dây',
        en: 'string, cord'
      }
    },
    {
      word: '{炊|すい}{飯|はん}{器|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nồi cơm điện',
        en: 'rice cooker'
      }
    },
    {
      word: '{葉|は}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lá cây',
        en: 'leaf'
      }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày xưa',
        en: 'the old days, long ago'
      }
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hơn nữa',
        en: 'more'
      }
    },
    {
      word: 'それなら',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'nếu thế thì, nếu vậy thì',
        en: 'in that case, if so'
      }
    },
    {
      word: '{夜|や}{行|こう}バス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xe buýt đêm',
        en: 'overnight bus'
      }
    },
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'ờ, à (dùng khi không nắm rõ việc gì)',
        en: 'well, hmm (when you are not sure about something)'
      }
    },
    {
      word: '{旅|りょ}{行|こう}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'công ty du lịch',
        en: 'travel agency'
      }
    },
    {
      word: '{詳|くわ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cụ thể, chi tiết',
        en: 'detailed'
      }
    },
    {
      word: 'スキー{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khu trượt tuyết',
        en: 'ski resort'
      }
    },
    {
      word: '{交|まじ}わります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chơi với, quen với',
        en: 'to associate with, to mix with (people)'
      }
    },
    {
      word: '{諺|ことわざ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tục ngữ, thành ngữ',
        en: 'proverb, saying'
      }
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quan hệ',
        en: 'relationship, connection'
      }
    },
    {
      word: '{仲|なか}よくします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chơi thân với, hòa thuận',
        en: 'to be good friends with, to get along with'
      }
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cần thiết',
        en: 'necessary'
      }
    }
  ],
  phrases: [
    {
      word: 'いい {所|ところ}、{知|し}っていますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/chị biết chỗ nào hay không?',
        en: 'Do you know a good place?'
      }
    },
    {
      word: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.',
        en: 'In that case, Kusatsu or Shiga-Kogen would be good.'
      }
    },
    {
      word: 'これで おわりましょう。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúng ta dừng ở đây nhé.',
        en: "Let's finish here."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson35-ski',
      title: {
        vi: 'Lên kế hoạch đi trượt tuyết',
        en: 'Planning a ski trip'
      },
      speakers: [
        {
          id: 'thawaphon',
          name: 'タワポン',
          gender: 'male'
        },
        {
          id: 'suzuki',
          name: '鈴木',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'thawaphon',
          ja: '{鈴|すず}{木|き}さん、{冬|ふゆ}{休|やす}みに スキーに {行|い}きたいんですが、いい {所|ところ}、{知|し}っていますか。',
          meaning: {
            vi: 'Anh Suzuki, tôi muốn đi trượt tuyết trong kỳ nghỉ đông. Anh biết chỗ nào hay không?',
            en: 'Mr. Suzuki, I want to go skiing during winter vacation. Do you know a good place?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{何|なん}{日|にち}くらい {行|い}く つもりですか。',
          meaning: {
            vi: 'Anh định đi mấy ngày?',
            en: 'About how many days do you plan to go for?'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: '{３日|みっか}くらいです。',
          meaning: {
            vi: 'Khoảng 3 ngày.',
            en: 'About three days.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。{温|おん}{泉|せん}も ありますし。',
          meaning: {
            vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy. Ở đó còn có suối nước nóng nữa.',
            en: 'In that case, Kusatsu or Shiga-Kogen would be good. They have hot springs too.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どうやって {行|い}けば いいですか。',
          meaning: {
            vi: 'Tôi phải đi như thế nào?',
            en: 'How should I get there?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'JRの {電|でん}{車|しゃ}で {行|い}くか、{夜|や}{行|こう}バスで {行|い}くと {安|やす}いですよ。',
          meaning: {
            vi: 'Anh có thể đi bằng tàu điện JR, hoặc đi bằng xe buýt đêm thì rẻ hơn.',
            en: 'You can go by JR train, or you can take an overnight bus, which is cheap.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どちらが {安|やす}いですか。',
          meaning: {
            vi: 'Đi thế nào rẻ hơn?',
            en: 'Which is cheaper?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'さあ、{旅|りょ}{行|こう}{社|しゃ}に {行|い}けば {詳|くわ}しい ことが わかりますよ。',
          meaning: {
            vi: 'Ờ, anh đến công ty du lịch thì sẽ biết cụ thể hơn đấy.',
            en: "Well, I'm not sure. If you go to a travel agency, you can find out the details."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'そうですか。ありがとう ございます。',
          meaning: {
            vi: 'Thế à. Cảm ơn anh nhiều.',
            en: 'I see. Thank you very much.'
          }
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
            vi: 'Nếu rẻ thì tôi sẽ mua. (nêu điều kiện)',
            en: "If it's cheap, I'll buy it. (stating a condition)"
          }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: {
            vi: 'Bấm nút thì cửa sổ sẽ mở. (nêu điều kiện)',
            en: 'If you press the button, the window opens. (stating a condition)'
          }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に{合|あ}いません。',
          meaning: {
            vi: 'Không nhanh lên thì sẽ không kịp. (nêu điều kiện)',
            en: "If you don't hurry, you won't make it. (stating a condition)"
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
            vi: 'Nếu ấn nút thì cửa sổ sẽ mở.',
            en: 'If you press the button, the window opens.'
          }
        },
        {
          before: '{天|てん}{気|き}が ',
          answer: 'よければ',
          after: '、{向|む}こうに {島|しま}が {見|み}えます。',
          distractors: ['いければ', 'いいければ', 'よくば'],
          meaning: {
            vi: 'Nếu trời đẹp thì có thể nhìn thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is good, you can see an island over there.'
          }
        },
        {
          before: '',
          answer: '{急|いそ}がなければ',
          after: '、{間|ま}に {合|あ}いませんよ。',
          distractors: ['{急|いそ}ぎなければ', '{急|いそ}がないば', '{急|いそ}げば'],
          meaning: {
            vi: 'Nếu không nhanh lên thì không kịp đâu.',
            en: "If you don't hurry, you won't make it."
          }
        }
      ],
      title: {
        vi: 'Thể điều kiện (V-ば)',
        en: 'Conditional form (V-ば)'
      },
      explanation: {
        vi: 'Thể ば (thể điều kiện) nêu điều kiện để vế sau xảy ra. Cách đổi từ thể ます: Nhóm I: đổi âm trước ます từ hàng い sang hàng え rồi thêm ば: {行|い}きます→{行|い}けば, {押|お}します→{押|お}せば. Nhóm II: bỏ ます, thêm れば: {食|た}べます→{食|た}べれば. Nhóm III: します→すれば, {来|き}ます→{来|く}れば (đọc là くれば). Phủ định: ない→なければ. Tính từ い: い→ければ (いい→よければ). Tính từ な và danh từ dùng なら.',
        en: 'The ば form (conditional form) states the condition for what follows to happen. To make it from the ます form: Group 1: change the sound before ます from the い row to the え row and add ば: {行|い}きます→{行|い}けば, {押|お}します→{押|お}せば. Group 2: drop ます and add れば: {食|た}べます→{食|た}べれば. Group 3: します→すれば, {来|き}ます→{来|く}れば (read くれば). Negative: ない→なければ. い-adjectives: い→ければ (いい→よければ). な-adjectives and nouns use なら.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。',
          meaning: {
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is good, you can see an island over there.'
          }
        },
        {
          ja: 'ボタンを {押|お}せば、{窓|まど}が {開|あ}きます。',
          meaning: {
            vi: 'Nếu bấm nút thì cửa sổ sẽ mở.',
            en: 'If you press the button, the window opens.'
          }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に {合|あ}いませんよ。',
          meaning: {
            vi: 'Nếu không nhanh lên thì sẽ không kịp đâu.',
            en: "If you don't hurry, you won't make it."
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
            vi: 'Nếu muốn đi suối nước nóng thì Hakone hay lắm đấy.',
            en: 'If you want to go to a hot spring, Hakone is good.'
          }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}',
          answer: 'なら',
          after: '、６{月|がつ}が いいですよ。',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            vi: 'Nếu là du lịch Hokkaido thì tháng 6 là đẹp nhất đấy.',
            en: "If it's a trip to Hokkaido, June is a good time."
          }
        },
        {
          before: '「{温|おん}{泉|せん}に {行|い}きたいんですが。」「{温|おん}{泉|せん}',
          answer: 'なら',
          after: '、{白|はく}{馬|ば}が いいですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            vi: 'Tôi muốn đi suối nước nóng. - Nếu là suối nước nóng thì Hakuba hay đấy.',
            en: "I want to go to a hot spring. - If it's a hot spring you want, Hakuba is good."
          }
        },
        {
          before: '「パソコンを {買|か}いたいんですが。」「パソコン',
          answer: 'なら',
          after: '、あの {店|みせ}が {安|やす}いですよ。」',
          distractors: ['だら', 'でも', 'には'],
          meaning: {
            vi: 'Tôi muốn mua máy tính. - Nếu là máy tính thì cửa hàng kia rẻ đấy.',
            en: "I want to buy a computer. - If it's a computer you want, that store over there is cheap."
          }
        }
      ],
      title: {
        vi: 'Nếu là N thì (N なら)',
        en: "If it's N (N なら)"
      },
      explanation: {
        vi: 'N なら dùng khi tiếp lời về điều đối phương vừa nhắc đến, rồi đưa ra lời khuyên hay thông tin về điều đó.',
        en: 'Use N なら to pick up something the other person has just mentioned, then give advice or information about it.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}なら、６{月|がつ}が いいですよ。',
          meaning: {
            vi: 'Nếu đi du lịch Hokkaido thì nên đi vào tháng 6.',
            en: "If you're taking a trip to Hokkaido, June is a good time to go."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{温|おん}{泉|せん}に {行|い}きたいんですが、いい {所|ところ}、{知|し}りませんか。',
            meaning: {
              vi: 'Tôi muốn đi suối nước nóng. Anh/chị có biết chỗ nào hay không?',
              en: 'I want to go to a hot spring. Do you know a good place?'
            },

            dialogueGroup: 'qa-35-2-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '……{温|おん}{泉|せん}なら、{白|はく}{馬|ば}が いいですよ。',
            meaning: {
              vi: '...Suối nước nóng thì Hakuba được đấy.',
              en: '...For hot springs, Hakuba is good.'
            },

            dialogueGroup: 'qa-35-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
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
            vi: 'Tôi nên đến lúc mấy giờ? (xin chỉ dẫn, hơi trang trọng hơn)',
            en: 'What time should I come? (asking for instructions, a little more formal)'
          }
        },
        {
          ja: '{１０|じゅう}{時|じ}に {来|く}れば いいですよ。',
          meaning: {
            vi: 'Bạn đến lúc 10 giờ là được. (trả lời câu "Tôi nên đến lúc mấy giờ?")',
            en: 'Just come at ten. (answering "What time should I come?")'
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
            vi: 'Máy tính không chạy, tôi nên làm thế nào?',
            en: "My computer isn't working. What should I do?"
          }
        },
        {
          before: 'この {書|しょ}{類|るい}は だれに ',
          answer: '{出|だ}せば',
          after: ' いいですか。',
          distractors: ['{出|だ}しば', '{出|だ}すれば', '{出|だ}せても'],
          meaning: {
            vi: 'Giấy tờ này tôi nên nộp cho ai?',
            en: 'Who should I hand this document in to?'
          }
        },
        {
          before: '「どう すれば いいですか。」「この ボタンを ',
          answer: '{押|お}せば',
          after: ' いいですよ。」',
          distractors: ['{押|お}しても', '{押|お}しば', '{押|お}さなければ'],
          meaning: {
            vi: 'Tôi nên làm thế nào? - Bạn ấn nút này là được.',
            en: 'What should I do? - Just press this button.'
          }
        }
      ],
      title: {
        vi: 'Nên làm thế nào? (từ nghi vấn + V-ば いいですか)',
        en: 'What should I do? (question word + V-ば いいですか)'
      },
      explanation: {
        vi: 'Hỏi nên làm thế nào bằng từ nghi vấn + thể ば + いいですか. Nghĩa giống ～たら いいですか ở bài 26.',
        en: 'To ask what you should do, use question word + ば form + いいですか. It means the same as ～たら いいですか in Lesson 26.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng V-ば いいです.',
          en: 'Answer with V-ば いいです.'
        },
        examples: [
          {
            ja: 'パソコンが {動|うご}かないんですが、どうすれば いいですか。',
            meaning: {
              vi: 'Máy tính không chạy, tôi nên làm thế nào?',
              en: "My computer isn't working. What should I do?"
            },

            dialogueGroup: 'qa-35-3-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'この ボタンを {押|お}せば いいですよ。',
            meaning: {
              vi: 'Bạn bấm nút này là được.',
              en: 'Just press this button.'
            },

            dialogueGroup: 'qa-35-3-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'この {書|しょ}{類|るい}は だれに {出|だ}せば いいですか。',
            meaning: {
              vi: 'Giấy tờ này tôi nên nộp cho ai?',
              en: 'Who should I hand this document in to?'
            },

            dialogueGroup: 'qa-35-3-2',
            speaker: {
              name: 'タワポン',
              gender: 'male'
            }
          },
          {
            ja: '{受|うけ}{付|つけ}に {出|だ}せば いいです。',
            meaning: {
              vi: 'Bạn nộp ở quầy lễ tân là được.',
              en: 'Just hand it in at the reception desk.'
            },

            dialogueGroup: 'qa-35-3-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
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
            vi: 'Càng luyện tập càng giỏi.',
            en: 'The more you practice, the better you get.'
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
            vi: 'Tiếng Nhật càng học càng thấy thú vị.',
            en: 'The more you study Japanese, the more interesting it gets.'
          }
        },
        {
          before: 'パソコンは {軽|かる}ければ {軽|かる}い',
          answer: 'ほど',
          after: ' {便|べん}{利|り}です。',
          distractors: ['だけ', 'まで', 'ばかり'],
          meaning: {
            vi: 'Máy tính càng nhẹ càng tiện.',
            en: 'The lighter a computer is, the more convenient it is.'
          }
        },
        {
          before: '{練|れん}{習|しゅう}すれば するほど ',
          answer: '{上|じょう}{手|ず}に',
          after: ' なります。',
          distractors: ['{上|じょう}{手|ず}な', '{上|じょう}{手|ず}く', '{上|じょう}{手|ず}で'],
          meaning: {
            vi: 'Càng luyện tập thì càng giỏi.',
            en: 'The more you practice, the better you get.'
          }
        }
      ],
      title: {
        vi: 'Càng... càng... (～ば ～ほど)',
        en: 'The more..., the more... (～ば ～ほど)'
      },
      explanation: {
        vi: 'Lặp lại cùng một từ, lần đầu ở thể ば, lần sau ở thể từ điển + ほど, để nói "càng... càng...". Ví dụ với tính từ い: {安|やす}ければ {安|やす}いほど いいです.',
        en: 'Repeat the same word, first in the ば form, then in the dictionary form + ほど, to say "the more..., the more...". Example with an い-adjective: {安|やす}ければ {安|やす}いほど いいです (the cheaper, the better).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}は {勉|べん}{強|きょう}すれば するほど おもしろく なります。',
          meaning: {
            vi: 'Tiếng Nhật càng học càng thấy thú vị.',
            en: 'The more you study Japanese, the more interesting it gets.'
          }
        },
        {
          ja: 'パソコンは {軽|かる}ければ {軽|かる}いほど {便|べん}{利|り}です。',
          meaning: {
            vi: 'Máy tính càng nhẹ càng tiện.',
            en: 'The lighter a computer is, the more convenient it is.'
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: {
        vi: 'Tục ngữ Nhật',
        en: 'Japanese proverbs'
      },
      introTerm: {
        ja: 'ことわざ'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{住|す}めば {都|みやこ}',

          meaning: {
            vi: 'Bất cứ chỗ nào cũng thế, cứ sống lâu và quen thì bạn cảm thấy nơi đó là nơi tốt nhất',
            en: 'Any place comes to feel like the best place once you have lived there long enough to get used to it'
          }
        },
        {
          ja: '{三|さん}{人|にん} {寄|よ}れば {文|もん}{殊|じゅ}の {知|ち}{恵|え}',

          meaning: {
            vi: 'Tập trung trí tuệ của nhiều người bao giờ cũng tốt hơn',
            en: 'Several people thinking together always do better than one'
          }
        },
        {
          ja: 'ちりも {積|つ}もれば {山|やま}と なる',

          meaning: {
            vi: 'Những cái tuy nhỏ nhưng tập hợp lại thì sẽ thành cái lớn',
            en: 'Small things add up to something big'
          }
        },
        {
          ja: '{苦|く}あれば {楽|らく}あり',

          meaning: {
            vi: 'Cuộc đời có lúc này lúc khác, có lúc vui lúc buồn',
            en: 'Life has its ups and downs, with both hard times and happy times'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Tên riêng',
        en: 'Proper nouns'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{箱|はこ}{根|ね}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Hakone (khu nghỉ dưỡng, tỉnh Kanagawa)',
            en: 'Hakone (resort area in Kanagawa Prefecture)'
          }
        },
        {
          word: '{日|にっ}{光|こう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Nikkō (địa điểm tham quan, tỉnh Tochigi)',
            en: 'Nikko (sightseeing spot in Tochigi Prefecture)'
          }
        },
        {
          word: '{草|くさ}{津|つ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Kusatsu (khu nghỉ dưỡng, tỉnh Gunma)',
            en: 'Kusatsu (resort area in Gunma Prefecture)'
          }
        },
        {
          word: '{志|し}{賀|が}{高|こう}{原|げん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Shiga-Kogen (cao nguyên trong công viên quốc gia, tỉnh Nagano)',
            en: 'Shiga-Kogen (highland in a national park, Nagano Prefecture)'
          }
        }
      ]
    }
  ]
};
