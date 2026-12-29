import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, ～は ありませんか, 疑問詞 + ばいいですか, ～ば～ほど). */
export const n4Lesson35: Lesson<Bilingual> = {
  id: 'lesson-35',
  number: 35,
  title: {
    vi: 'Càng luyện tập càng giỏi',
    en: 'The more you practice, the better you get'
  },
  focus: {
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi lịch sự "có ... không ạ?" với ～は ありませんか, hỏi nên làm gì với từ nghi vấn + V-ば いいですか, và nói "càng... càng..." với ～ば ～ほど.',
    en: 'State conditions with the ば form, pick up a topic with N なら, ask politely whether there is something with ～は ありませんか, ask what to do with question word + V-ば いいですか, and say "the more..., the more..." with ～ば ～ほど.'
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
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh [丸を～: dấu tròn]',
        en: 'to mark with [丸を～: a circle]'
      }
    },
    {
      word: '{治|なお}ります／{直|なお}ります',
      reading: 'なおります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khỏi [病気が～: bệnh] / được sửa xong [故障が～: chỗ hỏng]',
        en: 'to get better [病気が～: an illness] / to be fixed [故障が～: a breakdown]'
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
        },
        {
          ja: '{暇|ひま}なら、{手|て}{伝|つだ}ってください。',
          meaning: {
            vi: 'Nếu rảnh thì giúp tôi nhé. (nêu điều kiện)',
            en: "If you're free, please help me. (stating a condition)"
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
        vi: 'Thể điều kiện (V-ば)',
        en: 'Conditional form (V-ば)'
      },
      explanation: {
        vi: 'A ば、B: nếu A thì B. Cách chia xem các bảng bên dưới. Mẫu này có hai cách dùng:\n- A là điều kiện cần có để B xảy ra.\n- Nghe người kia nói hoặc nhìn tình huống rồi đưa ra ý kiến: nếu đã như vậy thì B.\nThường B không phải là ý định, mong muốn, mệnh lệnh hay lời nhờ (～たいです, ～て ください, ...). Những câu như vậy chỉ dùng ば được khi:\n- A và B khác chủ ngữ, hoặc\n- A chỉ trạng thái: あります, います, わかります, thể khả năng (bài 27), thể ない, tính từ, danh từ, ...\nSo với hai mẫu đã học:\n- ～と (bài 23): hễ A thì lần nào cũng B. B không thể là ý định hay lời nhờ.\n- ～たら (bài 25): dùng rộng nhất, B là ý định hay lời nhờ đều được. Hay dùng khi nói chuyện hơn là khi viết.\nVí dụ, câu "nếu đến Tokyo thì hãy liên lạc với tôi" có người đến và người liên lạc là một:\nSai: {東|とう}{京|きょう}へ {来|く}れば、{連|れん}{絡|らく}して ください。\nĐúng: {東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください。',
        en: 'A ば、B: if A, then B. See the tables below for how to make it. It has two uses:\n- A is the condition that has to be met for B to happen.\n- You give an opinion on what the other person said or on the situation you see: if that is so, then B.\nB is usually not an intention, a wish, an order or a request (～たいです, ～て ください, ...). Such sentences can use ば only when:\n- A and B have different subjects, or\n- A describes a state: あります, います, わかります, the potential form (Lesson 27), the ない form, an adjective, a noun, ...\nCompared with two patterns you already know:\n- ～と (Lesson 23): whenever A happens, B always follows. B cannot be an intention or a request.\n- ～たら (Lesson 25): the widest use. B can be an intention or a request. It is more common in conversation than in writing.\nFor example, in "If you come to Tokyo, please contact me", the same person comes and makes contact:\nWrong: {東|とう}{京|きょう}へ {来|く}れば、{連|れん}{絡|らく}して ください。\nRight: {東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください。'
      },
      formTables: [
        {
          title: {
            vi: 'Nhóm I',
            en: 'Group 1'
          },
          summary: {
            vi: 'Đổi âm trước ます từ hàng い sang hàng え, bỏ ます rồi thêm ば. Phủ định: lấy thể ない, bỏ い, thêm ければ.',
            en: 'Change the sound before ます from the い row to the え row, drop ます and add ば. Negative: take the ない form, drop い and add ければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'あいます',
                en: 'あいます'
              },
              polite: { ja: '{会|あ}えば' },
              plain: { ja: '{会|あ}わなければ' }
            },
            {
              label: {
                vi: 'ききます',
                en: 'ききます'
              },
              polite: { ja: '{聞|き}けば' },
              plain: { ja: '{聞|き}かなければ' }
            },
            {
              label: {
                vi: 'いそぎます',
                en: 'いそぎます'
              },
              polite: { ja: '{急|いそ}げば' },
              plain: { ja: '{急|いそ}がなければ' }
            },
            {
              label: {
                vi: 'だします',
                en: 'だします'
              },
              polite: { ja: '{出|だ}せば' },
              plain: { ja: '{出|だ}さなければ' }
            },
            {
              label: {
                vi: 'まちます',
                en: 'まちます'
              },
              polite: { ja: '{待|ま}てば' },
              plain: { ja: '{待|ま}たなければ' }
            },
            {
              label: {
                vi: 'よびます',
                en: 'よびます'
              },
              polite: { ja: '{呼|よ}べば' },
              plain: { ja: '{呼|よ}ばなければ' }
            },
            {
              label: {
                vi: 'のみます',
                en: 'のみます'
              },
              polite: { ja: '{飲|の}めば' },
              plain: { ja: '{飲|の}まなければ' }
            },
            {
              label: {
                vi: 'ふります',
                en: 'ふります'
              },
              polite: { ja: '{降|ふ}れば' },
              plain: { ja: '{降|ふ}らなければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm II',
            en: 'Group 2'
          },
          summary: {
            vi: 'Bỏ ます, thêm れば. Phủ định giống nhóm I.',
            en: 'Drop ます and add れば. The negative is made as in Group 1.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'たべます',
                en: 'たべます'
              },
              polite: { ja: '{食|た}べれば' },
              plain: { ja: '{食|た}べなければ' }
            },
            {
              label: {
                vi: 'みます',
                en: 'みます'
              },
              polite: { ja: '{見|み}れば' },
              plain: { ja: '{見|み}なければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm III',
            en: 'Group 3'
          },
          summary: {
            vi: 'Học thuộc hai động từ này.',
            en: 'Learn these two verbs by heart.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'します',
                en: 'します'
              },
              polite: { ja: 'すれば' },
              plain: { ja: 'しなければ' }
            },
            {
              label: {
                vi: 'きます',
                en: 'きます'
              },
              polite: { ja: '{来|く}れば' },
              plain: { ja: '{来|こ}なければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Tính từ い',
            en: 'い-adjectives'
          },
          summary: {
            vi: 'Bỏ い, thêm ければ. Phủ định: đổi い thành くなければ. Riêng いい thành よければ, よくなければ.',
            en: 'Drop い and add ければ. Negative: change い to くなければ. Only いい becomes よければ, よくなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'たかい',
                en: 'たかい'
              },
              polite: { ja: '{高|たか}ければ' },
              plain: { ja: '{高|たか}くなければ' }
            },
            {
              label: {
                vi: 'いい',
                en: 'いい'
              },
              polite: { ja: 'よければ' },
              plain: { ja: 'よくなければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Tính từ な',
            en: 'な-adjectives'
          },
          summary: {
            vi: 'Bỏ な, thêm なら. Phủ định: thêm じゃなければ.',
            en: 'Drop な and add なら. Negative: add じゃなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'ひま [な]',
                en: 'ひま [な]'
              },
              polite: { ja: '{暇|ひま}なら' },
              plain: { ja: '{暇|ひま}じゃなければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Danh từ',
            en: 'Nouns'
          },
          summary: {
            vi: 'Thêm なら. Phủ định: thêm じゃなければ.',
            en: 'Add なら. Negative: add じゃなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'あめ',
                en: 'あめ'
              },
              polite: { ja: '{雨|あめ}なら' },
              plain: { ja: '{雨|あめ}じゃなければ' }
            }
          ]
        }
      ],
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
        },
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
        }
      ],
      answers: {
        explanation: {
          vi: 'Cách dùng thứ hai: nghe người kia nói rồi đưa ra ý kiến.',
          en: 'The second use: giving an opinion on what the other person said.'
        },
        examples: [
          {
            ja: 'あしたまでにレポートを{出|だ}さなければなりませんか？',
            meaning: {
              vi: 'Muộn nhất là ngày mai em phải nộp báo cáo ạ?',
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
        vi: 'Nếu là N thì (N なら)',
        en: "If it's N (N なら)"
      },
      explanation: {
        vi: 'Người kia vừa nhắc tới N, mình tiếp lời bằng N なら rồi đưa ra lời khuyên hay thông tin về N.\nKhác N なら ở điểm 1:\n- Điểm 1: N là điều kiện, "nếu là N thì ..." ({雨|あめ}なら: nếu trời mưa).\n- Ở đây: N là chủ đề, "nói về N thì ..." ({温|おん}{泉|せん}なら: nói về suối nước nóng thì).',
        en: 'The other person has just mentioned N. Pick it up with N なら, then give advice or information about it.\nHow it differs from N なら in point 1:\n- Point 1: N is a condition, "if it is N, ..." ({雨|あめ}なら: if it rains).\n- Here: N is the topic, "as for N, ..." ({温|おん}{泉|せん}なら: as for hot springs).'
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
      pattern: '～は ありませんか',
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
        vi: 'Hỏi lịch sự bằng câu phủ định (～は ありませんか)',
        en: 'Asking politely with a negative question (～は ありませんか)'
      },
      explanation: {
        vi: 'N は ありませんか: hỏi có N hay không, cùng nghĩa với N は ありますか.\nHỏi bằng dạng phủ định thì người nghe dễ trả lời là "không có" hơn, nên nghe lịch sự hơn. Dịch ra tiếng Việt vẫn là "có ... không ạ?".\nKhác V-ませんか ở bài 6 là lời rủ ({行|い}きませんか: đi cùng tôi không?).',
        en: 'N は ありませんか asks whether there is N. It means the same as N は ありますか.\nThe negative question makes it easier for the listener to answer "no, there isn\'t", so it sounds more polite.\nDo not mix it up with V-ませんか in Lesson 6, which is an invitation ({行|い}きませんか: would you like to go with me?).'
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
        vi: 'Nên làm thế nào? (từ nghi vấn + V-ば いいですか)',
        en: 'What should I do? (question word + V-ば いいですか)'
      },
      explanation: {
        vi: 'Dùng khi không biết phải làm thế nào và xin người nghe lời khuyên hoặc chỉ dẫn: từ nghi vấn (どこ, いつ, だれ, {何|なに}, どう, ...) + thể ば + いいですか.\nNghĩa giống ～たら いいですか ở bài 26.',
        en: "Use this when you don't know what to do and ask the listener for advice or instructions: question word (どこ, いつ, だれ, {何|なに}, どう, ...) + ば form + いいですか.\nIt means the same as ～たら いいですか in Lesson 26."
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
      pattern: '～ば ～ほど',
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
        vi: 'Càng... càng... (～ば ～ほど)',
        en: 'The more..., the more... (～ば ～ほど)'
      },
      explanation: {
        vi: 'Lặp lại cùng một từ để nói "càng ... càng ...": lần đầu ở thể ば, lần sau thêm ほど.\n- Động từ: lần sau ở thể nguyên dạng ({練|れん}{習|しゅう}すれば {練|れん}{習|しゅう}するほど, hay nói gọn là {練|れん}{習|しゅう}すれば するほど).\n- Tính từ い: lần sau giữ nguyên ({安|やす}ければ {安|やす}いほど).\n- Tính từ な: lần đầu dùng なら, lần sau giữ な ({便|べん}{利|り}なら {便|べん}{利|り}なほど).',
        en: 'Repeat the same word to say "the more ..., the more ...": first in the ば form, then with ほど.\n- Verb: the second time in the dictionary form ({練|れん}{習|しゅう}すれば {練|れん}{習|しゅう}するほど, usually shortened to {練|れん}{習|しゅう}すれば するほど).\n- い-adjective: unchanged the second time ({安|やす}ければ {安|やす}いほど).\n- な-adjective: なら the first time, keep な the second time ({便|べん}{利|り}なら {便|べん}{利|り}なほど).'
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
