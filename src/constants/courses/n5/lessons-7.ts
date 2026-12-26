import type { Lesson, ReferenceCompareRow } from '@/constants/courses/types.ts';

const GRANDPARENT_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: 'Ông' },
    words: [
      { word: '{祖|そ}{父|ふ}', partOfSpeech: 'noun', meaning: { vi: 'ông của tôi' } },
      { word: 'おじいさん', partOfSpeech: 'noun', meaning: { vi: 'ông (của người khác), ông cụ' } }
    ]
  },
  {
    label: { vi: 'Bà' },
    words: [
      { word: '{祖|そ}{母|ぼ}', partOfSpeech: 'noun', meaning: { vi: 'bà của tôi' } },
      { word: 'おばあさん', partOfSpeech: 'noun', meaning: { vi: 'bà (của người khác), bà cụ' } }
    ]
  },
  {
    label: { vi: 'Ông bà' },
    words: [
      { word: '{祖|そ}{父|ふ}{母|ぼ}', partOfSpeech: 'noun', meaning: { vi: 'ông bà của tôi' } }
    ]
  }
];

/** Taught in this lesson's vocabulary, so they are in the table but not in the block's `items`. */
const PARENT_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: 'Bố' },
    words: [
      { word: '{父|ちち}', partOfSpeech: 'noun', meaning: { vi: 'bố (khi nói về bố mình)' } },
      {
        word: 'お{父|とう}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'bố (bố người khác, hoặc khi gọi bố mình)' }
      }
    ]
  },
  {
    label: { vi: 'Mẹ' },
    words: [
      { word: '{母|はは}', partOfSpeech: 'noun', meaning: { vi: 'mẹ (khi nói về mẹ mình)' } },
      {
        word: 'お{母|かあ}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)' }
      }
    ]
  }
];

