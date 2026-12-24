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
      meaning: {
        en: 'counter for flat objects (paper, stamps, shirts)',
        vi: 'đơn vị đếm vật mỏng (giấy, tem, áo sơ mi)'
      }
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
      meaning: { en: 'airmail (also エアメール)', vi: 'thư đường hàng không (cũng nói エアメール)' }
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
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、おはよう ございます。いい お{天|てん}{気|き}ですね。',
          meaning: {
            en: 'Good morning, Tom. Nice weather, is it not?',
            vi: 'Anh Tom, chào buổi sáng. Trời đẹp nhỉ.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'おはよう ございます。ええ、いい お{天|てん}{気|き}ですね。',
          meaning: {
            en: 'Good morning. Yes, lovely weather.',
            vi: 'Chào buổi sáng. Vâng, trời đẹp nhỉ.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'お{出|で}かけですか。',
          meaning: { en: 'Are you going out?', vi: 'Anh đi ra ngoài đấy à?' }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、ちょっと スーパーまで。りんごと パンを {買|か}います。',
          meaning: {
            en: 'Yes, just to the supermarket. I am going to buy apples and bread.',
            vi: 'Vâng, tôi ra siêu thị một lát. Tôi mua táo và bánh mì.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{行|い}ってらっしゃい。',
          meaning: { en: 'I see. See you later.', vi: 'Thế à. Anh đi nhé.' }
        },
        {
          speakerId: 'tom',
          ja: '{行|い}ってきます。',
          meaning: { en: 'See you later.', vi: 'Vâng, tôi đi đây.' }
        }
      ]
    },
    {
      id: 'conv-lesson11-post-office',
      title: { en: 'Sending a parcel to Vietnam', vi: 'Gửi hàng sang Việt Nam' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'clerk', name: '郵便局の人', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'すみません。この {荷|に}{物|もつ}を ベトナムまで お{願|ねが}いします。',
          meaning: {
            en: 'Excuse me. I would like to send this parcel to Vietnam.',
            vi: 'Xin lỗi, cho tôi gửi kiện hàng này sang Việt Nam.'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'はい。{航|こう}{空|くう}{便|びん}ですか、{船|ふな}{便|びん}ですか。',
          meaning: {
            en: 'Certainly. By air or by sea?',
            vi: 'Vâng. Chị gửi đường hàng không hay đường biển ạ?'
          }
        },
        {
          speakerId: 'mai',
          ja: '{船|ふな}{便|びん}は どのくらい かかりますか。',
          meaning: { en: 'How long does it take by sea?', vi: 'Đường biển mất bao lâu?' }
        },
        {
          speakerId: 'clerk',
          ja: '1か{月|げつ}ぐらいです。{航|こう}{空|くう}{便|びん}は {4日|よっか}ぐらいです。',
          meaning: {
            en: 'About one month. By air it is about four days.',
            vi: 'Khoảng 1 tháng ạ. Đường hàng không khoảng 4 ngày.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'じゃ、{航|こう}{空|くう}{便|びん}で お{願|ねが}いします。80{円|えん}の {切|きっ}{手|て}も 5{枚|まい} ください。',
          meaning: {
            en: 'By air then, please. And five 80-yen stamps, please.',
            vi: 'Vậy cho tôi gửi đường hàng không. Cho tôi cả 5 con tem 80 yen nữa.'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'かしこまりました。{全|ぜん}{部|ぶ}で 4,400{円|えん}です。',
          meaning: {
            en: 'Certainly. That is 4,400 yen altogether.',
            vi: 'Vâng ạ. Tổng cộng 4.400 yen.'
          }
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
          ja: 'トムさんは {兄|きょう}{弟|だい}が {何|なん}{人|にん} いますか。',
          meaning: {
            en: 'Tom, how many brothers and sisters do you have?',
            vi: 'Anh Tom có mấy anh chị em?'
          }
        },
        {
          speakerId: 'tom',
          ja: '2{人|り} います。{姉|あね}と {弟|おとうと}です。',
          meaning: {
            en: 'I have two: an older sister and a younger brother.',
            vi: 'Tôi có 2 người. Chị gái và em trai.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'お{姉|ねえ}さんは {日|に}{本|ほん}に いますか。',
          meaning: { en: 'Is your sister in Japan?', vi: 'Chị gái anh có ở Nhật không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、アメリカに います。{弟|おとうと}も アメリカに います。',
          meaning: {
            en: 'No, she is in America. My brother is in America too.',
            vi: 'Không, chị ấy ở Mỹ. Em trai tôi cũng ở Mỹ.'
          }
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
          ja: 'シャツを 2{枚|まい} {買|か}いました。',
          meaning: { en: 'I bought two shirts.', vi: 'Tôi đã mua 2 chiếc áo sơ mi.' }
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
        vi: 'Dùng ひとつ～とお để đếm đồ vật từ 1 đến 10. Người đếm bằng ひとり/ふたり/〜にん, máy móc và xe bằng 〜だい, vật mỏng (giấy, tem, áo sơ mi) bằng 〜まい, số lần bằng 〜かい. Số + đơn vị đếm đứng ngay trước động từ, không thêm trợ từ: りんごを 4つ {買|か}いました.\n4つ đọc là よっつ như trong phần từ vựng. Từ 11 trở lên dùng số thường, không thêm つ.\nMột số cách đọc bị đổi: 1{人|り} ひとり, 2{人|り} ふたり, 4{人|にん} よにん. 1{回|かい} いっかい, 6{回|かい} ろっかい, 8{回|かい} はっかい, 10{回|かい} じゅっかい. 4{年|ねん} よねん, 4{時|じ}{間|かん} よじかん, 9{時|じ}{間|かん} くじかん. 1{週|しゅう}{間|かん} いっしゅうかん, 8{週|しゅう}{間|かん} はっしゅうかん, 10{週|しゅう}{間|かん} じゅっしゅうかん. 1か{月|げつ} いっかげつ, 6か{月|げつ} ろっかげつ, 8か{月|げつ} はちかげつ hoặc はっかげつ (cách nào cũng đúng), 10か{月|げつ} じゅっかげつ. Đếm số ngày thì đọc như ngày trong lịch: {2日|ふつか}, {3日|みっか}, {7日|なのか}. Riêng một ngày là {1日|いちにち}, không đọc ついたち. {台|だい} và {枚|まい} thì không đổi.'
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
          ja: '{子|こ}どもが {何|なん}{人|にん} いますか。',
          meaning: { en: 'How many children do you have?', vi: 'Bạn có mấy đứa con?' }
        },
        {
          ja: '{卵|たまご}を いくつ {買|か}いましたか。',
          meaning: { en: 'How many eggs did you buy?', vi: 'Bạn đã mua mấy quả trứng?' }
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
            en: 'I bought five. (answer to "How many eggs did you buy?")',
            vi: 'Tôi đã mua 5 quả. (trả lời câu "Bạn đã mua mấy quả trứng?")'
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
            meaning: { en: 'How many mandarins did you buy?', vi: 'Anh/Chị đã mua mấy quả quýt?' },

            dialogueGroup: 'qa-11-2-1'
          },
          {
            ja: '8つ {買|か}いました。',
            meaning: { en: 'I bought eight.', vi: 'Tôi đã mua 8 quả.' },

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
          distractors: ['だけ', 'から', 'まで'],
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
          ja: '1{週|しゅう}{間|かん}に 2{回|かい} スーパーへ {行|い}きます。',
          meaning: {
            en: 'I go to the supermarket twice a week.',
            vi: 'Mỗi tuần tôi đi siêu thị 2 lần.'
          }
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
            vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.'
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
          ja: '{朝|あさ}は コーヒーだけ {飲|の}みます。',
          meaning: {
            en: 'In the morning I only drink coffee.',
            vi: 'Buổi sáng tôi chỉ uống cà phê.'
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
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: {
            en: 'There is only one egg in the fridge.',
            vi: 'Trong tủ lạnh chỉ có 1 quả trứng.'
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
      id: 'reading-lesson11-week',
      title: { en: 'My week', vi: 'Một tuần của tôi' },
      titleJa: '{私|わたし}の 1{週|しゅう}{間|かん}',
      lines: [
        {
          ja: '{私|わたし}は {月|げつ}{曜|よう}{日|び}から {金|きん}{曜|よう}{日|び}まで {働|はたら}きます。',
          meaning: {
            en: 'I work from Monday to Friday.',
            vi: 'Tôi làm việc từ thứ hai đến thứ sáu.'
          }
        },
        {
          ja: '1{週|しゅう}{間|かん}に 2{回|かい} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します。1{回|かい}は 1{時|じ}{間|かん}{半|はん}です。',
          meaning: {
            en: 'I study Japanese twice a week. Each time is an hour and a half.',
            vi: 'Mỗi tuần tôi học tiếng Nhật 2 lần. Mỗi lần 1 tiếng rưỡi.'
          }
        },
        {
          ja: '1か{月|げつ}に 3{回|かい}ぐらい {国|くに}の {両|りょう}{親|しん}に {電|でん}{話|わ}を かけます。',
          meaning: {
            en: 'About three times a month I phone my parents in my country.',
            vi: 'Mỗi tháng tôi gọi điện cho bố mẹ ở nước tôi khoảng 3 lần.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'How many times a week does the speaker study Japanese?',
            vi: 'Mỗi tuần người nói học tiếng Nhật mấy lần?'
          },
          ja: '1{週|しゅう}{間|かん}に {何|なん}{回|かい} {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しますか。',
          choices: [
            { id: 'a', label: { en: 'Once', vi: '1 lần' }, ja: '1{回|かい}' },
            { id: 'b', label: { en: 'Twice', vi: '2 lần' }, ja: '2{回|かい}' },
            { id: 'c', label: { en: 'Three times', vi: '3 lần' }, ja: '3{回|かい}' },
            { id: 'd', label: { en: 'Five times', vi: '5 lần' }, ja: '5{回|かい}' }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'How long is each time?', vi: 'Mỗi lần mấy tiếng?' },
          ja: '1{回|かい}は {何|なん}{時|じ}{間|かん}ですか。',
          choices: [
            { id: 'a', label: { en: '1 hour', vi: '1 tiếng' }, ja: '1{時|じ}{間|かん}' },
            { id: 'b', label: { en: '2 hours', vi: '2 tiếng' }, ja: '2{時|じ}{間|かん}' },
            {
              id: 'c',
              label: { en: 'An hour and a half', vi: '1 tiếng rưỡi' },
              ja: '1{時|じ}{間|かん}{半|はん}'
            },
            { id: 'd', label: { en: '3 hours', vi: '3 tiếng' }, ja: '3{時|じ}{間|かん}' }
          ],
          correctId: 'c'
        },
        {
          id: 'q3',
          question: { en: 'Who does the speaker phone?', vi: 'Người nói gọi điện cho ai?' },
          ja: 'だれに {電|でん}{話|わ}を かけますか。',
          choices: [
            { id: 'a', label: { en: 'Parents', vi: 'Bố mẹ' }, ja: '{両|りょう}{親|しん}' },
            { id: 'b', label: { en: 'Older brother', vi: 'Anh trai' }, ja: '{兄|あに}' },
            { id: 'c', label: { en: 'A friend', vi: 'Một người bạn' }, ja: '{友|とも}{達|だち}' },
            { id: 'd', label: { en: 'A teacher', vi: 'Giáo viên' }, ja: '{先|せん}{生|せい}' }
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
