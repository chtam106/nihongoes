import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 11 (counters, duration, かかります, だけ). */
export const n5Lesson11: Lesson = {
  id: 'lesson-11',
  number: 11,
  title: 'Mất bao lâu?',
  focus: 'Đếm đồ vật và người, nói mất bao lâu, và dùng だけ nghĩa "chỉ".',
  vocab: [
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: 'có (con, anh chị em); ở (người ở một nước, một nơi)'
    },
    {
      word: 'かかります',
      partOfSpeech: 'verb',
      meaning: 'mất, tốn (thời gian, tiền)'
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: 'nghỉ (làm, học), nghỉ ngơi'
    },
    {
      word: '{一|ひと}つ',
      partOfSpeech: 'suffix',
      meaning: 'một cái'
    },
    {
      word: '{二|ふた}つ',
      partOfSpeech: 'suffix',
      meaning: 'hai cái'
    },
    {
      word: '{三|みっ}つ',
      partOfSpeech: 'suffix',
      meaning: 'ba cái'
    },
    {
      word: '{四|よっ}つ',
      partOfSpeech: 'suffix',
      meaning: 'bốn cái'
    },
    {
      word: '{五|いつ}つ',
      partOfSpeech: 'suffix',
      meaning: 'năm cái'
    },
    {
      word: '{六|むっ}つ',
      partOfSpeech: 'suffix',
      meaning: 'sáu cái'
    },
    {
      word: '{七|なな}つ',
      partOfSpeech: 'suffix',
      meaning: 'bảy cái'
    },
    {
      word: '{八|やっ}つ',
      partOfSpeech: 'suffix',
      meaning: 'tám cái'
    },
    {
      word: '{九|ここの}つ',
      partOfSpeech: 'suffix',
      meaning: 'chín cái'
    },
    {
      word: '{十|とお}',
      partOfSpeech: 'suffix',
      meaning: 'mười cái'
    },
    {
      word: 'いくつ',
      partOfSpeech: 'suffix',
      meaning: 'mấy cái, bao nhiêu cái'
    },
    {
      word: '{一|ひと}{人|り}',
      partOfSpeech: 'suffix',
      meaning: 'một người'
    },
    {
      word: '{二|ふた}{人|り}',
      partOfSpeech: 'suffix',
      meaning: 'hai người'
    },
    {
      word: '～{人|にん}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm người'
    },
    {
      word: '～{台|だい}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm máy móc, xe cộ'
    },
    {
      word: '～{枚|まい}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm vật mỏng (giấy, tem, áo sơ mi)'
    },
    {
      word: '～{回|かい}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm số lần'
    },
    {
      word: 'りんご',
      partOfSpeech: 'noun',
      meaning: 'quả táo'
    },
    {
      word: 'みかん',
      partOfSpeech: 'noun',
      meaning: 'quả quýt'
    },
    {
      word: 'サンドイッチ',
      partOfSpeech: 'noun',
      meaning: 'bánh sandwich'
    },
    {
      word: 'カレー[ライス]',
      partOfSpeech: 'noun',
      meaning: '[cơm] cà ri'
    },
    {
      word: 'アイスクリーム',
      partOfSpeech: 'noun',
      meaning: 'ice cream - kem'
    },
    {
      word: '{切|きっ}{手|て}',
      partOfSpeech: 'noun',
      meaning: 'tem thư'
    },
    {
      word: 'はがき',
      partOfSpeech: 'noun',
      meaning: 'bưu thiếp'
    },
    {
      word: '{封|ふう}{筒|とう}',
      partOfSpeech: 'noun',
      meaning: 'phong bì'
    },
    {
      word: '{両|りょう}{親|しん}',
      partOfSpeech: 'noun',
      meaning: 'bố mẹ (của mình)'
    },
    {
      word: '{兄|きょう}{弟|だい}',
      partOfSpeech: 'noun',
      meaning: 'anh chị em'
    },
    {
      word: '{兄|あに}',
      partOfSpeech: 'noun',
      meaning: 'anh trai (của tôi)'
    },
    {
      word: 'お{兄|にい}さん',
      partOfSpeech: 'noun',
      meaning: 'anh trai (của người khác)'
    },
    {
      word: '{姉|あね}',
      partOfSpeech: 'noun',
      meaning: 'chị gái (của tôi)'
    },
    {
      word: 'お{姉|ねえ}さん',
      partOfSpeech: 'noun',
      meaning: 'chị gái (của người khác)'
    },
    {
      word: '{弟|おとうと}',
      partOfSpeech: 'noun',
      meaning: 'em trai (của tôi)'
    },
    {
      word: '{弟|おとうと}さん',
      partOfSpeech: 'noun',
      meaning: 'em trai (của người khác)'
    },
    {
      word: '{妹|いもうと}',
      partOfSpeech: 'noun',
      meaning: 'em gái (của tôi)'
    },
    {
      word: '{妹|いもうと}さん',
      partOfSpeech: 'noun',
      meaning: 'em gái (của người khác)'
    },
    {
      word: '{外|がい}{国|こく}',
      partOfSpeech: 'noun',
      meaning: 'nước ngoài'
    },
    {
      word: '{留|りゅう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: 'du học sinh'
    },
    {
      word: 'クラス',
      partOfSpeech: 'noun',
      meaning: 'class - lớp học'
    },
    {
      word: '～{時|じ}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm số giờ (khoảng thời gian)'
    },
    {
      word: '～{週|しゅう}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm số tuần'
    },
    {
      word: '～か{月|げつ}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm số tháng'
    },
    {
      word: '～{年|ねん}',
      partOfSpeech: 'suffix',
      meaning: 'đơn vị đếm số năm'
    },
    {
      word: '～ぐらい',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'adverb',
      meaning: 'khoảng ~ (số lượng, thời gian kéo dài: khoảng 3 tiếng, khoảng 10 người)'
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: 'bao lâu; bao nhiêu'
    },
    {
      word: '{全|ぜん}{部|ぶ}で',
      partOfSpeech: 'adverb',
      meaning: 'tổng cộng'
    },
    {
      word: 'みんな',
      partOfSpeech: 'pronoun',
      meaning: 'mọi người, tất cả (thường nói về người, cách nói thân mật)'
    },
    {
      word: '～だけ',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'adverb',
      meaning: 'chỉ ~'
    },
    {
      word: '{船|ふな}{便|びん}',
      partOfSpeech: 'noun',
      meaning: 'gửi đường biển (thư, bưu kiện)'
    },
    {
      word: '{航|こう}{空|くう}{便|びん}',
      partOfSpeech: 'noun',
      meaning: 'gửi đường hàng không (thư, bưu kiện; cũng nói エアメール)'
    }
  ],
  phrases: [
    {
      word: 'かしこまりました。',
      partOfSpeech: 'expression',
      meaning: 'Vâng ạ. (Cách nói rất trang trọng, nhận lời và sẽ làm theo yêu cầu.)'
    },
    {
      word: '～でお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: 'Cho tôi ~ ạ. (khi chọn một trong các cách, các món)'
    },
    {
      word: 'いいお{天|てん}{気|き}ですね。',
      partOfSpeech: 'expression',
      meaning: 'Trời đẹp nhỉ. (câu mở đầu khi gặp nhau)'
    },
    {
      word: 'お{出|で}かけですか？',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị đi ra ngoài đấy à?'
    },
    {
      word: 'ちょっと～まで。',
      partOfSpeech: 'expression',
      meaning: 'Tôi ra ~ một lát. (đáp khi được hỏi đi đâu đấy)'
    },
    {
      word: '{行|い}ってらっしゃい。',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị đi nhé. (người ở lại nói với người đi)'
    },
    {
      word: '{行|い}ってきます。',
      partOfSpeech: 'expression',
      meaning: 'Tôi đi đây. (người đi nói, nghĩa đen là "tôi đi rồi về")'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson11-going-out',
      title: 'Ra ngoài',
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、おはようございます。いいお{天|てん}{気|き}ですね。',
          meaning: 'Tom, chào buổi sáng. Trời đẹp nhỉ.'
        },
        {
          speakerId: 'tom',
          ja: 'おはようございます。ええ、いいお{天|てん}{気|き}ですね。',
          meaning: 'Chào buổi sáng. Vâng, trời đẹp nhỉ.'
        },
        {
          speakerId: 'yuki',
          ja: 'お{出|で}かけですか？',
          meaning: 'Bạn đi ra ngoài đấy à?'
        },
        {
          speakerId: 'tom',
          ja: 'ええ、ちょっとスーパーまで。りんごとパンを{買|か}います。',
          meaning: 'Vâng, tôi ra siêu thị một lát. Tôi mua táo và bánh mì.'
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{行|い}ってらっしゃい。',
          meaning: 'Vậy à. Bạn đi nhé.'
        },
        {
          speakerId: 'tom',
          ja: '{行|い}ってきます。',
          meaning: 'Vâng, tôi đi đây.'
        }
      ]
    },
    {
      id: 'conv-lesson11-post-office',
      title: 'Gửi hàng sang Việt Nam',
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'clerk', name: '郵便局の人', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'すみません。この{荷|に}{物|もつ}をベトナムまでお{願|ねが}いします。',
          meaning: 'Xin lỗi, cho tôi gửi kiện hàng này sang Việt Nam.'
        },
        {
          speakerId: 'clerk',
          ja: 'はい。{航|こう}{空|くう}{便|びん}ですか、{船|ふな}{便|びん}ですか？',
          meaning: 'Vâng. Chị gửi đường hàng không hay đường biển ạ?'
        },
        {
          speakerId: 'mai',
          ja: '{船|ふな}{便|びん}はどのくらいかかりますか？',
          meaning: 'Đường biển mất bao lâu?'
        },
        {
          speakerId: 'clerk',
          ja: '{１|いっ}か{月|げつ}ぐらいです。{航|こう}{空|くう}{便|びん}は{４日|よっか}ぐらいです。',
          meaning: 'Khoảng 1 tháng ạ. Đường hàng không khoảng 4 ngày.'
        },
        {
          speakerId: 'mai',
          ja: 'じゃ、{航|こう}{空|くう}{便|びん}でお{願|ねが}いします。{８０|はちじゅう}{円|えん}の{切|きっ}{手|て}も{５|ご}{枚|まい}ください。',
          meaning: 'Vậy cho tôi gửi đường hàng không. Cho tôi cả 5 con tem 80 yên nữa.'
        },
        {
          speakerId: 'clerk',
          ja: 'かしこまりました。{全|ぜん}{部|ぶ}で{４,４００|よんせんよんひゃく}{円|えん}です。',
          meaning: 'Vâng ạ. Tổng cộng 4.400 yên.'
        }
      ]
    },
    {
      id: 'conv-lesson11-family',
      title: 'Anh chị em',
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさんは{兄|きょう}{弟|だい}が{何|なん}{人|にん}いますか？',
          meaning: 'Tom, bạn có mấy anh chị em?'
        },
        {
          speakerId: 'tom',
          ja: '{２人|ふたり}います。{姉|あね}と{弟|おとうと}です。',
          meaning: 'Tôi có 2 người. Chị gái và em trai.'
        },
        {
          speakerId: 'yuki',
          ja: 'お{姉|ねえ}さんは{日|に}{本|ほん}にいますか？',
          meaning: 'Chị gái bạn có ở Nhật không?'
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、アメリカにいます。{弟|おとうと}もアメリカにいます。',
          meaning: 'Không, chị ấy ở Mỹ. Em trai tôi cũng ở Mỹ.'
        },
        {
          speakerId: 'yuki',
          ja: 'よく{会|あ}いますか？',
          meaning: 'Bạn có hay gặp họ không?'
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、{１|いち}{年|ねん}に{１回|いっかい}だけ{会|あ}います。',
          meaning: 'Không, mỗi năm tôi chỉ gặp một lần.'
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。',
          meaning: 'Vậy à.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',
      flashcardSentences: [
        { ja: 'みかんを{３|みっ}つください。', meaning: 'Cho tôi 3 quả quýt.' },
        {
          ja: 'シャツを{２|に}{枚|まい}{買|か}いました。',
          meaning: 'Tôi đã mua 2 chiếc áo sơ mi.'
        },
        { ja: '{車|くるま}が{２|に}{台|だい}あります。', meaning: 'Tôi có 2 chiếc ô tô.' },
        {
          ja: '{教|きょう}{室|しつ}に{学|がく}{生|せい}が{８|はち}{人|にん}います。',
          meaning: 'Trong lớp học có 8 sinh viên.'
        }
      ],

      clozes: [
        {
          before: 'りんごを',
          answer: '{４|よっ}つ',
          after: '{買|か}いました。',
          distractors: ['{４|よん}{枚|まい}', '{４人|よにん}', '{４|よん}{台|だい}'],
          meaning: 'Tôi đã mua 4 quả táo.'
        },
        {
          before: '{切|きっ}{手|て}を{５|ご}',
          answer: '{枚|まい}',
          after: 'ください。',
          distractors: ['つ', '{台|だい}', '{回|かい}'],
          meaning: 'Cho tôi 5 con tem.'
        },
        {
          before: '{家|うち}に{車|くるま}が{２|に}',
          answer: '{台|だい}',
          after: 'あります。',
          distractors: ['{枚|まい}', '{人|にん}', 'つ'],
          meaning: 'Nhà tôi có 2 chiếc ô tô.'
        }
      ],
      title: 'Cách đếm tiếng Nhật',
      explanation:
        'Dùng ひとつ～とお để đếm đồ vật từ 1 đến 10. Người đếm bằng ひとり/ふたり/〜にん, máy móc và xe bằng 〜だい, vật mỏng (giấy, tem, áo sơ mi) bằng 〜まい, số lần bằng 〜かい. Số + đơn vị đếm đứng ngay trước động từ, không thêm trợ từ: りんごを {４|よっ}つ {買|か}いました. Riêng số lần và khoảng thời gian có thể đứng trước cả cụm danh từ + を: ２{回|かい} {映|えい}{画|が}を {見|み}ます.\n{４|よっ}つ đọc là よっつ như trong phần từ vựng. Từ 11 trở lên dùng số thường, không thêm つ.\nMột số cách đọc bị đổi: {１人|ひとり} ひとり, {２人|ふたり} ふたり, {４人|よにん} よにん. {１回|いっかい} いっかい, {６回|ろっかい} ろっかい, {８回|はっかい} はっかい, {１０回|じゅっかい} じゅっかい. {４年|よねん} よねん, {４時|よじ}{間|かん} よじかん, {９時|くじ}{間|かん} くじかん. {１週|いっしゅう}{間|かん} いっしゅうかん, {８週|はっしゅう}{間|かん} はっしゅうかん, {１０週|じゅっしゅう}{間|かん} じゅっしゅうかん. {１|いっ}か{月|げつ} いっかげつ, {６|ろっ}か{月|げつ} ろっかげつ, ８か{月|げつ} はちかげつ hoặc はっかげつ (cách nào cũng đúng), {１０|じゅっ}か{月|げつ} じゅっかげつ. Đếm số ngày thì đọc như ngày trong lịch: {２日|ふつか} ふつか, {３日|みっか} みっか, {７日|なのか} なのか. Riêng một ngày là {１日|いちにち} いちにち, không đọc ついたち. {台|だい} và {枚|まい} thì không đổi.',
      examples: [
        { ja: 'りんごを{４|よっ}つ{買|か}いました。', meaning: 'Tôi đã mua 4 quả táo.' },
        {
          ja: '{切|きっ}{手|て}を{５|ご}{枚|まい}と、はがきを{２|に}{枚|まい}ください。',
          meaning: 'Cho tôi 5 con tem và 2 tấm bưu thiếp.'
        },
        {
          ja: '{外|がい}{国|こく}{人|じん}の{学|がく}{生|せい}が{２人|ふたり}います。',
          meaning: 'Có 2 sinh viên người nước ngoài.'
        },
        { ja: '{子|こ}どもが{２人|ふたり}います。', meaning: 'Tôi có 2 con.' }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんが{何|なん}{人|にん}いますか？',
          meaning: 'Anh/Chị có mấy con?'
        },
        {
          ja: '{卵|たまご}をいくつ{買|か}いましたか？',
          meaning: 'Bạn đã mua mấy quả trứng?'
        },
        {
          ja: '{２人|ふたり}います。',
          meaning: 'Tôi có 2 con. (trả lời câu "Anh/Chị có mấy con?")'
        },
        {
          ja: '{５|いつ}つ{買|か}いました。',
          meaning: 'Tôi đã mua 5 quả. (trả lời câu "Bạn đã mua mấy quả trứng?")'
        }
      ],

      clozes: [
        {
          before: 'みかんを',
          answer: 'いくつ',
          after: '{買|か}いましたか？',
          distractors: ['{何|なん}{枚|まい}', '{何|なん}{人|にん}', '{何|なん}{台|だい}'],
          meaning: 'Anh/Chị đã mua mấy quả quýt?'
        },
        {
          before: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が',
          answer: '{何|なん}{人|にん}',
          after: 'いますか？',
          distractors: ['いくつ', '{何|なん}{台|だい}', '{何|なん}{枚|まい}'],
          meaning: 'Công ty này có bao nhiêu người nước ngoài?'
        },
        {
          before: 'この{事|じ}{務|む}{所|しょ}にコンピューターが',
          answer: '{何|なん}{台|だい}',
          after: 'ありますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{枚|まい}', '{何|なん}{回|かい}'],
          meaning: 'Văn phòng này có bao nhiêu chiếc máy tính?'
        }
      ],
      title: 'Hỏi số lượng',
      explanation:
        'Đếm đồ vật nói chung thì hỏi bằng いくつ. Với đơn vị đếm cụ thể dùng なん + đơn vị đếm (vd. {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}).',

      examples: [],
      answers: {
        examples: [
          {
            ja: 'みかんをいくつ{買|か}いましたか？',
            meaning: 'Bạn đã mua mấy quả quýt?',

            dialogueGroup: 'qa-11-2-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{８|やっ}つ{買|か}いました。',
            meaning: 'Tôi đã mua 8 quả.',

            dialogueGroup: 'qa-11-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が{何|なん}{人|にん}いますか？',
            meaning: 'Công ty này có bao nhiêu người nước ngoài?',

            dialogueGroup: 'qa-11-2-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{５|ご}{人|にん}います。',
            meaning: 'Có 5 người.',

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
          ja: '{家|うち}から{駅|えき}まで{１０分|じゅっぷん}ぐらいかかります。',
          meaning: 'Từ nhà tôi đến nhà ga mất khoảng 10 phút.'
        },
        {
          ja: '{東|とう}{京|きょう}から{大|おお}{阪|さか}まで{新|しん}{幹|かん}{線|せん}でどのくらいかかりますか？',
          meaning: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?'
        },
        {
          ja: '{２|に}{時|じ}{間|かん}{半|はん}ぐらいかかります。',
          meaning:
            'Mất khoảng 2 tiếng rưỡi. (trả lời câu "Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?")'
        }
      ],
      clozes: [
        {
          before: '{大|おお}{阪|さか}から{東|とう}{京|きょう}まで',
          answer: 'どのくらい',
          after: 'かかりますか？',
          distractors: ['いくら', 'いくつ', '{何|なん}{時|じ}'],
          meaning: 'Từ Osaka đến Tokyo mất bao lâu?'
        },
        {
          before: '{１５|じゅうご}{分|ふん}',
          answer: 'ぐらい',
          after: 'かかります。',
          distractors: ['だけ', 'から', 'まで'],
          meaning: 'Mất khoảng 15 phút.'
        },
        {
          before: '{新|しん}{幹|かん}{線|せん}で{２|に}{時|じ}{間|かん}{半|はん}',
          answer: 'かかります',
          after: '。',
          distractors: ['あります', 'かかりません', 'かかりませんでした'],
          meaning: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.'
        }
      ],
      title: 'Thời gian và chi phí (どのくらい)',
      explanation:
        'どのくらい hỏi bao lâu hoặc bao nhiêu. 〜ぐらい sau số lượng nghĩa "khoảng". Thời gian hay tiền phải bỏ ra thì dùng かかります. Hỏi giá một món đồ thì dùng いくら. Khoảng thời gian không cần trợ từ: ３{年|ねん} {勉|べん}{強|きょう}しました. Có thể đặt trước cả cụm danh từ + を: ２{時|じ}{間|かん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します.',
      examples: [
        { ja: '{１５|じゅうご}{分|ふん}ぐらいかかります。', meaning: 'Mất khoảng 15 phút.' },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}に{１|いち}{年|ねん}います。',
          meaning: 'Tôi ở Nhật 1 năm.'
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どのくらい{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しましたか？',
            meaning: 'Anh đã học tiếng Nhật bao lâu?',

            dialogueGroup: 'qa-11-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{３|さん}{年|ねん}{勉|べん}{強|きょう}しました。',
            meaning: 'Tôi đã học 3 năm.',

            dialogueGroup: 'qa-11-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{大|おお}{阪|さか}から{東|とう}{京|きょう}までどのくらいかかりますか？',
            meaning: 'Từ Osaka đến Tokyo mất bao lâu?',

            dialogueGroup: 'qa-11-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{２|に}{時|じ}{間|かん}{半|はん}かかります。',
            meaning: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.',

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
          ja: '{１週|いっしゅう}{間|かん}に{２|に}{回|かい}スーパーへ{行|い}きます。',
          meaning: 'Mỗi tuần tôi đi siêu thị 2 lần.'
        }
      ],

      clozes: [
        {
          before: '{１|いっ}か{月|げつ}',
          answer: 'に',
          after: '{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          distractors: ['へ', 'を', 'が'],
          meaning: 'Mỗi tháng tôi xem phim 2 lần.'
        },
        {
          before: '{１週|いっしゅう}{間|かん}に{３|さん}',
          answer: '{回|かい}',
          after: 'テニスをします。',
          distractors: ['{枚|まい}', '{台|だい}', '{人|にん}'],
          meaning: 'Mỗi tuần tôi chơi quần vợt 3 lần.'
        },
        {
          before: '{１|いち}{年|ねん}に',
          answer: '{何|なん}{回|かい}',
          after: '{国|くに}へ{帰|かえ}りますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{台|だい}', 'いくつ'],
          meaning: 'Mỗi năm bạn về nước mấy lần?'
        }
      ],
      title: 'Tần suất (に ... {回|かい})',
      explanation:
        'Nói tần suất bằng khoảng thời gian + に + số + {回|かい} + động từ, vd. １か{月|げつ}に ２{回|かい} (một tháng 2 lần).',

      examples: [
        {
          ja: '{１|いっ}か{月|げつ}に{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          meaning: 'Mỗi tháng tôi xem phim 2 lần.'
        },
        {
          ja: '{１週|いっしゅう}{間|かん}に{３|さん}{回|かい}テニスをします。',
          meaning: 'Mỗi tuần tôi chơi quần vợt 3 lần.'
        }
      ],
      answers: {
        explanation: 'Hỏi số lần bằng {何|なん}{回|かい}.',
        examples: [
          {
            ja: '{１週|いっしゅう}{間|かん}に{何|なん}{回|かい}テニスをしますか？',
            meaning: 'Mỗi tuần anh chơi quần vợt mấy lần?',
            dialogueGroup: 'qa-11-4-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{２|に}{回|かい}ぐらいします。',
            meaning: 'Tôi chơi khoảng 2 lần.',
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
          meaning: 'Buổi sáng tôi chỉ uống cà phê.'
        }
      ],
      clozes: [
        {
          before: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{１人|ひとり}',
          answer: 'だけ',
          after: 'います。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: 'Chỉ có một nhân viên người nước ngoài.'
        },
        {
          before: '{休|やす}みは{日|にち}{曜|よう}{日|び}',
          answer: 'だけ',
          after: 'です。',
          distractors: ['も', 'まで', 'ぐらい'],
          meaning: 'Ngày nghỉ chỉ có chủ nhật.'
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}に{卵|たまご}が{１|ひと}つ',
          answer: 'だけ',
          after: 'あります。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: 'Trong tủ lạnh chỉ có 1 quả trứng.'
        }
      ],
      title: 'Chỉ (だけ)',
      explanation:
        'N / số lượng + だけ: chỉ chừng đó, không hơn (số lượng), hoặc chỉ N, ngoài ra không có gì khác (danh từ). だけ đứng ngay sau danh từ hoặc số lượng mà nó giới hạn: １つだけ (chỉ một cái), {日|にち}{曜|よう}{日|び}だけ (chỉ chủ nhật). Động từ vẫn ở dạng khẳng định.',

      examples: [
        {
          ja: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{１人|ひとり}だけいます。',
          meaning: 'Chỉ có một nhân viên người nước ngoài.'
        },
        {
          ja: '{休|やす}みは{日|にち}{曜|よう}{日|び}だけです。',
          meaning: 'Ngày nghỉ chỉ có chủ nhật.'
        }
      ]
    }
  ]
};
