import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, 〜は ありませんか, 疑問詞 + ばいいですか, 〜ば〜ほど). */
export const n4Lesson35: Lesson<Bilingual> = {
  id: 'lesson-35',
  number: 35,
  title: {
    vi: 'Càng luyện tập càng giỏi',
    en: 'The more you practice, the better you get'
  },
  focus: {
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi lịch sự "có ... không ạ?" với 〜は ありませんか, hỏi nên làm gì với từ để hỏi + V-ば いいですか, và nói "càng... càng..." với 〜ば 〜ほど.',
    en: 'State conditions with the ば form, pick up a topic with N なら, ask politely whether there is something with 〜は ありませんか, ask what to do with question word + V-ば いいですか, and say "the more..., the more..." with 〜ば 〜ほど.'
  },
  vocab: [
    {
      word: '{咲|さ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nở [花が〜: hoa]',
        en: 'to bloom [花が〜: flowers]'
      }
    },
    {
      word: '{変|か}わります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổi, thay đổi [色が〜: màu]',
        en: 'to change [色が〜: a color]'
      }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh [丸を〜: dấu tròn]',
        en: 'to mark with [丸を〜: a circle]'
      }
    },
    {
      word: '{治|なお}ります／{直|なお}ります',
      reading: 'なおります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khỏi [病気が〜: bệnh] / được sửa xong [故障が〜: chỗ hỏng]',
        en: 'to get better [病気が〜: an illness] / to be fixed [故障が〜: a breakdown]'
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
        vi: 'phía bên kia, phía đối diện',
        en: 'the other side, the opposite side'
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
        vi: 'khu gần nhà, hàng xóm',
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
        vi: 'nước ngoài, hải ngoại (nói chung, không chỉ một nước cụ thể)',
        en: 'overseas, foreign countries (in general, not one particular country)'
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
        vi: 'cơ hội, dịp',
        en: 'opportunity, occasion'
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
      word: '{朱|しゅ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu đỏ tươi (danh từ)',
        en: 'vermilion, bright red (noun)'
      }
    },
    {
      word: '{交|まじ}わります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giao du, chơi với (người nào đó)',
        en: 'to associate with, to mix with (people)'
      }
    },
    {
      word: 'ことわざ',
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
      word: 'これで{終|お}わりましょう。',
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
      summary: {
        vi: 'Anh Thawaphon hỏi anh Suzuki nên đi trượt tuyết ở đâu và đi bằng gì.',
        en: 'Thawaphon asks Mr. Suzuki where to go skiing and how to get there.'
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
          ja: '{鈴|すず}{木|き}さん、{冬|ふゆ}{休|やす}みにスキーに{行|い}きたいんですが、いい{所|ところ}、{知|し}っていますか？',
          meaning: {
            vi: 'Anh Suzuki, tôi muốn đi trượt tuyết trong kỳ nghỉ đông. Anh biết chỗ nào hay không?',
            en: 'Mr. Suzuki, I want to go skiing during winter vacation. Do you know a good place?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{何|なん}{日|にち}くらい{行|い}くつもりですか？',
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
          ja: 'それなら、{草|くさ}{津|つ}か{志|し}{賀|が}{高|こう}{原|げん}がいいですよ。{温|おん}{泉|せん}もありますし。',
          meaning: {
            vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy. Ở đó còn có suối nước nóng nữa.',
            en: 'In that case, Kusatsu or Shiga-Kogen would be good. They have hot springs too.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どうやって{行|い}けばいいですか？',
          meaning: {
            vi: 'Tôi phải đi như thế nào?',
            en: 'How should I get there?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{JR|ジェーアール}の{電|でん}{車|しゃ}か{夜|や}{行|こう}バスで{行|い}けますよ。',
          meaning: {
            vi: 'Anh đi bằng tàu điện JR hoặc xe buýt đêm đều được.',
            en: 'You can go by JR train or by overnight bus.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'どちらが{安|やす}いですか？',
          meaning: {
            vi: 'Đi thế nào rẻ hơn?',
            en: 'Which is cheaper?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'さあ……。{旅|りょ}{行|こう}{社|しゃ}に{行|い}けば、{詳|くわ}しいことがわかりますよ。',
          meaning: {
            vi: 'Ờ... Anh đến công ty du lịch thì sẽ biết cụ thể hơn đấy.',
            en: "Well... I'm not sure. If you go to a travel agency, you can find out the details."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'そうですか。ありがとうございます。',
          meaning: {
            vi: 'Vậy à. Cảm ơn anh nhiều.',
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
          ja: 'ボタンを{押|お}せば、{窓|まど}が{開|あ}きます。',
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
          before: 'ボタンを',
          answer: '{押|お}せば',
          after: '、{窓|まど}が{開|あ}きます。',
          distractors: ['{押|お}すれば', '{押|お}しば', '{押|お}えば'],
          meaning: {
            vi: 'Nếu ấn nút thì cửa sổ sẽ mở.',
            en: 'If you press the button, the window opens.'
          }
        },
        {
          before: '{天|てん}{気|き}が',
          answer: 'よければ',
          after: '、{向|む}こうに{島|しま}が{見|み}えます。',
          distractors: ['いければ', 'いいければ', 'よくば'],
          meaning: {
            vi: 'Nếu trời đẹp thì có thể nhìn thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is good, you can see an island over there.'
          }
        },
        {
          before: '',
          answer: '{急|いそ}がなければ',
          after: '、{間|ま}に{合|あ}いませんよ。',
          distractors: ['{急|いそ}ぎなければ', '{急|いそ}がないば', '{急|いそ}げば'],
          meaning: {
            vi: 'Nếu không nhanh lên thì không kịp đâu.',
            en: "If you don't hurry, you won't make it."
          }
        }
      ],
      title: {
        vi: 'Nói điều kiện và cách chia',
        en: 'Stating a condition, and the forms'
      },
      explanation: {
        vi: 'Dùng để nói điều kiện: phải có A thì mới có B, giống "nếu A thì B". Hay dùng khi chỉ cách làm một việc, hoặc nhắc ai phải làm gì thì mới được việc.\nCâu là A ば、B, A đổi sang thể ば (thể điều kiện). Tính từ な và danh từ thì thêm なら.\n[Xem cách chia thể ば ở đây](/guides/verb-forms#conditional).\nLưu ý: khi B là lời nhờ hay ý định (〜て ください, 〜たいです, ...) thì có lúc không dùng ば được, xem mẫu 〜ば / 〜と / 〜たら phía dưới.',
        en: 'Use this to state a condition: B happens only if A is met, like "if A, then B". It is common when you explain how to do something, or tell someone what they must do for things to work.\nThe sentence is A ば、B, with A in the ば form (the conditional form). な-adjectives and nouns add なら instead.\n[See how to make the ば form here](/guides/verb-forms#conditional).\nNote: when B is a request or an intention (〜て ください, 〜たいです, ...), ば sometimes cannot be used. See the pattern 〜ば / 〜と / 〜たら below.'
      },
      examples: [
        {
          ja: 'いい{天|てん}{気|き}なら、{向|む}こうに{島|しま}が{見|み}えます。',
          meaning: {
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is nice, you can see an island on the other side.'
          }
        },
        {
          ja: 'ボタンを{押|お}せば、{窓|まど}が{開|あ}きます。',
          meaning: {
            vi: 'Nếu bấm nút thì cửa sổ sẽ mở.',
            en: 'If you press the button, the window opens.'
          }
        },
        {
          ja: '{急|いそ}がなければ、{間|ま}に{合|あ}いませんよ。',
          meaning: {
            vi: 'Nếu không nhanh lên thì sẽ không kịp đâu.',
            en: "If you don't hurry, you won't make it."
          }
        }
      ],
      parts: [
        {
          pattern: '〜ば / 〜なら (reply)',
          flashcardSentences: [
            {
              ja: '{無|む}{理|り}なら、{金|きん}{曜|よう}{日|び}までに{出|だ}してください。',
              meaning: {
                vi: 'Nếu không kịp thì muộn nhất là thứ sáu em nộp nhé. (đáp lại lời người kia)',
                en: "If you can't manage that, please hand it in by Friday. (replying to what was said)"
              }
            }
          ],
          title: {
            vi: 'Đáp lời: "nếu vậy thì ..."',
            en: 'Replying: "in that case, ..."'
          },
          explanation: {
            vi: 'Dùng khi đáp lại điều người kia vừa nói hoặc tình huống trước mắt: lấy điều đó làm điều kiện rồi nêu ý kiến hay lời khuyên của mình, giống "nếu vậy thì ...".\nVí dụ: học trò hỏi あしたまでに レポートを {出|だ}さなければ なりませんか. Thầy cô đoán học trò lo không nộp kịp, rồi lấy điều đó làm điều kiện: {無|む}{理|り}なら (nếu không kịp), {金|きん}{曜|よう}{日|び}までに {出|だ}して ください.\nCách ghép giống mẫu V-ば phía trên:\n- Động từ và tính từ い: dùng thể ば, như ボールペンが なければ.\n- Tính từ な và danh từ: dùng なら, như {無|む}{理|り}なら ({無|む}{理|り}: quá sức, là tính từ な).\nLưu ý: khi B là lời nhờ, A thường là một tình trạng (ない, わかりません, {無|む}{理|り}, ...). Khi nào được dùng ば thì xem mẫu 〜ば / 〜と / 〜たら phía dưới.',
            en: 'Use this to reply to what the other person just said, or to the situation in front of you: you take that as the condition and give your opinion or advice, like "in that case, ...".\nExample: a student asks あしたまでに レポートを {出|だ}さなければ なりませんか. The teacher guesses the student is worried about not finishing in time, and takes that as the condition: {無|む}{理|り}なら (if you can\'t manage that), {金|きん}{曜|よう}{日|び}までに {出|だ}して ください.\nIt is formed as in the V-ば pattern above:\n- Verbs and い-adjectives: the ば form, like ボールペンが なければ.\n- な-adjectives and nouns: なら, like {無|む}{理|り}なら ({無|む}{理|り}: too much, impossible, a な-adjective).\nNote: when B is a request, A is usually a state (ない, わかりません, {無|む}{理|り}, ...). For when ば can be used, see the pattern 〜ば / 〜と / 〜たら below.'
          },
          examples: [
            {
              ja: 'ボールペンがないんですが……。',
              meaning: {
                vi: 'Em không có bút bi ạ...',
                en: "I don't have a ballpoint pen..."
              },
              dialogueGroup: 'qa-35-1-2',
              speaker: {
                name: 'トム',
                gender: 'male'
              }
            },
            {
              ja: 'ボールペンがなければ、{鉛|えん}{筆|ぴつ}で{書|か}いてください。',
              meaning: {
                vi: 'Nếu không có bút bi thì em viết bằng bút chì nhé.',
                en: "If you don't have a ballpoint pen, write in pencil."
              },
              dialogueGroup: 'qa-35-1-2',
              speaker: {
                name: '先生',
                gender: 'male'
              }
            }
          ],
          answers: {
            explanation: {
              vi: 'Thầy cô không đáp có hay không, mà lấy điều học trò đang lo làm điều kiện ({無|む}{理|り}なら) rồi khuyên.',
              en: 'The teacher does not answer yes or no, but takes what the student is worried about as the condition ({無|む}{理|り}なら) and gives advice.'
            },
            examples: [
              {
                ja: 'あしたまでにレポートを{出|だ}さなければなりませんか？',
                meaning: {
                  vi: 'Em phải nộp báo cáo muộn nhất là ngày mai ạ?',
                  en: 'Do I have to hand in the report by tomorrow?'
                },
                dialogueGroup: 'qa-35-1-1',
                speaker: {
                  name: 'トム',
                  gender: 'male'
                }
              },
              {
                ja: '{無|む}{理|り}なら、{金|きん}{曜|よう}{日|び}までに{出|だ}してください。',
                meaning: {
                  vi: 'Nếu không kịp thì muộn nhất là thứ sáu em nộp nhé.',
                  en: "If you can't manage that, please hand it in by Friday."
                },
                dialogueGroup: 'qa-35-1-1',
                speaker: {
                  name: '先生',
                  gender: 'male'
                }
              }
            ]
          }
        },
        {
          pattern: '〜ば / 〜と / 〜たら',
          flashcardSentences: [
            {
              ja: '{暇|ひま}なら、{手|て}{伝|つだ}ってください。',
              meaning: {
                vi: 'Nếu rảnh thì giúp tôi nhé. (nêu điều kiện)',
                en: "If you're free, please help me. (stating a condition)"
              }
            }
          ],
          title: {
            vi: 'Chọn 〜ば, 〜と hay 〜たら',
            en: 'Choosing 〜ば, 〜と or 〜たら'
          },
          explanation: {
            vi: 'Tiếng Nhật có ba mẫu cho "nếu A thì B": 〜ば, [〜と](n5-23: V (dictionary form) ＋ と) và [〜たら](n5-25: V-たら). Nhiều câu dùng mẫu nào cũng được.\nKhông dùng ば khi có đủ hai điều: vế sau là lời nhờ, mệnh lệnh, ý định hay mong muốn (〜て ください, 〜たいです, ...), và cả hai vế do cùng một người làm.\nVế sau ở dạng 〜ます là ý định khi đó là việc người nói định làm ({私|わたし}も {行|い}きます). Việc tự xảy ra ({窓|まど}が {開|あ}きます, {雨|あめ}が {降|ふ}ります) hay việc của người khác ({田|た}{中|なか}さんが {来|き}ます) thì chỉ là kể việc.\nKhi có đủ hai điều thì dùng たら:\n- Lời nhờ: {東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください (nếu đến Tokyo thì hãy liên lạc với tôi). Người đến Tokyo và người liên lạc đều là người nghe, nên không nói {東|とう}{京|きょう}へ {来|く}れば.\n- Ý định, mong muốn: {日|に}{本|ほん}へ {行|い}ったら、{富|ふ}{士|じ}{山|さん}に {登|のぼ}りたいです (nếu đi Nhật thì tôi muốn leo núi Phú Sĩ). Người đi Nhật và người muốn leo núi đều là tôi, nên không nói {日|に}{本|ほん}へ {行|い}けば.\nCác trường hợp sau thì dùng ば được:\n- Vế sau chỉ kể một việc sẽ xảy ra, không phải lời nhờ hay ý định: ボタンを {押|お}せば、{窓|まど}が {開|あ}きます (nhấn nút thì cửa sổ mở).\n- Hai vế do hai người khác nhau làm: {彼|かれ}が {行|い}けば、{私|わたし}も {行|い}きます (anh ấy đi thì tôi cũng đi). Anh ấy đi, còn tôi là người có ý định.\n- Vế trước là một tình trạng, không phải việc ai làm: あります, います, わかります, [thể khả năng](n4-27: V-potential), tính từ い (〜ければ), tính từ な và danh từ (〜なら, dạng điều kiện ば của hai loại từ này): あした {都|つ}{合|ごう}が よければ、{来|き}て ください (ngày mai nếu tiện thì anh/chị đến nhé).\n- Vế trước ở thể ない: "không dùng", "không đi" là không làm gì cả, nên cũng tính như một tình trạng: {使|つか}わなければ、{返|かえ}して ください (nếu không dùng thì hãy trả lại).\nBa mẫu khác nhau như sau:\n- 〜と: hễ A thì lần nào cũng B, như máy móc, đường đi, việc tự nhiên. Vế sau không thể là ý định hay lời nhờ.\n- 〜ば: nhấn vào điều kiện, cần có A thì mới có B. Hay dùng khi hỏi hay chỉ cách làm: どうすれば いいですか (tôi nên làm thế nào?). Câu ボタンを {押|お}せば ở trên dùng と cũng được.\n- 〜たら: dùng rộng nhất, vế sau là ý định hay lời nhờ đều được. Hay dùng khi nói chuyện hơn là khi viết.\nKhông chắc thì cứ dùng たら.',
            en: 'Japanese has three patterns for "if A, then B": 〜ば, [〜と](n5-23: V (dictionary form) ＋ と) and [〜たら](n5-25: V-たら). Many sentences can use any of them.\nDo not use ば when both of these are true: the second part is a request, an order, an intention or a wish (〜て ください, 〜たいです, ...), and the same person does both parts.\nA second part in the 〜ます form is an intention when it is something the speaker plans to do ({私|わたし}も {行|い}きます). Something that happens by itself ({窓|まど}が {開|あ}きます, {雨|あめ}が {降|ふ}ります) or something another person does ({田|た}{中|なか}さんが {来|き}ます) is just a statement.\nWhen both are true, use たら:\n- A request: {東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください (if you come to Tokyo, please contact me). The person who comes to Tokyo and the person who makes contact are both the listener, so do not say {東|とう}{京|きょう}へ {来|く}れば.\n- An intention or a wish: {日|に}{本|ほん}へ {行|い}ったら、{富|ふ}{士|じ}{山|さん}に {登|のぼ}りたいです (if I go to Japan, I want to climb Mt. Fuji). The person who goes to Japan and the person who wants to climb are both me, so do not say {日|に}{本|ほん}へ {行|い}けば.\nIn these cases ば is fine:\n- The second part only tells what will happen, not a request or an intention: ボタンを {押|お}せば、{窓|まど}が {開|あ}きます (if you press the button, the window opens).\n- Two different people do the two parts: {彼|かれ}が {行|い}けば、{私|わたし}も {行|い}きます (if he goes, I\'ll go too). He is the one who goes, and I am the one with the intention.\n- The first part is a state, not something someone does: あります, います, わかります, [the potential form](n4-27: V-potential), い-adjectives (〜ければ), な-adjectives and nouns (〜なら, the ば conditional of these two): あした {都|つ}{合|ごう}が よければ、{来|き}て ください (please come tomorrow if it\'s convenient for you).\n- The first part is in the ない form: "not using" or "not going" means doing nothing, so it also counts as a state: {使|つか}わなければ、{返|かえ}して ください (if you\'re not using it, please give it back).\nHow the three differ:\n- 〜と: whenever A happens, B always follows, as with machines, directions or nature. The second part cannot be an intention or a request.\n- 〜ば: stresses the condition: B needs A. Common when asking or explaining how to do something: どうすれば いいですか (what should I do?). The ボタンを {押|お}せば sentence above also works with と.\n- 〜たら: the widest use. The second part can be an intention or a request. It is more common in conversation than in writing.\nIf you are not sure, use たら.'
          },
          examples: [
            {
              ja: '{彼|かれ}が{行|い}けば、{私|わたし}も{行|い}きます。',
              meaning: {
                vi: 'Nếu anh ấy đi thì tôi cũng đi.',
                en: "If he goes, I'll go too."
              }
            },
            {
              ja: 'あした{都|つ}{合|ごう}がよければ、{来|き}てください。',
              meaning: {
                vi: 'Ngày mai nếu tiện thì anh/chị đến nhé.',
                en: "Please come tomorrow if it's convenient for you."
              }
            },
            {
              ja: '{使|つか}わなければ、{返|かえ}してください。',
              meaning: {
                vi: 'Nếu không dùng thì hãy trả lại.',
                en: "If you're not using it, please give it back."
              }
            },
            {
              ja: '{東|とう}{京|きょう}へ{来|き}たら、{連|れん}{絡|らく}してください。',
              meaning: {
                vi: 'Nếu đến Tokyo thì hãy liên lạc với tôi.',
                en: 'If you come to Tokyo, please contact me.'
              }
            }
          ]
        }
      ]
    },
    {
      pattern: 'N なら',
      flashcardSentences: [
        {
          ja: '{温|おん}{泉|せん}なら、{箱|はこ}{根|ね}がいいですよ。',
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
          after: '、{６|ろく}{月|がつ}がいいですよ。',
          distractors: ['たら', 'ければ', 'れば'],
          meaning: {
            vi: 'Nếu đi du lịch Hokkaido thì tháng 6 đẹp đấy.',
            en: "If you're taking a trip to Hokkaido, June is a good time to go."
          }
        },
        {
          before: '「{温|おん}{泉|せん}に{行|い}きたいんですが。」「',
          answer: '{温|おん}{泉|せん}',
          after: 'なら、{草|くさ}{津|つ}がいいですよ。」',
          distractors: ['{温|おん}{泉|せん}だ', '{温|おん}{泉|せん}な', '{温|おん}{泉|せん}が'],
          meaning: {
            vi: 'Tôi muốn đi suối nước nóng. - Suối nước nóng thì Kusatsu hay đấy.',
            en: 'I want to go to a hot spring. - For hot springs, Kusatsu is good.'
          }
        },
        {
          before: '「パソコンを{買|か}いたいんですが。」「パソコンなら、あの{店|みせ}',
          answer: 'が',
          after: '{安|やす}いですよ。」',
          distractors: ['を', 'に', 'へ'],
          meaning: {
            vi: 'Tôi muốn mua máy tính. - Mua máy tính thì cửa hàng kia rẻ đấy.',
            en: "I want to buy a computer. - If it's a computer you want, that store over there is cheap."
          }
        }
      ],
      title: {
        vi: 'Nói về N thì ~',
        en: 'Speaking of N, ~'
      },
      explanation: {
        vi: 'Người kia vừa nhắc tới N, mình tiếp lời bằng N なら rồi đưa ra lời khuyên hay thông tin về N.\nKhác N なら ở mẫu V-ば phía trên:\n- Ở mẫu V-ば: N là điều kiện, "nếu là N thì ..." ({雨|あめ}なら: nếu trời mưa).\n- Ở đây: N là chủ đề, "nói về N thì ..." ({温|おん}{泉|せん}なら: nói về suối nước nóng thì).',
        en: 'The other person has just mentioned N. Pick it up with N なら, then give advice or information about it.\nHow it differs from N なら in the V-ば pattern above:\n- In V-ば: N is a condition, "if it is N, ..." ({雨|あめ}なら: if it rains).\n- Here: N is the topic, "as for N, ..." ({温|おん}{泉|せん}なら: as for hot springs).'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}{旅|りょ}{行|こう}なら、{６|ろく}{月|がつ}がいいですよ。',
          meaning: {
            vi: 'Nếu đi du lịch Hokkaido thì tháng 6 đẹp đấy.',
            en: "If you're taking a trip to Hokkaido, June is a good time to go."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{温|おん}{泉|せん}に{行|い}きたいんですが、どこがいいですか？',
            meaning: {
              vi: 'Tôi muốn đi suối nước nóng, đi đâu thì hay ạ?',
              en: 'I want to go to a hot spring. Where would be good?'
            },

            dialogueGroup: 'qa-35-2-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{温|おん}{泉|せん}なら、{草|くさ}{津|つ}がいいですよ。',
            meaning: {
              vi: 'Suối nước nóng thì Kusatsu hay đấy.',
              en: 'For hot springs, Kusatsu is good.'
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
      pattern: '〜は ありませんか',
      flashcardSentences: [
        {
          ja: 'どこかいい{所|ところ}はありませんか？',
          meaning: {
            vi: 'Có chỗ nào hay không ạ? (hỏi bằng dạng phủ định, lịch sự hơn)',
            en: 'Is there a good place somewhere? (negative question, more polite)'
          }
        },
        {
          ja: '{何|なに}か{質|しつ}{問|もん}はありませんか？',
          meaning: {
            vi: 'Anh/Chị có câu hỏi gì không ạ? (hỏi bằng dạng phủ định, lịch sự hơn)',
            en: 'Do you have any questions? (negative question, more polite)'
          }
        }
      ],
      clozes: [
        {
          before: 'どこかいい{所|ところ}は',
          answer: 'ありませんか',
          after: '？',
          distractors: ['いませんか', 'しませんか', 'ありないですか'],
          meaning: {
            vi: 'Có chỗ nào hay không ạ?',
            en: 'Is there a good place somewhere?'
          }
        },
        {
          before: 'ほかに{意|い}{見|けん}',
          answer: 'は',
          after: 'ありませんか？',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Còn ý kiến nào khác không ạ?',
            en: 'Are there any other opinions?'
          }
        },
        {
          before: '「この{近|きん}{所|じょ}に{安|やす}いスーパーはありませんか？」「いいえ、',
          answer: 'ありません',
          after: '。」',
          distractors: ['ありないです', 'いません', 'ありでした'],
          meaning: {
            vi: 'Gần đây có siêu thị nào rẻ không ạ? - Không, không có.',
            en: "Is there a cheap supermarket around here? - No, there isn't."
          }
        }
      ],
      title: {
        vi: 'Hỏi lịch sự bằng phủ định',
        en: 'Polite negative question'
      },
      explanation: {
        vi: 'N は ありませんか: hỏi có N hay không, cùng nghĩa với N は ありますか.\nHỏi bằng dạng phủ định thì người nghe dễ trả lời là "không có" hơn, nên nghe lịch sự hơn. Dịch ra tiếng Việt vẫn là "có ... không ạ?".\nKhác [V-ませんか](n5-6: V ませんか) là lời rủ ({行|い}きませんか: đi cùng tôi không?).',
        en: 'N は ありませんか asks whether there is N. It means the same as N は ありますか.\nThe negative question makes it easier for the listener to answer "no, there isn\'t", so it sounds more polite. In English it is still just "Is there ...?" or "Do you have ...?".\nDo not mix it up with [V-ませんか](n5-6: V ませんか), which is an invitation ({行|い}きませんか: would you like to go with me?).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Có thì trả lời はい、あります. Không có thì trả lời いいえ、ありません.',
          en: 'If there is, answer はい、あります. If not, answer いいえ、ありません.'
        },
        examples: [
          {
            ja: '{２|に}、{３|さん}{日|にち}、{旅|りょ}{行|こう}をしようと{思|おも}っているんですが、どこかいい{所|ところ}はありませんか？',
            meaning: {
              vi: 'Tôi định đi du lịch hai, ba ngày. Có chỗ nào hay không ạ?',
              en: "I'm thinking of taking a trip for two or three days. Is there a good place somewhere?"
            },
            dialogueGroup: 'qa-35-3-1',
            speaker: {
              name: 'カリナ',
              gender: 'female'
            }
          },
          {
            ja: 'そうですね。{２|に}、{３|さん}{日|にち}なら、{箱|はこ}{根|ね}か{日|にっ}{光|こう}がいいと{思|おも}います。',
            meaning: {
              vi: 'Để tôi nghĩ xem. Hai, ba ngày thì tôi nghĩ Hakone hoặc Nikko là hay.',
              en: 'Let me see. For two or three days, I think Hakone or Nikko would be good.'
            },
            dialogueGroup: 'qa-35-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'この{近|きん}{所|じょ}に{安|やす}いスーパーはありませんか？',
            meaning: {
              vi: 'Gần đây có siêu thị nào rẻ không ạ?',
              en: 'Is there a cheap supermarket around here?'
            },
            dialogueGroup: 'qa-35-3-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'はい、ありますよ。{駅|えき}の{前|まえ}です。',
            meaning: {
              vi: 'Có đấy. Ở trước ga.',
              en: "Yes, there is. It's in front of the station."
            },
            dialogueGroup: 'qa-35-3-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} ＋ V-ば いいですか',
      flashcardSentences: [
        {
          ja: '{何|なん}{時|じ}に{来|く}ればいいですか？',
          meaning: {
            vi: 'Tôi nên đến lúc mấy giờ? (xin chỉ dẫn, hơi trang trọng hơn)',
            en: 'What time should I come? (asking for instructions, a little more formal)'
          }
        },
        {
          ja: '{１０|じゅう}{時|じ}に{来|く}ればいいですよ。',
          meaning: {
            vi: 'Bạn đến lúc 10 giờ là được. (trả lời câu "Tôi nên đến lúc mấy giờ?")',
            en: 'Just come at ten. (answering "What time should I come?")'
          }
        }
      ],

      clozes: [
        {
          before: 'パソコンが{動|うご}かないんですが、どう',
          answer: 'すれば',
          after: 'いいですか？',
          distractors: ['せば', 'しれば', 'するば'],
          meaning: {
            vi: 'Máy tính không chạy, tôi nên làm thế nào?',
            en: "My computer isn't working. What should I do?"
          }
        },
        {
          before: 'この{書|しょ}{類|るい}はだれに{出|だ}せば',
          answer: 'いいですか',
          after: '？',
          distractors: ['なりませんか', 'ありますか', 'くださいか'],
          meaning: {
            vi: 'Giấy tờ này tôi nên nộp cho ai?',
            en: 'Who should I hand this document in to?'
          }
        },
        {
          before: '「どうすればいいですか？」「このボタンを',
          answer: '{押|お}せば',
          after: 'いいですよ。」',
          distractors: ['{押|お}しば', '{押|お}すれば', '{押|お}すば'],
          meaning: {
            vi: 'Tôi nên làm thế nào? - Bạn ấn nút này là được.',
            en: 'What should I do? - Just press this button.'
          }
        }
      ],
      title: {
        vi: 'Xin lời khuyên',
        en: 'Asking for advice'
      },
      explanation: {
        vi: 'Dùng khi không biết phải làm thế nào và xin người nghe lời khuyên hoặc chỉ dẫn, giống "tôi nên ...?".\nCách ghép: từ để hỏi + thể ば + いいですか. Từ để hỏi (trên dòng mẫu ghi là {疑|ぎ}{問|もん}{詞|し}) là どこ, いつ, だれ, {何|なに}, どう, ...\nLưu ý: nghĩa giống [〜たら いいですか](n4-26: Question word ＋ V-たら いいですか).',
        en: 'Use this when you don\'t know what to do and ask the listener for advice or instructions, like "what should I ...?".\nHow to form it: question word + ば form + いいですか. The question word ({疑|ぎ}{問|もん}{詞|し} in the pattern line) is どこ, いつ, だれ, {何|なに}, どう, ...\nNote: it means the same as [〜たら いいですか](n4-26: Question word ＋ V-たら いいですか).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng V-ば いいです, hoặc chỉ dẫn bằng V-て ください.',
          en: 'Answer with V-ば いいです, or give instructions with V-て ください.'
        },
        examples: [
          {
            ja: 'パソコンが{動|うご}かないんですが、どうすればいいですか？',
            meaning: {
              vi: 'Máy tính không chạy, tôi nên làm thế nào?',
              en: "My computer isn't working. What should I do?"
            },

            dialogueGroup: 'qa-35-4-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'このボタンを{押|お}せばいいですよ。',
            meaning: {
              vi: 'Bạn bấm nút này là được.',
              en: 'Just press this button.'
            },

            dialogueGroup: 'qa-35-4-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'この{書|しょ}{類|るい}はだれに{出|だ}せばいいですか？',
            meaning: {
              vi: 'Giấy tờ này tôi nên nộp cho ai?',
              en: 'Who should I hand this document in to?'
            },

            dialogueGroup: 'qa-35-4-2',
            speaker: {
              name: 'タワポン',
              gender: 'male'
            }
          },
          {
            ja: '{受|うけ}{付|つけ}に{出|だ}せばいいです。',
            meaning: {
              vi: 'Anh nộp ở quầy lễ tân là được.',
              en: 'Just hand it in at the reception desk.'
            },

            dialogueGroup: 'qa-35-4-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '〜ば 〜ほど',
      flashcardSentences: [
        {
          ja: '{練|れん}{習|しゅう}すればするほど{上手|じょうず}になります。',
          meaning: {
            vi: 'Càng luyện tập càng giỏi.',
            en: 'The more you practice, the better you get.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}は{勉|べん}{強|きょう}すれば',
          answer: 'する',
          after: 'ほどおもしろくなります。',
          distractors: ['すれ', 'して', 'した'],
          meaning: {
            vi: 'Tiếng Nhật càng học càng thấy thú vị.',
            en: 'The more you study Japanese, the more interesting it gets.'
          }
        },
        {
          before: 'パソコンは{軽|かる}ければ{軽|かる}い',
          answer: 'ほど',
          after: '{便|べん}{利|り}です。',
          distractors: ['より', 'まで', 'しか'],
          meaning: {
            vi: 'Máy tính càng nhẹ càng tiện.',
            en: 'The lighter a computer is, the more convenient it is.'
          }
        },
        {
          before: '{部屋|へや}は',
          answer: '{静|しず}かなら',
          after: '{静|しず}かなほどいいです。',
          distractors: ['{静|しず}かければ', '{静|しず}かに', '{静|しず}かだ'],
          meaning: {
            vi: 'Phòng càng yên tĩnh càng tốt.',
            en: 'The quieter a room is, the better.'
          }
        }
      ],
      title: {
        vi: 'Càng ~ càng ~',
        en: 'The more ~, the more ~'
      },
      explanation: {
        vi: 'Dùng để nói "càng ... càng ...": một thứ càng tăng thì thứ kia càng đổi theo. Câu là A-ば A-ほど B: A là điều tăng lên, nói hai lần, lần đầu ở thể ば, lần sau thêm ほど. B là điều đổi theo, đứng sau ほど.\nVí dụ: パソコンは {軽|かる}ければ {軽|かる}いほど {便|べん}{利|り}です (máy tính càng nhẹ càng tiện).\n- Động từ: lần sau ở thể nguyên dạng: {練|れん}{習|しゅう}すれば {練|れん}{習|しゅう}するほど, hay nói gọn là {練|れん}{習|しゅう}すれば するほど.\n- Tính từ い: lần sau giữ nguyên: {安|やす}ければ {安|やす}いほど.\n- Tính từ な: lần đầu dùng なら, lần sau giữ な: {便|べん}{利|り}なら {便|べん}{利|り}なほど.',
        en: 'Use this to say "the more ..., the more ...": as one thing increases, the other changes with it. The sentence is A-ば A-ほど B: A is what increases, said twice, first in the ば form, then with ほど. B is what changes, and it comes after ほど.\nExample: パソコンは {軽|かる}ければ {軽|かる}いほど {便|べん}{利|り}です (the lighter a computer is, the handier it is).\n- Verb: the second time in the dictionary form: {練|れん}{習|しゅう}すれば {練|れん}{習|しゅう}するほど, or for short {練|れん}{習|しゅう}すれば するほど.\n- い-adjective: unchanged the second time: {安|やす}ければ {安|やす}いほど.\n- な-adjective: なら the first time, keep な the second time: {便|べん}{利|り}なら {便|べん}{利|り}なほど.'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}は{勉|べん}{強|きょう}すればするほどおもしろくなります。',
          meaning: {
            vi: 'Tiếng Nhật càng học càng thấy thú vị.',
            en: 'The more you study Japanese, the more interesting it gets.'
          }
        },
        {
          ja: 'パソコンは{軽|かる}ければ{軽|かる}いほど{便|べん}{利|り}です。',
          meaning: {
            vi: 'Máy tính càng nhẹ càng tiện.',
            en: 'The lighter a computer is, the more convenient it is.'
          }
        },
        {
          ja: '{部屋|へや}は{静|しず}かなら{静|しず}かなほどいいです。',
          meaning: {
            vi: 'Phòng càng yên tĩnh càng tốt.',
            en: 'The quieter a room is, the better.'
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
          ja: '{住|す}めば{都|みやこ}',

          meaning: {
            vi: 'Bất cứ chỗ nào cũng thế, cứ sống lâu và quen thì bạn cảm thấy nơi đó là nơi tốt nhất',
            en: 'Any place comes to feel like the best place once you have lived there long enough to get used to it'
          }
        },
        {
          ja: '{三|さん}{人|にん}{寄|よ}れば{文|もん}{殊|じゅ}の{知|ち}{恵|え}',

          meaning: {
            vi: 'Tập trung trí tuệ của nhiều người bao giờ cũng tốt hơn',
            en: 'Several people thinking together always do better than one'
          }
        },
        {
          ja: 'ちりも{積|つ}もれば{山|やま}となる',

          meaning: {
            vi: 'Những cái tuy nhỏ nhưng tập hợp lại thì sẽ thành cái lớn',
            en: 'Small things add up to something big'
          }
        },
        {
          ja: '{苦|く}あれば{楽|らく}あり',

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
            vi: 'Nikko (địa điểm tham quan, tỉnh Tochigi)',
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
