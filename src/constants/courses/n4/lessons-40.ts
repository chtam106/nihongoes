import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 40 (embedded questions, てみます, ～さ, ～かな). */
export const n4Lesson40: Lesson = {
  id: 'lesson-40',
  number: 40,
  title: {
    en: 'I will try asking the staff',
    vi: 'Tôi thử hỏi nhân viên xem sao'
  },
  focus: {
    en: 'Embed questions with か/かどうか, try actions with てみます, nominalize adjectives with ～さ, and wonder softly with ～かな.',
    vi: 'Lồng câu hỏi với か/かどうか, thử làm với てみます, danh từ hóa tính từ với ～さ, và tự hỏi nhẹ với ～かな.'
  },
  vocab: [
    {
      word: '{数|かぞ}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to count', vi: 'đếm' }
    },
    {
      word: '{測|はか}ります、{量|はか}ります',
      reading: 'はかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to measure, to weigh', vi: 'đo, cân' }
    },
    {
      word: '{確|たし}かめます',
      partOfSpeech: 'verb',
      meaning: { en: 'to confirm, to verify', vi: 'xác nhận' }
    },
    {
      word: '{合|あ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to fit [サイズが～: size]', vi: 'vừa [cỡ ~]' }
    },
    {
      word: '{出|しゅっ}{発|ぱつ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to depart', vi: 'xuất phát' }
    },
    {
      word: '{到|とう}{着|ちゃく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to arrive', vi: 'đến nơi, tới nơi' }
    },
    {
      word: '{酔|よ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to get drunk', vi: 'say rượu' }
    },
    {
      word: 'うまくいきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to go well, to succeed', vi: 'thuận lợi, suôn sẻ' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to appear [問題が～: a problem on a test]', vi: 'có [nội dung câu hỏi thi]' }
    },
    {
      word: '{相|そう}{談|だん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to consult, to discuss', vi: 'nói chuyện, thảo luận' }
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'necessary', vi: 'cần thiết' }
    },
    {
      word: '{天|てん}{気|き}{予|よ}{報|ほう}',
      partOfSpeech: 'noun',
      meaning: { en: 'weather forecast', vi: 'dự báo thời tiết' }
    },
    {
      word: '{忘|ぼう}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'year-end party', vi: 'tiệc cuối năm, tiệc tất niên' }
    },
    {
      word: '{新|しん}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'New Year party', vi: 'tiệc đầu năm' }
    },
    {
      word: '{二|に}{次|じ}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'after-party (second round)', vi: 'tăng hai, hiệp hai' }
    },
    {
      word: '{発|はっ}{表|ぴょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'presentation event, recital', vi: 'buổi phát biểu' }
    },
    {
      word: '{大|たい}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'tournament, convention', vi: 'hội thi, cuộc thi' }
    },
    {
      word: 'マラソン',
      partOfSpeech: 'noun',
      meaning: { en: 'marathon', vi: 'marathon - ma-ra-tông' }
    },
    {
      word: 'コンテスト',
      partOfSpeech: 'noun',
      meaning: { en: 'contest', vi: 'contest - cuộc thi' }
    },
    {
      word: '{表|おもて}',
      partOfSpeech: 'noun',
      meaning: { en: 'front, right side', vi: 'mặt phải, mặt trước' }
    },
    {
      word: '{裏|うら}',
      partOfSpeech: 'noun',
      meaning: { en: 'back, reverse side', vi: 'mặt trái, mặt sau' }
    },
    {
      word: 'まちがい',
      partOfSpeech: 'noun',
      meaning: { en: 'mistake, error', vi: 'sai sót' }
    },
    {
      word: '{傷|きず}',
      partOfSpeech: 'noun',
      meaning: { en: 'injury, scratch', vi: 'vết thương, vết trầy, vết xước' }
    },
    {
      word: 'ズボン',
      partOfSpeech: 'noun',
      meaning: { en: 'trousers, pants', vi: 'quần' }
    },
    {
      word: 'お{年|とし}{寄|よ}り',
      partOfSpeech: 'noun',
      meaning: { en: 'elderly person (polite)', vi: 'người già, người cao tuổi' }
    },
    {
      word: '{長|なが}さ',
      partOfSpeech: 'noun',
      meaning: { en: 'length', vi: 'chiều dài' }
    },
    {
      word: '{重|おも}さ',
      partOfSpeech: 'noun',
      meaning: { en: 'weight', vi: 'trọng lượng' }
    },
    {
      word: '{高|たか}{さ|さ}',
      partOfSpeech: 'noun',
      meaning: { en: 'height', vi: 'chiều cao' }
    },
    {
      word: '{大|おお}きさ',
      partOfSpeech: 'noun',
      meaning: { en: 'size', vi: 'kích thước, độ lớn' }
    },
    {
      word: '～{便|びん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'flight (counter for services)', vi: 'chuyến ~' }
    },
    {
      word: '～{個|こ}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for small items', vi: 'cái, chiếc (đếm vật nhỏ)' }
    },
    {
      word: '～{本|ほん}',
      partOfSpeech: 'suffix',
      meaning: {
        en: 'counter for long cylindrical objects',
        vi: 'cái, cây, chiếc (vật dạng dài)'
      }
    },
    {
      word: '～{杯|はい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for cupfuls', vi: 'cốc, ly (đồ uống)' }
    },
    {
      word: '～センチ',
      partOfSpeech: 'suffix',
      meaning: { en: 'centimeter', vi: 'xăng-ti-mét' }
    },
    {
      word: '～ミリ',
      partOfSpeech: 'suffix',
      meaning: { en: 'millimeter', vi: 'mi-li-mét' }
    },
    {
      word: '～グラム',
      partOfSpeech: 'suffix',
      meaning: { en: 'gram', vi: 'gam (đơn vị khối lượng)' }
    },
    {
      word: '～{以|い}{上|じょう}',
      partOfSpeech: 'suffix',
      meaning: { en: 'more than ~, above ~', vi: 'trên ~' }
    },
    {
      word: '～{以|い}{下|か}',
      partOfSpeech: 'suffix',
      meaning: { en: 'less than ~, below ~', vi: 'dưới ~' }
    },
    {
      word: 'どうでしょうか',
      partOfSpeech: 'expression',
      meaning: { en: 'How is it? (polite)', vi: 'Như thế nào ạ?' }
    },
    {
      word: 'テスト',
      partOfSpeech: 'noun',
      meaning: { en: 'test, exam', vi: 'test - bài kiểm tra' }
    },
    {
      word: '{成|せい}{績|せき}',
      partOfSpeech: 'noun',
      meaning: { en: 'grades, results', vi: 'thành tích' }
    },
    {
      word: 'ところで',
      partOfSpeech: 'conjunction',
      meaning: { en: 'by the way', vi: 'nhân tiện' }
    },
    {
      word: '{様|よう}{子|す}',
      partOfSpeech: 'noun',
      meaning: { en: 'appearance, situation', vi: 'bộ dạng, tình hình' }
    }
  ],
  phrases: [
    {
      word: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Please check what time JL107 arrives.',
        vi: 'Anh/chị hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.'
      }
    },
    {
      word: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'May I try on these pants?',
        vi: 'Tôi mặc thử cái quần này được không?'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson40-hans',
      title: { en: 'How is Hans at school?', vi: 'Hans ở trường thế nào?' },
      speakers: [
        { id: 'klara', name: 'クララ', gender: 'female' },
        { id: 'ito', name: '伊藤先生', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'klara',
          ja: '{先|せん}{生|せい}、ハンスは {学|がっ}{校|こう}で どうですか。{友|とも}だちが できるか {心|しん}{配|ぱい} なんです。',
          meaning: {
            en: 'Teacher, how is Hans at school? I worry whether he can make friends.',
            vi: 'Thưa cô, Hans ở trường như thế nào ạ? Tôi lo không biết nó có kết bạn được không.'
          }
        },
        {
          speakerId: 'ito',
          ja: '{心|しん}{配|ぱい}しないで ください。クラスで とても {人|にん}{気|き}ですよ。',
          meaning: {
            en: 'Please do not worry. He is very popular in class.',
            vi: 'Đừng lo. Ở lớp em Hans rất được các bạn quý.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'それなら {安|あん}{心|しん}です。{勉|べん}{強|きょう}は どうですか。',
          meaning: {
            en: 'That is a relief. How about his studies?',
            vi: 'Thế thì tôi yên tâm rồi. Việc học tập thì sao ạ?'
          }
        },
        {
          speakerId: 'ito',
          ja: '{毎|まい}{日|にち} テストが あって、{成|せい}{績|せき}も いいです。{算|さん}{数|すう}が {特|とく}に {上|じょう}{手|ず}ですね。',
          meaning: {
            en: 'There are tests every day, and his grades are good. He is especially good at math.',
            vi: 'Hàng ngày có bài kiểm tra, kết quả của em cũng tốt. Đặc biệt giỏi toán.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。ところで、{運|うん}{動|どう}{会|かい}に {父|ちち}も {来|こ}られますか。',
          meaning: {
            en: 'Thank you. By the way, can his father also come to sports day?',
            vi: 'Cảm ơn cô. Nhân tiện, bố em có đến được ngày hội thể thao không?'
          }
        },
        {
          speakerId: 'ito',
          ja: 'もちろんです。ぜひ {来|き}て ハンスの {様|よう}{子|す}を {見|み}て ください。',
          meaning: {
            en: 'Of course. Please do come and see how Hans is doing.',
            vi: 'Tất nhiên. Xin mời đến xem em Hans thế nào nhé.'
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
            en: "I don't know yet whether I'll go to the party.",
            vi: 'Tôi vẫn chưa biết có đi dự tiệc hay không.'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}が {何|なん}{時|じ}に {終|お}わるか、わかりません。',
          meaning: {
            en: "I don't know what time the meeting will end.",
            vi: 'Tôi không biết mấy giờ cuộc họp kết thúc.'
          }
        }
      ],
      clozes: [
        {
          before: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}く',
          answer: 'か',
          after: '、{調|しら}べて ください。',
          distractors: ['かどうか', 'のを', 'と'],
          meaning: {
            en: 'Please find out what time flight JL107 arrives.',
            vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.'
          }
        },
        {
          before: '{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}る',
          answer: 'かどうか',
          after: '、まだ わかりません。',
          distractors: ['かな', 'のを', 'と'],
          meaning: {
            en: "We don't know yet whether the typhoon will come to Tokyo.",
            vi: 'Vẫn chưa biết bão có đến Tokyo hay không.'
          }
        },
        {
          before: 'パーティーに {行|い}く かどうか、',
          answer: 'まだ',
          after: ' {決|き}めて いません。',
          distractors: ['もう', 'また', 'ずっと'],
          meaning: {
            en: "I haven't decided yet whether to go to the party.",
            vi: 'Tôi vẫn chưa quyết định có đi dự tiệc hay không.'
          }
        }
      ],
      highlights: ['か'],
      title: { en: 'Embedded questions (か / かどうか)', vi: 'Câu hỏi lồng (か / かどうか)' },
      explanation: {
        en: 'Embed a question inside a sentence with plain form + か. For yes/no, use かどうか.',
        vi: 'Đưa một câu hỏi vào trong câu: từ để hỏi + thể thường + か. Câu hỏi có/không thì dùng かどうか.'
      },
      examples: [
        {
          ja: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
          meaning: {
            en: 'Please check what time JL107 arrives.',
            vi: 'Hãy kiểm tra chuyến JL107 đến lúc mấy giờ.'
          }
        },
        {
          ja: '9{号|ごう}{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}るかどうか、まだ わかりません。',
          meaning: {
            en: 'We still do not know whether Typhoon No. 9 will come to Tokyo.',
            vi: 'Chưa biết bão số 9 có đến Tokyo hay không.'
          }
        }
      ]
    },
    {
      pattern: 'V-て みます',
      flashcardSentences: [
        {
          ja: 'この {服|ふく}を {着|き}て みても いいですか。',
          meaning: { en: 'May I try on these clothes?', vi: 'Tôi mặc thử bộ đồ này được không?' }
        }
      ],
      clozes: [
        {
          before: 'もう {一|いち}{度|ど} {試|ため}しに やって ',
          answer: 'みます',
          after: '。',
          distractors: ['みせます', 'おきます', 'しまいます'],
          meaning: { en: "I'll try doing it once more.", vi: 'Tôi sẽ thử làm lại một lần nữa.' }
        },
        {
          before: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} ',
          answer: '{行|い}って',
          after: ' みたいです。',
          distractors: ['{行|い}き', '{行|い}く', '{行|い}った'],
          meaning: {
            en: "I've never been to Nagasaki, but I'd like to go once.",
            vi: 'Tôi chưa từng đi Nagasaki, tôi muốn đi thử một lần.'
          }
        },
        {
          before: 'この {服|ふく}を {着|き}て ',
          answer: 'みても',
          after: ' いいですか。',
          distractors: ['みせても', 'おいても', 'いても'],
          meaning: { en: 'May I try this on?', vi: 'Tôi mặc thử bộ đồ này được không?' }
        }
      ],
      highlights: ['み'],
      title: { en: 'Try doing (てみます)', vi: 'Thử làm (てみます)' },
      explanation: {
        en: 'V-て みます: try doing V to see what it is like or how it turns out. It is not "try hard at something difficult"; it is "do it and see". With たい it means "I would like to try".',
        vi: 'V-て みます: thử làm V xem thế nào, kết quả ra sao. Đây không phải "cố gắng làm việc khó" mà là "làm thử xem sao". Đi với たい thành "muốn thử".'
      },
      examples: [
        {
          ja: 'もう {一|いち}{度|ど} {試|ため}しに やって みます。',
          meaning: {
            en: 'I will try doing it once more.',
            vi: 'Tôi sẽ thử nghiệm lại một lần nữa.'
          }
        },
        {
          ja: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} {行|い}って みたいです。',
          meaning: {
            en: 'I have never been to Nagasaki, but I want to try going once.',
            vi: 'Tôi chưa đi đến Nagasaki, nhưng nhất định muốn đi thử một lần.'
          }
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      flashcardSentences: [
        {
          ja: 'この {箱|はこ}の {重|おも}さを {量|はか}って ください。',
          meaning: { en: 'Please weigh this box.', vi: 'Hãy cân xem cái hộp này nặng bao nhiêu.' }
        }
      ],
      clozes: [
        {
          before: '{山|やま}の ',
          answer: '{高|たか}さ',
          after: 'は どうやって {測|はか}るか、{知|し}っていますか。',
          distractors: ['{高|たか}い', '{高|たか}く', '{高|たか}いさ'],
          meaning: {
            en: 'Do you know how the height of a mountain is measured?',
            vi: 'Bạn có biết người ta đo độ cao của núi bằng cách nào không?'
          }
        },
        {
          before: '{新|あたら}しい {橋|はし}の ',
          answer: '{長|なが}さ',
          after: 'は 3,911メートルです。',
          distractors: ['{長|なが}い', '{長|なが}く', '{長|なが}いさ'],
          meaning: {
            en: 'The new bridge is 3,911 meters long.',
            vi: 'Chiều dài của cây cầu mới là 3.911 mét.'
          }
        },
        {
          before: '{親|おや}の {愛|あい}{情|じょう}の ',
          answer: '{大|たい}{切|せつ}さ',
          after: 'が わかりました。',
          distractors: ['{大|たい}{切|せつ}な', '{大|たい}{切|せつ}なさ', '{大|たい}{切|せつ}に'],
          meaning: {
            en: "I came to understand how precious parents' love is.",
            vi: 'Tôi đã hiểu được sự quý giá của tình thương cha mẹ.'
          }
        }
      ],
      highlights: ['さ'],
      title: { en: 'Nominalizing with ～さ', vi: 'Danh từ hóa với ～さ' },
      explanation: {
        en: 'Drop the final い of an い-adjective (or take the stem of a な-adjective) and add さ to make a noun of degree: {高|たか}い→{高|たか}さ, {大|おお}きい→{大|おお}きさ, {便|べん}{利|り}→{便|べん}{利|り}さ. いい becomes よさ.',
        vi: 'Bỏ い của tính từ い (hoặc lấy thân tính từ な) rồi thêm さ để tạo danh từ chỉ mức độ: {高|たか}い→{高|たか}さ, {大|おお}きい→{大|おお}きさ, {便|べん}{利|り}→{便|べん}{利|り}さ. いい thành よさ.'
      },

      examples: [
        {
          ja: '{山|やま}の {高|たか}さは どうやって {測|はか}るか、{知|し}っていますか。',
          meaning: {
            en: 'Do you know how they measure the height of mountains?',
            vi: 'Anh/chị có biết người ta đo chiều cao núi như thế nào không?'
          }
        },
        {
          ja: '{新|あたら}しい {橋|はし}の {長|なが}さは 3,911メートルです。',
          meaning: {
            en: 'The new bridge is 3,911 meters long.',
            vi: 'Chiều dài cây cầu mới là 3.911 mét.'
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
            en: "I wonder if it'll be sunny tomorrow. (casual)",
            vi: 'Không biết ngày mai trời có nắng không nhỉ. (nói thân mật)'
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
            en: 'I wonder if Hans is doing okay at school. (casual)',
            vi: 'Không biết Hans ở trường có khỏe không nhỉ. (tự hỏi, nói thân mật)'
          }
        },
        {
          before: 'あした {雨|あめ}が {降|ふ}る',
          answer: 'かな',
          after: '。',
          distractors: ['ですかな', 'ましょうか', 'かどうか'],
          meaning: {
            en: 'I wonder if it will rain tomorrow. (casual)',
            vi: 'Không biết mai có mưa không nhỉ. (tự hỏi, nói thân mật)'
          }
        },
        {
          before: 'この ケーキ、おいしい',
          answer: 'かな',
          after: '。',
          distractors: ['だかな', 'なかな', 'ですかな'],
          meaning: {
            en: 'I wonder if this cake is tasty. (casual)',
            vi: 'Không biết cái bánh này có ngon không nhỉ. (tự hỏi, nói thân mật)'
          }
        }
      ],
      highlights: ['か', 'な'],
      title: { en: 'Soft wondering (～かな)', vi: 'Tự hỏi nhẹ (～かな)' },
      explanation: {
        en: 'かな at the end of a question expresses wondering aloud without demanding an answer. Softer than a direct question.',
        vi: 'かな ở cuối câu hỏi thể hiện tự hỏi, không đòi câu trả lời. Nhẹ nhàng hơn hỏi trực tiếp.'
      },
      examples: [
        {
          ja: 'ハンスは {学|がっ}{校|こう}で {元|げん}{気|き}かな。',
          meaning: {
            en: 'I wonder if Hans is doing well at school.',
            vi: 'Không biết Hans ở trường có khỏe không nhỉ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson40-measure',
      title: { en: 'Measuring the world', vi: 'Đo lường thế giới' },
      titleJa: '{世|せ}{界|かい}を {測|はか}る',

      lines: [
        {
          ja: '{子|こ}どもたちは {教|きょう}{室|しつ}で {物|もの}の {長|なが}さや {重|おも}さを {測|はか}りました。',
          meaning: {
            en: 'The children measured the length and weight of things in the classroom.',
            vi: 'Các em trong lớp đo chiều dài và trọng lượng đồ vật.'
          }
        },
        {
          ja: '{先|せん}{生|せい}は 「この {机|つくえ}の {高|たか}さは {何|なん}センチか」 と {聞|き}きました。',
          meaning: {
            en: 'The teacher asked, "What is the height of this desk in centimeters?"',
            vi: 'Cô hỏi: "Chiều cao cái bàn này là bao nhiêu xăng-ti-mét?"'
          }
        },
        {
          ja: 'みんな {答|こた}えを {確|たし}かめて から、{発|はっ}{表|ぴょう}しました。',
          meaning: {
            en: 'Everyone confirmed their answers before presenting.',
            vi: 'Mọi người xác nhận đáp án rồi mới phát biểu.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What did the children measure?', vi: 'Các em đo gì?' },
          ja: '{子|こ}どもたちは {何|なに}を {測|はか}りましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Length and weight', vi: 'Chiều dài và trọng lượng' },
              ja: '{長|なが}さと {重|おも}さ'
            },
            {
              id: 'b',
              label: { en: 'Weather forecasts', vi: 'Dự báo thời tiết' },
              ja: '{天|てん}{気|き}{予|よ}{報|ほう}'
            },
            {
              id: 'c',
              label: { en: 'Flight times only', vi: 'Chỉ giờ bay' },
              ja: '{飛|ひ}{行|こう}{時|じ}{間|かん}だけ'
            },
            {
              id: 'd',
              label: { en: 'Wine at a party', vi: 'Rượu ở tiệc' },
              ja: 'パーティーの ワイン'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What did they do before presenting?',
            vi: 'Trước khi phát biểu họ làm gì?'
          },
          ja: '{発|はっ}{表|ぴょう}する {前|まえ}に {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Confirmed their answers', vi: 'Xác nhận đáp án' },
              ja: '{答|こた}えを {確|たし}かめました'
            },
            {
              id: 'b',
              label: { en: 'Got drunk', vi: 'Say rượu' },
              ja: '{酔|よ}いました'
            },
            {
              id: 'c',
              label: { en: 'Left the hospital', vi: 'Ra viện' },
              ja: '{病|びょう}{院|いん}を {出|で}ました'
            },
            {
              id: 'd',
              label: { en: 'Ran a marathon', vi: 'Chạy ma-ra-tông' },
              ja: 'マラソンを {走|はし}りました'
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
      title: { en: 'Units and shapes', vi: 'Đơn vị và hình' },
      layout: 'stacked-2col',
      rows: [
        {
          ja: 'mm',
          meaning: { en: 'millimeter', vi: 'mi-li-mét' }
        },
        {
          ja: 'cm',
          meaning: { en: 'centimeter', vi: 'xăng-ti-mét' }
        },
        {
          ja: 'm',
          meaning: { en: 'meter', vi: 'mét' }
        },
        {
          ja: 'g',
          meaning: { en: 'gram', vi: 'gam' }
        },
        {
          ja: 'kg',
          meaning: { en: 'kilogram', vi: 'ki-lô-gam' }
        },
        {
          ja: 't',
          meaning: { en: 'ton', vi: 'tấn' }
        },
        {
          ja: '{円|えん}',

          meaning: { en: 'circle', vi: 'Hình tròn' }
        },
        {
          ja: '{三|さん}{角|かく}',

          meaning: { en: 'triangle', vi: 'Hình tam giác' }
        },
        {
          ja: '{四|し}{角|かく}',

          meaning: { en: 'square', vi: 'Hình tứ giác' }
        }
      ]
    }
  ]
};
