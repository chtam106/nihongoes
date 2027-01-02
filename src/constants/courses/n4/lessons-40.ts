import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 40 (embedded questions, てみます, 〜さ, 〜でしょうか). */
export const n4Lesson40: Lesson<Bilingual> = {
  id: 'lesson-40',
  number: 40,
  title: {
    vi: 'Tôi thử hỏi nhân viên xem sao',
    en: "I'll try asking the staff"
  },
  focus: {
    vi: 'Lồng câu hỏi với か/かどうか, thử làm với てみます, danh từ hóa tính từ với 〜さ, và hỏi nhẹ nhàng với 〜でしょうか.',
    en: 'Put a question inside a sentence with か/かどうか, try things out with てみます, turn adjectives into nouns with 〜さ, and ask gently with 〜でしょうか.'
  },
  vocab: [
    {
      word: '{数|かぞ}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đếm',
        en: 'to count'
      }
    },
    {
      word: '{測|はか}ります／{量|はか}ります',
      reading: 'はかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đo, cân',
        en: 'to measure, to weigh'
      }
    },
    {
      word: '{確|たし}かめます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kiểm tra cho chắc (tự xem, hỏi hoặc thử lại)',
        en: 'to make sure (by looking, asking or trying)'
      }
    },
    {
      word: '{合|あ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vừa vặn (サイズが〜: vừa cỡ)',
        en: 'to fit (サイズが〜: to be the right size)'
      }
    },
    {
      word: '{出|しゅっ}{発|ぱつ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xuất phát',
        en: 'to depart'
      }
    },
    {
      word: '{到|とう}{着|ちゃく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến nơi, tới nơi (trang trọng hơn 着きます, thường nói về máy bay, tàu)',
        en: 'to arrive (more formal than 着きます; often for planes and trains)'
      }
    },
    {
      word: '{酔|よ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'say rượu',
        en: 'to get drunk'
      }
    },
    {
      word: 'うまくいきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'thuận lợi, suôn sẻ',
        en: 'to go well, to go smoothly'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra, có trong đề thi (問題が〜: câu hỏi ra trong đề)',
        en: 'to come up on a test (問題が〜: a question comes up)'
      }
    },
    {
      word: '{相|そう}{談|だん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bàn bạc, hỏi ý kiến (先生に〜: hỏi ý kiến thầy cô)',
        en: 'to talk over, to ask for advice (先生に〜: to ask a teacher for advice)'
      }
    },
    {
      word: '{天|てん}{気|き}{予|よ}{報|ほう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dự báo thời tiết',
        en: 'weather forecast'
      }
    },
    {
      word: '{忘|ぼう}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiệc cuối năm, tiệc tất niên',
        en: 'year-end party'
      }
    },
    {
      word: '{新|しん}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiệc đầu năm',
        en: "New Year's party"
      }
    },
    {
      word: '{二|に}{次|じ}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tăng hai (đi chơi tiếp sau bữa tiệc)',
        en: 'after-party'
      }
    },
    {
      word: '{発|はっ}{表|ぴょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi thuyết trình, buổi biểu diễn (của lớp học, câu lạc bộ, ...)',
        en: 'presentation event, recital (by a class, a club, ...)'
      }
    },
    {
      word: '{大|たい}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giải đấu, cuộc thi lớn (マラソン大会: giải chạy marathon)',
        en: 'tournament, big competition (マラソン大会: a marathon race)'
      }
    },
    {
      word: 'マラソン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'marathon',
        en: 'marathon'
      }
    },
    {
      word: 'コンテスト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'contest - cuộc thi',
        en: 'contest'
      }
    },
    {
      word: '{表|おもて}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mặt phải, mặt trước',
        en: 'front side, the side meant to be seen'
      }
    },
    {
      word: '{裏|うら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mặt trái, mặt sau',
        en: 'back side, reverse side'
      }
    },
    {
      word: 'まちがい',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sai sót',
        en: 'mistake'
      }
    },
    {
      word: '{傷|きず}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vết thương, vết trầy, vết xước',
        en: 'wound, scratch'
      }
    },
    {
      word: 'ズボン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quần',
        en: 'pants'
      }
    },
    {
      word: 'お{年|とし}{寄|よ}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người già, người cao tuổi',
        en: 'elderly person'
      }
    },
    {
      word: '{長|なが}さ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiều dài',
        en: 'length'
      }
    },
    {
      word: '{重|おも}さ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trọng lượng',
        en: 'weight'
      }
    },
    {
      word: '{高|たか}さ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiều cao, độ cao (núi, tòa nhà, ...)',
        en: 'height (of a mountain, a building, ...)'
      }
    },
    {
      word: '{大|おお}きさ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kích thước, độ lớn',
        en: 'size'
      }
    },
    {
      word: '〜{便|びん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'chuyến ~ (máy bay, ...)',
        en: 'flight ~ (also a ferry or bus trip, ...)'
      }
    },
    {
      word: '〜{本|ほん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm vật dài (bút, ô, chai, ...; đọc ほん, ぽん hoặc ぼん tùy số)',
        en: 'counter for long objects (pens, umbrellas, bottles, ...; read ほん, ぽん or ぼん depending on the number)'
      }
    },
    {
      word: '〜{杯|はい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm cốc, ly đồ uống (đọc はい, ぱい hoặc ばい tùy số)',
        en: 'counter for cups and glasses of a drink (read はい, ぱい or ばい depending on the number)'
      }
    },
    {
      word: '〜センチ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ centimeter (cm)',
        en: '~ centimeters'
      }
    },
    {
      word: '〜ミリ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ millimeter (mm)',
        en: '~ millimeters'
      }
    },
    {
      word: '〜{以|い}{上|じょう}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'từ ~ trở lên',
        en: '~ or more'
      }
    },
    {
      word: '〜{以|い}{下|か}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'từ ~ trở xuống',
        en: '~ or less'
      }
    },
    {
      word: 'テスト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'test - bài kiểm tra (ở lớp)',
        en: 'test, quiz'
      }
    },
    {
      word: '{成|せい}{績|せき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thành tích, kết quả học tập',
        en: 'grades, results'
      }
    },
    {
      word: 'ところで',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'nhân tiện',
        en: 'by the way'
      }
    },
    {
      word: '{様|よう}{子|す}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dáng vẻ, tình hình',
        en: 'appearance, situation'
      }
    },
    {
      word: '{事|じ}{件|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vụ án, vụ việc (trộm cắp, giết người, ...)',
        en: 'incident, case (theft, murder, ...)'
      }
    },
    {
      word: 'オートバイ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'auto bicycle - xe máy, xe mô tô',
        en: 'motorcycle'
      }
    },
    {
      word: '{爆|ばく}{弾|だん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quả bom',
        en: 'bomb'
      }
    },
    {
      word: '{積|つ}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chất lên, xếp lên (車に 荷物を〜: chất hành lý lên xe)',
        en: 'to load, to pile up (車に 荷物を〜: to load luggage into a car)'
      }
    },
    {
      word: '{運|うん}{転|てん}{手|しゅ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tài xế, người lái xe',
        en: 'driver'
      }
    },
    {
      word: '{離|はな}れた',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'cách một quãng, không ở gần (đứng trước danh từ, 〜所: chỗ cách xa)',
        en: 'some distance away (before a noun; 〜所: a place some distance away)'
      }
    },
    {
      word: '{急|きゅう}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đột nhiên',
        en: 'suddenly'
      }
    },
    {
      word: '{動|うご}かします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm chuyển động, cho chạy (車を〜: cho xe chạy)',
        en: 'to move, to run (something) (車を〜: to move a car)'
      }
    },
    {
      word: '{犯|はん}{人|にん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thủ phạm, tội phạm',
        en: 'culprit, criminal'
      }
    },
    {
      word: '{男|おとこ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đàn ông (nói trống không, thường gặp trong tin vụ án; lịch sự thì nói 男の人)',
        en: 'man (blunt, often used in crime news; 男の人 is more polite)'
      }
    },
    {
      word: '{手|て}に{入|い}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có được, kiếm được (thứ mình muốn)',
        en: 'to get, to obtain (something you want)'
      }
    },
    {
      word: '{今|いま}でも',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đến bây giờ vẫn, ngay cả bây giờ',
        en: 'even now, still'
      }
    }
  ],
  phrases: [
    {
      word: 'どうでしょうか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Thế nào ạ? (lịch sự hơn どうですか)',
        en: 'How is it? (more polite than どうですか)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson40-hans',
      title: {
        vi: 'Hans ở trường thế nào?',
        en: 'How is Hans doing at school?'
      },
      summary: {
        vi: 'Chị Klara gặp cô Ito, hỏi chuyện bạn bè và việc học của con trai ở trường.',
        en: "Klara talks with Ms. Ito, her son's teacher, about his friends and studies at school."
      },
      speakers: [
        {
          id: 'klara',
          name: 'クララ',
          gender: 'female'
        },
        {
          id: 'ito',
          name: '伊藤先生',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'klara',
          ja: '{先|せん}{生|せい}、ハンスは{学|がっ}{校|こう}でどうですか？{友|とも}{達|だち}ができるかどうか、{心|しん}{配|ぱい}なんです。',
          meaning: {
            vi: 'Thưa cô, Hans ở trường như thế nào ạ? Tôi lo không biết nó có kết bạn được không.',
            en: "Ms. Ito, how is Hans doing at school? I'm worried about whether he can make friends."
          }
        },
        {
          speakerId: 'ito',
          ja: '{心|しん}{配|ぱい}しないでください。クラスでとても{人|にん}{気|き}がありますよ。',
          meaning: {
            vi: 'Đừng lo. Ở lớp em Hans rất được các bạn quý.',
            en: "Please don't worry. He is very popular in class."
          }
        },
        {
          speakerId: 'klara',
          ja: 'それを{聞|き}いて、{安|あん}{心|しん}しました。{勉|べん}{強|きょう}はどうでしょうか？',
          meaning: {
            vi: 'Nghe cô nói vậy tôi yên tâm rồi. Còn việc học thì sao ạ?',
            en: "I'm relieved to hear that. And how are his studies?"
          }
        },
        {
          speakerId: 'ito',
          ja: '{成|せい}{績|せき}もいいですよ。{毎|まい}{日|にち}テストがありますが、いつも{頑|がん}{張|ば}っています。{特|とく}に{英|えい}{語|ご}が{上手|じょうず}です。',
          meaning: {
            vi: 'Kết quả học tập của em cũng tốt. Ngày nào cũng có bài kiểm tra nhưng em luôn cố gắng. Em đặc biệt giỏi tiếng Anh.',
            en: 'His grades are good too. There is a test every day, but he always works hard. He is especially good at English.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとうございます。ところで、{運|うん}{動|どう}{会|かい}に{夫|おっと}も{来|き}てもいいですか？',
          meaning: {
            vi: 'Cảm ơn cô. Nhân tiện, chồng tôi cũng đến ngày hội thể thao được không ạ?',
            en: 'Thank you very much. By the way, may my husband come to the sports day too?'
          }
        },
        {
          speakerId: 'ito',
          ja: 'もちろんです。ぜひ{来|き}て、ハンス{君|くん}の{様|よう}{子|す}を{見|み}てください。',
          meaning: {
            vi: 'Tất nhiên rồi. Mời anh nhà đến xem em Hans thế nào nhé.',
            en: 'Of course. Please do come and see how Hans is doing.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Question ＋ か / かどうか',
      flashcardSentences: [
        {
          ja: 'パーティーに{行|い}くかどうか、まだわかりません。',
          meaning: {
            vi: 'Tôi vẫn chưa biết có đi dự tiệc hay không.',
            en: "I don't know yet whether I'll go to the party."
          }
        },
        {
          ja: '{会|かい}{議|ぎ}が{何|なん}{時|じ}に{終|お}わるか、わかりません。',
          meaning: {
            vi: 'Tôi không biết mấy giờ cuộc họp kết thúc.',
            en: "I don't know what time the meeting will end."
          }
        }
      ],
      clozes: [
        {
          before: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が{何|なん}{時|じ}に{着|つ}く',
          answer: 'か',
          after: '、{調|しら}べてください。',
          distractors: ['かどうか', 'のを', 'と'],
          meaning: {
            vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.',
            en: 'Please check what time flight JL107 arrives.'
          }
        },
        {
          before: '{台|たい}{風|ふう}が{東|とう}{京|きょう}に{来|く}る',
          answer: 'かどうか',
          after: '、まだわかりません。',
          distractors: ['どうか', 'のを', 'と'],
          meaning: {
            vi: 'Vẫn chưa biết bão có đến Tokyo hay không.',
            en: "We don't know yet whether the typhoon will come to Tokyo."
          }
        },
        {
          before: 'その{話|はなし}は',
          answer: '{本|ほん}{当|とう}',
          after: 'かどうか、わかりません。',
          distractors: ['{本|ほん}{当|とう}だ', '{本|ほん}{当|とう}な', '{本|ほん}{当|とう}に'],
          meaning: {
            vi: 'Tôi không biết chuyện đó có thật hay không.',
            en: "I don't know whether that story is true."
          }
        }
      ],
      title: {
        vi: 'Câu hỏi lồng trong câu',
        en: 'A question inside a sentence'
      },
      explanation: {
        vi: 'Dùng khi đặt một câu hỏi vào trong câu khác, để nói mình không biết, không nhớ điều đó, hoặc nhờ ai kiểm tra. Câu hỏi đổi sang thể thường, rồi mới đến わかりません, {調|しら}べて ください, {覚|おぼ}えて いません, ...\n- Câu hỏi có từ để hỏi: thể thường + か.\nVí dụ: {何|なん}{時|じ}に {着|つ}きますか → {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください.\n- Câu hỏi có hay không: thể thường + かどうか ("có ... hay không"). Nên dùng đủ かどうか, không bỏ どうか.\nVí dụ: {来|き}ますか → {来|く}るかどうか、わかりません.\nCách ghép trước か và かどうか giống nhau:\n- Động từ, tính từ い: thể thường ({来|く}るかどうか, {安|やす}いかどうか).\n- Tính từ な, danh từ: thể thường, bỏ だ ({元|げん}{気|き}かどうか, {本|ほん}{当|とう}かどうか).\nLưu ý:\n- Câu hỏi là từ để hỏi + ですか thì bỏ です, thêm か ngay sau từ để hỏi: {会|あ}ったのは いつですか → {会|あ}ったのは いつか、{覚|おぼ}えて いません.\n- Nhờ kiểm tra có sai sót không thì nói まちがいが ないかどうか (dùng ない, không dùng ある), vì điều mình mong là không có sai sót.',
        en: 'Use this to put a question inside another sentence, to say you don\'t know or don\'t remember something, or to ask someone to check it. The question changes to the plain form, then comes わかりません, {調|しら}べて ください, {覚|おぼ}えて いません, ...\n- A question with a question word: plain form + か.\nExample: {何|なん}{時|じ}に {着|つ}きますか → {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください.\n- A yes/no question: plain form + かどうか ("whether or not"). Use the full かどうか, without dropping どうか.\nExample: {来|き}ますか → {来|く}るかどうか、わかりません.\nThe words before か and かどうか take the same forms:\n- Verbs, い-adjectives: plain form ({来|く}るかどうか, {安|やす}いかどうか).\n- な-adjectives, nouns: plain form without だ ({元|げん}{気|き}かどうか, {本|ほん}{当|とう}かどうか).\nNote:\n- When the question is a question word + ですか, drop です and put か right after the question word: {会|あ}ったのは いつですか → {会|あ}ったのは いつか、{覚|おぼ}えて いません.\n- To ask someone to check for mistakes, say まちがいが ないかどうか (with ない, not ある), because what you hope is that there are none.'
      },
      examples: [
        {
          ja: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が{何|なん}{時|じ}に{着|つ}くか、{調|しら}べてください。',
          meaning: {
            vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.',
            en: 'Please check what time flight JL107 arrives.'
          }
        },
        {
          ja: '{台|たい}{風|ふう}{９|きゅう}{号|ごう}が{東|とう}{京|きょう}に{来|く}るかどうか、まだわかりません。',
          meaning: {
            vi: 'Chưa biết bão số 9 có đến Tokyo hay không.',
            en: "We don't know yet whether Typhoon No. 9 will come to Tokyo."
          }
        },
        {
          ja: 'その{話|はなし}は{本|ほん}{当|とう}かどうか、わかりません。',
          meaning: {
            vi: 'Tôi không biết chuyện đó có thật hay không.',
            en: "I don't know whether that story is true."
          }
        },
        {
          ja: 'まちがいがないかどうか、{調|しら}べてください。',
          meaning: {
            vi: 'Hãy kiểm tra xem có sai sót gì không.',
            en: 'Please check that there are no mistakes.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{二|に}{次|じ}{会|かい}はどこへ{行|い}きましたか？',
            meaning: {
              vi: 'Tăng hai mọi người đi đâu thế?',
              en: 'Where did you all go for the after-party?'
            },
            dialogueGroup: 'qa-40-1-1',
            speaker: {
              name: '女の人',
              gender: 'female'
            }
          },
          {
            ja: '{酔|よ}っていたので、どこへ{行|い}ったか、{全|ぜん}{然|ぜん}{覚|おぼ}えていないんです。',
            meaning: {
              vi: 'Tôi say nên chẳng nhớ đã đi đâu nữa.',
              en: "I was drunk, so I don't remember at all where we went."
            },
            dialogueGroup: 'qa-40-1-1',
            speaker: {
              name: '男の人',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て みます',
      flashcardSentences: [
        {
          ja: 'この{服|ふく}を{着|き}てみてもいいですか？',
          meaning: {
            vi: 'Tôi mặc thử bộ đồ này được không?',
            en: 'May I try on these clothes?'
          }
        }
      ],
      clozes: [
        {
          before: 'もう{一|いち}{度|ど}{考|かんが}えて',
          answer: 'みます',
          after: '。',
          distractors: ['します', 'なります', 'できます'],
          meaning: {
            vi: 'Tôi sẽ thử nghĩ lại một lần nữa.',
            en: "I'll try thinking about it one more time."
          }
        },
        {
          before: '{長|なが}{崎|さき}へ{行|い}ったことがありませんが、{一|いち}{度|ど}',
          answer: '{行|い}って',
          after: 'みたいです。',
          distractors: ['{行|い}き', '{行|い}く', '{行|い}った'],
          meaning: {
            vi: 'Tôi chưa từng đi Nagasaki, tôi muốn đi thử một lần.',
            en: "I've never been to Nagasaki, but I'd like to go there once."
          }
        },
        {
          before: 'この{服|ふく}を{着|き}て',
          answer: 'みても',
          after: 'いいですか？',
          distractors: ['みるも', 'みたも', 'みも'],
          meaning: {
            vi: 'Tôi mặc thử bộ đồ này được không?',
            en: 'May I try on these clothes?'
          }
        }
      ],
      title: {
        vi: 'Thử làm xem sao',
        en: 'Trying something out'
      },
      explanation: {
        vi: 'V-て みます: thử làm V xem thế nào, kết quả ra sao. Đây không phải "cố gắng làm việc khó" mà là "làm thử xem sao".\nV-て みたいです: muốn thử làm V, nghe nhẹ nhàng hơn [V-たいです](n5-13: V-stem + たい).',
        en: 'V-て みます: do V to see what it is like or how it turns out. It does not mean "try hard to do something difficult" but "do it and see".\nV-て みたいです: would like to try doing V. It sounds softer than [V-たいです](n5-13: V-stem + たい).'
      },
      examples: [
        {
          ja: 'もう{一|いち}{度|ど}{考|かんが}えてみます。',
          meaning: {
            vi: 'Tôi sẽ thử nghĩ lại một lần nữa.',
            en: "I'll try thinking about it one more time."
          }
        },
        {
          ja: '{長|なが}{崎|さき}へ{行|い}ったことがありませんが、{一|いち}{度|ど}{行|い}ってみたいです。',
          meaning: {
            vi: 'Tôi chưa đi Nagasaki bao giờ, tôi muốn đi thử một lần.',
            en: "I've never been to Nagasaki, but I'd like to go there once."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Xin thử một món đồ thì hỏi V-て みても いいですか. Đồng ý thì đáp はい、どうぞ. Từ chối thì đáp すみません、ちょっと…….',
          en: 'To ask if you may try something, say V-て みても いいですか. To agree, answer はい、どうぞ. To say no, answer すみません、ちょっと…….'
        },
        examples: [
          {
            ja: 'すみません。このズボンをはいてみてもいいですか？',
            meaning: {
              vi: 'Xin lỗi, tôi mặc thử cái quần này được không?',
              en: 'Excuse me. May I try on these pants?'
            },
            dialogueGroup: 'qa-40-2-1',
            speaker: {
              name: '客',
              gender: 'male'
            }
          },
          {
            ja: 'はい、どうぞ。',
            meaning: {
              vi: 'Vâng, mời anh.',
              en: 'Yes, please go ahead.'
            },
            dialogueGroup: 'qa-40-2-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      flashcardSentences: [
        {
          ja: 'この{箱|はこ}の{重|おも}さを{量|はか}ってください。',
          meaning: {
            vi: 'Hãy cân xem cái hộp này nặng bao nhiêu.',
            en: 'Please weigh this box to see how heavy it is.'
          }
        }
      ],
      clozes: [
        {
          before: '{山|やま}の',
          answer: '{高|たか}さ',
          after: 'はどうやって{測|はか}るか、{知|し}っていますか？',
          distractors: ['{高|たか}い', '{高|たか}く', '{高|たか}いさ'],
          meaning: {
            vi: 'Anh/Chị có biết người ta đo độ cao của núi bằng cách nào không?',
            en: 'Do you know how the height of a mountain is measured?'
          }
        },
        {
          before: '{新|あたら}しい{橋|はし}の',
          answer: '{長|なが}さ',
          after: 'は{３,９１１|さんぜんきゅうひゃくじゅういち}メートルです。',
          distractors: ['{長|なが}い', '{長|なが}く', '{長|なが}いさ'],
          meaning: {
            vi: 'Chiều dài của cây cầu mới là 3.911 mét.',
            en: 'The length of the new bridge is 3,911 meters.'
          }
        },
        {
          before: 'この{町|まち}の',
          answer: 'よさ',
          after: 'がわかりました。',
          distractors: ['いいさ', 'いい', 'よく'],
          meaning: {
            vi: 'Tôi đã hiểu được cái hay của thị trấn này.',
            en: 'I came to understand what is good about this town.'
          }
        }
      ],
      title: {
        vi: 'Danh từ hóa tính từ',
        en: 'Adjectives as nouns'
      },
      explanation: {
        vi: 'Thêm さ vào tính từ để thành danh từ chỉ kích thước, mức độ, giống thêm "độ" trong tiếng Việt. Dùng để đo, hỏi hoặc so sánh.\n- Tính từ い: bỏ い, thêm さ ({高|たか}い → {高|たか}さ, {大|おお}きい → {大|おお}きさ, riêng いい → よさ).\n- Tính từ な: bỏ な, thêm さ ({便|べん}{利|り} → {便|べん}{利|り}さ).',
        en: 'Add さ to an adjective to make a noun of size or degree, like "high" → "height" in English. Use it to measure, ask about or compare things.\n- い-adjective: drop い and add さ ({高|たか}い → {高|たか}さ, {大|おお}きい → {大|おお}きさ, but いい → よさ).\n- な-adjective: drop な and add さ ({便|べん}{利|り} → {便|べん}{利|り}さ).'
      },
      examples: [
        {
          ja: '{新|あたら}しい{橋|はし}の{長|なが}さは{３,９１１|さんぜんきゅうひゃくじゅういち}メートルです。',
          meaning: {
            vi: 'Chiều dài của cây cầu mới là 3.911 mét.',
            en: 'The length of the new bridge is 3,911 meters.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{山|やま}の{高|たか}さはどうやって{測|はか}るか、{知|し}っていますか？',
            meaning: {
              vi: 'Anh có biết người ta đo độ cao của núi bằng cách nào không?',
              en: 'Do you know how the height of a mountain is measured?'
            },
            dialogueGroup: 'qa-40-3-1',
            speaker: {
              name: '女の人',
              gender: 'female'
            }
          },
          {
            ja: 'さあ……。インターネットで{調|しら}べましょう。',
            meaning: {
              vi: 'Ờ... Mình tra trên Internet nhé.',
              en: "Hmm, I'm not sure. Let's look it up on the Internet."
            },
            dialogueGroup: 'qa-40-3-1',
            speaker: {
              name: '男の人',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: '〜でしょうか',
      flashcardSentences: [
        {
          ja: 'ハンスは{学|がっ}{校|こう}でどうでしょうか？',
          meaning: {
            vi: 'Hans ở trường thế nào ạ? (hỏi nhẹ nhàng, lịch sự)',
            en: 'How is Hans doing at school? (gentle, polite)'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんはあした',
          answer: '{暇|ひま}',
          after: 'でしょうか？',
          distractors: ['{暇|ひま}だ', '{暇|ひま}な', '{暇|ひま}に'],
          meaning: {
            vi: 'Không biết ngày mai anh Miller có rảnh không ạ? (hỏi nhẹ nhàng)',
            en: 'Do you think Mr. Miller will be free tomorrow? (gentle question)'
          }
        },
        {
          before: 'この{漢|かん}{字|じ}の{読|よ}み{方|かた}は{何|なん}',
          answer: 'でしょうか',
          after: '？',
          distractors: ['だでしょうか', 'なでしょうか', 'ましょうか'],
          meaning: {
            vi: 'Chữ Hán này đọc là gì ạ? (hỏi nhẹ nhàng)',
            en: 'How do you read this kanji? (gentle question)'
          }
        },
        {
          before: 'バスは{何|なん}{時|じ}に',
          answer: '{来|く}る',
          after: 'でしょうか？',
          distractors: ['{来|く}るだ', '{来|き}て', '{来|き}'],
          meaning: {
            vi: 'Mấy giờ xe buýt đến ạ? (hỏi nhẹ nhàng)',
            en: 'What time will the bus come? (gentle question)'
          }
        }
      ],
      title: {
        vi: 'Hỏi nhẹ nhàng, lịch sự',
        en: 'Asking gently, politely'
      },
      explanation: {
        vi: 'Dùng để hỏi nhẹ nhàng, lịch sự hơn ですか, ますか: đặt [でしょう](n4-32: Plain form ＋ でしょう) vào câu hỏi, thành 〜でしょうか. Cách hỏi này không đòi người nghe trả lời chắc chắn, vì có khi họ cũng không biết chắc.\n- Động từ, tính từ い: thể thường ({来|く}るでしょうか, {安|やす}いでしょうか).\n- Tính từ な, danh từ: thể thường, bỏ だ ({元|げん}{気|き}でしょうか, いつでしょうか).',
        en: 'Use this to ask softly, more politely than with ですか or ますか: put [でしょう](n4-32: Plain form ＋ でしょう) in a question, making 〜でしょうか. This way of asking does not press the listener for a definite answer, since they may not know for sure either.\n- Verbs, い-adjectives: plain form ({来|く}るでしょうか, {安|やす}いでしょうか).\n- な-adjectives, nouns: plain form without だ ({元|げん}{気|き}でしょうか, いつでしょうか).'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'ハンスは{学|がっ}{校|こう}でどうでしょうか？',
            meaning: {
              vi: 'Hans ở trường thế nào ạ?',
              en: 'How is Hans doing at school?'
            },
            dialogueGroup: 'qa-40-4-1',
            speaker: {
              name: 'クララ',
              gender: 'female'
            }
          },
          {
            ja: '{元|げん}{気|き}ですよ。{友|とも}{達|だち}もたくさんいます。',
            meaning: {
              vi: 'Em ấy khỏe và vui lắm. Em ấy cũng có nhiều bạn.',
              en: 'He is doing well. He has a lot of friends too.'
            },
            dialogueGroup: 'qa-40-4-1',
            speaker: {
              name: '伊藤先生',
              gender: 'female'
            }
          }
        ]
      }
    }
  ]
};
