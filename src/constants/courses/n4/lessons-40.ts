import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 40 (embedded questions, てみます, ～さ, ～かな). */
export const n4Lesson40: Lesson<Bilingual> = {
  id: 'lesson-40',
  number: 40,
  title: {
    vi: 'Tôi thử hỏi nhân viên xem sao',
    en: "I'll try asking the staff"
  },
  focus: {
    vi: 'Lồng câu hỏi với か/かどうか, thử làm với てみます, danh từ hóa tính từ với ～さ, và tự hỏi nhẹ với ～かな.',
    en: 'Put a question inside a sentence with か/かどうか, try things out with てみます, turn adjectives into nouns with ～さ, and wonder to yourself with ～かな.'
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
      word: '{測|はか}ります、{量|はか}ります',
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
        vi: 'xác nhận',
        en: 'to check, to confirm'
      }
    },
    {
      word: '{合|あ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vừa [cỡ ~]',
        en: 'to fit [the size ~]'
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
        vi: 'đến nơi, tới nơi',
        en: 'to arrive'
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
        vi: 'có [nội dung câu hỏi thi]',
        en: 'to come up [a question ~ on a test]'
      }
    },
    {
      word: '{相|そう}{談|だん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói chuyện, thảo luận',
        en: 'to talk over, to discuss'
      }
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cần thiết',
        en: 'necessary'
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
        vi: 'tăng hai, hiệp hai',
        en: 'after-party'
      }
    },
    {
      word: '{発|はっ}{表|ぴょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi phát biểu',
        en: 'presentation, recital'
      }
    },
    {
      word: '{大|たい}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hội thi, cuộc thi',
        en: 'competition, tournament'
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
        vi: 'chiều cao',
        en: 'height'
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
      word: '～{便|びん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'chuyến ~',
        en: 'flight ~'
      }
    },
    {
      word: '～{個|こ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cái, chiếc (đếm vật nhỏ)',
        en: '(counter for small objects)'
      }
    },
    {
      word: '～{本|ほん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cái, cây, chiếc (vật dạng dài)',
        en: '(counter for long objects)'
      }
    },
    {
      word: '～{杯|はい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cốc, ly (đồ uống)',
        en: '~ cups, ~ glasses (of a drink)'
      }
    },
    {
      word: '～センチ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'xăng ti mét',
        en: '~ centimeters'
      }
    },
    {
      word: '～ミリ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'mi li mét',
        en: '~ millimeters'
      }
    },
    {
      word: '～グラム',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'gam (đơn vị khối lượng)',
        en: '~ grams (unit of weight)'
      }
    },
    {
      word: '～{以|い}{上|じょう}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'trên ~',
        en: '~ or more'
      }
    },
    {
      word: '～{以|い}{下|か}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'dưới ~',
        en: '~ or less'
      }
    },
    {
      word: 'どうでしょうか',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế nào ạ?',
        en: 'How is it? (polite)'
      }
    },
    {
      word: 'テスト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'test - bài kiểm tra',
        en: 'test'
      }
    },
    {
      word: '{成|せい}{績|せき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thành tích',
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
        vi: 'bộ dạng, tình hình',
        en: 'appearance, situation'
      }
    }
  ],
  phrases: [
    {
      word: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/chị hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.',
        en: 'Please check what time flight JL107 arrives.'
      }
    },
    {
      word: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi mặc thử cái quần này được không?',
        en: 'May I try on these pants?'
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
          ja: '{先|せん}{生|せい}、ハンスは {学|がっ}{校|こう}で どうですか。{友|とも}だちが できるか {心|しん}{配|ぱい} なんです。',
          meaning: {
            vi: 'Thưa cô, Hans ở trường như thế nào ạ? Tôi lo không biết nó có kết bạn được không.',
            en: "Ms. Ito, how is Hans doing at school? I'm worried about whether he can make friends."
          }
        },
        {
          speakerId: 'ito',
          ja: '{心|しん}{配|ぱい}しないで ください。クラスで とても {人|にん}{気|き}ですよ。',
          meaning: {
            vi: 'Đừng lo. Ở lớp em Hans rất được các bạn quý.',
            en: "Please don't worry. He is very popular in class."
          }
        },
        {
          speakerId: 'klara',
          ja: 'それなら {安|あん}{心|しん}です。{勉|べん}{強|きょう}は どうですか。',
          meaning: {
            vi: 'Thế thì tôi yên tâm rồi. Việc học tập thì sao ạ?',
            en: "That's a relief. How are his studies?"
          }
        },
        {
          speakerId: 'ito',
          ja: '{毎|まい}{日|にち} テストが あって、{成|せい}{績|せき}も いいです。{算|さん}{数|すう}が {特|とく}に {上|じょう}{手|ず}ですね。',
          meaning: {
            vi: 'Hàng ngày có bài kiểm tra, kết quả của em cũng tốt. Đặc biệt giỏi toán.',
            en: 'We have tests every day, and his grades are good too. He is especially good at math.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。ところで、{運|うん}{動|どう}{会|かい}に {父|ちち}も {来|こ}られますか。',
          meaning: {
            vi: 'Cảm ơn cô. Nhân tiện, bố em có đến được ngày hội thể thao không?',
            en: 'Thank you very much. By the way, can his father come to the sports day too?'
          }
        },
        {
          speakerId: 'ito',
          ja: 'もちろんです。ぜひ {来|き}て ハンスの {様|よう}{子|す}を {見|み}て ください。',
          meaning: {
            vi: 'Tất nhiên. Xin mời đến xem em Hans thế nào nhé.',
            en: 'Of course. Please do come and see how Hans is doing.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Question + か / かどうか',
      flashcardSentences: [
        {
          ja: 'パーティーに {行|い}くか どうか、まだ わかりません。',
          meaning: {
            vi: 'Tôi vẫn chưa biết có đi dự tiệc hay không.',
            en: "I don't know yet whether I'll go to the party."
          }
        },
        {
          ja: '{会|かい}{議|ぎ}が {何|なん}{時|じ}に {終|お}わるか、わかりません。',
          meaning: {
            vi: 'Tôi không biết mấy giờ cuộc họp kết thúc.',
            en: "I don't know what time the meeting will end."
          }
        }
      ],
      clozes: [
        {
          before: 'JL１０７{便|びん}が {何|なん}{時|じ}に {着|つ}く',
          answer: 'か',
          after: '、{調|しら}べて ください。',
          distractors: ['かどうか', 'のを', 'と'],
          meaning: {
            vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.',
            en: 'Please check what time flight JL107 arrives.'
          }
        },
        {
          before: '{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}る',
          answer: 'かどうか',
          after: '、まだ わかりません。',
          distractors: ['かな', 'のを', 'と'],
          meaning: {
            vi: 'Vẫn chưa biết bão có đến Tokyo hay không.',
            en: "We don't know yet whether the typhoon will come to Tokyo."
          }
        },
        {
          before: 'パーティーに {行|い}く かどうか、',
          answer: 'まだ',
          after: ' {決|き}めて いません。',
          distractors: ['もう', 'また', 'ずっと'],
          meaning: {
            vi: 'Tôi vẫn chưa quyết định có đi dự tiệc hay không.',
            en: "I haven't decided yet whether to go to the party."
          }
        }
      ],
      title: {
        vi: 'Câu hỏi lồng (か / かどうか)',
        en: 'Questions inside a sentence (か / かどうか)'
      },
      explanation: {
        vi: 'Đưa một câu hỏi vào trong câu: từ để hỏi + thể thường + か. Câu hỏi có/không thì dùng かどうか.',
        en: 'To put a question inside a sentence, use question word + plain form + か. For a yes/no question, use かどうか ("whether or not").'
      },
      examples: [
        {
          ja: 'JL１０７{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
          meaning: {
            vi: 'Hãy kiểm tra chuyến JL107 đến lúc mấy giờ.',
            en: 'Please check what time flight JL107 arrives.'
          }
        },
        {
          ja: '９{号|ごう}{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}るかどうか、まだ わかりません。',
          meaning: {
            vi: 'Chưa biết bão số 9 có đến Tokyo hay không.',
            en: "We don't know yet whether Typhoon No. 9 will come to Tokyo."
          }
        }
      ]
    },
    {
      pattern: 'V-て みます',
      flashcardSentences: [
        {
          ja: 'この {服|ふく}を {着|き}て みても いいですか。',
          meaning: {
            vi: 'Tôi mặc thử bộ đồ này được không?',
            en: 'May I try on these clothes?'
          }
        }
      ],
      clozes: [
        {
          before: 'もう {一|いち}{度|ど} {試|ため}しに やって ',
          answer: 'みます',
          after: '。',
          distractors: ['みせます', 'おきます', 'しまいます'],
          meaning: {
            vi: 'Tôi sẽ thử làm lại một lần nữa.',
            en: "I'll try doing it one more time."
          }
        },
        {
          before: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} ',
          answer: '{行|い}って',
          after: ' みたいです。',
          distractors: ['{行|い}き', '{行|い}く', '{行|い}った'],
          meaning: {
            vi: 'Tôi chưa từng đi Nagasaki, tôi muốn đi thử một lần.',
            en: "I've never been to Nagasaki, but I'd like to go there once."
          }
        },
        {
          before: 'この {服|ふく}を {着|き}て ',
          answer: 'みても',
          after: ' いいですか。',
          distractors: ['みせても', 'おいても', 'いても'],
          meaning: {
            vi: 'Tôi mặc thử bộ đồ này được không?',
            en: 'May I try on these clothes?'
          }
        }
      ],
      title: {
        vi: 'Thử làm (てみます)',
        en: 'Trying something out (てみます)'
      },
      explanation: {
        vi: 'V-て みます: thử làm V xem thế nào, kết quả ra sao. Đây không phải "cố gắng làm việc khó" mà là "làm thử xem sao". Đi với たい thành "muốn thử".',
        en: 'V-て みます: do V to see what it is like or how it turns out. It does not mean "try hard to do something difficult" but "do it and see". With たい, it means "would like to try".'
      },
      examples: [
        {
          ja: 'もう {一|いち}{度|ど} {試|ため}しに やって みます。',
          meaning: {
            vi: 'Tôi sẽ thử nghiệm lại một lần nữa.',
            en: "I'll try doing it one more time."
          }
        },
        {
          ja: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} {行|い}って みたいです。',
          meaning: {
            vi: 'Tôi chưa đi đến Nagasaki, nhưng nhất định muốn đi thử một lần.',
            en: "I've never been to Nagasaki, but I'd like to go there once."
          }
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      flashcardSentences: [
        {
          ja: 'この {箱|はこ}の {重|おも}さを {量|はか}って ください。',
          meaning: {
            vi: 'Hãy cân xem cái hộp này nặng bao nhiêu.',
            en: 'Please weigh this box to see how heavy it is.'
          }
        }
      ],
      clozes: [
        {
          before: '{山|やま}の ',
          answer: '{高|たか}さ',
          after: 'は どうやって {測|はか}るか、{知|し}っていますか。',
          distractors: ['{高|たか}い', '{高|たか}く', '{高|たか}いさ'],
          meaning: {
            vi: 'Bạn có biết người ta đo độ cao của núi bằng cách nào không?',
            en: 'Do you know how the height of a mountain is measured?'
          }
        },
        {
          before: '{新|あたら}しい {橋|はし}の ',
          answer: '{長|なが}さ',
          after: 'は ３,９１１メートルです。',
          distractors: ['{長|なが}い', '{長|なが}く', '{長|なが}いさ'],
          meaning: {
            vi: 'Chiều dài của cây cầu mới là 3.911 mét.',
            en: 'The length of the new bridge is 3,911 meters.'
          }
        },
        {
          before: '{親|おや}の {愛|あい}{情|じょう}の ',
          answer: '{大|たい}{切|せつ}さ',
          after: 'が わかりました。',
          distractors: ['{大|たい}{切|せつ}な', '{大|たい}{切|せつ}なさ', '{大|たい}{切|せつ}に'],
          meaning: {
            vi: 'Tôi đã hiểu được sự quý giá của tình thương cha mẹ.',
            en: "I came to understand how precious parents' love is."
          }
        }
      ],
      title: {
        vi: 'Danh từ hóa với ～さ',
        en: 'Turning adjectives into nouns with ～さ'
      },
      explanation: {
        vi: 'Bỏ い của tính từ い (hoặc lấy thân tính từ な) rồi thêm さ để tạo danh từ chỉ mức độ: {高|たか}い→{高|たか}さ, {大|おお}きい→{大|おお}きさ, {便|べん}{利|り}→{便|べん}{利|り}さ. いい thành よさ.',
        en: 'Drop the い of an い-adjective (or take the stem of a な-adjective) and add さ to make a noun of degree, like "high" → "height": {高|たか}い→{高|たか}さ, {大|おお}きい→{大|おお}きさ, {便|べん}{利|り}→{便|べん}{利|り}さ. いい becomes よさ.'
      },

      examples: [
        {
          ja: '{山|やま}の {高|たか}さは どうやって {測|はか}るか、{知|し}っていますか。',
          meaning: {
            vi: 'Anh/chị có biết người ta đo chiều cao núi như thế nào không?',
            en: 'Do you know how the height of a mountain is measured?'
          }
        },
        {
          ja: '{新|あたら}しい {橋|はし}の {長|なが}さは ３,９１１メートルです。',
          meaning: {
            vi: 'Chiều dài cây cầu mới là 3.911 mét.',
            en: 'The length of the new bridge is 3,911 meters.'
          }
        }
      ]
    },
    {
      pattern: '～かな',
      flashcardSentences: [
        {
          ja: 'あした {晴|は}れるかな。',
          meaning: {
            vi: 'Không biết ngày mai trời có nắng không nhỉ. (nói thân mật)',
            en: "I wonder if it'll be sunny tomorrow. (casual)"
          }
        }
      ],
      clozes: [
        {
          before: 'ハンスは {学|がっ}{校|こう}で {元|げん}{気|き}',
          answer: 'かな',
          after: '。',
          distractors: ['だかな', 'なかな', 'ですかな'],
          meaning: {
            vi: 'Không biết Hans ở trường có khỏe không nhỉ. (tự hỏi, nói thân mật)',
            en: 'I wonder if Hans is doing well at school. (wondering to yourself, casual)'
          }
        },
        {
          before: 'あした {雨|あめ}が {降|ふ}る',
          answer: 'かな',
          after: '。',
          distractors: ['ですかな', 'ましょうか', 'かどうか'],
          meaning: {
            vi: 'Không biết mai có mưa không nhỉ. (tự hỏi, nói thân mật)',
            en: "I wonder if it'll rain tomorrow. (wondering to yourself, casual)"
          }
        },
        {
          before: 'この ケーキ、おいしい',
          answer: 'かな',
          after: '。',
          distractors: ['だかな', 'なかな', 'ですかな'],
          meaning: {
            vi: 'Không biết cái bánh này có ngon không nhỉ. (tự hỏi, nói thân mật)',
            en: 'I wonder if this cake is good. (wondering to yourself, casual)'
          }
        }
      ],
      title: {
        vi: 'Tự hỏi nhẹ (～かな)',
        en: 'Wondering to yourself (～かな)'
      },
      explanation: {
        vi: 'かな ở cuối câu hỏi thể hiện tự hỏi, không đòi câu trả lời. Nhẹ nhàng hơn hỏi trực tiếp.',
        en: 'かな at the end of a question shows that you are wondering to yourself and do not need an answer. It is softer than asking directly.'
      },
      examples: [
        {
          ja: 'ハンスは {学|がっ}{校|こう}で {元|げん}{気|き}かな。',
          meaning: {
            vi: 'Không biết Hans ở trường có khỏe không nhỉ.',
            en: 'I wonder if Hans is doing well at school.'
          }
        }
      ]
    }
  ]
};
