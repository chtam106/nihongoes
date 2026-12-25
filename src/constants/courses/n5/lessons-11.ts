import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 11 (counters, duration, かかります, だけ). */
export const n5Lesson11: Lesson = {
  id: 'lesson-11',
  number: 11,
  title: { vi: 'Mất bao lâu?' },
  focus: { vi: 'Đếm đồ vật và người, nói mất bao lâu, và dùng だけ nghĩa "chỉ".' },
  vocab: [
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: { vi: 'có (con, anh chị em); ở (người ở một nước, một nơi)' }
    },
    {
      word: 'かかります',
      partOfSpeech: 'verb',
      meaning: { vi: 'mất, tốn (thời gian, tiền)' }
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nghỉ (làm, học), nghỉ ngơi' }
    },
    {
      word: '{一|ひと}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'một cái' }
    },
    {
      word: '{二|ふた}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'hai cái' }
    },
    {
      word: '{三|みっ}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'ba cái' }
    },
    {
      word: '{四|よっ}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'bốn cái' }
    },
    {
      word: '{五|いつ}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'năm cái' }
    },
    {
      word: '{六|むっ}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'sáu cái' }
    },
    {
      word: '{七|なな}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'bảy cái' }
    },
    {
      word: '{八|やっ}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'tám cái' }
    },
    {
      word: '{九|ここの}つ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'chín cái' }
    },
    {
      word: '{十|とお}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'mười cái' }
    },
    {
      word: 'いくつ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'mấy cái, bao nhiêu cái' }
    },
    {
      word: '{一|ひと}{人|り}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'một người' }
    },
    {
      word: '{二|ふた}{人|り}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'hai người' }
    },
    {
      word: '～{人|にん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm người' }
    },
    {
      word: '～{台|だい}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm máy móc, xe cộ' }
    },
    {
      word: '～{枚|まい}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm vật mỏng (giấy, tem, áo sơ mi)' }
    },
    {
      word: '～{回|かい}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm số lần' }
    },
    {
      word: 'りんご',
      partOfSpeech: 'noun',
      meaning: { vi: 'quả táo' }
    },
    {
      word: 'みかん',
      partOfSpeech: 'noun',
      meaning: { vi: 'quả quýt' }
    },
    {
      word: 'サンドイッチ',
      partOfSpeech: 'noun',
      meaning: { vi: 'bánh sandwich' }
    },
    {
      word: 'カレー[ライス]',
      partOfSpeech: 'noun',
      meaning: { vi: '[cơm] cà ri' }
    },
    {
      word: 'アイスクリーム',
      partOfSpeech: 'noun',
      meaning: { vi: 'ice cream - kem' }
    },
    {
      word: '{切|きっ}{手|て}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tem thư' }
    },
    {
      word: 'はがき',
      partOfSpeech: 'noun',
      meaning: { vi: 'bưu thiếp' }
    },
    {
      word: '{封|ふう}{筒|とう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phong bì' }
    },
    {
      word: '{両|りょう}{親|しん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bố mẹ (của mình)' }
    },
    {
      word: '{兄|きょう}{弟|だい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'anh chị em' }
    },
    {
      word: '{兄|あに}',
      partOfSpeech: 'noun',
      meaning: { vi: 'anh trai (của tôi)' }
    },
    {
      word: 'お{兄|にい}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'anh trai (của người khác)' }
    },
    {
      word: '{姉|あね}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chị gái (của tôi)' }
    },
    {
      word: 'お{姉|ねえ}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'chị gái (của người khác)' }
    },
    {
      word: '{弟|おとうと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'em trai (của tôi)' }
    },
    {
      word: '{弟|おとうと}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'em trai (của người khác)' }
    },
    {
      word: '{妹|いもうと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'em gái (của tôi)' }
    },
    {
      word: '{妹|いもうと}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'em gái (của người khác)' }
    },
    {
      word: '{外|がい}{国|こく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước ngoài' }
    },
    {
      word: '{留|りゅう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'du học sinh' }
    },
    {
      word: 'クラス',
      partOfSpeech: 'noun',
      meaning: { vi: 'class - lớp học' }
    },
    {
      word: '～{時|じ}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm số giờ (khoảng thời gian)' }
    },
    {
      word: '～{週|しゅう}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm số tuần' }
    },
    {
      word: '～か{月|げつ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm số tháng' }
    },
    {
      word: '～{年|ねん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'đơn vị đếm số năm' }
    },
    {
      word: '～ぐらい',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'khoảng ~ (số lượng, thời gian kéo dài: khoảng 3 tiếng, khoảng 10 người)' }
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bao lâu; bao nhiêu' }
    },
    {
      word: '{全|ぜん}{部|ぶ}で',
      partOfSpeech: 'adverb',
      meaning: { vi: 'tổng cộng' }
    },
    {
      word: 'みんな',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'mọi người, tất cả (thường nói về người, cách nói thân mật)' }
    },
    {
      word: '～だけ',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'chỉ ~' }
    },
    {
      word: '{船|ふな}{便|びん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thư đường biển' }
    },
    {
      word: '{航|こう}{空|くう}{便|びん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thư đường hàng không (cũng nói エアメール)' }
    }
  ],
  phrases: [
    {
      word: 'かしこまりました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vâng, tôi đã rõ ạ. (Cách nói rất trang trọng, nhận lời và sẽ làm theo yêu cầu.)'
      }
    },
    {
      word: '～でお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cho tôi ~ ạ. (khi chọn một trong các cách, các món)' }
    },
    {
      word: 'いいお{天|てん}{気|き}ですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Trời đẹp nhỉ. (câu mở đầu khi gặp nhau)' }
    },
    {
      word: 'お{出|で}かけですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị đi ra ngoài đấy à?' }
    },
    {
      word: 'ちょっと～まで。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi ra ~ một lát. (đáp khi được hỏi đi đâu đấy)' }
    },
    {
      word: '{行|い}ってらっしゃい。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị đi nhé. (người ở lại nói với người đi)' }
    },
    {
      word: '{行|い}ってきます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi đi đây. (người đi nói, nghĩa đen là "tôi đi rồi về")' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson11-going-out',
      title: { vi: 'Ra ngoài' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、おはようございます。いいお{天|てん}{気|き}ですね。',
          meaning: { vi: 'Anh Tom, chào buổi sáng. Trời đẹp nhỉ.' }
        },
        {
          speakerId: 'tom',
          ja: 'おはようございます。ええ、いいお{天|てん}{気|き}ですね。',
          meaning: { vi: 'Chào buổi sáng. Vâng, trời đẹp nhỉ.' }
        },
        {
          speakerId: 'yuki',
          ja: 'お{出|で}かけですか？',
          meaning: { vi: 'Anh đi ra ngoài đấy à?' }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、ちょっとスーパーまで。りんごとパンを{買|か}います。',
          meaning: { vi: 'Vâng, tôi ra siêu thị một lát. Tôi mua táo và bánh mì.' }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{行|い}ってらっしゃい。',
          meaning: { vi: 'Thế à. Anh đi nhé.' }
        },
        {
          speakerId: 'tom',
          ja: '{行|い}ってきます。',
          meaning: { vi: 'Vâng, tôi đi đây.' }
        }
      ]
    },
    {
      id: 'conv-lesson11-post-office',
      title: { vi: 'Gửi hàng sang Việt Nam' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'clerk', name: '郵便局の人', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'すみません。この{荷|に}{物|もつ}をベトナムまでお{願|ねが}いします。',
          meaning: { vi: 'Xin lỗi, cho tôi gửi kiện hàng này sang Việt Nam.' }
        },
        {
          speakerId: 'clerk',
          ja: 'はい。{航|こう}{空|くう}{便|びん}ですか、{船|ふな}{便|びん}ですか？',
          meaning: { vi: 'Vâng. Chị gửi đường hàng không hay đường biển ạ?' }
        },
        {
          speakerId: 'mai',
          ja: '{船|ふな}{便|びん}はどのくらいかかりますか？',
          meaning: { vi: 'Đường biển mất bao lâu?' }
        },
        {
          speakerId: 'clerk',
          ja: '{1|いっ}か{月|げつ}ぐらいです。{航|こう}{空|くう}{便|びん}は{4日|よっか}ぐらいです。',
          meaning: { vi: 'Khoảng 1 tháng ạ. Đường hàng không khoảng 4 ngày.' }
        },
        {
          speakerId: 'mai',
          ja: 'じゃ、{航|こう}{空|くう}{便|びん}でお{願|ねが}いします。{80|はちじゅう}{円|えん}の{切|きっ}{手|て}も{5|ご}{枚|まい}ください。',
          meaning: { vi: 'Vậy cho tôi gửi đường hàng không. Cho tôi cả 5 con tem 80 yen nữa.' }
        },
        {
          speakerId: 'clerk',
          ja: 'かしこまりました。{全|ぜん}{部|ぶ}で{4,400|よんせんよんひゃく}{円|えん}です。',
          meaning: { vi: 'Vâng, tôi đã rõ ạ. Tổng cộng 4.400 yen.' }
        }
      ]
    },
    {
      id: 'conv-lesson11-family',
      title: { vi: 'Anh chị em' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさんは{兄|きょう}{弟|だい}が{何|なん}{人|にん}いますか？',
          meaning: { vi: 'Anh Tom có mấy anh chị em?' }
        },
        {
          speakerId: 'tom',
          ja: '{2人|ふたり}います。{姉|あね}と{弟|おとうと}です。',
          meaning: { vi: 'Tôi có 2 người. Chị gái và em trai.' }
        },
        {
          speakerId: 'yuki',
          ja: 'お{姉|ねえ}さんは{日|に}{本|ほん}にいますか？',
          meaning: { vi: 'Chị gái anh có ở Nhật không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、アメリカにいます。{弟|おとうと}もアメリカにいます。',
          meaning: { vi: 'Không, chị ấy ở Mỹ. Em trai tôi cũng ở Mỹ.' }
        },
        {
          speakerId: 'yuki',
          ja: 'よく{会|あ}いますか？',
          meaning: { vi: 'Anh có hay gặp họ không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、{1|いち}{年|ねん}に{1回|いっかい}だけ{会|あ}います。',
          meaning: { vi: 'Không, mỗi năm tôi chỉ gặp một lần.' }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。',
          meaning: { vi: 'Thế à.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',
      flashcardSentences: [
        { ja: 'みかんを{3|みっ}つください。', meaning: { vi: 'Cho tôi 3 quả quýt.' } },
        {
          ja: 'シャツを{2|に}{枚|まい}{買|か}いました。',
          meaning: { vi: 'Tôi đã mua 2 chiếc áo sơ mi.' }
        },
        { ja: '{車|くるま}が{2|に}{台|だい}あります。', meaning: { vi: 'Tôi có 2 chiếc ô tô.' } },
        {
          ja: '{教|きょう}{室|しつ}に{学|がく}{生|せい}が{8|はち}{人|にん}います。',
          meaning: { vi: 'Trong lớp học có 8 sinh viên.' }
        }
      ],

      clozes: [
        {
          before: 'りんごを',
          answer: '{4|よっ}つ',
          after: '{買|か}いました。',
          distractors: ['{4|よん}{枚|まい}', '{4人|よにん}', '{4|よん}{台|だい}'],
          meaning: { vi: 'Tôi đã mua 4 quả táo.' }
        },
        {
          before: '{切|きっ}{手|て}を{5|ご}',
          answer: '{枚|まい}',
          after: 'ください。',
          distractors: ['つ', '{台|だい}', '{回|かい}'],
          meaning: { vi: 'Cho tôi 5 con tem.' }
        },
        {
          before: '{家|うち}に{車|くるま}が{2|に}',
          answer: '{台|だい}',
          after: 'あります。',
          distractors: ['{枚|まい}', '{人|にん}', 'つ'],
          meaning: { vi: 'Nhà tôi có 2 chiếc ô tô.' }
        }
      ],
      title: { vi: 'Cách đếm tiếng Nhật' },
      explanation: {
        vi: 'Dùng ひとつ～とお để đếm đồ vật từ 1 đến 10. Người đếm bằng ひとり/ふたり/〜にん, máy móc và xe bằng 〜だい, vật mỏng (giấy, tem, áo sơ mi) bằng 〜まい, số lần bằng 〜かい. Số + đơn vị đếm đứng ngay trước động từ, không thêm trợ từ: りんごを 4つ {買|か}いました. Riêng số lần và khoảng thời gian có thể đứng trước cả cụm danh từ + を: 2{回|かい} {映|えい}{画|が}を {見|み}ます.\n4つ đọc là よっつ như trong phần từ vựng. Từ 11 trở lên dùng số thường, không thêm つ.\nMột số cách đọc bị đổi: 1{人|り} ひとり, 2{人|り} ふたり, 4{人|にん} よにん. 1{回|かい} いっかい, 6{回|かい} ろっかい, 8{回|かい} はっかい, 10{回|かい} じゅっかい. 4{年|ねん} よねん, 4{時|じ}{間|かん} よじかん, 9{時|じ}{間|かん} くじかん. 1{週|しゅう}{間|かん} いっしゅうかん, 8{週|しゅう}{間|かん} はっしゅうかん, 10{週|しゅう}{間|かん} じゅっしゅうかん. 1か{月|げつ} いっかげつ, 6か{月|げつ} ろっかげつ, 8か{月|げつ} はちかげつ hoặc はっかげつ (cách nào cũng đúng), 10か{月|げつ} じゅっかげつ. Đếm số ngày thì đọc như ngày trong lịch: {2日|ふつか} ふつか, {3日|みっか} みっか, {7日|なのか} なのか. Riêng một ngày là {1日|いちにち} いちにち, không đọc ついたち. {台|だい} và {枚|まい} thì không đổi.'
      },
      examples: [
        { ja: 'りんごを{4|よっ}つ{買|か}いました。', meaning: { vi: 'Tôi đã mua 4 quả táo.' } },
        {
          ja: '{切|きっ}{手|て}を{5|ご}{枚|まい}と、はがきを{2|に}{枚|まい}ください。',
          meaning: { vi: 'Cho tôi 5 con tem và 2 tấm bưu thiếp.' }
        },
        {
          ja: '{外|がい}{国|こく}{人|じん}の{学|がく}{生|せい}が{2人|ふたり}います。',
          meaning: { vi: 'Có 2 sinh viên người nước ngoài.' }
        },
        { ja: '{子|こ}どもが{2人|ふたり}います。', meaning: { vi: 'Tôi có 2 con.' } }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんが{何|なん}{人|にん}いますか？',
          meaning: { vi: 'Bạn có mấy đứa con?' }
        },
        {
          ja: '{卵|たまご}をいくつ{買|か}いましたか？',
          meaning: { vi: 'Bạn đã mua mấy quả trứng?' }
        },
        {
          ja: '{2人|ふたり}います。',
          meaning: { vi: 'Tôi có 2 đứa. (trả lời câu "Bạn có mấy đứa con?")' }
        },
        {
          ja: '{5|いつ}つ{買|か}いました。',
          meaning: { vi: 'Tôi đã mua 5 quả. (trả lời câu "Bạn đã mua mấy quả trứng?")' }
        }
      ],

      clozes: [
        {
          before: 'みかんを',
          answer: 'いくつ',
          after: '{買|か}いましたか？',
          distractors: ['{何|なん}{枚|まい}', '{何|なん}{人|にん}', '{何|なん}{台|だい}'],
          meaning: { vi: 'Anh/Chị đã mua mấy quả quýt?' }
        },
        {
          before: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が',
          answer: '{何|なん}{人|にん}',
          after: 'いますか？',
          distractors: ['いくつ', '{何|なん}{台|だい}', '{何|なん}{枚|まい}'],
          meaning: { vi: 'Công ty này có bao nhiêu người nước ngoài?' }
        },
        {
          before: 'この{事|じ}{務|む}{所|しょ}にコンピューターが',
          answer: '{何|なん}{台|だい}',
          after: 'ありますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{枚|まい}', '{何|なん}{回|かい}'],
          meaning: { vi: 'Văn phòng này có bao nhiêu chiếc máy tính?' }
        }
      ],
      title: { vi: 'Hỏi số lượng' },
      explanation: {
        vi: 'Đếm đồ vật nói chung thì hỏi bằng いくつ. Với đơn vị đếm cụ thể dùng なん + đơn vị đếm (vd. {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'みかんをいくつ{買|か}いましたか？',
            meaning: { vi: 'Anh/Chị đã mua mấy quả quýt?' },

            dialogueGroup: 'qa-11-2-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{8|やっ}つ{買|か}いました。',
            meaning: { vi: 'Tôi đã mua 8 quả.' },

            dialogueGroup: 'qa-11-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が{何|なん}{人|にん}いますか？',
            meaning: { vi: 'Công ty này có bao nhiêu người nước ngoài?' },

            dialogueGroup: 'qa-11-2-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{5|ご}{人|にん}います。',
            meaning: { vi: 'Có 5 người.' },

            dialogueGroup: 'qa-11-2-2',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      flashcardSentences: [
        {
          ja: '{家|うち}から{駅|えき}まで{10分|じゅっぷん}ぐらいかかります。',
          meaning: { vi: 'Từ nhà tôi đến nhà ga mất khoảng 10 phút.' }
        },
        {
          ja: '{東|とう}{京|きょう}から{大|おお}{阪|さか}まで{新|しん}{幹|かん}{線|せん}でどのくらいかかりますか？',
          meaning: { vi: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?' }
        },
        {
          ja: '{2|に}{時|じ}{間|かん}{半|はん}ぐらいかかります。',
          meaning: {
            vi: 'Mất khoảng 2 tiếng rưỡi. (trả lời câu "Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|おお}{阪|さか}から{東|とう}{京|きょう}まで',
          answer: 'どのくらい',
          after: 'かかりますか？',
          distractors: ['いくら', 'いくつ', '{何|なん}{時|じ}'],
          meaning: { vi: 'Từ Osaka đến Tokyo mất bao lâu?' }
        },
        {
          before: '{15|じゅうご}{分|ふん}',
          answer: 'ぐらい',
          after: 'かかります。',
          distractors: ['だけ', 'から', 'まで'],
          meaning: { vi: 'Mất khoảng 15 phút.' }
        },
        {
          before: '{新|しん}{幹|かん}{線|せん}で{2|に}{時|じ}{間|かん}{半|はん}',
          answer: 'かかります',
          after: '。',
          distractors: ['あります', 'かかりません', 'かかりませんでした'],
          meaning: { vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.' }
        }
      ],
      title: { vi: 'Thời gian và chi phí (どのくらい)' },
      explanation: {
        vi: 'どのくらい hỏi bao lâu hoặc bao nhiêu. 〜ぐらい sau số lượng nghĩa "khoảng". Thời gian hay tiền phải bỏ ra thì dùng かかります. Hỏi giá một món đồ thì dùng いくら. Khoảng thời gian không cần trợ từ: 3{年|ねん} {勉|べん}{強|きょう}しました. Có thể đặt trước cả cụm danh từ + を: 2{時|じ}{間|かん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します.'
      },
      examples: [
        { ja: '{15|じゅうご}{分|ふん}ぐらいかかります。', meaning: { vi: 'Mất khoảng 15 phút.' } },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}に{1|いち}{年|ねん}います。',
          meaning: { vi: 'Tôi ở Nhật 1 năm.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どのくらい{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しましたか？',
            meaning: { vi: 'Anh/Chị đã học tiếng Nhật bao lâu?' },

            dialogueGroup: 'qa-11-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{3|さん}{年|ねん}{勉|べん}{強|きょう}しました。',
            meaning: { vi: 'Tôi đã học 3 năm.' },

            dialogueGroup: 'qa-11-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{大|おお}{阪|さか}から{東|とう}{京|きょう}までどのくらいかかりますか？',
            meaning: { vi: 'Từ Osaka đến Tokyo mất bao lâu?' },

            dialogueGroup: 'qa-11-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{2|に}{時|じ}{間|かん}{半|はん}かかります。',
            meaning: { vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.' },

            dialogueGroup: 'qa-11-3-2',
            speaker: { name: '駅員', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Period に Number {回|かい}',
      flashcardSentences: [
        {
          ja: '{1週|いっしゅう}{間|かん}に{2|に}{回|かい}スーパーへ{行|い}きます。',
          meaning: { vi: 'Mỗi tuần tôi đi siêu thị 2 lần.' }
        }
      ],

      clozes: [
        {
          before: '{1|いっ}か{月|げつ}',
          answer: 'に',
          after: '{2|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          distractors: ['へ', 'を', 'が'],
          meaning: { vi: 'Mỗi tháng tôi xem phim 2 lần.' }
        },
        {
          before: '{1週|いっしゅう}{間|かん}に{3|さん}',
          answer: '{回|かい}',
          after: 'テニスをします。',
          distractors: ['{枚|まい}', '{台|だい}', '{人|にん}'],
          meaning: { vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.' }
        },
        {
          before: '{1|いち}{年|ねん}に',
          answer: '{何|なん}{回|かい}',
          after: '{国|くに}へ{帰|かえ}りますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{台|だい}', 'いくつ'],
          meaning: { vi: 'Mỗi năm bạn về nước mấy lần?' }
        }
      ],
      title: { vi: 'Tần suất (に ... {回|かい})' },
      explanation: {
        vi: 'Nói tần suất bằng khoảng thời gian + に + số + {回|かい} + động từ, vd. 1か{月|げつ}に 2{回|かい} (một tháng 2 lần).'
      },

      examples: [
        {
          ja: '{1|いっ}か{月|げつ}に{2|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          meaning: { vi: 'Mỗi tháng tôi xem phim 2 lần.' }
        },
        {
          ja: '{1週|いっしゅう}{間|かん}に{3|さん}{回|かい}テニスをします。',
          meaning: { vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.' }
        }
      ],
      answers: {
        explanation: { vi: 'Hỏi số lần bằng {何|なん}{回|かい}.' },
        examples: [
          {
            ja: '{1週|いっしゅう}{間|かん}に{何|なん}{回|かい}テニスをしますか？',
            meaning: { vi: 'Mỗi tuần anh/chị chơi quần vợt mấy lần?' },
            dialogueGroup: 'qa-11-4-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{2|に}{回|かい}ぐらいします。',
            meaning: { vi: 'Tôi chơi khoảng 2 lần.' },
            dialogueGroup: 'qa-11-4-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N / Quantity だけ',
      flashcardSentences: [
        {
          ja: '{朝|あさ}はコーヒーだけ{飲|の}みます。',
          meaning: { vi: 'Buổi sáng tôi chỉ uống cà phê.' }
        }
      ],
      clozes: [
        {
          before: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{1人|ひとり}',
          answer: 'だけ',
          after: 'います。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: { vi: 'Chỉ có một nhân viên người nước ngoài.' }
        },
        {
          before: '{休|やす}みは{日|にち}{曜|よう}{日|び}',
          answer: 'だけ',
          after: 'です。',
          distractors: ['も', 'まで', 'ぐらい'],
          meaning: { vi: 'Ngày nghỉ chỉ có chủ nhật.' }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}に{卵|たまご}が{1|ひと}つ',
          answer: 'だけ',
          after: 'あります。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: { vi: 'Trong tủ lạnh chỉ có 1 quả trứng.' }
        }
      ],
      title: { vi: 'Chỉ (だけ)' },
      explanation: {
        vi: 'N / số lượng + だけ: chỉ chừng đó, không hơn (số lượng), hoặc chỉ N, ngoài ra không có gì khác (danh từ). だけ đứng ngay sau danh từ hoặc số lượng mà nó giới hạn: 1つだけ (chỉ một cái), {日|にち}{曜|よう}{日|び}だけ (chỉ chủ nhật). Động từ vẫn ở dạng khẳng định.'
      },

      examples: [
        {
          ja: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{1人|ひとり}だけいます。',
          meaning: { vi: 'Chỉ có một nhân viên người nước ngoài.' }
        },
        {
          ja: '{休|やす}みは{日|にち}{曜|よう}{日|び}だけです。',
          meaning: { vi: 'Ngày nghỉ chỉ có chủ nhật.' }
        }
      ]
    }
  ]
};
