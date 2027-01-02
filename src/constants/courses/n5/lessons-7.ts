import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson, ReferenceCompareRow } from '@/constants/courses/types.ts';

const GRANDPARENT_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: 'Ông',
      en: 'Grandfather'
    },
    words: [
      {
        word: '{祖|そ}{父|ふ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'ông (của tôi, không dùng để nói về ông của người khác)',
          en: "grandfather (my own, not for someone else's grandfather)"
        }
      },
      {
        word: 'おじいさん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'ông (của người khác), ông cụ',
          en: "grandfather (someone else's), elderly man"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Bà',
      en: 'Grandmother'
    },
    words: [
      {
        word: '{祖|そ}{母|ぼ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bà (của tôi, không dùng để nói về bà của người khác)',
          en: "grandmother (my own, not for someone else's grandmother)"
        }
      },
      {
        word: 'おばあさん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bà (của người khác), bà cụ',
          en: "grandmother (someone else's), elderly woman"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Ông bà',
      en: 'Grandparents'
    },
    words: [
      {
        word: '{祖|そ}{父|ふ}{母|ぼ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'ông bà (của tôi, không dùng để nói về ông bà của người khác)',
          en: "grandparents (my own, not for someone else's grandparents)"
        }
      }
    ]
  }
];

/** Taught in this lesson's vocabulary, so they are in the table but not in the block's `items`. */
const PARENT_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: 'Bố',
      en: 'Father'
    },
    words: [
      {
        word: '{父|ちち}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bố (của tôi, không dùng để nói về bố của người khác)',
          en: "father (my own, not for someone else's father)"
        }
      },
      {
        word: 'お{父|とう}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bố (bố người khác, hoặc khi gọi bố mình)',
          en: "father (someone else's, or when speaking to your own)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Mẹ',
      en: 'Mother'
    },
    words: [
      {
        word: '{母|はは}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'mẹ (của tôi, không dùng để nói về mẹ của người khác)',
          en: "mother (my own, not for someone else's mother)"
        }
      },
      {
        word: 'お{母|かあ}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)',
          en: "mother (someone else's, or when speaking to your own)"
        }
      }
    ]
  }
];

const FAMILY_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: 'Bố mẹ',
      en: 'Parents'
    },
    words: [
      {
        word: '{両|りょう}{親|しん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bố mẹ (của tôi, không dùng để nói về bố mẹ của người khác)',
          en: "parents (my own, not for someone else's parents)"
        }
      },
      {
        word: 'ご{両|りょう}{親|しん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'bố mẹ (của người khác)',
          en: "parents (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Anh trai',
      en: 'Older brother'
    },
    words: [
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
      }
    ]
  },
  {
    label: {
      vi: 'Chị gái',
      en: 'Older sister'
    },
    words: [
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
      }
    ]
  },
  {
    label: {
      vi: 'Em trai',
      en: 'Younger brother'
    },
    words: [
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
      }
    ]
  },
  {
    label: {
      vi: 'Em gái',
      en: 'Younger sister'
    },
    words: [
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
      }
    ]
  },
  {
    label: {
      vi: 'Anh chị em',
      en: 'Brothers and sisters'
    },
    words: [
      {
        word: '{兄|きょう}{弟|だい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'anh chị em',
          en: 'brothers and sisters'
        }
      },
      {
        word: 'ご{兄|きょう}{弟|だい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'anh chị em (của người khác)',
          en: "brothers and sisters (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Chồng',
      en: 'Husband'
    },
    words: [
      {
        word: '{夫|おっと}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'chồng (của tôi, không dùng để nói về chồng của người khác)',
          en: "husband (my own, not for someone else's husband)"
        }
      },
      {
        word: 'ご{主|しゅ}{人|じん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'chồng (của người khác)',
          en: "husband (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Vợ',
      en: 'Wife'
    },
    words: [
      {
        word: '{妻|つま}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'vợ (của tôi, không dùng để nói về vợ của người khác)',
          en: "wife (my own, not for someone else's wife)"
        }
      },
      {
        word: '{奥|おく}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'vợ (của người khác)',
          en: "wife (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Vợ chồng',
      en: 'Married couple'
    },
    words: [
      {
        word: '{夫|ふう}{婦|ふ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'vợ chồng',
          en: 'married couple'
        }
      },
      {
        word: 'ご{夫|ふう}{婦|ふ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'vợ chồng (của người khác)',
          en: "married couple (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Con trai',
      en: 'Son'
    },
    words: [
      {
        word: '{息|むす}{子|こ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con trai (của tôi, không dùng để nói về con trai của người khác)',
          en: "son (my own, not for someone else's son)"
        }
      },
      {
        word: '{息|むす}{子|こ}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con trai (của người khác)',
          en: "son (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Con gái',
      en: 'Daughter'
    },
    words: [
      {
        word: '{娘|むすめ}',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con gái (của tôi, không dùng để nói về con gái của người khác)',
          en: "daughter (my own, not for someone else's daughter)"
        }
      },
      {
        word: '{娘|むすめ}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con gái (của người khác)',
          en: "daughter (someone else's)"
        }
      }
    ]
  },
  {
    label: {
      vi: 'Con',
      en: 'Children'
    },
    words: [
      {
        word: '{子|こ}ども',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con cái; trẻ em',
          en: 'child, children'
        }
      },
      {
        word: 'お{子|こ}さん',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'con (của người khác)',
          en: "child, children (someone else's)"
        }
      }
    ]
  }
];

