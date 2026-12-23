import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 11 (counters, duration, かかります, だけ). */
export const n5Lesson11: Lesson = {
  id: 'lesson-11',
  number: 11,
  title: {
    en: 'How long does it take?',
    vi: 'Mất bao lâu?'
  },
  focus: {
    en: 'Count things and people, say how long something takes, and use だけ for "only".',
    vi: 'Đếm đồ vật và người, nói mất bao lâu, và dùng だけ nghĩa "chỉ".'
  },
  vocab: [
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to have (family); to stay, to be (in a country, a place)',
        vi: 'có (con, anh chị em); ở (người ở một nước, một nơi)'
      }
    },
    {
      word: 'かかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to take (time or money)', vi: 'mất, tốn (thời gian, tiền)' }
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take time off, to be absent',
        vi: 'nghỉ (làm, học), nghỉ ngơi'
      }
    },
    {
      word: '{一|ひと}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'one (general counter)', vi: 'một cái' }
    },
    {
      word: '{二|ふた}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'two (general counter)', vi: 'hai cái' }
    },
    {
      word: '{三|みっ}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'three (general counter)', vi: 'ba cái' }
    },
    {
      word: '{四|よっ}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'four (general counter)', vi: 'bốn cái' }
    },
    {
      word: '{五|いつ}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'five (general counter)', vi: 'năm cái' }
    },
    {
      word: '{六|むっ}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'six (general counter)', vi: 'sáu cái' }
    },
    {
      word: '{七|なな}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'seven (general counter)', vi: 'bảy cái' }
    },
    {
      word: '{八|やっ}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'eight (general counter)', vi: 'tám cái' }
    },
    {
      word: '{九|ここの}つ',
      partOfSpeech: 'suffix',
      meaning: { en: 'nine (general counter)', vi: 'chín cái' }
    },
    {
      word: '{十|とお}',
      partOfSpeech: 'suffix',
      meaning: { en: 'ten (general counter)', vi: 'mười cái' }
    },
    {
      word: 'いくつ',
      partOfSpeech: 'suffix',
      meaning: { en: 'how many (general counter)', vi: 'mấy cái, bao nhiêu cái' }
    },
    {
      word: '{一|ひと}{人|り}',
      partOfSpeech: 'suffix',
      meaning: { en: 'one person', vi: 'một người' }
    },
    {
      word: '{二|ふた}{人|り}',
      partOfSpeech: 'suffix',
      meaning: { en: 'two people', vi: 'hai người' }
    },
    {
      word: '～{人|にん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for people', vi: 'đơn vị đếm người' }
    },
    {
      word: '～{台|だい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for machines, vehicles', vi: 'đơn vị đếm máy móc, xe cộ' }
    },
    {
      word: '～{枚|まい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for flat objects', vi: 'đơn vị đếm vật mỏng (giấy, tem)' }
    },
    {
      word: '～{回|かい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for times, occurrences', vi: 'đơn vị đếm số lần' }
    },
    {
      word: 'りんご',
      partOfSpeech: 'noun',
      meaning: { en: 'apple', vi: 'quả táo' }
    },
    {
      word: 'みかん',
      partOfSpeech: 'noun',
      meaning: { en: 'mandarin orange', vi: 'quả quýt' }
    },
    {
      word: 'サンドイッチ',
      partOfSpeech: 'noun',
      meaning: { en: 'sandwich', vi: 'bánh sandwich' }
    },
    {
      word: 'カレー[ライス]',
      partOfSpeech: 'noun',
      meaning: { en: 'curry [rice]', vi: 'cà ri [cơm]' }
    },
    {
      word: 'アイスクリーム',
      partOfSpeech: 'noun',
      meaning: { en: 'ice cream', vi: 'ice cream - kem' }
    },
    {
      word: '{切|きっ}{手|て}',
      partOfSpeech: 'noun',
      meaning: { en: 'postage stamp', vi: 'tem thư' }
    },
    {
      word: 'はがき',
      partOfSpeech: 'noun',
      meaning: { en: 'postcard', vi: 'bưu thiếp' }
    },
    {
      word: '{封|ふう}{筒|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'envelope', vi: 'phong bì' }
    },
    {
      word: '{両|りょう}{親|しん}',
      partOfSpeech: 'noun',
      meaning: { en: 'parents', vi: 'bố mẹ (của mình)' }
    },
    {
      word: '{兄|きょう}{弟|だい}',
      partOfSpeech: 'noun',
      meaning: { en: 'siblings', vi: 'anh chị em' }
    },
    {
      word: '{兄|あに}',
      partOfSpeech: 'noun',
      meaning: { en: 'my older brother', vi: 'anh trai (của tôi)' }
    },
    {
      word: 'お{兄|にい}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's older brother", vi: 'anh trai (của người khác)' }
    },
    {
      word: '{姉|あね}',
      partOfSpeech: 'noun',
      meaning: { en: 'my older sister', vi: 'chị gái (của tôi)' }
    },
    {
      word: 'お{姉|ねえ}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's older sister", vi: 'chị gái (của người khác)' }
    },
    {
      word: '{弟|おとうと}',
      partOfSpeech: 'noun',
      meaning: { en: 'my younger brother', vi: 'em trai (của tôi)' }
    },
    {
      word: '{弟|おとうと}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's younger brother", vi: 'em trai (của người khác)' }
    },
    {
      word: '{妹|いもうと}',
      partOfSpeech: 'noun',
      meaning: { en: 'my younger sister', vi: 'em gái (của tôi)' }
    },
    {
      word: '{妹|いもうと}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's younger sister", vi: 'em gái (của người khác)' }
    },
    {
      word: '{外|がい}{国|こく}',
      partOfSpeech: 'noun',
      meaning: { en: 'foreign country', vi: 'nước ngoài' }
    },
    {
      word: '{留|りゅう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'international student', vi: 'du học sinh' }
    },
    {
      word: 'クラス',
      partOfSpeech: 'noun',
      meaning: { en: 'class', vi: 'class - lớp học' }
    },
    {
      word: '～{時|じ}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for hours (duration)', vi: 'đơn vị đếm số giờ (khoảng thời gian)' }
    },
    {
      word: '～{週|しゅう}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for weeks', vi: 'đơn vị đếm số tuần' }
    },
    {
      word: '～か{月|げつ}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for months', vi: 'đơn vị đếm số tháng' }
    },
    {
      word: '～{年|ねん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'counter for years', vi: 'đơn vị đếm số năm' }
    },
    {
      word: '～ぐらい',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'about ~, approximately', vi: 'khoảng ~' }
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: { en: 'how long; how much', vi: 'bao lâu; bao nhiêu' }
    },
    {
      word: '{全|ぜん}{部|ぶ}で',
      partOfSpeech: 'adverb',
      meaning: { en: 'in total', vi: 'tổng cộng' }
    },
    {
      word: 'みんな',
      partOfSpeech: 'pronoun',
      meaning: { en: 'everyone; all', vi: 'tất cả, mọi người' }
    },
    {
      word: '～だけ',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'only ~', vi: 'chỉ ~' }
    },
    {
      word: '{船|ふな}{便|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'surface mail (by sea)', vi: 'thư đường biển' }
    },
    {
      word: '{航|こう}{空|くう}{便|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'airmail', vi: 'thư đường hàng không' }
    }
  ],
  phrases: [
    {
      word: 'かしこまりました。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Certainly. / Understood (very formal, accepting a request and confirming you will carry it out).',
        vi: 'Vâng, tôi đã rõ ạ. (Cách nói rất trang trọng, nhận lời và sẽ làm theo yêu cầu.)'
      }
    },
    {
      word: '～で お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        en: '~, please. (choosing one of the options)',
        vi: 'Cho tôi ~ ạ. (khi chọn một trong các cách, các món)'
      }
    },
    {
      word: 'いい お{天|てん}{気|き}ですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'Nice weather, is it not?', vi: 'Trời đẹp nhỉ. (câu mở đầu khi gặp nhau)' }
    },
    {
      word: 'お{出|で}かけですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Are you going out?', vi: 'Anh/Chị đi ra ngoài đấy à?' }
    },
    {
      word: 'ちょっと ～まで。',
      partOfSpeech: 'expression',
      meaning: { en: 'Just to ~ for a bit.', vi: 'Tôi ra ~ một lát. (đáp khi được hỏi đi đâu đấy)' }
    },
    {
      word: '{行|い}ってらっしゃい。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'See you. / Take care (to someone leaving).',
        vi: 'Anh/Chị đi nhé. (người ở lại nói với người đi)'
      }
    },
    {
      word: '{行|い}ってきます。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I am off. / I will be back.',
        vi: 'Tôi đi đây. (người đi nói, nghĩa đen là "tôi đi rồi về")'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson11-going-out',
      title: { en: 'Going out', vi: 'Ra ngoài' },
      speakers: [
        { id: 'boss', name: '部長', gender: 'male' },
        { id: 'wang', name: 'ワン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'boss',
          ja: 'きょうは いい お{天|てん}{気|き}ですね。',
          meaning: { en: 'Nice weather today, is it not?', vi: 'Hôm nay trời đẹp nhỉ.' }
        },
        {
          speakerId: 'boss',
          ja: 'お{出|で}かけですか。',
          meaning: { en: 'Are you going out?', vi: 'Anh đi ra ngoài đấy à?' }
        },
        {
          speakerId: 'wang',
          ja: 'はい、ちょっと {郵|ゆう}{便|びん}{局|きょく}まで。',
          meaning: { en: 'Yes, just to the post office.', vi: 'Vâng, tôi ra bưu điện một lát.' }
        },
        {
          speakerId: 'boss',
          ja: 'そうですか。{行|い}ってらっしゃい。',
          meaning: { en: 'I see. Take care.', vi: 'Thế à. Anh đi nhé.' }
        },
        {
          speakerId: 'wang',
          ja: '{行|い}ってきます。',
          meaning: { en: 'I will be back.', vi: 'Vâng, tôi đi đây.' }
        }
      ]
    },
    {
      id: 'conv-lesson11-post-office',
      title: { en: 'Sending mail to Australia', vi: 'Gửi thư sang Úc' },
      speakers: [
        { id: 'wang', name: 'ワン', gender: 'male' },
        { id: 'clerk', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'wang',
          ja: 'すみません。これを オーストラリアまで お{願|ねが}いします。',
          meaning: {
            en: 'Excuse me. This to Australia, please.',
            vi: 'Xin lỗi, cho tôi gửi cái này sang Úc.'
          }
        },
        {
          speakerId: 'clerk',
          ja: '{船|ふな}{便|びん}ですか、{航|こう}{空|くう}{便|びん}ですか。',
          meaning: {
            en: 'Surface mail or airmail?',
            vi: 'Anh gửi đường biển hay đường hàng không ạ?'
          }
        },
        {
          speakerId: 'wang',
          ja: '{航|こう}{空|くう}{便|びん}は いくらですか。',
          meaning: { en: 'How much is airmail?', vi: 'Gửi đường hàng không bao nhiêu tiền?' }
        },
        {
          speakerId: 'clerk',
          ja: '7,600{円|えん}です。{船|ふな}{便|びん}は 3,450{円|えん}です。',
          meaning: {
            en: '7,600 yen. Surface mail is 3,450 yen.',
            vi: '7.600 yen. Đường biển là 3.450 yen.'
          }
        },
        {
          speakerId: 'wang',
          ja: 'どのくらい かかりますか。',
          meaning: { en: 'How long does it take?', vi: 'Mất bao lâu?' }
        },
        {
          speakerId: 'clerk',
          ja: '{航|こう}{空|くう}{便|びん}は {7日|なのか}、{船|ふな}{便|びん}は 2か{月|げつ}ぐらいです。',
          meaning: {
            en: 'Airmail takes 7 days; surface mail about 2 months.',
            vi: 'Đường hàng không mất 7 ngày, đường biển khoảng 2 tháng.'
          }
        },
        {
          speakerId: 'wang',
          ja: 'じゃ、{船|ふな}{便|びん}で お{願|ねが}いします。',
          meaning: { en: 'Then by surface mail, please.', vi: 'Vậy cho tôi gửi bằng đường biển.' }
        }
      ]
    },
    {
      id: 'conv-lesson11-family',
      title: { en: 'Brothers and sisters', vi: 'Anh chị em' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさんの {家|か}{族|ぞく}は {何|なん}{人|にん}ですか。',
          meaning: {
            en: 'How many people are in your family, Tom?',
            vi: 'Gia đình anh Tom có mấy người?'
          }
        },
        {
          speakerId: 'tom',
          ja: '4{人|にん}です。{父|ちち}と {母|はは}と {姉|あね}と {私|わたし}です。',
          meaning: {
            en: 'Four people: my father, mother, older sister and me.',
            vi: '4 người: bố, mẹ, chị gái và tôi.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'お{姉|ねえ}さんは {日|に}{本|ほん}に いますか。',
          meaning: { en: 'Is your older sister in Japan?', vi: 'Chị gái anh có ở Nhật không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、アメリカに います。',
          meaning: { en: 'No, she is in America.', vi: 'Không, chị ấy ở Mỹ.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',
      flashcardSentences: [
        {
          ja: 'みかんを 3つ ください。',
          meaning: { en: 'Three mandarins, please.', vi: 'Cho tôi 3 quả quýt.' }
        },
        {
          ja: '{切|きっ}{手|て}を 5{枚|まい} ください。',
          meaning: { en: 'Five stamps, please.', vi: 'Cho tôi 5 cái tem.' }
        },
        {
          ja: '{車|くるま}が 2{台|だい} あります。',
          meaning: { en: 'I have two cars.', vi: 'Tôi có 2 chiếc ô tô.' }
        },
        {
          ja: '{教|きょう}{室|しつ}に {学|がく}{生|せい}が 8{人|にん} います。',
          meaning: {
            en: 'There are eight students in the classroom.',
            vi: 'Trong lớp học có 8 sinh viên.'
          }
        }
      ],

      clozes: [
        {
          before: 'りんごを ',
          answer: '4つ',
          after: ' {買|か}いました。',
          distractors: ['4{枚|まい}', '4{人|にん}', '4{台|だい}'],
          meaning: { en: 'I bought four apples.', vi: 'Tôi đã mua 4 quả táo.' }
        },
        {
          before: '{切|きっ}{手|て}を 5',
          answer: '{枚|まい}',
          after: ' ください。',
          distractors: ['つ', '{台|だい}', '{回|かい}'],
          meaning: { en: 'Five stamps, please.', vi: 'Cho tôi 5 con tem.' }
        },
        {
          before: 'うちに {車|くるま}が 2',
          answer: '{台|だい}',
          after: ' あります。',
          distractors: ['{枚|まい}', '{人|にん}', 'つ'],
          meaning: { en: 'We have two cars at home.', vi: 'Nhà tôi có 2 chiếc ô tô.' }
        }
      ],
      highlights: ['つ', '人', '台', '枚', '回'],
      title: { en: 'Japanese counters', vi: 'Cách đếm tiếng Nhật' },
      explanation: {
        en: 'Use native counters ひとつ through とお for 1-10 general items. For people use ひとり/ふたり/〜にん; for machines 〜だい; flat things 〜まい; times 〜かい. Number + counter goes right before the verb, with no particle: りんごを 4つ {買|か}いました.\n4つ is read よっつ, like the word list. From 11 on, use plain numbers without つ.\nSome readings change: 1{人|り} ひとり, 2{人|り} ふたり, 4{人|にん} よにん; 1{回|かい} いっかい, 6{回|かい} ろっかい, 8{回|かい} はっかい, 10{回|かい} じゅっかい; 4{年|ねん} よねん, 4{時|じ}{間|かん} よじかん, 9{時|じ}{間|かん} くじかん; 1{週|しゅう}{間|かん} いっしゅうかん, 8{週|しゅう}{間|かん} はっしゅうかん, 10{週|しゅう}{間|かん} じゅっしゅうかん; 1か{月|げつ} いっかげつ, 6か{月|げつ} ろっかげつ, 8か{月|げつ} はちかげつ or はっかげつ (both are correct), 10か{月|げつ} じゅっかげつ. Days are counted like dates: {2日|ふつか}, {3日|みっか}, {7日|なのか}. Only one day is {1日|いちにち}, not ついたち. {台|だい} and {枚|まい} do not change.',
        vi: 'Dùng ひとつ～とお để đếm đồ vật từ 1 đến 10. Người đếm bằng ひとり/ふたり/〜にん, máy móc và xe bằng 〜だい, vật mỏng bằng 〜まい, số lần bằng 〜かい. Số + đơn vị đếm đứng ngay trước động từ, không thêm trợ từ: りんごを 4つ {買|か}いました.\n4つ đọc là よっつ như trong phần từ vựng. Từ 11 trở lên dùng số thường, không thêm つ.\nMột số cách đọc bị đổi: 1{人|り} ひとり, 2{人|り} ふたり, 4{人|にん} よにん. 1{回|かい} いっかい, 6{回|かい} ろっかい, 8{回|かい} はっかい, 10{回|かい} じゅっかい. 4{年|ねん} よねん, 4{時|じ}{間|かん} よじかん, 9{時|じ}{間|かん} くじかん. 1{週|しゅう}{間|かん} いっしゅうかん, 8{週|しゅう}{間|かん} はっしゅうかん, 10{週|しゅう}{間|かん} じゅっしゅうかん. 1か{月|げつ} いっかげつ, 6か{月|げつ} ろっかげつ, 8か{月|げつ} はちかげつ hoặc はっかげつ (cách nào cũng đúng), 10か{月|げつ} じゅっかげつ. Đếm số ngày thì đọc như ngày trong lịch: {2日|ふつか}, {3日|みっか}, {7日|なのか}. Riêng một ngày là {1日|いちにち}, không đọc ついたち. {台|だい} và {枚|まい} thì không đổi.'
      },
      examples: [
        {
          ja: 'りんごを 4つ {買|か}いました。',
          meaning: { en: 'I bought four apples.', vi: 'Tôi đã mua 4 quả táo.' }
        },
        {
          ja: '{切|きっ}{手|て}を 5{枚|まい} と はがきを 2{枚|まい} ください。',
          meaning: {
            en: 'Five stamps and two postcards, please.',
            vi: 'Cho tôi 5 con tem và 2 tấm bưu thiếp.'
          }
        },
        {
          ja: '{外|がい}{国|こく}{人|じん}の {学|がく}{生|せい}が 2{人|り} います。',
          meaning: { en: 'There are two foreign students.', vi: 'Có 2 sinh viên người nước ngoài.' }
        },
        {
          ja: '{子|こ}どもが 2{人|り} います。',
          meaning: { en: 'I have two children.', vi: 'Tôi có 2 con.' }
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}が {何|なん}{人|にん} いますか。',
          meaning: { en: 'How many children do you have?', vi: 'Bạn có mấy đứa con?' }
        },
        {
          ja: 'りんごを いくつ {買|か}いましたか。',
          meaning: { en: 'How many apples did you buy?', vi: 'Bạn đã mua mấy quả táo?' }
        },
        {
          ja: '{二|ふた}{人|り} います。',
          meaning: {
            en: 'I have two. (answer to "How many children do you have?")',
            vi: 'Tôi có 2 đứa. (trả lời câu "Bạn có mấy đứa con?")'
          }
        },
        {
          ja: '5つ {買|か}いました。',
          meaning: {
            en: 'I bought five. (answer to "How many apples did you buy?")',
            vi: 'Tôi đã mua 5 quả. (trả lời câu "Bạn đã mua mấy quả táo?")'
          }
        }
      ],

      clozes: [
        {
          before: 'みかんを ',
          answer: 'いくつ',
          after: ' {買|か}いましたか。',
          distractors: ['{何|なん}{枚|まい}', '{何|なん}{人|にん}', '{何|なん}{台|だい}'],
          meaning: { en: 'How many mandarins did you buy?', vi: 'Bạn đã mua mấy quả quýt?' }
        },
        {
          before: 'この {会|かい}{社|しゃ}に {外|がい}{国|こく}{人|じん}が ',
          answer: '{何|なん}{人|にん}',
          after: ' いますか。',
          distractors: ['いくつ', '{何|なん}{台|だい}', '{何|なん}{枚|まい}'],
          meaning: {
            en: 'How many foreigners are there in this company?',
            vi: 'Công ty này có bao nhiêu người nước ngoài?'
          }
        },
        {
          before: 'この {事|じ}{務|む}{所|しょ}に コンピューターが ',
          answer: '{何|なん}{台|だい}',
          after: ' ありますか。',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{枚|まい}', '{何|なん}{回|かい}'],
          meaning: {
            en: 'How many computers are there in this office?',
            vi: 'Văn phòng này có bao nhiêu chiếc máy tính?'
          }
        }
      ],
      highlights: ['いくつ', '何', 'か'],
      title: { en: 'Asking how many', vi: 'Hỏi số lượng' },
      explanation: {
        en: 'Ask about general items with いくつ. With a specific counter, use なん + counter (e.g. {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}).',
        vi: 'Đếm đồ vật nói chung thì hỏi bằng いくつ. Với đơn vị đếm cụ thể dùng なん + đơn vị đếm (vd. {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'みかんを いくつ {買|か}いましたか。',
            meaning: { en: 'How many mandarins did you buy?', vi: 'Anh/Chị mua mấy quả quýt?' },

            dialogueGroup: 'qa-11-2-1'
          },
          {
            ja: '8つ {買|か}いました。',
            meaning: { en: 'I bought eight.', vi: 'Tôi mua 8 quả.' },

            dialogueGroup: 'qa-11-2-1'
          },
          {
            ja: 'この {会|かい}{社|しゃ}に {外|がい}{国|こく}{人|じん}が {何|なん}{人|にん} いますか。',
            meaning: {
              en: 'How many foreign employees are at this company?',
              vi: 'Công ty này có mấy người nước ngoài?'
            },

            dialogueGroup: 'qa-11-2-2'
          },
          {
            ja: '5{人|にん} います。',
            meaning: { en: 'There are five.', vi: 'Có 5 người.' },

            dialogueGroup: 'qa-11-2-2'
          }
        ]
      }
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      flashcardSentences: [
        {
          ja: '{家|いえ}から {駅|えき}まで 10{分|ぷん}ぐらい かかります。',
          meaning: {
            en: 'It takes about 10 minutes from my house to the station.',
            vi: 'Từ nhà tôi đến nhà ga mất khoảng 10 phút.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}から {大|おお}{阪|さか}まで {新|しん}{幹|かん}{線|せん}で どのくらい かかりますか。',
          meaning: {
            en: 'How long does it take from Tokyo to Osaka by Shinkansen?',
            vi: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?'
          }
        },
        {
          ja: '2{時|じ}{間|かん}{半|はん}ぐらい かかります。',
          meaning: {
            en: 'It takes about two and a half hours. (answer to "How long does it take from Tokyo to Osaka by Shinkansen?")',
            vi: 'Mất khoảng 2 tiếng rưỡi. (trả lời câu "Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|おお}{阪|さか}から {東|とう}{京|きょう}まで ',
          answer: 'どのくらい',
          after: ' かかりますか。',
          distractors: ['いくら', 'いくつ', '{何|なん}{時|じ}'],
          meaning: {
            en: 'How long does it take from Osaka to Tokyo?',
            vi: 'Từ Osaka đến Tokyo mất bao lâu?'
          }
        },
        {
          before: '15{分|ふん}',
          answer: 'ぐらい',
          after: ' かかります。',
          distractors: ['だけ', 'ごろ', 'まで'],
          meaning: { en: 'It takes about 15 minutes.', vi: 'Mất khoảng 15 phút.' }
        },
        {
          before: '{新|しん}{幹|かん}{線|せん}で 2{時|じ}{間|かん}{半|はん} ',
          answer: 'かかります',
          after: '。',
          distractors: ['かかりました', 'かかりません', 'かかりませんでした'],
          meaning: {
            en: 'It takes two and a half hours by Shinkansen.',
            vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.'
          }
        }
      ],
      highlights: ['どのくらい', 'ぐらい', 'かかります'],
      title: { en: 'Duration and cost (どのくらい)', vi: 'Thời gian và chi phí (どのくらい)' },
      explanation: {
        en: 'どのくらい asks how long or how much. 〜ぐらい after a quantity means "about". Use かかります for time or money taken; for the price of a thing, ask いくら. A length of time takes no particle: 3{年|ねん} {勉|べん}{強|きょう}しました. It can also stand before a noun with を: 2{時|じ}{間|かん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します.',
        vi: 'どのくらい hỏi bao lâu hoặc bao nhiêu. 〜ぐらい sau số lượng nghĩa "khoảng". Thời gian hay tiền phải bỏ ra thì dùng かかります. Hỏi giá một món đồ thì dùng いくら. Khoảng thời gian không cần trợ từ: 3{年|ねん} {勉|べん}{強|きょう}しました. Có thể đặt trước cả cụm danh từ + を: 2{時|じ}{間|かん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します.'
      },
      examples: [
        {
          ja: '15{分|ふん}ぐらい かかります。',
          meaning: { en: 'It takes about 15 minutes.', vi: 'Mất khoảng 15 phút.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どのくらい {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しましたか。',
            meaning: {
              en: 'How long did you study Japanese?',
              vi: 'Anh/Chị đã học tiếng Nhật bao lâu?'
            },

            dialogueGroup: 'qa-11-3-1'
          },
          {
            ja: '3{年|ねん} {勉|べん}{強|きょう}しました。',
            meaning: { en: 'I studied for three years.', vi: 'Tôi đã học 3 năm.' },

            dialogueGroup: 'qa-11-3-1'
          },
          {
            ja: '{大|おお}{阪|さか}から {東|とう}{京|きょう}まで どのくらい かかりますか。',
            meaning: {
              en: 'How long does it take from Osaka to Tokyo?',
              vi: 'Từ Osaka đến Tokyo mất bao lâu?'
            },

            dialogueGroup: 'qa-11-3-2'
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で 2{時|じ}{間|かん}{半|はん} かかります。',
            meaning: {
              en: 'It takes two and a half hours by Shinkansen.',
              vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.'
            },

            dialogueGroup: 'qa-11-3-2'
          }
        ]
      }
    },
    {
      pattern: 'Period に Number {回|かい}',
      flashcardSentences: [
        {
          ja: '1{週|しゅう}{間|かん}に 3{回|かい} {泳|およ}ぎます。',
          meaning: { en: 'I swim three times a week.', vi: 'Một tuần tôi đi bơi 3 lần.' }
        }
      ],

      clozes: [
        {
          before: '1か{月|げつ}',
          answer: 'に',
          after: ' 2{回|かい} {映|えい}{画|が}を {見|み}ます。',
          distractors: ['で', 'を', 'が'],
          meaning: { en: 'I see a movie twice a month.', vi: 'Mỗi tháng tôi xem phim 2 lần.' }
        },
        {
          before: '1{週|しゅう}{間|かん}に 3',
          answer: '{回|かい}',
          after: ' テニスを します。',
          distractors: ['{枚|まい}', '{台|だい}', '{人|にん}'],
          meaning: {
            en: 'I play tennis three times a week.',
            vi: 'Mỗi tuần tôi chơi tennis 3 lần.'
          }
        },
        {
          before: '1{年|ねん}に ',
          answer: '{何|なん}{回|かい}',
          after: ' {国|くに}へ {帰|かえ}りますか。',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{台|だい}', 'いくつ'],
          meaning: {
            en: 'How many times a year do you go back to your country?',
            vi: 'Mỗi năm bạn về nước mấy lần?'
          }
        }
      ],
      highlights: ['に', '回'],
      title: { en: 'Frequency (に ... {回|かい})', vi: 'Tần suất (に ... {回|かい})' },
      explanation: {
        en: 'Say how often with a time period + に + number + {回|かい} + verb, e.g. 1か{月|げつ}に 2{回|かい} (twice a month).',
        vi: 'Nói tần suất bằng khoảng thời gian + に + số + {回|かい} + động từ, vd. 1か{月|げつ}に 2{回|かい} (một tháng 2 lần).'
      },

      examples: [
        {
          ja: '1か{月|げつ}に 2{回|かい} {映|えい}{画|が}を {見|み}ます。',
          meaning: { en: 'I watch movies twice a month.', vi: 'Mỗi tháng tôi xem phim 2 lần.' }
        },
        {
          ja: '1{週|しゅう}{間|かん}に 3{回|かい} テニスを します。',
          meaning: {
            en: 'I play tennis three times a week.',
            vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.'
          }
        }
      ]
    },
    {
      pattern: 'N / Quantity だけ',
      flashcardSentences: [
        {
          ja: '{休|やす}みは {日|にち}{曜|よう}{日|び}だけです。',
          meaning: {
            en: 'My only day off is Sunday. (affirmative sentence)',
            vi: 'Tôi chỉ được nghỉ ngày Chủ nhật. (câu khẳng định)'
          }
        }
      ],
      clozes: [
        {
          before: '{外|がい}{国|こく}{人|じん}の {社|しゃ}{員|いん}が 1{人|り}',
          answer: 'だけ',
          after: ' います。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: {
            en: 'There is only one foreign employee.',
            vi: 'Chỉ có 1 nhân viên người nước ngoài.'
          }
        },
        {
          before: '{休|やす}みは {日|にち}{曜|よう}{日|び}',
          answer: 'だけ',
          after: 'です。',
          distractors: ['も', 'まで', 'ぐらい'],
          meaning: { en: 'The only day off is Sunday.', vi: 'Ngày nghỉ chỉ có chủ nhật.' }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}に {卵|たまご}が 1つ',
          answer: 'だけ',
          after: ' あります。',
          distractors: ['ぐらい', 'も', 'ごろ'],
          meaning: {
            en: 'There is only one egg in the fridge.',
            vi: 'Trong tủ lạnh chỉ còn 1 quả trứng.'
          }
        }
      ],
      highlights: ['だけ'],
      title: { en: 'Only (だけ)', vi: 'Chỉ (だけ)' },
      explanation: {
        en: 'N / quantity + だけ: only N, nothing more. だけ goes right after the noun or the amount it limits: 1つだけ (only one), {日|にち}{曜|よう}{日|び}だけ (only Sunday). The verb stays affirmative.',
        vi: 'N / số lượng + だけ: chỉ N, không hơn. だけ đứng ngay sau danh từ hoặc số lượng mà nó giới hạn: 1つだけ (chỉ một cái), {日|にち}{曜|よう}{日|び}だけ (chỉ chủ nhật). Động từ vẫn ở dạng khẳng định.'
      },

      examples: [
        {
          ja: '{外|がい}{国|こく}{人|じん}の {社|しゃ}{員|いん}が 1{人|り}だけ います。',
          meaning: {
            en: 'There is only one foreign employee.',
            vi: 'Chỉ có một nhân viên người nước ngoài.'
          }
        },
        {
          ja: '{休|やす}みは {日|にち}{曜|よう}{日|び}だけです。',
          meaning: { en: 'My day off is only Sunday.', vi: 'Ngày nghỉ chỉ có chủ nhật.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson11-shopping',
      title: { en: 'At the shop', vi: 'Ở cửa hàng' },
      titleJa: '{店|みせ}で',

      lines: [
        {
          ja: 'マイさんは りんごを 3つ {買|か}いました。',
          meaning: { en: 'Mai bought three apples.', vi: 'Mai đã mua 3 quả táo.' }
        },
        {
          ja: 'りんごは {全|ぜん}{部|ぶ}で 450{円|えん}でした。',
          meaning: { en: 'The apples were 450 yen in total.', vi: 'Táo tổng cộng hết 450 yen.' }
        },
        {
          ja: 'カレーも 1つ {買|か}いました。',
          meaning: { en: 'She also bought one curry.', vi: 'Cô ấy còn mua cả 1 phần cà ri.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How many apples did Mai buy?', vi: 'Mai mua mấy quả táo?' },
          ja: 'りんごを いくつ {買|か}いましたか。',

          choices: [
            { id: 'a', label: { en: '3', vi: '3 quả' }, ja: '3つ' },
            { id: 'b', label: { en: '4', vi: '4 quả' }, ja: '4つ' },
            { id: 'c', label: { en: '8', vi: '8 quả' }, ja: '8つ' },
            { id: 'd', label: { en: '1', vi: '1 quả' }, ja: '1つ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What was the total for the apples?',
            vi: 'Táo tổng cộng hết bao nhiêu tiền?'
          },
          ja: 'りんごは {全|ぜん}{部|ぶ}で いくらでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: '450 yen', vi: '450 yen' },
              ja: '450{円|えん}'
            },
            {
              id: 'b',
              label: { en: '500 yen', vi: '500 yen' },
              ja: '500{円|えん}'
            },
            {
              id: 'c',
              label: { en: '7600 yen', vi: '7600 yen' },
              ja: '7600{円|えん}'
            },
            {
              id: 'd',
              label: { en: '3450 yen', vi: '3450 yen' },
              ja: '3450{円|えん}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson11-study',
      title: { en: 'Life in Japan', vi: 'Cuộc sống ở Nhật' },
      titleJa: '{日|に}{本|ほん}の {生|せい}{活|かつ}',

      lines: [
        {
          ja: 'トムさんは {日|に}{本|ほん}に 1{年|ねん} いました。',
          meaning: { en: 'Tom was in Japan for one year.', vi: 'Tom đã ở Nhật 1 năm.' }
        },
        {
          ja: '{毎|まい}{日|にち} 2{時|じ}{間|かん} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しました。',
          meaning: {
            en: 'He studied Japanese for two hours every day.',
            vi: 'Mỗi ngày anh ấy học tiếng Nhật 2 tiếng.'
          }
        },
        {
          ja: 'クラスに {留|りゅう}{学|がく}{生|せい}が 10{人|にん}ぐらい いました。',
          meaning: {
            en: 'There were about ten international students in the class.',
            vi: 'Hồi đó lớp có khoảng 10 du học sinh.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How long was Tom in Japan?', vi: 'Tom đã ở Nhật bao lâu?' },
          ja: 'トムさんは {日|に}{本|ほん}に どのくらい いましたか。',

          choices: [
            {
              id: 'a',
              label: { en: '1 year', vi: '1 năm' },
              ja: '1{年|ねん}'
            },
            {
              id: 'b',
              label: { en: '3 years', vi: '3 năm' },
              ja: '3{年|ねん}'
            },
            {
              id: 'c',
              label: { en: '2 months', vi: '2 tháng' },
              ja: '2か{月|げつ}'
            },
            {
              id: 'd',
              label: { en: '7 days', vi: '7 ngày' },
              ja: '{7日|なのか}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'How many hours did he study Japanese each day?',
            vi: 'Mỗi ngày Tom học tiếng Nhật mấy tiếng?'
          },
          ja: '{毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}を {何|なん}{時|じ}{間|かん} {勉|べん}{強|きょう}しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: '2 hours', vi: '2 tiếng' },
              ja: '2{時|じ}{間|かん}'
            },
            {
              id: 'b',
              label: { en: '30 minutes', vi: '30 phút' },
              ja: '30{分|ぷん}'
            },
            {
              id: 'c',
              label: { en: '5 hours', vi: '5 tiếng' },
              ja: '5{時|じ}{間|かん}'
            },
            {
              id: 'd',
              label: { en: 'None', vi: 'Không học' },
              ja: '{勉|べん}{強|きょう}しませんでした'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson11-post',
      title: { en: 'A package', vi: 'Bưu kiện' },
      titleJa: '{荷|に}{物|もつ}',

      lines: [
        {
          ja: '{私|わたし}は {国|くに}の {両|りょう}{親|しん}に {荷|に}{物|もつ}を {送|おく}ります。',
          meaning: {
            en: 'I am sending a package to my parents back home.',
            vi: 'Tôi gửi bưu kiện cho bố mẹ ở nước tôi.'
          }
        },
        {
          ja: '{船|ふな}{便|びん}で {送|おく}ります。2か{月|げつ}ぐらい かかります。',
          meaning: {
            en: 'I am sending it by surface mail. It takes about two months.',
            vi: 'Tôi gửi đường biển. Mất khoảng 2 tháng.'
          }
        },
        {
          ja: '{航|こう}{空|くう}{便|びん}は {7日|なのか}ですが、とても {高|たか}いです。',
          meaning: {
            en: 'Airmail takes seven days, but it is very expensive.',
            vi: 'Đường hàng không mất 7 ngày nhưng rất đắt.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Who is the speaker sending the package to?',
            vi: 'Người nói gửi bưu kiện cho ai?'
          },
          ja: 'だれに {荷|に}{物|もつ}を {送|おく}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Parents', vi: 'Bố mẹ' },
              ja: '{両|りょう}{親|しん}'
            },
            { id: 'b', label: { en: 'Older brother', vi: 'Anh trai' }, ja: '{兄|あに}' },
            {
              id: 'c',
              label: { en: 'A friend', vi: 'Một người bạn' },
              ja: '{友|とも}{達|だち}'
            },
            { id: 'd', label: { en: 'Tom', vi: 'Tom' }, ja: 'トムさん' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How long does surface mail take?', vi: 'Đường biển mất bao lâu?' },
          ja: '{船|ふな}{便|びん}は どのくらい かかりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'About 2 months', vi: 'Khoảng 2 tháng' },
              ja: '2か{月|げつ}ぐらい'
            },
            {
              id: 'b',
              label: { en: '7 days', vi: '7 ngày' },
              ja: '{7日|なのか}'
            },
            {
              id: 'c',
              label: { en: '1 year', vi: '1 năm' },
              ja: '1{年|ねん}'
            },
            {
              id: 'd',
              label: { en: '15 minutes', vi: '15 phút' },
              ja: '15{分|ふん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'How long does airmail take?', vi: 'Đường hàng không mất bao lâu?' },
          ja: '{航|こう}{空|くう}{便|びん}は どのくらい かかりますか。',

          choices: [
            {
              id: 'a',
              label: { en: '7 days', vi: '7 ngày' },
              ja: '{7日|なのか}'
            },
            {
              id: 'b',
              label: { en: '2 months', vi: '2 tháng' },
              ja: '2か{月|げつ}'
            },
            {
              id: 'c',
              label: { en: '3 years', vi: '3 năm' },
              ja: '3{年|ねん}'
            },
            {
              id: 'd',
              label: { en: 'Two weeks', vi: '2 tuần' },
              ja: '2{週|しゅう}{間|かん}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Menu items', vi: 'Thực đơn' },
      includeInQuiz: false,
      intro: {
        en: 'Common dishes and drinks on a menu.',
        vi: 'Món ăn và đồ uống thường gặp trong thực đơn.'
      },
      items: [
        {
          word: '{定|てい}{食|しょく}',
          partOfSpeech: 'noun',
          meaning: { en: 'set meal', vi: 'suất ăn (cơm, món chính, canh)' }
        },
        {
          word: '{天|てん}どん',
          partOfSpeech: 'noun',
          meaning: { en: 'tempura rice bowl', vi: 'bát cơm phủ tempura' }
        },
        {
          word: '{親|おや}{子|こ}どん',
          partOfSpeech: 'noun',
          meaning: { en: 'chicken and egg rice bowl', vi: 'bát cơm phủ gà và trứng' }
        },
        {
          word: '{牛|ぎゅう}どん',
          partOfSpeech: 'noun',
          meaning: { en: 'beef rice bowl', vi: 'bát cơm phủ thịt bò' }
        },
        {
          word: '{焼|や}き{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { en: 'grilled meat', vi: 'thịt nướng' }
        },
        {
          word: 'みそ{汁|しる}',
          partOfSpeech: 'noun',
          meaning: { en: 'miso soup', vi: 'súp miso' }
        },
        {
          word: 'おにぎり',
          partOfSpeech: 'noun',
          meaning: { en: 'rice ball', vi: 'cơm nắm' }
        },
        {
          word: '{寿|す}{司|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'sushi', vi: 'sushi' }
        },
        {
          word: 'うどん',
          partOfSpeech: 'noun',
          meaning: { en: 'udon noodles', vi: 'mì udon' }
        },
        {
          word: 'そば',
          partOfSpeech: 'noun',
          meaning: { en: 'soba noodles', vi: 'mì soba' }
        },
        {
          word: 'ラーメン',
          partOfSpeech: 'noun',
          meaning: { en: 'ramen', vi: 'mì ramen' }
        },
        {
          word: 'カレーライス',
          partOfSpeech: 'noun',
          meaning: { en: 'curry rice', vi: 'curry rice - cơm cà ri' }
        },
        {
          word: 'コーヒー',
          partOfSpeech: 'noun',
          meaning: { en: 'coffee', vi: 'coffee - cà phê' }
        },
        {
          word: '{紅|こう}{茶|ちゃ}',
          partOfSpeech: 'noun',
          meaning: { en: 'black tea', vi: 'trà đen' }
        },
        {
          word: 'ジュース',
          partOfSpeech: 'noun',
          meaning: { en: 'juice', vi: 'juice - nước ép' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'オーストラリア',
          partOfSpeech: 'noun',
          meaning: { en: 'Australia', vi: 'Australia - Úc' }
        }
      ]
    }
  ]
};
