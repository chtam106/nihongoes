import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 8 (i-adjectives, na-adjectives, どう / どんな). */
export const n5Lesson8: Lesson<Bilingual> = {
  id: 'lesson-8',
  number: 8,
  title: {
    vi: 'Kyoto yên tĩnh và đẹp',
    en: 'Kyoto is quiet and beautiful'
  },
  focus: {
    vi: 'Miêu tả người và vật bằng tính từ い và な, hỏi cảm nhận với どう và どんな.',
    en: 'Describe people and things with い-adjectives and な-adjectives, and ask for impressions with どう and どんな.'
  },
  vocab: [
    {
      word: 'ハンサム [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đẹp trai',
        en: 'handsome'
      }
    },
    {
      word: 'きれい [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đẹp (hoa, phong cảnh, người, ...); sạch sẽ',
        en: 'beautiful (flowers, scenery, people, ...); clean'
      }
    },
    {
      word: '{静|しず}か [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'yên tĩnh',
        en: 'quiet'
      }
    },
    {
      word: 'にぎやか [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'náo nhiệt',
        en: 'lively, bustling'
      }
    },
    {
      word: '{有|ゆう}{名|めい} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nổi tiếng',
        en: 'famous'
      }
    },
    {
      word: '{親|しん}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tốt bụng, chu đáo (không dùng cho người trong gia đình mình)',
        en: 'kind, considerate (not used for your own family)'
      }
    },
    {
      word: '{元|げん}{気|き} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'khỏe, khỏe mạnh',
        en: 'healthy, well'
      }
    },
    {
      word: '{暇|ひま} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'rảnh rỗi',
        en: 'free, not busy'
      }
    },
    {
      word: '{便|べん}{利|り} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tiện lợi',
        en: 'convenient'
      }
    },
    {
      word: 'すてき [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đẹp, tuyệt (lời khen: quần áo, đồ vật, căn phòng, ...)',
        en: 'lovely, wonderful (a compliment: clothes, things, a room, ...)'
      }
    },
    {
      word: '{大|おお}きい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'to, lớn',
        en: 'big, large'
      }
    },
    {
      word: '{小|ちい}さい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nhỏ, bé',
        en: 'small, little'
      }
    },
    {
      word: '{新|あたら}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mới; tươi (thức ăn)',
        en: 'new; fresh (food)'
      }
    },
    {
      word: '{古|ふる}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cũ (đồ vật, nhà cửa, ...); cổ (thành phố, chùa, ...) (không dùng cho tuổi người)',
        en: "old (things, houses, cities, temples, ...; not used for a person's age)"
      }
    },
    {
      word: 'いい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tốt (cũng nói よい)',
        en: 'good (also よい)'
      }
    },
    {
      word: '{悪|わる}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'xấu, tệ (không tốt)',
        en: 'bad'
      }
    },
    {
      word: '{暑|あつ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nóng (thời tiết)',
        en: 'hot (weather)'
      }
    },
    {
      word: '{熱|あつ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nóng (đồ vật, đồ ăn uống)',
        en: 'hot (things, food and drinks)'
      }
    },
    {
      word: '{寒|さむ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'lạnh, rét (thời tiết)',
        en: 'cold (weather)'
      }
    },
    {
      word: '{冷|つめ}たい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'lạnh (khi chạm vào hoặc ăn uống)',
        en: 'cold (to the touch, or food and drinks)'
      }
    },
    {
      word: '{難|むずか}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'khó',
        en: 'difficult'
      }
    },
    {
      word: '{易|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dễ',
        en: 'easy'
      }
    },
    {
      word: '{高|たか}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cao (núi, tòa nhà, ...); đắt',
        en: 'high, tall (mountains, buildings, ...); expensive'
      }
    },
    {
      word: '{安|やす}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'rẻ',
        en: 'cheap, inexpensive'
      }
    },
    {
      word: '{低|ひく}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'thấp',
        en: 'low'
      }
    },
    {
      word: 'おもしろい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'thú vị, hay',
        en: 'interesting'
      }
    },
    {
      word: 'おいしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ngon',
        en: 'delicious'
      }
    },
    {
      word: '{忙|いそが}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'bận rộn, có nhiều việc phải làm',
        en: 'busy, with a lot to do'
      }
    },
    {
      word: '{楽|たの}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vui',
        en: 'fun, enjoyable'
      }
    },
    {
      word: '{白|しろ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'trắng',
        en: 'white'
      }
    },
    {
      word: '{黒|くろ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đen',
        en: 'black'
      }
    },
    {
      word: '{赤|あか}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đỏ',
        en: 'red'
      }
    },
    {
      word: '{青|あお}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'xanh da trời',
        en: 'blue'
      }
    },
    {
      word: '{桜|さくら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'anh đào (hoa, cây)',
        en: 'cherry blossom, cherry tree'
      }
    },
    {
      word: '{山|やま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'núi',
        en: 'mountain'
      }
    },
    {
      word: '{町|まち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thị trấn, thị xã, thành phố',
        en: 'town, city'
      }
    },
    {
      word: '{食|た}べ{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ ăn',
        en: 'food'
      }
    },
    {
      word: '{所|ところ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nơi, chỗ',
        en: 'place'
      }
    },
    {
      word: '{寮|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ký túc xá',
        en: 'dormitory'
      }
    },
    {
      word: 'レストラン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'restaurant - nhà hàng',
        en: 'restaurant'
      }
    },
    {
      word: '{生|せい}{活|かつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cuộc sống, sinh hoạt',
        en: 'life, daily living'
      }
    },
    {
      word: 'お{仕|し}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'công việc (của người khác; của mình thì nói しごと; しごとをします: làm việc)',
        en: "work, job (someone else's; for your own, say しごと; しごとをします: to work)"
      }
    },
    {
      word: 'どう',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thế nào',
        en: 'how'
      }
    },
    {
      word: 'どんな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: '~ như thế nào (+ danh từ)',
        en: 'what kind of ~ (+ noun)'
      }
    },
    {
      word: 'とても',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'rất, lắm',
        en: 'very'
      }
    },
    {
      word: 'あまり',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'không ~ lắm (dùng với thể phủ định)',
        en: 'not very ~ (used with a negative)'
      }
    },
    {
      word: 'そして',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'và (nối hai câu)',
        en: 'and (connects two sentences)'
      }
    },
    {
      word: '〜が、〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: '~, nhưng ~ (nối hai câu)',
        en: '~, but ~ (connects two sentences)'
      }
    }
  ],
  phrases: [
    {
      word: 'お{元|げん}{気|き}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị có khỏe không?',
        en: 'How are you?'
      }
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ừm... / Để tôi xem nào... (được hỏi, đang nghĩ câu trả lời)',
        en: 'Well... / Let me see... (you were asked something and are thinking of an answer)'
      }
    },
    {
      word: 'もう{一|いっ}{杯|ぱい}いかがですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?',
        en: 'Would you like another cup/glass?'
      }
    },
    {
      word: 'けっこうです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi đủ rồi ạ. (từ chối khi được mời ăn, uống)',
        en: "I'm fine, thank you. (declining food or drink)"
      }
    },
    {
      word: 'もう〜ですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đã ~ rồi nhỉ. / Đã ~ rồi, đúng không?',
        en: "It's already ~, isn't it?"
      }
    },
    {
      word: 'そろそろ{失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cũng đến lúc tôi phải xin phép về rồi ạ.',
        en: 'I should be going now.'
      }
    },
    {
      word: 'いいえ。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Không có gì. / Không sao cả. (lời đáp ngắn khi được cảm ơn hoặc xin lỗi)',
        en: "You're welcome. / Not at all. (a short reply to thanks or an apology)"
      }
    },
    {
      word: 'またいらっしゃってください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Lần sau anh/chị lại đến chơi nhé.',
        en: 'Please come again.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson8-life-in-osaka',
      title: {
        vi: 'Cuộc sống ở Osaka',
        en: 'Life in Osaka'
      },
      summary: {
        vi: 'Yuki hỏi thăm Ken về cuộc sống, thành phố và đồ ăn ở Osaka.',
        en: 'Yuki asks Ken about his life, the city, and the food in Osaka.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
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
          speakerId: 'yuki',
          ja: 'ケンさん、お{元|げん}{気|き}ですか？',
          meaning: {
            vi: 'Ken, bạn có khỏe không?',
            en: 'Ken, how are you?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'はい、{元|げん}{気|き}です。',
          meaning: {
            vi: 'Có, tôi khỏe.',
            en: "I'm doing well."
          }
        },
        {
          speakerId: 'yuki',
          ja: '{大|おお}{阪|さか}の{生|せい}{活|かつ}はどうですか？',
          meaning: {
            vi: 'Cuộc sống ở Osaka thế nào?',
            en: 'How is life in Osaka?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{仕|し}{事|ごと}は{難|むずか}しいですが、{毎|まい}{日|にち}{楽|たの}しいです。',
          meaning: {
            vi: 'Ừm... Công việc khó nhưng ngày nào cũng vui.',
            en: 'Well... My work is difficult, but every day is fun.'
          }
        },
        {
          speakerId: 'yuki',
          ja: '{大|おお}{阪|さか}はどんな{町|まち}ですか？',
          meaning: {
            vi: 'Osaka là thành phố như thế nào?',
            en: 'What kind of city is Osaka?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'とてもにぎやかな{町|まち}です。そして、{食|た}べ{物|もの}もおいしいです。',
          meaning: {
            vi: 'Là thành phố rất náo nhiệt. Đồ ăn cũng ngon nữa.',
            en: "It's a very lively city. And the food is good too."
          }
        },
        {
          speakerId: 'yuki',
          ja: '{食|た}べ{物|もの}は{高|たか}いですか？',
          meaning: {
            vi: 'Đồ ăn có đắt không?',
            en: 'Is the food expensive?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、あまり{高|たか}くないです。',
          meaning: {
            vi: 'Không, không đắt lắm.',
            en: "No, it's not very expensive."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いい{所|ところ}ですね。',
          meaning: {
            vi: 'Ở đó thích nhỉ.',
            en: 'It sounds like a nice place.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson8-tea',
      title: {
        vi: 'Mời trà',
        en: 'Offering tea'
      },
      summary: {
        vi: 'Mai mời anh Alex dùng thêm trà và bánh mì.',
        en: 'Mai offers Alex more tea and some bread.'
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
          ja: 'お{茶|ちゃ}、もう{一|いっ}{杯|ぱい}いかがですか？',
          meaning: {
            vi: 'Anh dùng thêm một chén trà nữa nhé?',
            en: 'Would you like another cup of tea?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'ありがとうございます。いただきます。',
          meaning: {
            vi: 'Cảm ơn chị. Cho tôi xin.',
            en: 'Thank you. Yes, please.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'パンはいかがですか？',
          meaning: {
            vi: 'Anh dùng bánh mì nhé?',
            en: 'Would you like some bread?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、けっこうです。',
          meaning: {
            vi: 'Không, tôi đủ rồi.',
            en: "No, I'm fine, thank you."
          }
        }
      ]
    },
    {
      id: 'conv-lesson8-leaving',
      title: {
        vi: 'Đã đến lúc về',
        en: 'Time to leave'
      },
      summary: {
        vi: 'Lin và Ken cảm ơn Yuki và xin phép ra về sau bữa ăn.',
        en: 'Lin and Ken thank Yuki and say goodbye after a meal.'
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
        },
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'あ、もう{９時|くじ}ですね。',
          meaning: {
            vi: 'Ồ, đã 9 giờ rồi nhỉ.',
            en: "Oh, it's already 9 o'clock."
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。そろそろ{失|しつ}{礼|れい}します。',
          meaning: {
            vi: 'Ừ nhỉ. Cũng đến lúc tôi phải xin phép về rồi.',
            en: 'So it is. I should be going now.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ごちそうさまでした。ありがとうございました。',
          meaning: {
            vi: 'Bữa ăn ngon lắm. Cảm ơn bạn nhiều nhé.',
            en: 'The meal was delicious. Thank you very much.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいえ。またいらっしゃってください。',
          meaning: {
            vi: 'Không có gì. Lần sau lại đến chơi nhé.',
            en: "You're welcome. Please come again."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      flashcardSentences: [
        {
          ja: 'この{町|まち}は{静|しず}かです。',
          meaning: {
            vi: 'Thị trấn này yên tĩnh.',
            en: 'This town is quiet.'
          }
        },
        {
          ja: 'このかばんは{高|たか}いです。',
          meaning: {
            vi: 'Cái túi này đắt.',
            en: 'This bag is expensive.'
          }
        },
        {
          ja: '{今日|きょう}は{寒|さむ}くないです。',
          meaning: {
            vi: 'Hôm nay trời không lạnh.',
            en: 'It is not cold today.'
          }
        },
        {
          ja: 'あの{店|みせ}は{有|ゆう}{名|めい}じゃありません。',
          meaning: {
            vi: 'Cửa hàng kia không nổi tiếng.',
            en: 'That shop over there is not famous.'
          }
        },
        {
          ja: 'その{映|えい}{画|が}はおもしろいですか？',
          meaning: {
            vi: 'Bộ phim đó có hay không?',
            en: 'Is that movie interesting?'
          }
        },
        {
          ja: 'いいえ、あまりおもしろくないです。',
          meaning: {
            vi: 'Không, không hay lắm. (trả lời câu "Bộ phim đó có hay không?")',
            en: 'No, it is not very interesting. (answer to "Is that movie interesting?")'
          }
        }
      ],
      clozes: [
        {
          before: 'この{本|ほん}は',
          answer: 'おもしろくないです',
          after: '。',
          distractors: ['おもしろいです', 'おもしろじゃありません', 'おもしろいじゃありません'],
          meaning: {
            vi: 'Quyển sách này không hay.',
            en: 'This book is not interesting.'
          }
        },
        {
          before: 'あそこは',
          answer: '{静|しず}かじゃありません',
          after: '。',
          distractors: ['{静|しず}かです', '{静|しず}かくないです', '{静|しず}かなじゃありません'],
          meaning: {
            vi: 'Chỗ kia không yên tĩnh.',
            en: 'That place over there is not quiet.'
          }
        },
        {
          before: '「{大|おお}{阪|さか}はにぎやかですか？」「はい、',
          answer: 'にぎやかです',
          after: '。」',
          distractors: ['にぎやかいです', 'にぎやかなです', 'にぎやかじゃありません'],
          meaning: {
            vi: 'Osaka có náo nhiệt không? - Có, náo nhiệt.',
            en: 'Is Osaka lively? - Yes, it is.'
          }
        }
      ],
      title: {
        vi: 'Tính từ làm vị ngữ',
        en: 'Adjectives at the end of a sentence'
      },
      explanation: {
        vi: 'Dùng để nói một người, một vật hay một nơi thế nào: cao, tốt bụng, yên tĩnh, ... Thứ được tả đứng trước は, tính từ đứng trước です. Câu tiếng Việt tương ứng không có chữ "là".\nTiếng Nhật có hai loại tính từ. Tính từ い kết thúc bằng い, như {高|たか}い. Tính từ な có thêm な khi đứng trước danh từ, phần từ vựng ghi kèm [な], như {親|しん}{切|せつ} [な].\n- Tính từ い: giữ い trước です. Phủ định thì bỏ い cuối rồi thêm くないです: おもしろくないです. Riêng いいです → よくないです.\n- Tính từ な: bỏ な trước です. Phủ định thì thêm じゃ ありません: {静|しず}かじゃ ありません. Văn viết, trang trọng thì dùng では ありません.\nLưu ý: きれい (đẹp) và {有|ゆう}{名|めい} (nổi tiếng) có âm い ở cuối nhưng là tính từ な: きれいじゃ ありません, きれいな {花|はな}.',
        en: 'Use this to say what a person, a thing or a place is like: tall, kind, quiet, ... The thing described comes before は, and the adjective comes before です.\nJapanese has two kinds of adjectives. い-adjectives end in い, like {高|たか}い. な-adjectives take な before a noun, and the vocabulary list marks them with [な], like {親|しん}{切|せつ} [な].\n- い-adjectives: keep い before です. For the negative, drop the final い and add くないです: おもしろくないです. The one exception: いいです → よくないです.\n- な-adjectives: drop な before です. For the negative, add じゃ ありません: {静|しず}かじゃ ありません. In writing or formal speech, use では ありません.\nNote: きれい (pretty) and {有|ゆう}{名|めい} (famous) end in an い sound but are な-adjectives: きれいじゃ ありません, きれいな {花|はな}.'
      },
      examples: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}は{高|たか}いです。',
          meaning: {
            vi: 'Núi Phú Sĩ cao.',
            en: 'Mt. Fuji is high.'
          }
        },
        {
          ja: 'ワット{先|せん}{生|せい}は{親|しん}{切|せつ}です。',
          meaning: {
            vi: 'Thầy Watt tốt bụng.',
            en: 'Mr. Watt is kind.'
          }
        },
        {
          ja: 'あそこは{静|しず}かじゃありません。',
          meaning: {
            vi: 'Chỗ kia không yên tĩnh.',
            en: 'That place over there is not quiet.'
          }
        },
        {
          ja: 'この{本|ほん}はおもしろくないです。',
          meaning: {
            vi: 'Quyển sách này không hay.',
            en: 'This book is not interesting.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Thêm か để hỏi. Trả lời bằng chính tính từ: はい、〜です hoặc いいえ、〜じゃ ありません / 〜くないです, không dùng そうです hay ちがいます.',
          en: 'Add か to ask a question. Answer with the adjective itself: はい、〜です or いいえ、〜じゃ ありません / 〜くないです. Do not use そうです or ちがいます.'
        },
        examples: [
          {
            ja: '{大|おお}{阪|さか}はにぎやかですか？',
            meaning: {
              vi: 'Osaka có náo nhiệt không?',
              en: 'Is Osaka lively?'
            },

            dialogueGroup: 'qa-8-1-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'はい、にぎやかです。',
            meaning: {
              vi: 'Có, náo nhiệt.',
              en: 'Yes, it is lively.'
            },
            dialogueGroup: 'qa-8-1-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: '{東|とう}{京|きょう}は{静|しず}かですか？',
            meaning: {
              vi: 'Tokyo có yên tĩnh không?',
              en: 'Is Tokyo quiet?'
            },

            dialogueGroup: 'qa-8-1-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{静|しず}かじゃありません。',
            meaning: {
              vi: 'Không, không yên tĩnh.',
              en: 'No, it is not quiet.'
            },

            dialogueGroup: 'qa-8-1-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      flashcardSentences: [
        {
          ja: '{京|きょう}{都|と}は{古|ふる}い{町|まち}です。',
          meaning: {
            vi: 'Kyoto là một thành phố cổ.',
            en: 'Kyoto is an old city.'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は{有|ゆう}{名|めい}な{山|やま}です。',
          meaning: {
            vi: 'Núi Phú Sĩ là ngọn núi nổi tiếng.',
            en: 'Mt. Fuji is a famous mountain.'
          }
        }
      ],
      clozes: [
        {
          before: '{桜|さくら}はきれい',
          answer: 'な',
          after: '{花|はな}です。',
          distractors: ['の', 'い', 'で'],
          meaning: {
            vi: 'Hoa anh đào là loài hoa đẹp.',
            en: 'Cherry blossoms are beautiful flowers.'
          }
        },
        {
          before: '{富|ふ}{士|じ}{山|さん}は',
          answer: '{高|たか}い',
          after: '{山|やま}です。',
          distractors: ['{高|たか}いな', '{高|たか}な', '{高|たか}くない'],
          meaning: {
            vi: 'Núi Phú Sĩ là ngọn núi cao.',
            en: 'Mt. Fuji is a high mountain.'
          }
        },
        {
          before: 'ワット{先|せん}{生|せい}は',
          answer: '{親|しん}{切|せつ}な',
          after: '{先|せん}{生|せい}です。',
          distractors: ['{親|しん}{切|せつ}', '{親|しん}{切|せつ}の', '{親|しん}{切|せつ}い'],
          meaning: {
            vi: 'Thầy Watt là thầy giáo tốt bụng.',
            en: 'Mr. Watt is a kind teacher.'
          }
        }
      ],
      explanation: {
        vi: 'Dùng khi tính từ tả cho danh từ. Tính từ đứng ngay trước danh từ, ngược với tiếng Việt.\nCách ghép: không thêm từ nào khác (như の) vào giữa tính từ và danh từ.\n- Tính từ い: giữ い ({高|たか}い {山|やま}).\n- Tính từ な: giữ な (きれいな {花|はな}).',
        en: 'Use this when an adjective describes a noun. The adjective comes right before the noun.\nPattern: put nothing else (such as の) between the adjective and the noun.\n- い-adjectives: keep い ({高|たか}い {山|やま}).\n- な-adjectives: keep な (きれいな {花|はな}).'
      },
      examples: [
        {
          ja: '{桜|さくら}はきれいな{花|はな}です。',
          meaning: {
            vi: 'Hoa anh đào là loài hoa đẹp.',
            en: 'Cherry blossoms are beautiful flowers.'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は{高|たか}い{山|やま}です。',
          meaning: {
            vi: 'Núi Phú Sĩ là ngọn núi cao.',
            en: 'Mt. Fuji is a high mountain.'
          }
        },
        {
          ja: 'きのう、おもしろい{映|えい}{画|が}を{見|み}ました。',
          meaning: {
            vi: 'Hôm qua tôi xem một bộ phim hay.',
            en: 'I watched an interesting movie yesterday.'
          }
        },
        {
          ja: 'ワット{先|せん}{生|せい}は{親|しん}{切|せつ}な{先|せん}{生|せい}です。',
          meaning: {
            vi: 'Thầy Watt là thầy giáo tốt bụng.',
            en: 'Mr. Watt is a kind teacher.'
          }
        }
      ]
    },
    {
      pattern: 'A が、 B',
      flashcardSentences: [
        {
          ja: 'この{部屋|へや}は{小|ちい}さいですが、きれいです。',
          meaning: {
            vi: 'Phòng này nhỏ nhưng sạch.',
            en: 'This room is small, but clean.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}の{食|た}べ{物|もの}はおいしいです',
          answer: 'が',
          after: '、{高|たか}いです。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            vi: 'Đồ ăn Nhật ngon nhưng đắt.',
            en: 'Japanese food is delicious, but expensive.'
          }
        },
        {
          before: '{寮|りょう}は{古|ふる}いです',
          answer: 'が',
          after: '、{便|べん}{利|り}です。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            vi: 'Ký túc xá cũ nhưng tiện lợi.',
            en: 'The dormitory is old, but convenient.'
          }
        },
        {
          before: '{仕|し}{事|ごと}は{忙|いそが}しいです',
          answer: 'が',
          after: '、おもしろいです。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            vi: 'Công việc bận rộn nhưng thú vị.',
            en: 'Work is busy, but interesting.'
          }
        }
      ],
      title: {
        vi: 'Hai ý trái nhau (が)',
        en: 'Two contrasting ideas (が)'
      },
      explanation: {
        vi: 'が nối hai câu có ý trái nhau, nghĩa là "nhưng". Khi dùng tính từ để nhận xét cùng một thứ thì thường một vế nêu điểm tốt, vế kia nêu điểm không tốt. が này đứng sau cả một câu (sau です, ます). Còn [が](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) đứng ngay sau danh từ là một trợ từ khác.',
        en: 'が joins two sentences with contrasting ideas and means "but". When you use adjectives to comment on one thing, one side usually gives a good point and the other a bad point. This が comes after a whole sentence (after です or ます). The [が](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) that comes right after a noun is a different particle.'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の{食|た}べ{物|もの}はおいしいですが、{高|たか}いです。',
          meaning: {
            vi: 'Đồ ăn Nhật ngon nhưng đắt.',
            en: 'Japanese food is delicious, but expensive.'
          }
        },
        {
          ja: '{寮|りょう}は{古|ふる}いですが、{便|べん}{利|り}です。',
          meaning: {
            vi: 'Ký túc xá cũ nhưng tiện lợi.',
            en: 'The dormitory is old, but convenient.'
          }
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      flashcardSentences: [
        {
          ja: 'この{本|ほん}はあまりおもしろくないです。',
          meaning: {
            vi: 'Quyển sách này không hay lắm.',
            en: 'This book is not very interesting.'
          }
        },
        {
          ja: 'この{本|ほん}はとてもおもしろいです。',
          meaning: {
            vi: 'Quyển sách này rất hay.',
            en: 'This book is very interesting.'
          }
        }
      ],
      clozes: [
        {
          before: '{北|ペ}{京|キン}は',
          answer: 'とても',
          after: '{寒|さむ}いです。',
          distractors: ['あまり', 'ちょっと', 'いつも'],
          meaning: {
            vi: 'Bắc Kinh rất lạnh.',
            en: 'Beijing is very cold.'
          }
        },
        {
          before: '{上|シャン}{海|ハイ}は',
          answer: 'あまり',
          after: '{寒|さむ}くないです。',
          distractors: ['とても', 'ちょっと', 'いつも'],
          meaning: {
            vi: 'Thượng Hải không lạnh lắm.',
            en: 'Shanghai is not very cold.'
          }
        },
        {
          before: 'この{町|まち}はあまり',
          answer: 'にぎやかじゃありません',
          after: '。',
          distractors: ['にぎやかです', 'にぎやかくないです', 'にぎやかなじゃありません'],
          meaning: {
            vi: 'Thị trấn này không náo nhiệt lắm.',
            en: 'This town is not very lively.'
          }
        }
      ],
      title: {
        vi: 'Rất / không ~ lắm',
        en: 'Very / not very'
      },
      explanation: {
        vi: 'Cả hai đứng trước tính từ. とても nghĩa "rất" trong câu khẳng định. あまり nghĩa "không ~ lắm" và phải đi với vị ngữ phủ định.',
        en: 'Both come before an adjective. とても means "very" in affirmative sentences. あまり means "not very" and must go with a negative ending.'
      },
      examples: [
        {
          ja: '{北|ペ}{京|キン}はとても{寒|さむ}いです。',
          meaning: {
            vi: 'Bắc Kinh rất lạnh.',
            en: 'Beijing is very cold.'
          }
        },
        {
          ja: 'これはとても{有|ゆう}{名|めい}な{映|えい}{画|が}です。',
          meaning: {
            vi: 'Đây là bộ phim rất nổi tiếng.',
            en: 'This is a very famous movie.'
          }
        },
        {
          ja: '{上|シャン}{海|ハイ}はあまり{寒|さむ}くないです。',
          meaning: {
            vi: 'Thượng Hải không lạnh lắm.',
            en: 'Shanghai is not very cold.'
          }
        },
        {
          ja: 'さくら{大|だい}{学|がく}はあまり{有|ゆう}{名|めい}な{大|だい}{学|がく}じゃありません。',
          meaning: {
            vi: 'Trường Đại học Sakura không phải trường nổi tiếng lắm.',
            en: 'Sakura University is not a very famous university.'
          }
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      flashcardSentences: [
        {
          ja: '{新|あたら}しいかばんはどうですか？',
          meaning: {
            vi: 'Cái túi mới thế nào? (cách hỏi thông thường)',
            en: 'How is your new bag? (the ordinary way to ask)'
          }
        },
        {
          ja: 'とても{便|べん}{利|り}です。',
          meaning: {
            vi: 'Rất tiện lợi. (trả lời câu "Cái túi mới thế nào?")',
            en: 'It\'s very convenient. (answer to "How is your new bag?")'
          }
        }
      ],
      clozes: [
        {
          before: 'お{仕|し}{事|ごと}は',
          answer: 'どう',
          after: 'ですか？',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: {
            vi: 'Công việc thế nào?',
            en: 'How is your work?'
          }
        },
        {
          before: '{日|に}{本|ほん}の{生|せい}{活|かつ}は',
          answer: 'どう',
          after: 'ですか？',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: {
            vi: 'Cuộc sống ở Nhật thế nào?',
            en: 'How is life in Japan?'
          }
        },
        {
          before: 'お{茶|ちゃ}、もう{一|いっ}{杯|ぱい}',
          answer: 'いかが',
          after: 'ですか？',
          distractors: ['どんな', 'いくら', 'どれ'],
          meaning: {
            vi: 'Anh/Chị dùng thêm một chén trà nữa nhé? (mời lịch sự)',
            en: 'Would you like another cup of tea? (a polite offer)'
          }
        }
      ],
      title: {
        vi: 'Hỏi thế nào (どう)',
        en: 'Asking how something is (どう)'
      },
      explanation: {
        vi: 'Dùng どうですか để hỏi cảm nhận, ý kiến của người nghe về điều họ đã trải nghiệm, nơi đã đến, người đã gặp, giống "... thế nào?". いかがですか cùng nghĩa nhưng lịch sự hơn.\nいかがですか còn dùng để mời ai ăn uống hoặc rủ ai làm gì. Lúc đó nó là lời mời, không hỏi cảm nhận: もう {一|いっ}{杯|ぱい} いかがですか (anh/chị dùng thêm một ly nữa nhé?).\nLưu ý: được mời đồ ăn thức uống mà muốn từ chối thì đáp いいえ、けっこうです (không, tôi đủ rồi). Được rủ làm gì thì nói ちょっと…….',
        en: 'Use どうですか to ask for the listener\'s impression or opinion of something they have experienced, a place they have been to or a person they have met, like "How is ...?". いかがですか means the same but is more polite.\nいかがですか is also used to offer food or drink, or to invite someone to do something. Then it is an offer, not a question about impressions: もう {一|いっ}{杯|ぱい} いかがですか (would you like another glass?).\nNote: to turn down food or drink you are offered, say いいえ、けっこうです (no, thank you). To turn down an invitation, say ちょっと…….'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng tính từ hoặc câu ngắn. Trước khi trả lời, người ta hay nói そうですね (ừm...) để có thời gian nghĩ, khác với [そうですね](n5-5: そうですね) dùng để đồng ý.',
          en: 'Answer with an adjective or a short sentence. Before answering, people often say そうですね (well...) to give themselves time to think. This is different from [そうですね](n5-5: そうですね), which shows agreement.'
        },
        examples: [
          {
            ja: 'お{仕|し}{事|ごと}はどうですか？',
            meaning: {
              vi: 'Công việc của anh thế nào?',
              en: 'How is your work?'
            },

            dialogueGroup: 'qa-8-5-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'そうですね。{忙|いそが}しいですが、おもしろいです。',
            meaning: {
              vi: 'Ừm... Bận rộn nhưng thú vị.',
              en: "Well... It's busy, but interesting."
            },

            dialogueGroup: 'qa-8-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{日|に}{本|ほん}の{生|せい}{活|かつ}はどうですか？',
            meaning: {
              vi: 'Cuộc sống ở Nhật thế nào?',
              en: 'How is life in Japan?'
            },

            dialogueGroup: 'qa-8-5-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: '{楽|たの}しいです。',
            meaning: {
              vi: 'Tôi thấy vui.',
              en: "It's fun."
            },

            dialogueGroup: 'qa-8-5-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}はどんな{町|まち}ですか？',
          meaning: {
            vi: 'Tokyo là thành phố như thế nào?',
            en: 'What kind of city is Tokyo?'
          }
        },
        {
          ja: 'にぎやかな{町|まち}です。',
          meaning: {
            vi: 'Là một thành phố náo nhiệt. (trả lời câu "Tokyo là thành phố như thế nào?")',
            en: 'It\'s a lively city. (answer to "What kind of city is Tokyo?")'
          }
        }
      ],
      clozes: [
        {
          before: '{奈|な}{良|ら}は',
          answer: 'どんな',
          after: '{町|まち}ですか？',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: {
            vi: 'Nara là thành phố như thế nào?',
            en: 'What kind of city is Nara?'
          }
        },
        {
          before: 'ワット{先|せん}{生|せい}は',
          answer: 'どんな',
          after: '{先|せん}{生|せい}ですか？',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: {
            vi: 'Thầy Watt là thầy giáo như thế nào?',
            en: 'What kind of teacher is Mr. Watt?'
          }
        },
        {
          before: '「{奈|な}{良|ら}はどんな{町|まち}ですか？」「',
          answer: '{古|ふる}い',
          after: '{町|まち}です。」',
          distractors: ['{古|ふる}いな', '{古|ふる}な', '{古|ふる}くない'],
          meaning: {
            vi: 'Nara là thành phố như thế nào? - Là một thành phố cổ.',
            en: "What kind of city is Nara? - It's an old city."
          }
        }
      ],
      title: {
        vi: 'Như thế nào (どんな)',
        en: 'What kind of (どんな)'
      },
      explanation: {
        vi: 'Dùng khi muốn người kia tả một người, một nơi hay một vật (N1) mà mình chưa biết rõ. N2 là loại của N1, và どんな luôn đứng ngay trước N2: {奈|な}{良|ら}は どんな {町|まち}ですか (Nara là thành phố như thế nào?).\nTrả lời bằng tính từ + N2: {古|ふる}い {町|まち}です.\nLưu ý: [どうですか](n5-8: N は どう ですか) không có danh từ theo sau, và câu trả lời chỉ cần tính từ. Còn どんな thì phải có danh từ theo sau, và câu trả lời nhắc lại danh từ đó.',
        en: 'Use this when you want the other person to describe a person, a place or a thing (N1) that you do not know well. N2 is the kind of thing N1 is, and どんな always comes right before N2: {奈|な}{良|ら}は どんな {町|まち}ですか (what kind of town is Nara?).\nAnswer with an adjective + N2: {古|ふる}い {町|まち}です.\nNote: [どうですか](n5-8: N は どう ですか) has no noun after it, and the answer needs only an adjective. どんな must have a noun after it, and the answer repeats that noun.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: '{奈|な}{良|ら}はどんな{町|まち}ですか？',
            meaning: {
              vi: 'Nara là thành phố như thế nào?',
              en: 'What kind of city is Nara?'
            },

            dialogueGroup: 'qa-8-6-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{古|ふる}い{町|まち}です。',
            meaning: {
              vi: 'Là một thành phố cổ.',
              en: "It's an old city."
            },

            dialogueGroup: 'qa-8-6-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'さくら{大|だい}{学|がく}はどんな{大|だい}{学|がく}ですか？',
            meaning: {
              vi: 'Trường Đại học Sakura là trường như thế nào?',
              en: 'What kind of university is Sakura University?'
            },

            dialogueGroup: 'qa-8-6-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'きれいな{大|だい}{学|がく}です。',
            meaning: {
              vi: 'Là một trường đại học đẹp.',
              en: "It's a beautiful university."
            },

            dialogueGroup: 'qa-8-6-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Từ thêm trong bài',
        en: 'Extra words in this lesson'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{冬|ふゆ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'mùa đông (tháng 12-2)',
            en: 'winter (December to February)'
          }
        },
        {
          word: '{北|ペ}{京|キン}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Bắc Kinh',
            en: 'Beijing'
          }
        },
        {
          word: '{上|シャン}{海|ハイ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Thượng Hải',
            en: 'Shanghai'
          }
        },
        {
          word: '{金|きん}{閣|かく}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Chùa Kinkaku (Chùa Vàng)',
            en: 'Kinkaku-ji (the Golden Pavilion, a temple)'
          }
        },
        {
          word: '{奈|な}{良|ら}{公|こう}{園|えん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Công viên Nara',
            en: 'Nara Park'
          }
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Núi Phú Sĩ',
            en: 'Mt. Fuji'
          }
        }
      ]
    }
  ]
};