/** Minna no Nihongo Shokyu I - Lesson 7 (tools with で, giving and receiving, もう). */
export const n5Lesson7: Lesson<Bilingual> = {
  id: 'lesson-7',
  number: 7,
  title: {
    vi: 'Tôi được một người bạn tặng quà',
    en: 'I got a present from a friend'
  },
  focus: {
    vi: 'Nói mình dùng gì để làm một việc, tặng ai hoặc được ai tặng, và việc nào đã xong.',
    en: 'Say what you use to do something, who you give things to or get them from, and what is already done.'
  },
  vocab: [
    {
      word: '{切|き}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cắt',
        en: 'to cut'
      }
    },
    {
      word: '{送|おく}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gửi (đồ, email, tiền, ...) cho ai đó',
        en: 'to send (things, emails, money, ...) to someone'
      }
    },
    {
      word: 'あげます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho, tặng (tôi cho người khác, hoặc người này cho người kia)',
        en: 'to give (I give to someone else, or one person gives to another)'
      }
    },
    {
      word: 'もらいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhận, được cho, được tặng',
        en: 'to receive, to get, to be given'
      }
    },
    {
      word: '{貸|か}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho mượn, cho vay',
        en: 'to lend'
      }
    },
    {
      word: '{借|か}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mượn, vay, thuê (nhà, xe, ...)',
        en: 'to borrow, to rent (a house, a car, ...)'
      }
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dạy',
        en: 'to teach'
      }
    },
    {
      word: '{習|なら}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'học (có người dạy: học đàn, học tiếng Nhật với thầy, ...)',
        en: 'to learn (from someone: an instrument, Japanese from a teacher, ...)'
      }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gọi điện (電話を〜: gọi điện thoại)',
        en: 'to make a call (電話を〜: to make a phone call)'
      }
    },
    {
      word: '{手|て}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tay',
        en: 'hand'
      }
    },
    {
      word: 'はし',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đũa',
        en: 'chopsticks'
      }
    },
    {
      word: 'スプーン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'spoon - thìa',
        en: 'spoon'
      }
    },
    {
      word: 'ナイフ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'knife - dao',
        en: 'knife'
      }
    },
    {
      word: 'フォーク',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'fork - dĩa, nĩa',
        en: 'fork'
      }
    },
    {
      word: 'はさみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái kéo, cây kéo',
        en: 'scissors'
      }
    },
    {
      word: 'パソコン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'personal computer - máy tính cá nhân',
        en: 'personal computer, PC'
      }
    },
    {
      word: 'ケータイ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điện thoại di động',
        en: 'cell phone'
      }
    },
    {
      word: 'メール',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mail - thư điện tử, email',
        en: 'email'
      }
    },
    {
      word: '{年|ねん}{賀|が}{状|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thiếp mừng năm mới',
        en: "New Year's card"
      }
    },
    {
      word: 'パンチ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'punch - cái bấm lỗ giấy',
        en: 'hole punch'
      }
    },
    {
      word: 'ホッチキス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái dập ghim',
        en: 'stapler'
      }
    },
    {
      word: 'セロテープ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cellophane tape - băng dính',
        en: 'adhesive tape'
      }
    },
    {
      word: '{消|け}しゴム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái tẩy, cục tẩy',
        en: 'eraser'
      }
    },
    {
      word: '{紙|かみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giấy',
        en: 'paper'
      }
    },
    {
      word: '{花|はな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hoa',
        en: 'flower'
      }
    },
    {
      word: 'シャツ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'shirt - áo sơ mi',
        en: 'shirt'
      }
    },
    {
      word: 'プレゼント',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'present - quà tặng (sinh nhật, Giáng sinh, ...)',
        en: 'present, gift (for a birthday, Christmas, ...)'
      }
    },
    {
      word: '{荷|に}{物|もつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hành lý, đồ đạc (mang theo, gửi đi, ...)',
        en: 'luggage, belongings, package'
      }
    },
    {
      word: 'お{金|かね}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền',
        en: 'money'
      }
    },
    {
      word: '{切|きっ}{符|ぷ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vé tàu xe',
        en: 'ticket (for a train, a bus, ...)'
      }
    },
    {
      word: 'クリスマス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Christmas - Giáng sinh',
        en: 'Christmas'
      }
    },
    {
      word: '{父|ちち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bố (của tôi, không dùng để nói về bố của người khác)',
        en: "father (my own, not for someone else's father)"
      }
    },
    {
      word: '{母|はは}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mẹ (của tôi, không dùng để nói về mẹ của người khác)',
        en: "mother (my own, not for someone else's mother)"
      }
    },
    {
      word: 'お{父|とう}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bố (bố người khác, hoặc khi gọi bố mình)',
        en: "father (someone else's, or when speaking to your own)"
      }
    },
    {
      word: 'お{母|かあ}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)',
        en: "mother (someone else's, or when speaking to your own)"
      }
    },
    {
      word: 'もう',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đã, rồi',
        en: 'already'
      }
    },
    {
      word: 'まだ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vẫn chưa',
        en: 'not yet'
      }
    },
    {
      word: 'これから',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'từ giờ, bây giờ (sắp làm gì)',
        en: 'from now on, now (about to do something)'
      }
    }
  ],
  phrases: [
    {
      word: 'すてきですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đẹp quá nhỉ. (khen đồ vật, ảnh, ...)',
        en: 'How lovely! (praising a thing, a photo, ...)'
      }
    },
    {
      word: 'いらっしゃい。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chào mừng anh/chị đến chơi. (đón khách đến nhà)',
        en: 'Welcome. (greeting a visitor to your home)'
      }
    },
    {
      word: 'どうぞお{上|あ}がりください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Mời anh/chị vào nhà.',
        en: 'Please come in. (inviting someone into your home)'
      }
    },
    {
      word: '{失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi xin phép vào ạ. (khi bước vào nhà người khác)',
        en: "Excuse me. (said when entering someone else's home)"
      }
    },
    {
      word: 'いかがですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị dùng ~ nhé? (mời ăn, uống)',
        en: 'Would you like some ~? (offering food or drink)'
      }
    },
    {
      word: 'いただきます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi xin phép dùng ạ. (nói trước khi ăn hoặc uống)',
        en: "Thank you, I'll have some. (said before eating or drinking)"
      }
    },
    {
      word: 'ごちそうさまでした。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn hoặc uống xong)',
        en: 'Thank you for the meal. (said after eating or drinking)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson7-visiting-a-home',
      title: {
        vi: 'Đến thăm nhà',
        en: 'Visiting a home'
      },
      summary: {
        vi: 'Tom mang quà đến nhà Yuki chơi.',
        en: "Tom visits Yuki's home and brings a gift."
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
          ja: 'いらっしゃい。どうぞお{上|あ}がりください。',
          meaning: {
            vi: 'Chào mừng bạn đến chơi. Mời bạn vào nhà.',
            en: 'Welcome. Please come in.'
          }
        },
        {
          speakerId: 'tom',
          ja: '{失|しつ}{礼|れい}します。これ、{京|きょう}{都|と}のお{土産|みやげ}です。どうぞ。',
          meaning: {
            vi: 'Tôi xin phép vào nhé. Đây là quà Kyoto, tặng bạn.',
            en: "Excuse me. This is a souvenir from Kyoto. It's for you."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ありがとうございます。お{茶|ちゃ}はいかがですか？',
          meaning: {
            vi: 'Cảm ơn bạn. Bạn dùng trà nhé?',
            en: 'Thank you. Would you like some tea?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、お{願|ねが}いします。',
          meaning: {
            vi: 'Ừ, cho tôi xin.',
            en: 'Yes, please.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'どうぞ。',
          meaning: {
            vi: 'Mời bạn.',
            en: 'Here you are.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いただきます。……ごちそうさまでした。',
          meaning: {
            vi: 'Tôi uống nhé. ... Cảm ơn bạn, trà ngon lắm.',
            en: "Thank you, I'll have some. ... Thank you, that was very good."
          }
        }
      ]
    },
    {
      id: 'conv-lesson7-a-present',
      title: {
        vi: 'Món quà',
        en: 'A present'
      },
      summary: {
        vi: 'Mai khen áo của anh Alex, rồi hai người nói chuyện tặng quà.',
        en: 'Mai compliments Alex on his shirt, and they talk about presents.'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'そのシャツ、すてきですね。',
          meaning: {
            vi: 'Cái áo sơ mi đó đẹp nhỉ.',
            en: 'That shirt is lovely.'
          }
        },
        {
          speakerId: 'alex',
          ja: '{母|はは}にもらいました。',
          meaning: {
            vi: 'Mẹ tôi cho đấy.',
            en: 'I got it from my mother.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。いいですね。',
          meaning: {
            vi: 'Vậy à. Thích nhỉ.',
            en: 'Oh, really? How nice.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'クリスマスのプレゼントです。',
          meaning: {
            vi: 'Đó là quà Giáng sinh.',
            en: 'It was a Christmas present.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'アレックスさんはお{母|かあ}さんに{何|なに}をあげましたか？',
          meaning: {
            vi: 'Thế anh Alex tặng mẹ gì?',
            en: 'And what did you give your mother, Alex?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'かばんをあげました。',
          meaning: {
            vi: 'Tôi tặng mẹ một cái túi xách.',
            en: 'I gave her a bag.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson7-new-year-card',
      title: {
        vi: 'Thiếp mừng năm mới',
        en: "New Year's cards"
      },
      summary: {
        vi: 'Tom hỏi Yuki về tấm thiếp bạn ấy làm.',
        en: 'Tom asks Yuki about the card she made.'
      },
      speakers: [
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        },
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'ユキさん、これは{日|に}{本|ほん}{語|ご}で{何|なん}ですか？',
          meaning: {
            vi: 'Yuki, cái này tiếng Nhật gọi là gì?',
            en: 'Yuki, what is this called in Japanese?'
          }
        },
        {
          speakerId: 'yuki',
          ja: '「{年|ねん}{賀|が}{状|じょう}」です。',
          meaning: {
            vi: 'Là "nengajou" (thiếp mừng năm mới).',
            en: 'It\'s a "nengajou", a New Year\'s card.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'すてきですね。この{写|しゃ}{真|しん}は{何|なん}で{撮|と}りましたか？',
          meaning: {
            vi: 'Đẹp nhỉ. Ảnh này bạn chụp bằng gì?',
            en: "It's lovely. What did you take this photo with?"
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ケータイで{撮|と}りました。',
          meaning: {
            vi: 'Tôi chụp bằng điện thoại.',
            en: 'I took it with my phone.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'この{年|ねん}{賀|が}{状|じょう}はだれに{送|おく}りますか？',
          meaning: {
            vi: 'Tấm thiếp này bạn gửi cho ai?',
            en: 'Who are you sending this card to?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'リンさんとケンさんに{送|おく}ります。',
          meaning: {
            vi: 'Tôi gửi cho Lin và Ken.',
            en: "I'm sending it to Lin and Ken."
          }
        }
      ]
    },
    {
      id: 'conv-lesson7-sending-a-package',
      title: {
        vi: 'Gửi kiện hàng',
        en: 'Sending a package'
      },
      summary: {
        vi: 'Lin hỏi Ken đã gửi kiện hàng chưa.',
        en: 'Lin asks Ken whether he has sent his package yet.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'もう{荷|に}{物|もつ}を{送|おく}りましたか？',
          meaning: {
            vi: 'Bạn đã gửi kiện hàng chưa?',
            en: 'Have you sent the package yet?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、まだです。これから{郵|ゆう}{便|びん}{局|きょく}へ{行|い}きます。',
          meaning: {
            vi: 'Chưa. Bây giờ tôi đi bưu điện đây.',
            en: "No, not yet. I'm going to the post office now."
          }
        },
        {
          speakerId: 'lin',
          ja: '{何|なん}で{行|い}きますか？',
          meaning: {
            vi: 'Bạn đi bằng gì?',
            en: 'How are you getting there?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{自|じ}{転|てん}{車|しゃ}で{行|い}きます。',
          meaning: {
            vi: 'Tôi đi bằng xe đạp.',
            en: "I'm going by bicycle."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          ja: 'ナイフでパンを{切|き}ります。',
          meaning: {
            vi: 'Tôi cắt bánh mì bằng dao.',
            en: 'I cut bread with a knife.'
          }
        },
        {
          ja: 'スプーンで{食|た}べます。',
          meaning: {
            vi: 'Ăn bằng thìa. (trả lời câu "Món này ăn bằng gì?")',
            en: 'You eat it with a spoon. (answer to "What do you eat this with?")'
          }
        },
        {
          ja: 'これは{何|なん}で{食|た}べますか？',
          meaning: {
            vi: 'Món này ăn bằng gì?',
            en: 'What do you eat this with?'
          }
        }
      ],
      clozes: [
        {
          before: '「',
          answer: '{何|なん}',
          after: 'でごはんを{食|た}べますか？」「はしで{食|た}べます。」',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: {
            vi: 'Anh/Chị ăn cơm bằng gì? - Tôi ăn bằng đũa.',
            en: 'What do you eat rice with? - I eat it with chopsticks.'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}',
          answer: 'で',
          after: 'メールを{書|か}きます。',
          distractors: ['を', 'に', 'と'],
          meaning: {
            vi: 'Tôi viết email bằng tiếng Nhật.',
            en: 'I write emails in Japanese.'
          }
        },
        {
          before: 'はさみ',
          answer: 'で',
          after: '{紙|かみ}を{切|き}ります。',
          distractors: ['を', 'に', 'と'],
          meaning: {
            vi: 'Tôi cắt giấy bằng kéo.',
            en: 'I cut paper with scissors.'
          }
        }
      ],
      title: {
        vi: 'Công cụ hoặc cách thức (で)',
        en: 'Tool or method (で)'
      },
      explanation: {
        vi: 'で sau công cụ hoặc ngôn ngữ cho biết bạn dùng gì để thực hiện hành động. Đã học [で](n5-6: N で V) chỉ địa điểm, còn ở đây で chỉ công cụ, cách thức.',
        en: 'で after a tool or a language tells you what someone uses to do the action. You have learned [で](n5-6: N で V) for a place. Here で marks the tool or method, like "with", "by" or "in".'
      },
      examples: [
        {
          ja: 'はしで{食|た}べます。',
          meaning: {
            vi: 'Tôi ăn bằng đũa.',
            en: 'I eat it with chopsticks.'
          }
        },
        {
          ja: '{日|に}{本|ほん}{語|ご}でメールを{書|か}きます。',
          meaning: {
            vi: 'Tôi viết email bằng tiếng Nhật.',
            en: 'I write emails in Japanese.'
          }
        },
        {
          ja: 'はさみで{紙|かみ}を{切|き}ります。',
          meaning: {
            vi: 'Tôi cắt giấy bằng kéo.',
            en: 'I cut paper with scissors.'
          }
        },
        {
          ja: 'ケータイで{写|しゃ}{真|しん}を{撮|と}ります。',
          meaning: {
            vi: 'Tôi chụp ảnh bằng điện thoại di động.',
            en: 'I take photos with my cell phone.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Dùng {何|なん}で để hỏi làm việc gì đó bằng công cụ gì hay cách nào. Trả lời bằng công cụ + で. なんで còn có nghĩa "tại sao", nên khi chỉ muốn hỏi "bằng gì" thì có thể nói なにで.',
          en: 'Use {何|なん}で to ask what tool or method someone uses. Answer with the tool + で. なんで can also mean "why", so people also say なにで when they only mean "with what".'
        },

        examples: [
          {
            ja: '{何|なん}でごはんを{食|た}べますか？',
            meaning: {
              vi: 'Bạn ăn cơm bằng gì?',
              en: 'What do you eat rice with?'
            },
            dialogueGroup: 'with-what',
            speaker: {
              name: 'キム',
              gender: 'female'
            }
          },
          {
            ja: 'はしで{食|た}べます。',
            meaning: {
              vi: 'Tôi ăn bằng đũa.',
              en: 'I eat it with chopsticks.'
            },
            dialogueGroup: 'with-what',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N は 〜{語|ご} で {何|なん} ですか',
      flashcardSentences: [
        {
          ja: '「さようなら」は{英|えい}{語|ご}で{何|なん}ですか？',
          meaning: {
            vi: '"Sayounara" (tạm biệt) tiếng Anh nói thế nào?',
            en: 'How do you say "sayounara" in English?'
          }
        }
      ],

      clozes: [
        {
          before: '「ありがとう」は{英|えい}{語|ご}',
          answer: 'で',
          after: '{何|なん}ですか？',
          distractors: ['に', 'を', 'と'],
          meaning: {
            vi: '"Arigatou" tiếng Anh nói thế nào?',
            en: 'How do you say "arigatou" in English?'
          }
        },
        {
          before: '「{Thank you|サンキュー}」は{日|に}{本|ほん}{語|ご}で',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: {
            vi: '"Thank you" tiếng Nhật nói thế nào?',
            en: 'How do you say "thank you" in Japanese?'
          }
        },
        {
          before: '「すみません」',
          answer: 'は',
          after: '{英|えい}{語|ご}で{何|なん}ですか？',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: '"Sumimasen" tiếng Anh nói thế nào?',
            en: 'How do you say "sumimasen" in English?'
          }
        }
      ],
      title: {
        vi: 'Hỏi cách nói bằng tiếng khác',
        en: 'Asking how to say something in another language'
      },
      explanation: {
        vi: 'Dùng để hỏi một từ hay một câu nói thế nào trong ngôn ngữ khác. Tên ngôn ngữ kèm で cho biết bạn muốn nói bằng tiếng nào.',
        en: 'Use this to ask how to say a word or a sentence in another language. The name of the language + で shows which language you want to say it in.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: '「ありがとう」は{英|えい}{語|ご}で{何|なん}ですか？',
            meaning: {
              vi: '"Arigatou" tiếng Anh nói thế nào?',
              en: 'How do you say "arigatou" in English?'
            },

            dialogueGroup: 'qa-7-2-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: '「{Thank you|サンキュー}」です。',
            meaning: {
              vi: 'Là "thank you".',
              en: 'It\'s "thank you".'
            },
            dialogueGroup: 'qa-7-2-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '「{Thank you|サンキュー}」は{日|に}{本|ほん}{語|ご}で{何|なん}ですか？',
            meaning: {
              vi: '"Thank you" tiếng Nhật nói thế nào?',
              en: 'How do you say "thank you" in Japanese?'
            },

            dialogueGroup: 'qa-7-2-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '「ありがとう」です。',
            meaning: {
              vi: 'Là "arigatou".',
              en: 'It\'s "arigatou".'
            },
            dialogueGroup: 'qa-7-2-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 に N2 を あげます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{母|はは}に{花|はな}をあげました。',
          meaning: {
            vi: 'Tôi đã tặng hoa cho mẹ.',
            en: 'I gave my mother flowers.'
          }
        }
      ],
      clozes: [
        {
          before: '{山|やま}{田|だ}さんに{花|はな}を',
          answer: 'あげました',
          after: '。',
          distractors: ['もらいました', 'あげます', 'あげませんでした'],
          meaning: {
            vi: 'Tôi đã tặng hoa cho anh Yamada.',
            en: 'I gave Mr. Yamada flowers.'
          }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'に',
          after: 'プレゼントをあげました。',
          distractors: ['を', 'で', 'と'],
          meaning: {
            vi: 'Tôi đã tặng quà cho anh Yamada.',
            en: 'I gave Mr. Yamada a present.'
          }
        },
        {
          before: 'リンさんに{本|ほん}を',
          answer: '{貸|か}しました',
          after: '。',
          distractors: ['{借|か}りました', '{貸|か}します', '{借|か}ります'],
          meaning: {
            vi: 'Tôi đã cho chị Lin mượn sách.',
            en: 'I lent Lin a book.'
          }
        }
      ],
      title: {
        vi: 'Cho ai đó (に)',
        en: 'Giving to someone (に)'
      },
      explanation: {
        vi: 'Dùng để nói cho, tặng, cho mượn, dạy, gửi ... một thứ gì đó cho người khác. Người nhận đi với に.\nCác động từ dùng theo mẫu này: あげます (cho, tặng), {貸|か}します (cho mượn), {教|おし}えます (dạy), {送|おく}ります (gửi), {書|か}きます (viết thư), かけます (gọi điện). Thứ được chuyển tới người nhận có thể là đồ vật, thông tin hoặc kỹ năng.\nLưu ý: khi người khác cho mình thì không dùng あげます, mà nói mình nhận bằng [もらいます](n5-7: N1 に / から N2 を もらいます).',
        en: 'Use this to say you give, lend, teach, send ... something to another person. The person who receives it takes に.\nVerbs that follow this pattern: あげます (give), {貸|か}します (lend), {教|おし}えます (teach), {送|おく}ります (send), {書|か}きます (write a letter), かけます (make a phone call). What passes to the receiver can be an object, information or a skill.\nNote: when someone gives something to you, do not use あげます. Say it from your side, as the receiver, with [もらいます](n5-7: N1 に / から N2 を もらいます).'
      },

      examples: [
        {
          ja: '{山|やま}{田|だ}さんに{花|はな}をあげました。',
          meaning: {
            vi: 'Tôi đã tặng hoa cho anh Yamada.',
            en: 'I gave Mr. Yamada flowers.'
          }
        },
        {
          ja: 'リンさんに{本|ほん}を{貸|か}しました。',
          meaning: {
            vi: 'Tôi đã cho chị Lin mượn sách.',
            en: 'I lent Lin a book.'
          }
        },
        {
          ja: 'ケンさんに{英|えい}{語|ご}を{教|おし}えます。',
          meaning: {
            vi: 'Tôi dạy tiếng Anh cho anh Ken.',
            en: 'I teach Ken English.'
          }
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{父|ちち}に{時計|とけい}をもらいました。',
          meaning: {
            vi: 'Tôi được bố tặng đồng hồ.',
            en: 'I got a watch from my father.'
          }
        },
        {
          ja: '{学|がっ}{校|こう}から{辞|じ}{書|しょ}をもらいました。',
          meaning: {
            vi: 'Tôi được trường tặng một cuốn từ điển.',
            en: 'I got a dictionary from my school.'
          }
        }
      ],
      clozes: [
        {
          before: '{山|やま}{田|だ}さんに{花|はな}を',
          answer: 'もらいました',
          after: '。',
          distractors: ['あげました', 'もらいます', 'もらいませんでした'],
          meaning: {
            vi: 'Tôi đã được anh Yamada tặng hoa.',
            en: 'I got flowers from Mr. Yamada.'
          }
        },
        {
          before: '{銀|ぎん}{行|こう}',
          answer: 'から',
          after: 'お{金|かね}を{借|か}りました。',
          distractors: ['へ', 'を', 'と'],
          meaning: {
            vi: 'Tôi đã vay tiền ngân hàng.',
            en: 'I borrowed money from the bank.'
          }
        },
        {
          before: '{先|せん}{生|せい}に{日|に}{本|ほん}{語|ご}を',
          answer: '{習|なら}います',
          after: '。',
          distractors: ['{教|おし}えます', '{借|か}ります', '{教|おし}えました'],
          meaning: {
            vi: 'Tôi học tiếng Nhật với thầy/cô.',
            en: 'I learn Japanese from my teacher.'
          }
        }
      ],
      title: {
        vi: 'Nhận từ ai đó',
        en: 'Receiving from someone'
      },
      explanation: {
        vi: 'Dùng để nói mình nhận, mượn, học ... một thứ gì đó từ người khác. Người cho đi với に hoặc から. Người nhận là chủ đề, đi với は, và khi người nhận là tôi thì thường lược {私|わたし}は.\nCác động từ dùng theo mẫu này: もらいます (nhận, được cho), {借|か}ります (mượn, vay), {習|なら}います (học).\nLưu ý:\n- Khi bên cho là một tổ chức (công ty, trường học, ngân hàng) thì dùng から, không dùng に.\n- Khi mình cho người khác thì dùng [あげます](n5-7: N1 に N2 を あげます), không dùng もらいます.',
        en: 'Use this to say you receive, borrow, learn ... something from another person. The giver takes に or から. The receiver is the topic and takes は, and when the receiver is "I", {私|わたし}は is usually left out.\nVerbs that follow this pattern: もらいます (receive, be given), {借|か}ります (borrow), {習|なら}います (learn).\nNote:\n- When the giver is an organization (a company, a school, a bank), use から, not に.\n- When you give something to someone, use [あげます](n5-7: N1 に N2 を あげます), not もらいます.'
      },

      examples: [
        {
          ja: '{山|やま}{田|だ}さんに{花|はな}をもらいました。',
          meaning: {
            vi: 'Tôi đã được anh Yamada tặng hoa.',
            en: 'I got flowers from Mr. Yamada.'
          }
        },
        {
          ja: 'リンさんに{本|ほん}を{借|か}りました。',
          meaning: {
            vi: 'Tôi đã mượn sách của chị Lin.',
            en: 'I borrowed a book from Lin.'
          }
        },
        {
          ja: '{先|せん}{生|せい}に{日|に}{本|ほん}{語|ご}を{習|なら}います。',
          meaning: {
            vi: 'Tôi học tiếng Nhật với thầy/cô.',
            en: 'I learn Japanese from my teacher.'
          }
        },
        {
          ja: '{銀|ぎん}{行|こう}からお{金|かね}を{借|か}りました。',
          meaning: {
            vi: 'Tôi đã vay tiền ngân hàng.',
            en: 'I borrowed money from the bank.'
          }
        }
      ]
    },
    {
      pattern: 'もう V ました',
      flashcardSentences: [
        {
          ja: 'もう{宿|しゅく}{題|だい}をしました。',
          meaning: {
            vi: 'Tôi đã làm bài tập rồi.',
            en: 'I have already done my homework.'
          }
        },
        {
          ja: 'もう{手|て}{紙|がみ}を{書|か}きましたか？',
          meaning: {
            vi: 'Anh/Chị đã viết thư chưa?',
            en: 'Have you written the letter yet?'
          }
        },
        {
          ja: 'はい、もう{書|か}きました。',
          meaning: {
            vi: 'Rồi, tôi viết rồi. (trả lời câu "Anh/Chị đã viết thư chưa?")',
            en: 'Yes, I have already written it. (answer to "Have you written the letter yet?")'
          }
        },
        {
          ja: 'いいえ、まだです。',
          meaning: {
            vi: 'Chưa. (trả lời câu "Anh/Chị đã viết thư chưa?")',
            en: 'No, not yet. (answer to "Have you written the letter yet?")'
          }
        }
      ],
      clozes: [
        {
          before: 'もう{荷|に}{物|もつ}を{送|おく}り',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: {
            vi: 'Tôi đã gửi kiện hàng rồi.',
            en: 'I have already sent the package.'
          }
        },
        {
          before: '',
          answer: 'もう',
          after: '{昼|ひる}ごはんを{食|た}べました。',
          distractors: ['まだ', 'いつも', '{時|とき}{々|どき}'],
          meaning: {
            vi: 'Tôi đã ăn trưa rồi.',
            en: 'I have already had lunch.'
          }
        },
        {
          before: '「もう{切|きっ}{符|ぷ}を{買|か}いましたか？」「いいえ、',
          answer: 'まだ',
          after: 'です。」',
          distractors: ['もう', 'いつも', '{時|とき}{々|どき}'],
          meaning: {
            vi: 'Anh/Chị đã mua vé chưa? - Chưa.',
            en: 'Have you bought the ticket yet? - No, not yet.'
          }
        }
      ],
      title: {
        vi: 'Đã làm rồi (もう)',
        en: 'Already done (もう)'
      },
      explanation: {
        vi: 'もう nghĩa là "đã, rồi", đi với dạng quá khứ ました để nói một việc đến lúc này đã làm xong.\nLưu ý: もう đứng trước số lượng thì nghĩa là "thêm", như もう {一|いっ}{杯|ぱい} (thêm một ly).',
        en: 'もう means "already" and goes with the past form ました to say that an action is finished by now. In a question, English usually says "yet" instead: もう 〜ましたか is "Have you ... yet?".\nNote: before an amount, もう means "more", as in もう {一|いっ}{杯|ぱい} (one more cup).'
      },
      examples: [
        {
          ja: 'もう{荷|に}{物|もつ}を{送|おく}りました。',
          meaning: {
            vi: 'Tôi đã gửi kiện hàng rồi.',
            en: 'I have already sent the package.'
          }
        },
        {
          ja: 'もう{昼|ひる}ごはんを{食|た}べました。',
          meaning: {
            vi: 'Tôi đã ăn trưa rồi.',
            en: 'I have already had lunch.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời câu hỏi もう〜ましたか bằng はい、もう〜ました, hoặc いいえ、まだです khi chưa xong. Không trả lời bằng ませんでした - câu đó nghĩa là đã không làm, chứ không phải là chưa làm.',
          en: 'Answer a もう〜ましたか question with はい、もう〜ました, or with いいえ、まだです when it is not done yet. Do not answer with ませんでした: that means you did not do it, not that you have not done it yet.'
        },
        examples: [
          {
            ja: 'もう{切|きっ}{符|ぷ}を{買|か}いましたか？',
            meaning: {
              vi: 'Anh đã mua vé chưa?',
              en: 'Have you bought the ticket yet?'
            },

            dialogueGroup: 'qa-7-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、もう{買|か}いました。',
            meaning: {
              vi: 'Rồi, tôi mua rồi.',
              en: 'Yes, I have already bought it.'
            },

            dialogueGroup: 'qa-7-5-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          },
          {
            ja: 'もうメールを{送|おく}りましたか？',
            meaning: {
              vi: 'Bạn đã gửi email chưa?',
              en: 'Have you sent the email yet?'
            },
            dialogueGroup: 'qa-7-5-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、まだです。これから{送|おく}ります。',
            meaning: {
              vi: 'Chưa. Bây giờ tôi gửi đây.',
              en: "No, not yet. I'm going to send it now."
            },
            dialogueGroup: 'qa-7-5-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N [は] / N [を]',
      flashcardSentences: [
        {
          ja: 'この{時計|とけい}、すてきですね。',
          meaning: {
            vi: 'Cái đồng hồ này đẹp nhỉ. (lời khen khi trò chuyện)',
            en: 'This watch is lovely. (a compliment, said in conversation)'
          }
        }
      ],
      clozes: [
        {
          before: 'このスプーン',
          answer: 'は',
          after: 'すてきですね。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Cái thìa này đẹp nhỉ. (câu đầy đủ, không lược trợ từ)',
            en: 'This spoon is lovely. (the full sentence, no particle dropped)'
          }
        },
        {
          before: 'お{茶|ちゃ}',
          answer: 'は',
          after: 'いかがですか？',
          distractors: ['と', 'に', 'で'],
          meaning: {
            vi: 'Anh/Chị dùng trà nhé? (câu đầy đủ, không lược trợ từ)',
            en: 'Would you like some tea? (the full sentence, no particle dropped)'
          }
        },
        {
          before: '{年|ねん}{賀|が}{状|じょう}',
          answer: 'を',
          after: '{書|か}きますか？',
          distractors: ['へ', 'に', 'で'],
          meaning: {
            vi: 'Anh/Chị có viết thiếp mừng năm mới không? (câu đầy đủ, không lược trợ từ)',
            en: "Do you write New Year's cards? (the full sentence, no particle dropped)"
          }
        }
      ],
      title: {
        vi: 'Lược trợ từ khi nói',
        en: 'Dropping particles in speech'
      },
      explanation: {
        vi: 'Khi nói chuyện, người Nhật thường bỏ は và を nếu bỏ đi mà nghĩa vẫn rõ. Nghĩa câu không đổi, câu chỉ gọn và tự nhiên hơn.\nVí dụ: この スプーンは すてきですね → この スプーン、すてきですね.\nVí dụ: {年|ねん}{賀|が}{状|じょう}を {書|か}きますか → {年|ねん}{賀|が}{状|じょう}、{書|か}きますか.',
        en: 'In conversation, Japanese speakers often leave out は and を when the meaning is still clear. The meaning does not change. The sentence just sounds shorter and more natural.\nExample: この スプーンは すてきですね → この スプーン、すてきですね.\nExample: {年|ねん}{賀|が}{状|じょう}を {書|か}きますか → {年|ねん}{賀|が}{状|じょう}、{書|か}きますか.'
      },
      examples: [
        {
          ja: 'このスプーンはすてきですね。',
          display: 'このスプーン〔は〕すてきですね。',
          meaning: {
            vi: 'Cái thìa này đẹp nhỉ.',
            en: 'This spoon is lovely.'
          }
        },
        {
          ja: 'お{茶|ちゃ}はいかがですか？',
          display: 'お{茶|ちゃ}〔は〕いかがですか？',
          meaning: {
            vi: 'Anh/Chị dùng trà nhé?',
            en: 'Would you like some tea?'
          }
        },
        {
          ja: '{年|ねん}{賀|が}{状|じょう}を{書|か}きますか？',
          display: '{年|ねん}{賀|が}{状|じょう}〔を〕{書|か}きますか？',
          meaning: {
            vi: 'Anh/Chị có viết thiếp mừng năm mới không?',
            en: "Do you write New Year's cards?"
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Gia đình',
        en: 'Family'
      },
      intro: {
        vi: 'Khi nói với người khác về người nhà mình, bạn dùng cột "Nhà mình". Khi nói về người nhà của người khác, bạn dùng cột "Nhà người khác". Cột này phần lớn thêm さん ở cuối, một số thêm お hoặc ご ở đầu để thể hiện sự tôn trọng. Từ nào đi với お, từ nào đi với ご thì nhớ theo từng từ.',
        en: 'When you tell someone about your own family, use the "My family" column. When you talk about another person\'s family, use the "Someone else\'s family" column. Most words in that column add さん at the end, and some add お or ご at the start to show respect. Learn which words take お and which take ご one by one.'
      },
      items: [...GRANDPARENT_ROWS, ...FAMILY_ROWS].flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Quan hệ',
            en: 'Relationship'
          },
          {
            vi: 'Nhà mình',
            en: 'My family'
          },
          {
            vi: 'Nhà người khác',
            en: "Someone else's family"
          }
        ],
        rows: [...GRANDPARENT_ROWS, ...PARENT_ROWS, ...FAMILY_ROWS]
      },
      notes: [
        {
          vi: 'おじいさん, おばあさん còn dùng để gọi các ông cụ, bà cụ nói chung.',
          en: 'おじいさん and おばあさん are also used for elderly men and women in general.'
        }
      ]
    }
  ]
};
