import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 40 (embedded questions, てみます, ～さ, ～かな). */
export const n4Lesson40: Lesson = {
  id: 'lesson-40',
  number: 40,
  title: 'Tôi thử hỏi nhân viên xem sao',
  focus:
    'Lồng câu hỏi với か/かどうか, thử làm với てみます, danh từ hóa tính từ với ～さ, và tự hỏi nhẹ với ～かな.',
  vocab: [
    {
      word: '{数|かぞ}えます',
      partOfSpeech: 'verb',
      meaning: 'đếm'
    },
    {
      word: '{測|はか}ります、{量|はか}ります',
      reading: 'はかります',
      partOfSpeech: 'verb',
      meaning: 'đo, cân'
    },
    {
      word: '{確|たし}かめます',
      partOfSpeech: 'verb',
      meaning: 'xác nhận'
    },
    {
      word: '{合|あ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'vừa [cỡ ~]'
    },
    {
      word: '{出|しゅっ}{発|ぱつ}します',
      partOfSpeech: 'verb',
      meaning: 'xuất phát'
    },
    {
      word: '{到|とう}{着|ちゃく}します',
      partOfSpeech: 'verb',
      meaning: 'đến nơi, tới nơi'
    },
    {
      word: '{酔|よ}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'say rượu'
    },
    {
      word: 'うまくいきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'thuận lợi, suôn sẻ'
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: 'có [nội dung câu hỏi thi]'
    },
    {
      word: '{相|そう}{談|だん}します',
      partOfSpeech: 'verb',
      meaning: 'nói chuyện, thảo luận'
    },
    {
      word: '{必|ひつ}{要|よう} [な]',
      partOfSpeech: 'adjective',
      meaning: 'cần thiết'
    },
    {
      word: '{天|てん}{気|き}{予|よ}{報|ほう}',
      partOfSpeech: 'noun',
      meaning: 'dự báo thời tiết'
    },
    {
      word: '{忘|ぼう}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'tiệc cuối năm, tiệc tất niên'
    },
    {
      word: '{新|しん}{年|ねん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'tiệc đầu năm'
    },
    {
      word: '{二|に}{次|じ}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'tăng hai, hiệp hai'
    },
    {
      word: '{発|はっ}{表|ぴょう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'buổi phát biểu'
    },
    {
      word: '{大|たい}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'hội thi, cuộc thi'
    },
    {
      word: 'マラソン',
      partOfSpeech: 'noun',
      meaning: 'marathon'
    },
    {
      word: 'コンテスト',
      partOfSpeech: 'noun',
      meaning: 'contest - cuộc thi'
    },
    {
      word: '{表|おもて}',
      partOfSpeech: 'noun',
      meaning: 'mặt phải, mặt trước'
    },
    {
      word: '{裏|うら}',
      partOfSpeech: 'noun',
      meaning: 'mặt trái, mặt sau'
    },
    {
      word: 'まちがい',
      partOfSpeech: 'noun',
      meaning: 'sai sót'
    },
    {
      word: '{傷|きず}',
      partOfSpeech: 'noun',
      meaning: 'vết thương, vết trầy, vết xước'
    },
    {
      word: 'ズボン',
      partOfSpeech: 'noun',
      meaning: 'quần'
    },
    {
      word: 'お{年|とし}{寄|よ}り',
      partOfSpeech: 'noun',
      meaning: 'người già, người cao tuổi'
    },
    {
      word: '{長|なが}さ',
      partOfSpeech: 'noun',
      meaning: 'chiều dài'
    },
    {
      word: '{重|おも}さ',
      partOfSpeech: 'noun',
      meaning: 'trọng lượng'
    },
    {
      word: '{高|たか}さ',
      partOfSpeech: 'noun',
      meaning: 'chiều cao'
    },
    {
      word: '{大|おお}きさ',
      partOfSpeech: 'noun',
      meaning: 'kích thước, độ lớn'
    },
    {
      word: '～{便|びん}',
      partOfSpeech: 'suffix',
      meaning: 'chuyến ~'
    },
    {
      word: '～{個|こ}',
      partOfSpeech: 'suffix',
      meaning: 'cái, chiếc (đếm vật nhỏ)'
    },
    {
      word: '～{本|ほん}',
      partOfSpeech: 'suffix',
      meaning: 'cái, cây, chiếc (vật dạng dài)'
    },
    {
      word: '～{杯|はい}',
      partOfSpeech: 'suffix',
      meaning: 'cốc, ly (đồ uống)'
    },
    {
      word: '～センチ',
      partOfSpeech: 'suffix',
      meaning: 'xăng ti mét'
    },
    {
      word: '～ミリ',
      partOfSpeech: 'suffix',
      meaning: 'mi li mét'
    },
    {
      word: '～グラム',
      partOfSpeech: 'suffix',
      meaning: 'gam (đơn vị khối lượng)'
    },
    {
      word: '～{以|い}{上|じょう}',
      partOfSpeech: 'suffix',
      meaning: 'trên ~'
    },
    {
      word: '～{以|い}{下|か}',
      partOfSpeech: 'suffix',
      meaning: 'dưới ~'
    },
    {
      word: 'どうでしょうか',
      partOfSpeech: 'expression',
      meaning: 'Như thế nào ạ?'
    },
    {
      word: 'テスト',
      partOfSpeech: 'noun',
      meaning: 'test - bài kiểm tra'
    },
    {
      word: '{成|せい}{績|せき}',
      partOfSpeech: 'noun',
      meaning: 'thành tích'
    },
    {
      word: 'ところで',
      partOfSpeech: 'conjunction',
      meaning: 'nhân tiện'
    },
    {
      word: '{様|よう}{子|す}',
      partOfSpeech: 'noun',
      meaning: 'bộ dạng, tình hình'
    }
  ],
  phrases: [
    {
      word: '{JL|ジェーエル}{107|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
      partOfSpeech: 'expression',
      meaning: 'Anh/chị hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.'
    },
    {
      word: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。',
      partOfSpeech: 'expression',
      meaning: 'Tôi mặc thử cái quần này được không?'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson40-hans',
      title: 'Hans ở trường thế nào?',
      speakers: [
        { id: 'klara', name: 'クララ', gender: 'female' },
        { id: 'ito', name: '伊藤先生', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'klara',
          ja: '{先|せん}{生|せい}、ハンスは {学|がっ}{校|こう}で どうですか。{友|とも}だちが できるか {心|しん}{配|ぱい} なんです。',
          meaning:
            'Thưa cô, Hans ở trường như thế nào ạ? Tôi lo không biết nó có kết bạn được không.'
        },
        {
          speakerId: 'ito',
          ja: '{心|しん}{配|ぱい}しないで ください。クラスで とても {人|にん}{気|き}ですよ。',
          meaning: 'Đừng lo. Ở lớp em Hans rất được các bạn quý.'
        },
        {
          speakerId: 'klara',
          ja: 'それなら {安|あん}{心|しん}です。{勉|べん}{強|きょう}は どうですか。',
          meaning: 'Thế thì tôi yên tâm rồi. Việc học tập thì sao ạ?'
        },
        {
          speakerId: 'ito',
          ja: '{毎|まい}{日|にち} テストが あって、{成|せい}{績|せき}も いいです。{算|さん}{数|すう}が {特|とく}に {上|じょう}{手|ず}ですね。',
          meaning: 'Hàng ngày có bài kiểm tra, kết quả của em cũng tốt. Đặc biệt giỏi toán.'
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。ところで、{運|うん}{動|どう}{会|かい}に {父|ちち}も {来|こ}られますか。',
          meaning: 'Cảm ơn cô. Nhân tiện, bố em có đến được ngày hội thể thao không?'
        },
        {
          speakerId: 'ito',
          ja: 'もちろんです。ぜひ {来|き}て ハンスの {様|よう}{子|す}を {見|み}て ください。',
          meaning: 'Tất nhiên. Xin mời đến xem em Hans thế nào nhé.'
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
          meaning: 'Tôi vẫn chưa biết có đi dự tiệc hay không.'
        },
        {
          ja: '{会|かい}{議|ぎ}が {何|なん}{時|じ}に {終|お}わるか、わかりません。',
          meaning: 'Tôi không biết mấy giờ cuộc họp kết thúc.'
        }
      ],
      clozes: [
        {
          before: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}く',
          answer: 'か',
          after: '、{調|しら}べて ください。',
          distractors: ['かどうか', 'のを', 'と'],
          meaning: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.'
        },
        {
          before: '{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}る',
          answer: 'かどうか',
          after: '、まだ わかりません。',
          distractors: ['かな', 'のを', 'と'],
          meaning: 'Vẫn chưa biết bão có đến Tokyo hay không.'
        },
        {
          before: 'パーティーに {行|い}く かどうか、',
          answer: 'まだ',
          after: ' {決|き}めて いません。',
          distractors: ['もう', 'また', 'ずっと'],
          meaning: 'Tôi vẫn chưa quyết định có đi dự tiệc hay không.'
        }
      ],
      title: 'Câu hỏi lồng (か / かどうか)',
      explanation:
        'Đưa một câu hỏi vào trong câu: từ để hỏi + thể thường + か. Câu hỏi có/không thì dùng かどうか.',
      examples: [
        {
          ja: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。',
          meaning: 'Hãy kiểm tra chuyến JL107 đến lúc mấy giờ.'
        },
        {
          ja: '9{号|ごう}{台|たい}{風|ふう}が {東|とう}{京|きょう}に {来|く}るかどうか、まだ わかりません。',
          meaning: 'Chưa biết bão số 9 có đến Tokyo hay không.'
        }
      ]
    },
    {
      pattern: 'V-て みます',
      flashcardSentences: [
        {
          ja: 'この {服|ふく}を {着|き}て みても いいですか。',
          meaning: 'Tôi mặc thử bộ đồ này được không?'
        }
      ],
      clozes: [
        {
          before: 'もう {一|いち}{度|ど} {試|ため}しに やって ',
          answer: 'みます',
          after: '。',
          distractors: ['みせます', 'おきます', 'しまいます'],
          meaning: 'Tôi sẽ thử làm lại một lần nữa.'
        },
        {
          before: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} ',
          answer: '{行|い}って',
          after: ' みたいです。',
          distractors: ['{行|い}き', '{行|い}く', '{行|い}った'],
          meaning: 'Tôi chưa từng đi Nagasaki, tôi muốn đi thử một lần.'
        },
        {
          before: 'この {服|ふく}を {着|き}て ',
          answer: 'みても',
          after: ' いいですか。',
          distractors: ['みせても', 'おいても', 'いても'],
          meaning: 'Tôi mặc thử bộ đồ này được không?'
        }
      ],
      title: 'Thử làm (てみます)',
      explanation:
        'V-て みます: thử làm V xem thế nào, kết quả ra sao. Đây không phải "cố gắng làm việc khó" mà là "làm thử xem sao". Đi với たい thành "muốn thử".',
      examples: [
        {
          ja: 'もう {一|いち}{度|ど} {試|ため}しに やって みます。',
          meaning: 'Tôi sẽ thử nghiệm lại một lần nữa.'
        },
        {
          ja: '{長|なが}{崎|さき}へ {行|い}った ことが ありませんが、{一|いち}{度|ど} {行|い}って みたいです。',
          meaning: 'Tôi chưa đi đến Nagasaki, nhưng nhất định muốn đi thử một lần.'
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      flashcardSentences: [
        {
          ja: 'この {箱|はこ}の {重|おも}さを {量|はか}って ください。',
          meaning: 'Hãy cân xem cái hộp này nặng bao nhiêu.'
        }
      ],
      clozes: [
        {
          before: '{山|やま}の ',
          answer: '{高|たか}さ',
          after: 'は どうやって {測|はか}るか、{知|し}っていますか。',
          distractors: ['{高|たか}い', '{高|たか}く', '{高|たか}いさ'],
          meaning: 'Bạn có biết người ta đo độ cao của núi bằng cách nào không?'
        },
        {
          before: '{新|あたら}しい {橋|はし}の ',
          answer: '{長|なが}さ',
          after: 'は 3,911メートルです。',
          distractors: ['{長|なが}い', '{長|なが}く', '{長|なが}いさ'],
          meaning: 'Chiều dài của cây cầu mới là 3.911 mét.'
        },
        {
          before: '{親|おや}の {愛|あい}{情|じょう}の ',
          answer: '{大|たい}{切|せつ}さ',
          after: 'が わかりました。',
          distractors: ['{大|たい}{切|せつ}な', '{大|たい}{切|せつ}なさ', '{大|たい}{切|せつ}に'],
          meaning: 'Tôi đã hiểu được sự quý giá của tình thương cha mẹ.'
        }
      ],
      title: 'Danh từ hóa với ～さ',
      explanation:
        'Bỏ い của tính từ い (hoặc lấy thân tính từ な) rồi thêm さ để tạo danh từ chỉ mức độ: {高|たか}い→{高|たか}さ, {大|おお}きい→{大|おお}きさ, {便|べん}{利|り}→{便|べん}{利|り}さ. いい thành よさ.',

      examples: [
        {
          ja: '{山|やま}の {高|たか}さは どうやって {測|はか}るか、{知|し}っていますか。',
          meaning: 'Anh/chị có biết người ta đo chiều cao núi như thế nào không?'
        },
        {
          ja: '{新|あたら}しい {橋|はし}の {長|なが}さは 3,911メートルです。',
          meaning: 'Chiều dài cây cầu mới là 3.911 mét.'
        }
      ]
    },
    {
      pattern: '～かな',
      flashcardSentences: [
        {
          ja: 'あした {晴|は}れるかな。',
          meaning: 'Không biết ngày mai trời có nắng không nhỉ. (nói thân mật)'
        }
      ],
      clozes: [
        {
          before: 'ハンスは {学|がっ}{校|こう}で {元|げん}{気|き}',
          answer: 'かな',
          after: '。',
          distractors: ['だかな', 'なかな', 'ですかな'],
          meaning: 'Không biết Hans ở trường có khỏe không nhỉ. (tự hỏi, nói thân mật)'
        },
        {
          before: 'あした {雨|あめ}が {降|ふ}る',
          answer: 'かな',
          after: '。',
          distractors: ['ですかな', 'ましょうか', 'かどうか'],
          meaning: 'Không biết mai có mưa không nhỉ. (tự hỏi, nói thân mật)'
        },
        {
          before: 'この ケーキ、おいしい',
          answer: 'かな',
          after: '。',
          distractors: ['だかな', 'なかな', 'ですかな'],
          meaning: 'Không biết cái bánh này có ngon không nhỉ. (tự hỏi, nói thân mật)'
        }
      ],
      title: 'Tự hỏi nhẹ (～かな)',
      explanation:
        'かな ở cuối câu hỏi thể hiện tự hỏi, không đòi câu trả lời. Nhẹ nhàng hơn hỏi trực tiếp.',
      examples: [
        {
          ja: 'ハンスは {学|がっ}{校|こう}で {元|げん}{気|き}かな。',
          meaning: 'Không biết Hans ở trường có khỏe không nhỉ.'
        }
      ]
    }
  ]
};