const FAMILY_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: 'Bố mẹ' },
    words: [
      { word: '{両|りょう}{親|しん}', partOfSpeech: 'noun', meaning: { vi: 'bố mẹ tôi' } },
      {
        word: 'ご{両|りょう}{親|しん}',
        partOfSpeech: 'noun',
        meaning: { vi: 'bố mẹ (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Anh trai' },
    words: [
      { word: '{兄|あに}', partOfSpeech: 'noun', meaning: { vi: 'anh trai tôi' } },
      {
        word: 'お{兄|にい}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'anh trai (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Chị gái' },
    words: [
      { word: '{姉|あね}', partOfSpeech: 'noun', meaning: { vi: 'chị gái tôi' } },
      { word: 'お{姉|ねえ}さん', partOfSpeech: 'noun', meaning: { vi: 'chị gái (của người khác)' } }
    ]
  },
  {
    label: { vi: 'Em trai' },
    words: [
      { word: '{弟|おとうと}', partOfSpeech: 'noun', meaning: { vi: 'em trai tôi' } },
      {
        word: '{弟|おとうと}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'em trai (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Em gái' },
    words: [
      { word: '{妹|いもうと}', partOfSpeech: 'noun', meaning: { vi: 'em gái tôi' } },
      {
        word: '{妹|いもうと}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'em gái (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Anh chị em' },
    words: [
      { word: '{兄|きょう}{弟|だい}', partOfSpeech: 'noun', meaning: { vi: 'anh chị em tôi' } },
      {
        word: 'ご{兄|きょう}{弟|だい}',
        partOfSpeech: 'noun',
        meaning: { vi: 'anh chị em (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Chồng' },
    words: [
      { word: '{夫|おっと}', partOfSpeech: 'noun', meaning: { vi: 'chồng tôi' } },
      {
        word: 'ご{主|しゅ}{人|じん}',
        partOfSpeech: 'noun',
        meaning: { vi: 'chồng (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Vợ' },
    words: [
      { word: '{妻|つま}', partOfSpeech: 'noun', meaning: { vi: 'vợ tôi' } },
      { word: '{奥|おく}さん', partOfSpeech: 'noun', meaning: { vi: 'vợ (của người khác)' } }
    ]
  },
  {
    label: { vi: 'Vợ chồng' },
    words: [
      { word: '{夫|ふう}{婦|ふ}', partOfSpeech: 'noun', meaning: { vi: 'vợ chồng' } },
      {
        word: 'ご{夫|ふう}{婦|ふ}',
        partOfSpeech: 'noun',
        meaning: { vi: 'vợ chồng (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Con trai' },
    words: [
      { word: '{息|むす}{子|こ}', partOfSpeech: 'noun', meaning: { vi: 'con trai tôi' } },
      {
        word: '{息|むす}{子|こ}さん',
        partOfSpeech: 'noun',
        meaning: { vi: 'con trai (của người khác)' }
      }
    ]
  },
  {
    label: { vi: 'Con gái' },
    words: [
      { word: '{娘|むすめ}', partOfSpeech: 'noun', meaning: { vi: 'con gái tôi' } },
      { word: '{娘|むすめ}さん', partOfSpeech: 'noun', meaning: { vi: 'con gái (của người khác)' } }
    ]
  },
  {
    label: { vi: 'Con' },
    words: [
      { word: '{子|こ}ども', partOfSpeech: 'noun', meaning: { vi: 'con của tôi' } },
      { word: 'お{子|こ}さん', partOfSpeech: 'noun', meaning: { vi: 'con (của người khác)' } }
    ]
  }
];

/** Minna no Nihongo Shokyu I - Lesson 7 (tools with で, giving and receiving, もう). */
export const n5Lesson7: Lesson = {
  id: 'lesson-7',
  number: 7,
  title: { vi: 'Tôi được một người bạn tặng quà' },
  focus: {
    vi: 'Nói mình dùng gì để làm một việc, tặng ai hoặc được ai tặng, và việc nào đã xong.'
  },
  vocab: [
    {
      word: '{切|き}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'cắt' }
    },
    {
      word: '{送|おく}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'gửi (đồ, email, tiền cho ai)' }
    },
    {
      word: 'あげます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho, tặng (tôi cho người khác, hoặc người này cho người kia)' }
    },
    {
      word: 'もらいます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhận' }
    },
    {
      word: '{貸|か}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho mượn, cho vay' }
    },
    {
      word: '{借|か}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'mượn, vay, thuê (nhà, xe)' }
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dạy' }
    },
    {
      word: '{習|なら}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'học (có người dạy: học đàn, học tiếng Nhật với thầy)' }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'gọi (でんわを ～: gọi điện thoại)' }
    },
    {
      word: '{手|て}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tay' }
    },
    {
      word: 'はし',
      partOfSpeech: 'noun',
      meaning: { vi: 'đũa' }
    },
    {
      word: 'スプーン',
      partOfSpeech: 'noun',
      meaning: { vi: 'spoon - thìa' }
    },
    {
      word: 'ナイフ',
      partOfSpeech: 'noun',
      meaning: { vi: 'knife - dao' }
    },
    {
      word: 'フォーク',
      partOfSpeech: 'noun',
      meaning: { vi: 'fork - dĩa, nĩa' }
    },
    {
      word: 'はさみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái kéo, cây kéo' }
    },
    {
      word: 'パソコン',
      partOfSpeech: 'noun',
      meaning: { vi: 'personal computer - máy tính cá nhân' }
    },
    {
      word: 'ケータイ',
      partOfSpeech: 'noun',
      meaning: { vi: 'điện thoại di động' }
    },
    {
      word: 'メール',
      partOfSpeech: 'noun',
      meaning: { vi: 'mail - thư điện tử, email' }
    },
    {
      word: '{年|ねん}{賀|が}{状|じょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thiếp mừng năm mới' }
    },
    {
      word: 'パンチ',
      partOfSpeech: 'noun',
      meaning: { vi: 'punch - cái bấm lỗ giấy' }
    },
    {
      word: 'ホッチキス',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái dập ghim' }
    },
    {
      word: 'セロテープ',
      partOfSpeech: 'noun',
      meaning: { vi: 'cellophane tape - băng dính' }
    },
    {
      word: '{消|け}しゴム',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái tẩy, cục tẩy' }
    },
    {
      word: '{紙|かみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giấy' }
    },
    {
      word: '{花|はな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hoa' }
    },
    {
      word: 'シャツ',
      partOfSpeech: 'noun',
      meaning: { vi: 'shirt - áo sơ mi' }
    },
    {
      word: 'プレゼント',
      partOfSpeech: 'noun',
      meaning: { vi: 'present - quà tặng, tặng phẩm' }
    },
    {
      word: '{荷|に}{物|もつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hành lý, kiện hàng' }
    },
    {
      word: 'お{金|かね}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền' }
    },
    {
      word: '{切|きっ}{符|ぷ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vé tàu xe' }
    },
    {
      word: 'クリスマス',
      partOfSpeech: 'noun',
      meaning: { vi: 'Christmas - Giáng sinh' }
    },
    {
      word: '{父|ちち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bố (khi nói về bố mình)' }
    },
    {
      word: '{母|はは}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mẹ (khi nói về mẹ mình)' }
    },
    {
      word: 'お{父|とう}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bố (bố người khác, hoặc khi gọi bố mình)' }
    },
    {
      word: 'お{母|かあ}さん',
      partOfSpeech: 'noun',
      meaning: { vi: 'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)' }
    },
    {
      word: 'もう',
      partOfSpeech: 'adverb',
      meaning: { vi: 'đã, rồi' }
    },
    {
      word: 'まだ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'vẫn chưa' }
    },
    {
      word: 'これから',
      partOfSpeech: 'adverb',
      meaning: { vi: 'từ giờ, bây giờ (sắp làm gì)' }
    }
  ],
  phrases: [
    {
      word: 'すてきですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Đẹp quá nhỉ. (khen đồ vật, ảnh)' }
    },
    {
      word: 'いらっしゃい。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chào mừng anh/chị đến chơi.' }
    },
    {
      word: 'どうぞお{上|あ}がりください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Mời anh/chị vào.' }
    },
    {
      word: '{失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi xin phép vào ạ. (khi bước vào nhà người khác)' }
    },
    {
      word: 'いかがですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị dùng ~ nhé?' }
    },
    {
      word: 'いただきます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi xin phép dùng ạ. (nói trước khi ăn hoặc uống)' }
    },
    {
      word: 'ごちそうさまでした。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn xong)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson7-visiting-a-home',
      title: { vi: 'Đến thăm nhà' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'いらっしゃい。どうぞお{上|あ}がりください。',
          meaning: { vi: 'Chào mừng bạn đến chơi. Mời bạn vào.' }
        },
        {
          speakerId: 'tom',
          ja: '{失|しつ}{礼|れい}します。これ、{京|きょう}{都|と}のお{土|み}{産|やげ}です。どうぞ。',
          meaning: { vi: 'Tôi xin phép vào ạ. Đây là quà Kyoto, tặng bạn.' }
        },
        {
          speakerId: 'yuki',
          ja: 'ありがとうございます。お{茶|ちゃ}はいかがですか？',
          meaning: { vi: 'Cảm ơn bạn. Bạn dùng trà nhé?' }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、いただきます。',
          meaning: { vi: 'Vâng, cho tôi xin.' }
        },
        { speakerId: 'yuki', ja: 'どうぞ。', meaning: { vi: 'Mời bạn.' } },
        {
          speakerId: 'tom',
          ja: 'ごちそうさまでした。',
          meaning: { vi: 'Cảm ơn bạn, trà ngon lắm.' }
        }
      ]
    },
    {
      id: 'conv-lesson7-a-present',
      title: { vi: 'Món quà' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'そのシャツ、すてきですね。',
          meaning: { vi: 'Cái áo sơ mi đó đẹp nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: '{母|はは}にもらいました。',
          meaning: { vi: 'Mẹ tôi cho đấy.' }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。いいですね。',
          meaning: { vi: 'Vậy à. Thích nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: 'クリスマスのプレゼントです。',
          meaning: { vi: 'Đó là quà Giáng sinh.' }
        },
        {
          speakerId: 'mai',
          ja: 'アレックスさんはお{母|かあ}さんに{何|なに}をあげましたか？',
          meaning: { vi: 'Thế Alex tặng mẹ gì?' }
        },
        {
          speakerId: 'alex',
          ja: 'かばんをあげました。',
          meaning: { vi: 'Tôi tặng mẹ một cái túi xách.' }
        }
      ]
    },
    {
      id: 'conv-lesson7-new-year-card',
      title: { vi: 'Thiếp mừng năm mới' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'ユキさん、これは{日|に}{本|ほん}{語|ご}で{何|なん}ですか？',
          meaning: { vi: 'Yuki, cái này tiếng Nhật gọi là gì?' }
        },
        {
          speakerId: 'yuki',
          ja: '「{年|ねん}{賀|が}{状|じょう}」です。',
          meaning: { vi: 'Là "nengajo", thiếp mừng năm mới.' }
        },
        {
          speakerId: 'tom',
          ja: 'すてきですね。この{写|しゃ}{真|しん}は{何|なん}で{撮|と}りましたか？',
          meaning: { vi: 'Đẹp nhỉ. Ảnh này bạn chụp bằng gì?' }
        },
        {
          speakerId: 'yuki',
          ja: 'ケータイで{撮|と}りました。',
          meaning: { vi: 'Tôi chụp bằng điện thoại.' }
        },
        {
          speakerId: 'tom',
          ja: 'だれに{送|おく}りますか？',
          meaning: { vi: 'Bạn gửi cho ai?' }
        },
        {
          speakerId: 'yuki',
          ja: 'リンさんとケンさんに{送|おく}ります。',
          meaning: { vi: 'Tôi gửi cho Lin và Ken.' }
        }
      ]
    },
    {
      id: 'conv-lesson7-sending-a-package',
      title: { vi: 'Gửi kiện hàng' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'もう{荷|に}{物|もつ}を{送|おく}りましたか？',
          meaning: { vi: 'Bạn đã gửi kiện hàng chưa?' }
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、まだです。これから{郵|ゆう}{便|びん}{局|きょく}へ{行|い}きます。',
          meaning: { vi: 'Chưa. Bây giờ tôi đi bưu điện đây.' }
        },
        {
          speakerId: 'lin',
          ja: '{何|なん}で{行|い}きますか？',
          meaning: { vi: 'Bạn đi bằng gì?' }
        },
        {
          speakerId: 'ken',
          ja: '{自|じ}{転|てん}{車|しゃ}で{行|い}きます。',
          meaning: { vi: 'Tôi đi bằng xe đạp.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N で V',
      flashcardSentences: [
        { ja: 'ナイフでパンを{切|き}ります。', meaning: { vi: 'Tôi cắt bánh mì bằng dao.' } },
        {
          ja: 'スプーンで{食|た}べます。',
          meaning: { vi: 'Tôi ăn bằng thìa. (trả lời câu "Bạn ăn món này bằng gì?")' }
        },
        { ja: 'これは{何|なん}で{食|た}べますか？', meaning: { vi: 'Bạn ăn món này bằng gì?' } }
      ],
      clozes: [
        {
          before: 'はし',
          answer: 'で',
          after: '{食|た}べます。',
          distractors: ['を', 'に', 'と'],
          meaning: { vi: 'Tôi ăn bằng đũa.' }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}',
          answer: 'で',
          after: 'メールを{書|か}きます。',
          distractors: ['を', 'に', 'と'],
          meaning: { vi: 'Tôi viết email bằng tiếng Nhật.' }
        },
        {
          before: 'はさみ',
          answer: 'で',
          after: '{紙|かみ}を{切|き}ります。',
          distractors: ['を', 'に', 'と'],
          meaning: { vi: 'Tôi cắt giấy bằng kéo.' }
        }
      ],
      title: { vi: 'Công cụ hoặc cách thức (で)' },
      explanation: {
        vi: 'で sau công cụ, dụng cụ hoặc ngôn ngữ cho biết bạn dùng gì để thực hiện hành động. Bài 6 dùng で cho địa điểm, ở đây で chỉ phương tiện, cách thức.'
      },
      examples: [
        { ja: 'はしで{食|た}べます。', meaning: { vi: 'Tôi ăn bằng đũa.' } },
        {
          ja: '{日|に}{本|ほん}{語|ご}でメールを{書|か}きます。',
          meaning: { vi: 'Tôi viết email bằng tiếng Nhật.' }
        },
        { ja: 'はさみで{紙|かみ}を{切|き}ります。', meaning: { vi: 'Tôi cắt giấy bằng kéo.' } },
        {
          ja: 'ケータイで{写|しゃ}{真|しん}を{撮|と}ります。',
          meaning: { vi: 'Tôi chụp ảnh bằng điện thoại di động.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Dùng {何|なん}で để hỏi làm bằng công cụ hay cách gì. Trả lời bằng công cụ + で. なんで còn có nghĩa "tại sao", nên khi chỉ muốn hỏi "bằng gì" thì cũng nói なにで.'
        },

        examples: [
          {
            ja: '{何|なん}でごはんを{食|た}べますか？',
            meaning: { vi: 'Bạn ăn cơm bằng gì?' },
            dialogueGroup: 'with-what',
            speaker: { name: 'キム', gender: 'female' }
          },
          {
            ja: 'はしで{食|た}べます。',
            meaning: { vi: 'Tôi ăn bằng đũa.' },
            dialogueGroup: 'with-what',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N は 〜{語|ご} で {何|なん} ですか',
      flashcardSentences: [
        {
          ja: '「さようなら」は{英|えい}{語|ご}で{何|なん}ですか？',
          meaning: { vi: '"Sayounara" (tạm biệt) tiếng Anh nói thế nào?' }
        }
      ],

      clozes: [
        {
          before: '「ありがとう」は{英|えい}{語|ご}',
          answer: 'で',
          after: '{何|なん}ですか？',
          distractors: ['に', 'を', 'と'],
          meaning: { vi: '"Arigatou" tiếng Anh nói thế nào?' }
        },
        {
          before: '「{Thank you|サンキュー}」は{日|に}{本|ほん}{語|ご}で',
          answer: '{何|なん}',
          after: 'ですか？',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: { vi: '"Thank you" tiếng Nhật nói thế nào?' }
        },
        {
          before: '「すみません」',
          answer: 'は',
          after: '{英|えい}{語|ご}で{何|なん}ですか？',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: '"Sumimasen" tiếng Anh nói thế nào?' }
        }
      ],
      title: { vi: 'Hỏi cách nói bằng tiếng khác' },
      explanation: {
        vi: 'Dùng để hỏi một từ hay một câu nói thế nào trong ngôn ngữ khác. Tên ngôn ngữ kèm で cho biết bạn muốn nói bằng tiếng nào.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: '「ありがとう」は{英|えい}{語|ご}で{何|なん}ですか？',
            meaning: { vi: '"Arigatou" tiếng Anh nói thế nào?' },

            dialogueGroup: 'qa-7-2-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '「{Thank you|サンキュー}」です。',
            meaning: { vi: 'Là "thank you".' },
            dialogueGroup: 'qa-7-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '「{Thank you|サンキュー}」は{日|に}{本|ほん}{語|ご}で{何|なん}ですか？',
            meaning: { vi: '"Thank you" tiếng Nhật nói thế nào?' },

            dialogueGroup: 'qa-7-2-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '「ありがとう」です。',
            meaning: { vi: 'Là "arigatou".' },
            dialogueGroup: 'qa-7-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N1 に N2 を あげます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{母|はは}に{花|はな}をあげました。',
          meaning: { vi: 'Tôi đã tặng hoa cho mẹ.' }
        }
      ],
      clozes: [
        {
          before: '{山|やま}{田|だ}さんに{花|はな}を',
          answer: 'あげました',
          after: '。',
          distractors: ['もらいました', 'あげます', 'あげませんでした'],
          meaning: { vi: 'Tôi đã tặng hoa cho anh Yamada.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'に',
          after: 'プレゼントをあげました。',
          distractors: ['を', 'で', 'と'],
          meaning: { vi: 'Tôi đã tặng quà cho anh Yamada.' }
        },
        {
          before: 'リンさんに{本|ほん}を',
          answer: '{貸|か}しました',
          after: '。',
          distractors: ['{借|か}りました', '{貸|か}します', '{借|か}ります'],
          meaning: { vi: 'Tôi đã cho Lin mượn sách.' }
        }
      ],
      title: { vi: 'Cho ai đó (に)' },
      explanation: {
        vi: 'Các động từ như あげます, {貸|か}します, {教|おし}えます chuyển một thứ gì đó - đồ vật, thông tin, kỹ năng - tới người khác. Đánh dấu người nhận bằng に. {送|おく}ります, {書|か}きます, かけます cũng vậy: {母|はは}に {電|でん}{話|わ}を かけます (gọi điện cho mẹ). Khi người khác cho mình thì dùng もらいます (mục sau), không dùng あげます.'
      },

      examples: [
        {
          ja: '{山|やま}{田|だ}さんに{花|はな}をあげました。',
          meaning: { vi: 'Tôi đã tặng hoa cho anh Yamada.' }
        },
        {
          ja: 'リンさんに{本|ほん}を{貸|か}しました。',
          meaning: { vi: 'Tôi đã cho Lin mượn sách.' }
        },
        {
          ja: 'ケンさんに{英|えい}{語|ご}を{教|おし}えます。',
          meaning: { vi: 'Tôi dạy tiếng Anh cho Ken.' }
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{父|ちち}に{時|と}{計|けい}をもらいました。',
          meaning: { vi: 'Tôi được bố tặng đồng hồ.' }
        },
        {
          ja: '{学|がっ}{校|こう}から{辞|じ}{書|しょ}をもらいました。',
          meaning: { vi: 'Tôi được trường tặng một cuốn từ điển.' }
        }
      ],
      clozes: [
        {
          before: '{山|やま}{田|だ}さんに{花|はな}を',
          answer: 'もらいました',
          after: '。',
          distractors: ['あげました', 'もらいます', 'もらいませんでした'],
          meaning: { vi: 'Tôi đã được anh Yamada tặng hoa.' }
        },
        {
          before: '{銀|ぎん}{行|こう}',
          answer: 'から',
          after: 'お{金|かね}を{借|か}りました。',
          distractors: ['で', 'を', 'と'],
          meaning: { vi: 'Tôi đã vay tiền ngân hàng.' }
        },
        {
          before: '{先|せん}{生|せい}に{日|に}{本|ほん}{語|ご}を',
          answer: '{習|なら}います',
          after: '。',
          distractors: ['{教|おし}えます', '{借|か}ります', '{教|おし}えました'],
          meaning: { vi: 'Tôi học tiếng Nhật với thầy/cô.' }
        }
      ],
      title: { vi: 'Nhận từ ai đó (に / から)' },
      explanation: {
        vi: 'Các động từ như もらいます, {借|か}ります, {習|なら}います nhận một thứ gì đó từ người khác. Đánh dấu nguồn bằng に hoặc から. Khi nguồn là một tổ chức - công ty, trường học, ngân hàng - thì dùng から, không dùng に. Nguồn không thể là "tôi": khi mình cho người khác thì dùng あげます.'
      },

      examples: [
        {
          ja: '{山|やま}{田|だ}さんに{花|はな}をもらいました。',
          meaning: { vi: 'Tôi đã được anh Yamada tặng hoa.' }
        },
        {
          ja: 'リンさんに{本|ほん}を{借|か}りました。',
          meaning: { vi: 'Tôi đã mượn sách của Lin.' }
        },
        {
          ja: '{先|せん}{生|せい}に{日|に}{本|ほん}{語|ご}を{習|なら}います。',
          meaning: { vi: 'Tôi học tiếng Nhật với thầy/cô.' }
        },
        {
          ja: '{銀|ぎん}{行|こう}からお{金|かね}を{借|か}りました。',
          meaning: { vi: 'Tôi đã vay tiền ngân hàng.' }
        }
      ]
    },
    {
      pattern: 'もう V ました',
      flashcardSentences: [
        {
          ja: 'もう{宿|しゅく}{題|だい}をしました。',
          meaning: { vi: 'Tôi đã làm bài tập rồi.' }
        },
        {
          ja: 'もう{手|て}{紙|がみ}を{書|か}きましたか？',
          meaning: { vi: 'Bạn đã viết thư chưa?' }
        },
        {
          ja: 'はい、もう{書|か}きました。',
          meaning: { vi: 'Rồi, tôi viết rồi. (trả lời câu "Bạn đã viết thư chưa?")' }
        },
        { ja: 'いいえ、まだです。', meaning: { vi: 'Chưa. (trả lời câu "Bạn đã viết thư chưa?")' } }
      ],
      clozes: [
        {
          before: 'もう{荷|に}{物|もつ}を{送|おく}り',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: { vi: 'Tôi đã gửi kiện hàng rồi.' }
        },
        {
          before: '',
          answer: 'もう',
          after: '{昼|ひる}ごはんを{食|た}べました。',
          distractors: ['まだ', 'いつも', '{時|とき}{々|どき}'],
          meaning: { vi: 'Tôi đã ăn trưa rồi.' }
        },
        {
          before: '「もう{切|きっ}{符|ぷ}を{買|か}いましたか？」「いいえ、',
          answer: 'まだ',
          after: 'です。」',
          distractors: ['もう', 'いつも', '{時|とき}{々|どき}'],
          meaning: { vi: 'Bạn đã mua vé chưa? - Chưa, tôi vẫn chưa mua.' }
        }
      ],
      title: { vi: 'Đã làm rồi (もう)' },
      explanation: {
        vi: 'もう nghĩa là "đã, rồi", đi với dạng quá khứ ました để nói một hành động đã xong ở thời điểm hiện tại. Riêng もう đứng trước số lượng thì nghĩa là "thêm": もう {一|いっ}{杯|ぱい} (thêm một ly, {一|いっ}{杯|ぱい} là "một ly").'
      },
      examples: [
        {
          ja: 'もう{荷|に}{物|もつ}を{送|おく}りました。',
          meaning: { vi: 'Tôi đã gửi kiện hàng rồi.' }
        },
        {
          ja: 'もう{昼|ひる}ごはんを{食|た}べました。',
          meaning: { vi: 'Tôi đã ăn trưa rồi.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời câu hỏi もう〜ましたか bằng はい、もう〜ました, hoặc いいえ、まだです khi chưa xong. Không trả lời bằng ませんでした - câu đó nghĩa là đã không làm, chứ không phải là chưa làm. Ở bài này まだ chỉ dùng trong まだです.'
        },
        examples: [
          {
            ja: 'もう{切|きっ}{符|ぷ}を{買|か}いましたか？',
            meaning: { vi: 'Anh đã mua vé chưa?' },

            dialogueGroup: 'qa-7-5-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、もう{買|か}いました。',
            meaning: { vi: 'Rồi, tôi mua rồi.' },

            dialogueGroup: 'qa-7-5-1',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: 'もうメールを{送|おく}りましたか？',
            meaning: { vi: 'Bạn đã gửi email chưa?' },
            dialogueGroup: 'qa-7-5-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'いいえ、まだです。これから{送|おく}ります。',
            meaning: { vi: 'Chưa. Bây giờ tôi gửi đây.' },
            dialogueGroup: 'qa-7-5-2',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N [は] / N [を]',
      flashcardSentences: [
        {
          ja: 'この{時|と}{計|けい}、すてきですね。',
          meaning: { vi: 'Cái đồng hồ này đẹp nhỉ. (lời khen khi trò chuyện)' }
        }
      ],
      clozes: [
        {
          before: 'このスプーン',
          answer: 'は',
          after: 'すてきですね。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Cái thìa này đẹp nhỉ. (câu đầy đủ, không lược trợ từ)' }
        },
        {
          before: 'お{茶|ちゃ}',
          answer: 'は',
          after: 'いかがですか？',
          distractors: ['と', 'に', 'で'],
          meaning: { vi: 'Bạn dùng trà nhé? (câu đầy đủ, không lược trợ từ)' }
        },
        {
          before: '{年|ねん}{賀|が}{状|じょう}',
          answer: 'を',
          after: '{書|か}きますか？',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Bạn có viết thiếp mừng năm mới không? (câu đầy đủ, không lược trợ từ)' }
        }
      ],
      title: { vi: 'Lược trợ từ khi nói' },
      explanation: { vi: 'Khi nói chuyện, は và を thường được lược nếu nghĩa vẫn rõ.' },
      examples: [
        {
          ja: 'このスプーンはすてきですね。',
          display: 'このスプーン〔は〕すてきですね。',
          meaning: { vi: 'Cái thìa này đẹp nhỉ.' }
        },
        {
          ja: 'お{茶|ちゃ}はいかがですか？',
          display: 'お{茶|ちゃ}〔は〕いかがですか？',
          meaning: { vi: 'Bạn dùng trà nhé?' }
        },
        {
          ja: '{年|ねん}{賀|が}{状|じょう}を{書|か}きますか？',
          display: '{年|ねん}{賀|が}{状|じょう}〔を〕{書|か}きますか？',
          meaning: { vi: 'Bạn có viết thiếp mừng năm mới không?' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Gia đình' },
      intro: {
        vi: 'Khi nói với người khác về người nhà mình, bạn dùng cột "Nhà mình". Khi nói về người nhà của người khác, bạn dùng cột "Nhà người khác". Cột này phần lớn thêm さん ở cuối, một số thêm お hoặc ご ở đầu để thể hiện sự tôn trọng. Từ nào đi với お, từ nào đi với ご thì nhớ theo từng từ.'
      },
      items: [...GRANDPARENT_ROWS, ...FAMILY_ROWS].flatMap((row) => row.words),
      compare: {
        columns: [{ vi: 'Quan hệ' }, { vi: 'Nhà mình' }, { vi: 'Nhà người khác' }],
        rows: [...GRANDPARENT_ROWS, ...PARENT_ROWS, ...FAMILY_ROWS]
      },
      notes: [{ vi: 'おじいさん, おばあさん còn dùng để gọi các ông cụ, bà cụ nói chung.' }]
    }
  ]
};
