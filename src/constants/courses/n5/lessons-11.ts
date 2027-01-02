import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 11 (counters, duration, かかります, だけ). */
export const n5Lesson11: Lesson<Bilingual> = {
  id: 'lesson-11',
  number: 11,
  title: {
    vi: 'Mất bao lâu?',
    en: 'How long does it take?'
  },
  focus: {
    vi: 'Đếm đồ vật và người, nói mất bao lâu, và nói "chỉ" bằng だけ.',
    en: 'Count things and people, say how long something takes, and use だけ for "only".'
  },
  vocab: [
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có (con, anh chị em, ...); ở (người ở một nước, một nơi)',
        en: 'to have (children, brothers and sisters, ...); to be, to stay (people, in a country or a place)'
      }
    },
    {
      word: 'かかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mất, tốn (thời gian, tiền)',
        en: 'to take, to cost (time, money)'
      }
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghỉ (làm, học, ...), nghỉ ngơi',
        en: 'to take time off (from work, school, ...), to rest'
      }
    },
    {
      word: '{一|ひと}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'một cái',
        en: 'one (thing)'
      }
    },
    {
      word: '{二|ふた}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hai cái',
        en: 'two (things)'
      }
    },
    {
      word: '{三|みっ}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'ba cái',
        en: 'three (things)'
      }
    },
    {
      word: '{四|よっ}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'bốn cái',
        en: 'four (things)'
      }
    },
    {
      word: '{五|いつ}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'năm cái',
        en: 'five (things)'
      }
    },
    {
      word: '{六|むっ}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'sáu cái',
        en: 'six (things)'
      }
    },
    {
      word: '{七|なな}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'bảy cái',
        en: 'seven (things)'
      }
    },
    {
      word: '{八|やっ}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'tám cái',
        en: 'eight (things)'
      }
    },
    {
      word: '{九|ここの}つ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'chín cái',
        en: 'nine (things)'
      }
    },
    {
      word: '{十|とお}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'mười cái',
        en: 'ten (things)'
      }
    },
    {
      word: 'いくつ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'mấy cái, bao nhiêu cái',
        en: 'how many (things)'
      }
    },
    {
      word: '{一人|ひとり}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'một người',
        en: 'one person'
      }
    },
    {
      word: '{二人|ふたり}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hai người',
        en: 'two people'
      }
    },
    {
      word: '〜{人|にん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm người',
        en: 'counter for people'
      }
    },
    {
      word: '〜{台|だい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm máy móc, xe cộ',
        en: 'counter for machines and vehicles'
      }
    },
    {
      word: '〜{枚|まい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm vật mỏng (giấy, tem, áo sơ mi, ...)',
        en: 'counter for thin, flat things (paper, stamps, shirts, ...)'
      }
    },
    {
      word: '〜{回|かい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm số lần',
        en: 'counter for the number of times'
      }
    },
    {
      word: 'りんご',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quả táo',
        en: 'apple'
      }
    },
    {
      word: 'みかん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quả quýt',
        en: 'mandarin orange'
      }
    },
    {
      word: 'サンドイッチ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bánh sandwich',
        en: 'sandwich'
      }
    },
    {
      word: 'カレー[ライス]',
      partOfSpeech: 'noun',
      meaning: {
        vi: '[cơm] cà ri',
        en: 'curry [with rice]'
      }
    },
    {
      word: 'アイスクリーム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ice cream - kem',
        en: 'ice cream'
      }
    },
    {
      word: '{切|きっ}{手|て}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tem thư',
        en: 'postage stamp'
      }
    },
    {
      word: 'はがき',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bưu thiếp',
        en: 'postcard'
      }
    },
    {
      word: '{封|ふう}{筒|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phong bì',
        en: 'envelope'
      }
    },
    {
      word: '{両|りょう}{親|しん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bố mẹ (của tôi, không dùng để nói về bố mẹ của người khác)',
        en: "parents (my own, not for someone else's parents)"
      }
    },
    {
      word: '{兄|きょう}{弟|だい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'anh chị em',
        en: 'brothers and sisters'
      }
    },
    {
      word: '{兄|あに}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'anh trai (của tôi, không dùng để nói về anh trai của người khác)',
        en: "older brother (my own, not for someone else's older brother)"
      }
    },
    {
      word: 'お{兄|にい}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'anh trai (của người khác, hoặc khi gọi anh trai mình)',
        en: "older brother (someone else's, or when speaking to your own)"
      }
    },
    {
      word: '{姉|あね}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chị gái (của tôi, không dùng để nói về chị gái của người khác)',
        en: "older sister (my own, not for someone else's older sister)"
      }
    },
    {
      word: 'お{姉|ねえ}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chị gái (của người khác, hoặc khi gọi chị gái mình)',
        en: "older sister (someone else's, or when speaking to your own)"
      }
    },
    {
      word: '{弟|おとうと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em trai (của tôi, không dùng để nói về em trai của người khác)',
        en: "younger brother (my own, not for someone else's younger brother)"
      }
    },
    {
      word: '{弟|おとうと}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em trai (của người khác)',
        en: "younger brother (someone else's)"
      }
    },
    {
      word: '{妹|いもうと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em gái (của tôi, không dùng để nói về em gái của người khác)',
        en: "younger sister (my own, not for someone else's younger sister)"
      }
    },
    {
      word: '{妹|いもうと}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em gái (của người khác)',
        en: "younger sister (someone else's)"
      }
    },
    {
      word: '{外|がい}{国|こく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước ngoài',
        en: 'foreign country, abroad'
      }
    },
    {
      word: '{留|りゅう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'du học sinh',
        en: 'international student'
      }
    },
    {
      word: 'クラス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'class - lớp học (nhóm người học cùng nhau)',
        en: 'class (a group of students)'
      }
    },
    {
      word: '〜{時|じ}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm số giờ (khoảng thời gian)',
        en: 'counter for hours (length of time)'
      }
    },
    {
      word: '〜{週|しゅう}{間|かん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm số tuần',
        en: 'counter for weeks'
      }
    },
    {
      word: '〜か{月|げつ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm số tháng',
        en: 'counter for months'
      }
    },
    {
      word: '〜{年|ねん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'đơn vị đếm số năm',
        en: 'counter for years'
      }
    },
    {
      word: '〜ぐらい',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'khoảng ~ (số lượng hoặc thời gian kéo dài: khoảng 10 người, khoảng 3 tiếng, ...)',
        en: 'about ~ (amounts or lengths of time: about 10 people, about 3 hours, ...)'
      }
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bao lâu; khoảng bao nhiêu (chi phí, khoảng cách, ...)',
        en: 'how long; about how much, about how far (cost, distance, ...)'
      }
    },
    {
      word: '{全|ぜん}{部|ぶ}で',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tổng cộng',
        en: 'in total, altogether'
      }
    },
    {
      word: 'みんな',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'mọi người, tất cả (thường nói về người, cách nói thân mật)',
        en: 'everyone, all (usually about people, casual)'
      }
    },
    {
      word: '〜だけ',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'chỉ ~',
        en: 'only ~'
      }
    },
    {
      word: '{船|ふな}{便|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường biển (cách gửi thư, bưu kiện)',
        en: 'sea mail (letters, packages)'
      }
    },
    {
      word: '{航|こう}{空|くう}{便|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường hàng không (cách gửi thư, bưu kiện; cũng nói エアメール)',
        en: 'airmail (letters, packages; also エアメール)'
      }
    }
  ],
  phrases: [
    {
      word: 'かしこまりました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vâng ạ. (rất trang trọng, nhân viên nói khi nhận yêu cầu của khách)',
        en: "Certainly. (very formal, said by staff when they accept a customer's request)"
      }
    },
    {
      word: '〜でお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi ~ ạ. (khi chọn một trong vài lựa chọn: cách gửi, món ăn, ...)',
        en: '~, please. (when choosing one of several options: a way to send something, a dish, ...)'
      }
    },
    {
      word: 'いいお{天|てん}{気|き}ですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Trời đẹp nhỉ. (câu mở đầu khi gặp nhau)',
        en: "Nice weather, isn't it? (to start a conversation when you meet)"
      }
    },
    {
      word: 'お{出|で}かけですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị đi ra ngoài đấy à? (chào hỏi khi gặp người quen đang ra khỏi nhà)',
        en: 'Are you going out? (a greeting to someone you know who is on their way out)'
      }
    },
    {
      word: 'ちょっと〜まで。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi ra ~ một lát. (đáp khi được hỏi đi đâu đấy)',
        en: "I'm just going to ~. (reply when asked where you are going)"
      }
    },
    {
      word: '{行|い}ってらっしゃい。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị đi nhé. (người ở lại nói với người đi)',
        en: 'See you later. / Have a good day. (said by the person staying to the person leaving)'
      }
    },
    {
      word: '{行|い}ってきます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi đi đây. (người đi nói với người ở lại, nghĩa đen là "tôi đi rồi về")',
        en: 'I\'m off. (said by the person leaving to the person staying, literally "I\'ll go and come back")'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson11-going-out',
      title: {
        vi: 'Ra ngoài',
        en: 'Going out'
      },
      summary: {
        vi: 'Buổi sáng, Yuki gặp Tom đang đi ra ngoài và hỏi chuyện.',
        en: 'One morning, Yuki runs into Tom on his way out and they chat.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、おはようございます。いいお{天|てん}{気|き}ですね。',
          meaning: {
            vi: 'Chào buổi sáng, Tom. Trời đẹp nhỉ.',
            en: "Good morning, Tom. Nice weather, isn't it?"
          }
        },
        {
          speakerId: 'tom',
          ja: 'おはようございます。ええ、いいお{天|てん}{気|き}ですね。',
          meaning: {
            vi: 'Chào buổi sáng. Ừ, trời đẹp nhỉ.',
            en: "Good morning. Yes, it's lovely weather."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'お{出|で}かけですか？',
          meaning: {
            vi: 'Bạn đi ra ngoài đấy à?',
            en: 'Are you going out?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、ちょっとスーパーまで。りんごとパンを{買|か}います。',
          meaning: {
            vi: 'Ừ, tôi ra siêu thị một lát, mua táo và bánh mì.',
            en: "Yes, I'm just going to the supermarket to buy some apples and bread."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{行|い}ってらっしゃい。',
          meaning: {
            vi: 'Vậy à. Bạn đi nhé.',
            en: 'I see. See you later.'
          }
        },
        {
          speakerId: 'tom',
          ja: '{行|い}ってきます。',
          meaning: {
            vi: 'Tôi đi đây.',
            en: "I'm off."
          }
        }
      ]
    },
    {
      id: 'conv-lesson11-post-office',
      title: {
        vi: 'Gửi hàng sang Việt Nam',
        en: 'Sending a package to Vietnam'
      },
      summary: {
        vi: 'Mai ra bưu điện, hỏi nhân viên về các cách gửi kiện hàng.',
        en: 'Mai goes to the post office and asks the clerk about ways to send a package.'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'clerk',
          name: '郵便局の人',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'すみません。この{荷|に}{物|もつ}をベトナムまでお{願|ねが}いします。',
          meaning: {
            vi: 'Chị ơi, cho tôi gửi kiện hàng này sang Việt Nam.',
            en: "Excuse me. I'd like to send this package to Vietnam."
          }
        },
        {
          speakerId: 'clerk',
          ja: 'はい。{航|こう}{空|くう}{便|びん}ですか、{船|ふな}{便|びん}ですか？',
          meaning: {
            vi: 'Vâng. Chị gửi đường hàng không hay đường biển ạ?',
            en: 'Of course. By airmail or by sea mail?'
          }
        },
        {
          speakerId: 'mai',
          ja: '{船|ふな}{便|びん}はどのくらいかかりますか？',
          meaning: {
            vi: 'Đường biển mất bao lâu?',
            en: 'How long does sea mail take?'
          }
        },
        {
          speakerId: 'clerk',
          ja: '{１|いっ}か{月|げつ}ぐらいです。{航|こう}{空|くう}{便|びん}は{４日|よっか}ぐらいです。',
          meaning: {
            vi: 'Khoảng 1 tháng ạ. Đường hàng không khoảng 4 ngày.',
            en: 'About one month. Airmail takes about four days.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'じゃ、{航|こう}{空|くう}{便|びん}でお{願|ねが}いします。{８０|はちじゅう}{円|えん}の{切|きっ}{手|て}も{５|ご}{枚|まい}ください。',
          meaning: {
            vi: 'Vậy cho tôi gửi đường hàng không, và cho tôi 5 con tem 80 yên nữa.',
            en: 'Then airmail, please, and five 80-yen stamps too.'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'かしこまりました。{全|ぜん}{部|ぶ}で{４,４００|よんせんよんひゃく}{円|えん}です。',
          meaning: {
            vi: 'Vâng ạ. Tổng cộng 4.400 yên ạ.',
            en: "Certainly. That's 4,400 yen in total."
          }
        }
      ]
    },
    {
      id: 'conv-lesson11-family',
      title: {
        vi: 'Anh chị em',
        en: 'Brothers and sisters'
      },
      summary: {
        vi: 'Yuki hỏi Tom về anh chị em của bạn ấy.',
        en: 'Yuki asks Tom about his brothers and sisters.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさんは{兄|きょう}{弟|だい}が{何|なん}{人|にん}いますか？',
          meaning: {
            vi: 'Tom, bạn có mấy anh chị em?',
            en: 'Tom, how many brothers and sisters do you have?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{２人|ふたり}います。{姉|あね}と{弟|おとうと}です。',
          meaning: {
            vi: 'Tôi có 2 người. Chị gái và em trai.',
            en: 'I have two: an older sister and a younger brother.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'お{姉|ねえ}さんは{日|に}{本|ほん}にいますか？',
          meaning: {
            vi: 'Chị gái bạn có ở Nhật không?',
            en: 'Is your older sister in Japan?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、アメリカにいます。{弟|おとうと}もアメリカにいます。',
          meaning: {
            vi: 'Không, chị ấy ở Mỹ. Em trai tôi cũng ở Mỹ.',
            en: "No, she's in the US. My younger brother is in the US too."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'よく{会|あ}いますか？',
          meaning: {
            vi: 'Bạn có hay gặp họ không?',
            en: 'Do you see them often?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、{１|いち}{年|ねん}に{１回|いっかい}だけ{会|あ}います。',
          meaning: {
            vi: 'Không, mỗi năm tôi chỉ gặp một lần.',
            en: 'No, I only see them once a year.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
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
          ja: 'みかんを{３|みっ}つください。',
          meaning: {
            vi: 'Cho tôi 3 quả quýt.',
            en: 'Three mandarin oranges, please.'
          }
        },
        {
          ja: 'シャツを{２|に}{枚|まい}{買|か}いました。',
          meaning: {
            vi: 'Tôi đã mua 2 chiếc áo sơ mi.',
            en: 'I bought two shirts.'
          }
        },
        {
          ja: '{車|くるま}が{２|に}{台|だい}あります。',
          meaning: {
            vi: 'Tôi có 2 chiếc xe hơi.',
            en: 'I have two cars.'
          }
        },
        {
          ja: '{教|きょう}{室|しつ}に{学|がく}{生|せい}が{８|はち}{人|にん}います。',
          meaning: {
            vi: 'Trong phòng học có 8 sinh viên.',
            en: 'There are eight students in the classroom.'
          }
        }
      ],

      clozes: [
        {
          before: 'りんごを',
          answer: '{４|よっ}つ',
          after: '{買|か}いました。',
          distractors: ['{４|よん}{枚|まい}', '{４人|よにん}', '{４|よん}{台|だい}'],
          meaning: {
            vi: 'Tôi đã mua 4 quả táo.',
            en: 'I bought four apples.'
          }
        },
        {
          before: '{切|きっ}{手|て}を{５|ご}',
          answer: '{枚|まい}',
          after: 'ください。',
          distractors: ['つ', '{台|だい}', '{回|かい}'],
          meaning: {
            vi: 'Cho tôi 5 con tem.',
            en: 'Five stamps, please.'
          }
        },
        {
          before: '{家|うち}に{車|くるま}が{２|に}',
          answer: '{台|だい}',
          after: 'あります。',
          distractors: ['{枚|まい}', '{人|にん}', 'つ'],
          meaning: {
            vi: 'Nhà tôi có 2 chiếc xe hơi.',
            en: 'We have two cars at home.'
          }
        }
      ],
      title: {
        vi: 'Đơn vị đếm',
        en: 'Counters'
      },
      explanation: {
        vi: 'Dùng khi nói số lượng. Tiếng Nhật ghép số với một từ chỉ đơn vị (gọi là đơn vị đếm), chọn theo thứ được đếm. Người, máy móc, vật mỏng có đơn vị riêng (bên dưới). Đồ vật không có đơn vị riêng (táo, trứng, ghế, ...) thì đếm bằng つ.\n- Đồ vật không có đơn vị riêng, từ 1 đến 10 đọc riêng, phải học thuộc: ひとつ (１), ふたつ (２), みっつ (３), よっつ (４), いつつ (５), むっつ (６), ななつ (７), やっつ (８), ここのつ (９), とお (１０). Từ 11 trở lên dùng số thường, không thêm つ.\n- Người: ひとり, ふたり, từ 3 người trở lên là số + にん.\n- Máy móc và xe: số + だい.\n- Vật mỏng (giấy, tem, áo sơ mi, ...): số + まい. Tem đếm bằng まい, không bằng つ: {切|きっ}{手|て}を {３|さん}{枚|まい}.\n- Số lần: số + かい.\n- Khoảng thời gian: số + {年|ねん} (năm), {時|じ}{間|かん} (tiếng), {週|しゅう}{間|かん} (tuần), か{月|げつ} (tháng), {日|にち} (ngày).\nVị trí: số + đơn vị đếm đứng sau cụm danh từ + を (hay が), ngay trước động từ, không có trợ từ đi kèm: りんごを {４|よっ}つ {買|か}いました. Riêng số lần và khoảng thời gian có thể đứng trước cả cụm danh từ + を: {２|に}{回|かい} {映|えい}{画|が}を {見|み}ます (xem phim 2 lần).',
        en: 'Use these to say how many. Japanese puts a number together with a small word for the unit, called a counter, chosen by what you count (a bit like "sheets" in "two sheets of paper"). People, machines and thin things have their own counters (below). Things with no counter of their own (apples, eggs, chairs, ...) are counted with つ.\n- Things with no counter of their own: from 1 to 10 they have special readings that you have to learn by heart: ひとつ (１), ふたつ (２), みっつ (３), よっつ (４), いつつ (５), むっつ (６), ななつ (７), やっつ (８), ここのつ (９), とお (１０). From 11 up, use the ordinary numbers without つ.\n- People: ひとり, ふたり, and from 3 people up, number + にん.\n- Machines and vehicles: number + だい.\n- Thin, flat things (paper, stamps, shirts, ...): number + まい. Stamps are counted with まい, not つ: {切|きっ}{手|て}を {３|さん}{枚|まい}.\n- Number of times: number + かい.\n- Lengths of time: number + {年|ねん} (years), {時|じ}{間|かん} (hours), {週|しゅう}{間|かん} (weeks), か{月|げつ} (months), {日|にち} (days).\nPosition: the number + counter goes after the noun + を (or が), right before the verb, with no particle of its own: りんごを {４|よっ}つ {買|か}いました. A number of times or a length of time can also go before the whole noun + を: {２|に}{回|かい} {映|えい}{画|が}を {見|み}ます (watch a movie twice).'
      },
      examples: [
        {
          ja: 'りんごを{４|よっ}つ{買|か}いました。',
          meaning: {
            vi: 'Tôi đã mua 4 quả táo.',
            en: 'I bought four apples.'
          }
        },
        {
          ja: '{切|きっ}{手|て}を{５|ご}{枚|まい}と、はがきを{２|に}{枚|まい}ください。',
          meaning: {
            vi: 'Cho tôi 5 con tem và 2 tấm bưu thiếp.',
            en: 'Five stamps and two postcards, please.'
          }
        },
        {
          ja: '{外|がい}{国|こく}{人|じん}の{学|がく}{生|せい}が{２人|ふたり}います。',
          meaning: {
            vi: 'Có 2 sinh viên người nước ngoài.',
            en: 'There are two foreign students.'
          }
        },
        {
          ja: '{子|こ}どもが{２人|ふたり}います。',
          meaning: {
            vi: 'Tôi có 2 con.',
            en: 'I have two children.'
          }
        }
      ],
      parts: [
        {
          pattern: '{４人|よにん} / {１回|いっかい} / {３日|みっか}',
          flashcardSentences: [
            {
              ja: '{毎|まい}{日|にち}{４時|よじ}{間|かん}{勉|べん}{強|きょう}します。',
              meaning: {
                vi: 'Ngày nào tôi cũng học 4 tiếng.',
                en: 'I study for four hours every day.'
              }
            }
          ],
          title: {
            vi: 'Cách đọc khác số thường',
            en: 'Readings that differ from the ordinary numbers'
          },
          explanation: {
            vi: 'Số đi với đơn vị đếm có khi đọc khác số thường (ngoài dãy ひとつ … とお):\n- Người: {４人|よにん} (よにん).\n- Số lần: {１回|いっかい} (いっかい), {６回|ろっかい} (ろっかい), {８回|はっかい} (はっかい), {１０回|じゅっかい} (じゅっかい).\n- Số năm, số giờ: {４年|よねん} (よねん), {４時|よじ}{間|かん} (よじかん), {９時|くじ}{間|かん} (くじかん).\n- Số tuần: {１週|いっしゅう}{間|かん} (いっしゅうかん), {８週|はっしゅう}{間|かん} (はっしゅうかん), {１０週|じゅっしゅう}{間|かん} (じゅっしゅうかん).\n- Số tháng: {１|いっ}か{月|げつ} (いっかげつ), {６|ろっ}か{月|げつ} (ろっかげつ), ８か{月|げつ} (はちかげつ hoặc はっかげつ), {１０|じゅっ}か{月|げつ} (じゅっかげつ).\n- Số ngày: mọi số ngày đọc như ngày trong lịch, ví dụ {２日|ふつか} (ふつか), {３日|みっか} (みっか), {７日|なのか} (なのか). Riêng một ngày là {１日|いちにち} (いちにち), không đọc ついたち.\n- Với だい và まい, số đọc như thường, ４ là よん, ７ là なな: {４台|よんだい}, {７枚|ななまい}.',
            en: 'Some numbers are read differently before a counter (besides the ひとつ … とお series):\n- People: {４人|よにん} (よにん).\n- Times: {１回|いっかい} (いっかい), {６回|ろっかい} (ろっかい), {８回|はっかい} (はっかい), {１０回|じゅっかい} (じゅっかい).\n- Years and hours: {４年|よねん} (よねん), {４時|よじ}{間|かん} (よじかん), {９時|くじ}{間|かん} (くじかん).\n- Weeks: {１週|いっしゅう}{間|かん} (いっしゅうかん), {８週|はっしゅう}{間|かん} (はっしゅうかん), {１０週|じゅっしゅう}{間|かん} (じゅっしゅうかん).\n- Months: {１|いっ}か{月|げつ} (いっかげつ), {６|ろっ}か{月|げつ} (ろっかげつ), ８か{月|げつ} (はちかげつ or はっかげつ), {１０|じゅっ}か{月|げつ} (じゅっかげつ).\n- Days: every number of days is read like the dates on a calendar, for example {２日|ふつか} (ふつか), {３日|みっか} (みっか), {７日|なのか} (なのか). But one day is {１日|いちにち} (いちにち), not ついたち.\n- With だい and まい, the numbers are read as usual, with ４ as よん and ７ as なな: {４台|よんだい}, {７枚|ななまい}.'
          },
          examples: [
            {
              ja: '{教|きょう}{室|しつ}に{学|がく}{生|せい}が{４人|よにん}います。',
              meaning: {
                vi: 'Trong phòng học có 4 sinh viên.',
                en: 'There are four students in the classroom.'
              }
            },
            {
              ja: 'この{本|ほん}を{６回|ろっかい}{読|よ}みました。',
              meaning: {
                vi: 'Tôi đã đọc quyển sách này 6 lần.',
                en: 'I have read this book six times.'
              }
            }
          ]
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんが{何|なん}{人|にん}いますか？',
          meaning: {
            vi: 'Anh/Chị có mấy con?',
            en: 'How many children do you have?'
          }
        },
        {
          ja: '{卵|たまご}をいくつ{買|か}いましたか？',
          meaning: {
            vi: 'Anh/Chị đã mua mấy quả trứng?',
            en: 'How many eggs did you buy?'
          }
        },
        {
          ja: '{２人|ふたり}います。',
          meaning: {
            vi: 'Tôi có 2 con. (trả lời câu "Anh/Chị có mấy con?")',
            en: 'I have two. (answer to "How many children do you have?")'
          }
        },
        {
          ja: '{５|いつ}つ{買|か}いました。',
          meaning: {
            vi: 'Tôi đã mua 5 quả. (trả lời câu "Anh/Chị đã mua mấy quả trứng?")',
            en: 'I bought five. (answer to "How many eggs did you buy?")'
          }
        }
      ],

      clozes: [
        {
          before: 'みかんを',
          answer: 'いくつ',
          after: '{買|か}いましたか？',
          distractors: ['{何|なん}{枚|まい}', '{何|なん}{人|にん}', '{何|なん}{台|だい}'],
          meaning: {
            vi: 'Anh/Chị đã mua mấy quả quýt?',
            en: 'How many mandarin oranges did you buy?'
          }
        },
        {
          before: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が',
          answer: '{何|なん}{人|にん}',
          after: 'いますか？',
          distractors: ['いくつ', '{何|なん}{台|だい}', '{何|なん}{枚|まい}'],
          meaning: {
            vi: 'Công ty này có bao nhiêu người nước ngoài?',
            en: 'How many foreigners are there at this company?'
          }
        },
        {
          before: 'この{事|じ}{務|む}{所|しょ}にコンピューターが',
          answer: '{何|なん}{台|だい}',
          after: 'ありますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{枚|まい}', '{何|なん}{回|かい}'],
          meaning: {
            vi: 'Văn phòng này có bao nhiêu chiếc máy tính?',
            en: 'How many computers are there in this office?'
          }
        }
      ],
      title: {
        vi: 'Hỏi số lượng',
        en: 'Asking how many'
      },
      explanation: {
        vi: 'Dùng để hỏi số lượng.\n- Đồ vật nói chung: hỏi bằng いくつ.\n- Thứ có đơn vị đếm riêng: hỏi bằng なん + đơn vị đếm đó, như {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}, ...\nVị trí: いくつ hay {何|なん} + đơn vị đếm đứng đúng chỗ của con số, ngay trước động từ. Sau chúng, cũng như sau số + đơn vị đếm, không thêm を hay が. を, が đi sau thứ được đếm: みかんを いくつ {買|か}いましたか (bạn đã mua mấy quả quýt?).\nTrả lời: nói con số + đơn vị đếm vào đúng chỗ của từ để hỏi, rồi nhắc lại động từ.',
        en: 'Use these to ask how many.\n- Things in general: ask with いくつ.\n- Things with their own counter: ask with なん + that counter, such as {何|なん}{人|にん}, {何|なん}{枚|まい}, {何|なん}{時|じ}{間|かん}, ...\nPosition: いくつ or {何|なん} + counter goes exactly where the number would go, right before the verb. After them, as after a number + counter, do not add を or が. を and が go after the thing being counted: みかんを いくつ {買|か}いましたか (how many mandarin oranges did you buy?).\nAnswering: put the number + counter where the question word was, then repeat the verb.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'みかんをいくつ{買|か}いましたか？',
            meaning: {
              vi: 'Bạn đã mua mấy quả quýt?',
              en: 'How many mandarin oranges did you buy?'
            },

            dialogueGroup: 'qa-11-2-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: '{８|やっ}つ{買|か}いました。',
            meaning: {
              vi: 'Tôi đã mua 8 quả.',
              en: 'I bought eight.'
            },

            dialogueGroup: 'qa-11-2-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'この{会|かい}{社|しゃ}に{外|がい}{国|こく}{人|じん}が{何|なん}{人|にん}いますか？',
            meaning: {
              vi: 'Công ty này có bao nhiêu người nước ngoài?',
              en: 'How many foreigners are there at this company?'
            },

            dialogueGroup: 'qa-11-2-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{５|ご}{人|にん}います。',
            meaning: {
              vi: 'Có 5 người.',
              en: 'There are five.'
            },

            dialogueGroup: 'qa-11-2-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      flashcardSentences: [
        {
          ja: '{家|うち}から{駅|えき}まで{１０分|じゅっぷん}ぐらいかかります。',
          meaning: {
            vi: 'Từ nhà tôi đến nhà ga mất khoảng 10 phút.',
            en: 'It takes about 10 minutes from my house to the station.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}から{大|おお}{阪|さか}まで{新|しん}{幹|かん}{線|せん}でどのくらいかかりますか？',
          meaning: {
            vi: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?',
            en: 'How long does it take from Tokyo to Osaka by Shinkansen?'
          }
        },
        {
          ja: '{２|に}{時|じ}{間|かん}{半|はん}ぐらいかかります。',
          meaning: {
            vi: 'Mất khoảng 2 tiếng rưỡi. (trả lời câu "Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất bao lâu?")',
            en: 'It takes about two and a half hours. (answer to "How long does it take from Tokyo to Osaka by Shinkansen?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|おお}{阪|さか}から{東|とう}{京|きょう}まで',
          answer: 'どのくらい',
          after: 'かかりますか？',
          distractors: ['いくら', 'いくつ', '{何|なん}{時|じ}'],
          meaning: {
            vi: 'Từ Osaka đến Tokyo mất bao lâu?',
            en: 'How long does it take from Osaka to Tokyo?'
          }
        },
        {
          before: '{１５|じゅうご}{分|ふん}',
          answer: 'ぐらい',
          after: 'かかります。',
          distractors: ['だけ', 'から', 'まで'],
          meaning: {
            vi: 'Mất khoảng 15 phút.',
            en: 'It takes about 15 minutes.'
          }
        },
        {
          before: '{新|しん}{幹|かん}{線|せん}で{２|に}{時|じ}{間|かん}{半|はん}',
          answer: 'かかります',
          after: '。',
          distractors: ['あります', 'かかりません', 'かかりませんでした'],
          meaning: {
            vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi.',
            en: 'It takes two and a half hours by Shinkansen.'
          }
        }
      ],
      title: {
        vi: 'Mất bao lâu, tốn bao nhiêu',
        en: 'How long it takes, how much it costs'
      },
      explanation: {
        vi: 'Dùng để hỏi và nói một việc mất bao lâu, tốn bao nhiêu.\n- どのくらい: bao lâu, bao nhiêu.\n- かかります: mất, tốn (thời gian hay tiền).\n- 〜ぐらい: đứng sau số lượng, nghĩa là "khoảng".\nLưu ý:\n- どのくらい かかりますか hỏi được cả thời gian lẫn số tiền phải bỏ ra cho một việc. Giá của một món đồ thì hỏi bằng いくら.\n- Nói việc kéo dài bao lâu thì sau khoảng thời gian không thêm に: {３|さん}{年|ねん} {勉|べん}{強|きょう}しました. Còn nói bao nhiêu lần trong một khoảng thời gian thì có に ({１週|いっしゅう}{間|かん}に {２|に}{回|かい}), xem [tần suất](n5-11: Period に Number {回|かい}).',
        en: 'Use these to ask and say how long something takes or how much it costs.\n- どのくらい: how long, how much.\n- かかります: to take (time) or to cost (money).\n- 〜ぐらい: after an amount, it means "about".\nNotes:\n- どのくらい かかりますか can ask about both the time and the money something takes. For the price of an item, ask with いくら.\n- To say how long something lasts, do not add に after the length of time: {３|さん}{年|ねん} {勉|べん}{強|きょう}しました. To say how many times within a period, use に ({１週|いっしゅう}{間|かん}に {２|に}{回|かい}), see [saying how often](n5-11: Period に Number {回|かい}).'
      },
      examples: [
        {
          ja: '{１５|じゅうご}{分|ふん}ぐらいかかります。',
          meaning: {
            vi: 'Mất khoảng 15 phút.',
            en: 'It takes about 15 minutes.'
          }
        },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}に{１|いち}{年|ねん}います。',
          meaning: {
            vi: 'Tôi sẽ ở Nhật 1 năm.',
            en: 'I will be in Japan for one year.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'どのくらい{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しましたか？',
            meaning: {
              vi: 'Anh đã học tiếng Nhật bao lâu?',
              en: 'How long did you study Japanese?'
            },

            dialogueGroup: 'qa-11-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{３|さん}{年|ねん}{勉|べん}{強|きょう}しました。',
            meaning: {
              vi: 'Tôi đã học 3 năm.',
              en: 'I studied it for three years.'
            },

            dialogueGroup: 'qa-11-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{大|おお}{阪|さか}から{東|とう}{京|きょう}までどのくらいかかりますか？',
            meaning: {
              vi: 'Từ Osaka đến Tokyo mất bao lâu?',
              en: 'How long does it take from Osaka to Tokyo?'
            },

            dialogueGroup: 'qa-11-3-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{２|に}{時|じ}{間|かん}{半|はん}かかります。',
            meaning: {
              vi: 'Đi bằng tàu Shinkansen mất 2 tiếng rưỡi ạ.',
              en: 'It takes two and a half hours by Shinkansen.'
            },

            dialogueGroup: 'qa-11-3-2',
            speaker: {
              name: '駅員',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Period に Number {回|かい}',
      flashcardSentences: [
        {
          ja: '{１週|いっしゅう}{間|かん}に{２|に}{回|かい}スーパーへ{行|い}きます。',
          meaning: {
            vi: 'Mỗi tuần tôi đi siêu thị 2 lần.',
            en: 'I go to the supermarket twice a week.'
          }
        }
      ],

      clozes: [
        {
          before: '{１|いっ}か{月|げつ}',
          answer: 'に',
          after: '{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          distractors: ['へ', 'を', 'が'],
          meaning: {
            vi: 'Mỗi tháng tôi xem phim 2 lần.',
            en: 'I watch movies twice a month.'
          }
        },
        {
          before: '{１週|いっしゅう}{間|かん}に{３|さん}',
          answer: '{回|かい}',
          after: 'テニスをします。',
          distractors: ['{枚|まい}', '{台|だい}', '{人|にん}'],
          meaning: {
            vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.',
            en: 'I play tennis three times a week.'
          }
        },
        {
          before: '{１|いち}{年|ねん}に',
          answer: '{何|なん}{回|かい}',
          after: '{国|くに}へ{帰|かえ}りますか？',
          distractors: ['{何|なん}{人|にん}', '{何|なん}{台|だい}', 'いくつ'],
          meaning: {
            vi: 'Mỗi năm anh/chị về nước mấy lần?',
            en: 'How many times a year do you go back to your country?'
          }
        }
      ],
      title: {
        vi: 'Tần suất',
        en: 'How often'
      },
      explanation: {
        vi: 'Nói tần suất bằng khoảng thời gian + に + số + {回|かい} + động từ. Ví dụ: {１|いっ}か{月|げつ}に {２|に}{回|かい} (một tháng 2 lần).',
        en: 'To say how often you do something, use length of time + に + number + {回|かい} + verb. For example: {１|いっ}か{月|げつ}に {２|に}{回|かい} (twice a month).'
      },

      examples: [
        {
          ja: '{１|いっ}か{月|げつ}に{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。',
          meaning: {
            vi: 'Mỗi tháng tôi xem phim 2 lần.',
            en: 'I watch movies twice a month.'
          }
        },
        {
          ja: '{１週|いっしゅう}{間|かん}に{３|さん}{回|かい}テニスをします。',
          meaning: {
            vi: 'Mỗi tuần tôi chơi quần vợt 3 lần.',
            en: 'I play tennis three times a week.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi số lần bằng {何|なん}{回|かい}.',
          en: 'To ask how many times, use {何|なん}{回|かい}.'
        },
        examples: [
          {
            ja: '{１週|いっしゅう}{間|かん}に{何|なん}{回|かい}テニスをしますか？',
            meaning: {
              vi: 'Mỗi tuần anh chơi quần vợt mấy lần?',
              en: 'How many times a week do you play tennis?'
            },
            dialogueGroup: 'qa-11-4-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{２|に}{回|かい}ぐらいします。',
            meaning: {
              vi: 'Tôi chơi khoảng 2 lần.',
              en: 'I play about twice a week.'
            },
            dialogueGroup: 'qa-11-4-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N / Quantity だけ',
      flashcardSentences: [
        {
          ja: '{朝|あさ}はコーヒーだけ{飲|の}みます。',
          meaning: {
            vi: 'Buổi sáng tôi chỉ uống cà phê.',
            en: 'In the morning I only drink coffee.'
          }
        },
        {
          ja: 'きのう{切|きっ}{手|て}を{１|いち}{枚|まい}だけ{買|か}いました。',
          meaning: {
            vi: 'Hôm qua tôi chỉ mua 1 con tem.',
            en: 'I bought only one stamp yesterday.'
          }
        }
      ],
      clozes: [
        {
          before: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{１人|ひとり}',
          answer: 'だけ',
          after: 'います。',
          distractors: ['ぐらい', 'も', 'まで'],
          meaning: {
            vi: 'Chỉ có một nhân viên người nước ngoài.',
            en: 'There is only one foreign employee.'
          }
        },
        {
          before: '{休|やす}みは',
          answer: '{日|にち}{曜|よう}{日|び}だけ',
          after: 'です。',
          distractors: [
            'だけ{日|にち}{曜|よう}{日|び}',
            '{日|にち}{曜|よう}{日|び}も',
            '{日|にち}{曜|よう}{日|び}まで'
          ],
          meaning: {
            vi: 'Ngày nghỉ chỉ có chủ nhật.',
            en: 'My only day off is Sunday.'
          }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}に{卵|たまご}が{１|ひと}つだけ',
          answer: 'あります',
          after: '。',
          distractors: ['ありません', 'います', 'いません'],
          meaning: {
            vi: 'Trong tủ lạnh chỉ có 1 quả trứng.',
            en: 'There is only one egg in the refrigerator.'
          }
        }
      ],
      title: {
        vi: 'Chỉ ... thôi',
        en: 'Only'
      },
      explanation: {
        vi: 'だけ nghĩa là "chỉ". Sau số lượng: chỉ chừng đó, không hơn. Sau danh từ: chỉ có thứ đó, ngoài ra không có gì khác. だけ đứng ngay sau danh từ hoặc số lượng mà nó giới hạn: {１|ひと}つだけ (chỉ một cái), {日|にち}{曜|よう}{日|び}だけ (chỉ chủ nhật). Động từ vẫn ở dạng khẳng định.',
        en: 'だけ means "only". After an amount: just that much and no more. After a noun: only that and nothing else. だけ comes right after the noun or amount it limits, while English puts "only" before it: {１|ひと}つだけ (only one), {日|にち}{曜|よう}{日|び}だけ (only Sunday). The verb stays affirmative.'
      },

      examples: [
        {
          ja: '{外|がい}{国|こく}{人|じん}の{社|しゃ}{員|いん}が{１人|ひとり}だけいます。',
          meaning: {
            vi: 'Chỉ có một nhân viên người nước ngoài.',
            en: 'There is only one foreign employee.'
          }
        },
        {
          ja: '{休|やす}みは{日|にち}{曜|よう}{日|び}だけです。',
          meaning: {
            vi: 'Ngày nghỉ chỉ có chủ nhật.',
            en: 'My only day off is Sunday.'
          }
        }
      ]
    }
  ]
};
