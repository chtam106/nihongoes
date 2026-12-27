import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 42 (〜ために, 〜のに, quantifier は/も, 〜によって). */
export const n4Lesson42: Lesson<Bilingual> = {
  id: 'lesson-42',
  number: 42,
  title: {
    vi: 'Tôi tiết kiệm tiền để đi du lịch',
    en: "I'm saving money for a trip"
  },
  focus: {
    vi: 'Nói mục đích với 〜ために, mô tả công dụng/phù hợp với 〜のに, nhấn mức lượng với は/も, và chỉ tác nhân bị động với 〜によって.',
    en: 'State a purpose with 〜ために, say what something is used for or good for with 〜のに, stress an amount with は/も, and say who created something with 〜によって in passive sentences.'
  },
  vocab: [
    {
      word: '{包|つつ}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gói',
        en: 'to wrap'
      }
    },
    {
      word: '{沸|わ}かします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đun sôi',
        en: 'to boil (water)'
      }
    },
    {
      word: '{混|ま}ぜます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trộn',
        en: 'to mix'
      }
    },
    {
      word: '{計|けい}{算|さん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tính, tính toán',
        en: 'to calculate'
      }
    },
    {
      word: '{並|なら}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xếp hàng',
        en: 'to line up'
      }
    },
    {
      word: '{丈|じょう}{夫|ぶ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'chắc chắn',
        en: 'sturdy, durable'
      }
    },
    {
      word: 'アパート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'apartment - phòng trọ',
        en: 'apartment'
      }
    },
    {
      word: '{弁|べん}{護|ご}{士|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'luật sư',
        en: 'lawyer'
      }
    },
    {
      word: '{音|おん}{楽|がく}{家|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhạc sĩ, người hoạt động trong lĩnh vực âm nhạc',
        en: 'musician'
      }
    },
    {
      word: '{子|こ}どもたち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'những đứa trẻ, bọn trẻ',
        en: 'children'
      }
    },
    {
      word: '{自|し}{然|ぜん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thiên nhiên, tự nhiên',
        en: 'nature'
      }
    },
    {
      word: '{教|きょう}{育|いく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giáo dục',
        en: 'education'
      }
    },
    {
      word: '{文|ぶん}{化|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'văn hóa',
        en: 'culture'
      }
    },
    {
      word: '{社|しゃ}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xã hội',
        en: 'society'
      }
    },
    {
      word: '{政|せい}{治|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chính trị',
        en: 'politics'
      }
    },
    {
      word: '{法|ほう}{律|りつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pháp luật',
        en: 'law'
      }
    },
    {
      word: '{戦|せん}{争|そう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiến tranh',
        en: 'war'
      }
    },
    {
      word: '{平|へい}{和|わ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hòa bình',
        en: 'peace'
      }
    },
    {
      word: '{目|もく}{的|てき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mục đích',
        en: 'purpose, goal'
      }
    },
    {
      word: '{論|ろん}{文|ぶん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'luận văn',
        en: 'thesis'
      }
    },
    {
      word: '{楽|たの}しみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'niềm vui',
        en: 'pleasure, something to look forward to'
      }
    },
    {
      word: 'ミキサー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mixer - máy xay',
        en: 'blender'
      }
    },
    {
      word: 'やかん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ấm đun nước',
        en: 'kettle'
      }
    },
    {
      word: 'ふた',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái nắp, nắp đậy',
        en: 'lid, cap'
      }
    },
    {
      word: '{栓|せん}{抜|ぬ}き',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái bật nắp chai',
        en: 'bottle opener'
      }
    },
    {
      word: '{缶|かん}{切|き}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái mở nắp hộp',
        en: 'can opener'
      }
    },
    {
      word: '{缶|かん}{詰|づめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ hộp, thực phẩm đóng hộp',
        en: 'canned food'
      }
    },
    {
      word: 'のし{袋|ぶくろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phong bì dùng để bỏ tiền mừng',
        en: 'envelope for a gift of money'
      }
    },
    {
      word: 'ふろしき',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khăn vuông để gói đồ kiểu Nhật',
        en: 'furoshiki (square Japanese wrapping cloth)'
      }
    },
    {
      word: 'そろばん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bàn tính',
        en: 'abacus'
      }
    },
    {
      word: '{体|たい}{温|おん}{計|けい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhiệt kế',
        en: 'thermometer (for body temperature)'
      }
    },
    {
      word: '{材|ざい}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên liệu',
        en: 'ingredients, materials'
      }
    },
    {
      word: 'ある～',
      partOfSpeech: 'determiner',
      meaning: {
        vi: 'một ~ nọ',
        en: 'a certain ~'
      }
    },
    {
      word: '{一|いっ}{生|しょう}{懸|けん}{命|めい}',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'chăm chỉ, gắng hết sức',
        en: "hard, with all one's effort"
      }
    },
    {
      word: 'なぜ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tại sao',
        en: 'why'
      }
    },
    {
      word: 'どのくらい',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bao nhiêu',
        en: 'how much, about how much'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có [thưởng]',
        en: 'to be paid out [a bonus ~]'
      }
    },
    {
      word: '{半|はん}{分|ぶん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'một nửa',
        en: 'half'
      }
    },
    {
      word: 'ローン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'loan - khoản vay ngân hàng',
        en: 'loan (from a bank)'
      }
    },
    {
      word: 'カップめん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mì ly (mì ăn liền để ở trong ly dùng một lần)',
        en: 'cup noodles (instant noodles in a disposable cup)'
      }
    },
    {
      word: '{世|せ}{界|かい}{初|はつ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'đầu tiên trên thế giới',
        en: "the world's first"
      }
    },
    {
      word: '～によって',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'bởi ~',
        en: 'by ~'
      }
    },
    {
      word: 'どんぶり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bát tô lớn',
        en: 'large bowl'
      }
    },
    {
      word: 'めん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mì sợi',
        en: 'noodles'
      }
    },
    {
      word: '{広|ひろ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'phổ cập, nhân rộng, mở rộng',
        en: 'to spread, to make widely known'
      }
    },
    {
      word: '{市|し}{場|じょう}{調|ちょう}{査|さ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'điều tra thị trường',
        en: 'market research'
      }
    },
    {
      word: '{割|わ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bẻ ra, chia nhỏ ra',
        en: 'to break, to divide into smaller pieces'
      }
    },
    {
      word: '{注|そそ}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổ vào',
        en: 'to pour'
      }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson42-bonus',
      title: {
        vi: 'Anh sẽ dùng tiền thưởng vào việc gì?',
        en: 'What will you use your bonus for?'
      },
      speakers: [
        {
          id: 'suzuki',
          name: '鈴木',
          gender: 'male'
        },
        {
          id: 'hayashi',
          name: '林',
          gender: 'female'
        },
        {
          id: 'ogawa',
          name: '小川',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'suzuki',
          ja: '{林|はやし}さん、ボーナスは いつ {出|で}ますか。',
          meaning: {
            vi: 'Chị Hayashi ơi, bao giờ thì chị có tiền thưởng?',
            en: 'Ms. Hayashi, when do you get your bonus?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{来|らい}{週|しゅう}です。{鈴|すず}{木|き}さんの {会|かい}{社|しゃ}は どうですか。',
          meaning: {
            vi: 'Tuần sau. Còn công ty của anh Suzuki thì thế nào?',
            en: 'Next week. How about your company, Mr. Suzuki?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{明日|あした}です。{楽|たの}しみですね。',
          meaning: {
            vi: 'Ngày mai. Mong phết nhỉ.',
            en: "Tomorrow. I can't wait!"
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですね。{鈴|すず}{木|き}さんは {何|なに}に {使|つか}いますか。',
          meaning: {
            vi: 'Vâng. Thế anh Suzuki sẽ dùng vào việc gì?',
            en: "Yes, it's exciting. What will you use it for, Mr. Suzuki?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'まず {自|じ}{転|てん}{車|しゃ}を {買|か}います。それから {旅|りょ}{行|こう}に {行|い}きます……。',
          meaning: {
            vi: 'Trước hết tôi sẽ mua một chiếc xe đạp, sau đó sẽ đi du lịch...',
            en: "First I'll buy a bicycle. Then I'll go on a trip..."
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{貯|ちょ}{金|きん}しないんですか。',
          meaning: {
            vi: 'Anh không để dành tiền à?',
            en: "Aren't you going to save any?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'あまり {貯|ちょ}{金|きん}の ことは {考|かんが}えません。',
          meaning: {
            vi: 'Tôi ít khi nghĩ tới chuyện để dành.',
            en: "I don't think about saving much."
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{私|わたし}は {半|はん}{分|ぶん} {貯|ちょ}{金|きん}する つもりです。',
          meaning: {
            vi: 'Tôi thì định sẽ để dành một nửa.',
            en: 'I plan to save half.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'えっ、{半|はん}{分|ぶん}も {貯|ちょ}{金|きん}するんですか。',
          meaning: {
            vi: 'Hả..., chị để dành đến một nửa luôn á?',
            en: "What? You're saving as much as half?"
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'はい。いつか イギリスに {留|りゅう}{学|がく}する ためにです。',
          meaning: {
            vi: 'Vâng, vì tôi đang định lúc nào đó sẽ đi du học ở Anh.',
            en: "Yes. It's so that I can study in the UK someday."
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{独|どく}{身|しん}は いいですね。{全|ぜん}{部|ぶ} {自|じ}{分|ぶん}の ために {使|つか}えますね。',
          meaning: {
            vi: 'Ồ, người độc thân sướng nhỉ. Có thể dùng tất cả tiền cho bản thân mình.',
            en: 'It must be nice to be single. You can use all your money for yourself.'
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{私|わたし}は {住|じゅう}{宅|たく}ローンを {払|はら}って、{子|こ}どもの {教|きょう}{育|いく}{費|ひ}も {貯|ちょ}{金|きん}しなければ なりません。ほとんど {残|のこ}りませんよ。',
          meaning: {
            vi: 'Tôi thì phải trả tiền trả góp mua nhà, rồi phải để dành tiền chi phí cho việc học hành của con, hầu như chẳng còn lại tí nào cả.',
            en: "I have to pay off my home loan and save for my child's education too. There's almost nothing left."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict / N の ＋ ために、～',
      flashcardSentences: [
        {
          ja: '{家|いえ}を {買|か}う ために、{貯|ちょ}{金|きん}して います。',
          meaning: {
            vi: 'Tôi đang tiết kiệm tiền để mua nhà. (mục đích là một hành động chủ ý)',
            en: "I'm saving money to buy a house. (the goal is a deliberate action)"
          }
        },
        {
          ja: '{家|か}{族|ぞく}の ために、{毎|まい}{日|にち} {働|はたら}いて います。',
          meaning: {
            vi: 'Tôi làm việc mỗi ngày vì gia đình.',
            en: 'I work every day for my family.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {自|じ}{分|ぶん}の {店|みせ}を {持|も}つ ',
          answer: 'ために',
          after: '、{貯|ちょ}{金|きん}しています。',
          distractors: ['ように', 'のに', 'ので'],
          meaning: {
            vi: 'Tôi đang tiết kiệm tiền để có cửa hàng riêng. (mục đích có chủ ý)',
            en: "I'm saving money to have my own shop. (a deliberate goal)"
          }
        },
        {
          before: '{引|ひ}っ{越|こ}し',
          answer: 'の',
          after: ' ために、{車|くるま}を {借|か}ります。',
          distractors: ['な', 'に', 'する'],
          meaning: {
            vi: 'Tôi thuê xe để chuyển nhà.',
            en: "I'm going to rent a car to move house."
          }
        },
        {
          before: '{弁|べん}{護|ご}{士|し}に ',
          answer: 'なる',
          after: ' ために、{法|ほう}{律|りつ}を {勉|べん}{強|きょう}しています。',
          distractors: ['なれる', 'なった', 'なり'],
          meaning: {
            vi: 'Tôi đang học luật để trở thành luật sư.',
            en: "I'm studying law to become a lawyer."
          }
        }
      ],
      title: {
        vi: 'Mục đích (〜ために)',
        en: 'Purpose (〜ために)'
      },
      explanation: {
        vi: 'Thể từ điển hoặc N+の + ために biểu thị mục đích: "để ~", "vì ~". N+のために còn có nghĩa "vì lợi ích của N". Khác với 〜ように (Bài 36): ために đứng sau động từ có chủ ý, còn ように đứng sau động từ không chủ ý hoặc thể khả năng.',
        en: 'The dictionary form or N+の + ために expresses a purpose: "in order to ~", "for ~". N+のために can also mean "for the benefit of N". It differs from 〜ように (Lesson 36): ために follows verbs for things you do on purpose, while ように follows verbs for things you do not control, or the potential form.'
      },

      examples: [
        {
          ja: '{私|わたし}は {自|じ}{分|ぶん}の {店|みせ}を {持|も}つ ために、{貯|ちょ}{金|きん}しています。',
          meaning: {
            vi: 'Tôi để dành tiền để mở cửa hàng riêng của mình.',
            en: "I'm saving money to open my own shop."
          }
        },
        {
          ja: '{引|ひ}っ{越|こ}しの ために、{車|くるま}を {借|か}ります。',
          meaning: {
            vi: 'Tôi mượn ô tô để chuyển nhà.',
            en: "I'm going to borrow a car to move house."
          }
        },
        {
          ja: '{健|けん}{康|こう}の ために、{毎|まい}{朝|あさ} {走|はし}って います。',
          meaning: {
            vi: 'Mỗi sáng tôi chạy vì sức khỏe.',
            en: 'I run every morning for my health.'
          }
        },
        {
          ja: '{家|か}{族|ぞく}の ために、{家|いえ}を {建|た}てます。',
          meaning: {
            vi: 'Tôi xây nhà cho gia đình.',
            en: "I'm going to build a house for my family."
          }
        },
        {
          ja: '{弁|べん}{護|ご}{士|し}に なる ために、{法|ほう}{律|りつ}を {勉|べん}{強|きょう}しています。',
          meaning: {
            vi: 'Tôi học luật để trở thành luật sư.',
            en: "I'm studying law in order to become a lawyer."
          }
        }
      ]
    },
    {
      pattern: 'V-dict の / N ＋ に ～',
      flashcardSentences: [
        {
          ja: 'この {本|ほん}は {漢|かん}{字|じ}を {覚|おぼ}えるのに {便|べん}{利|り}です。',
          meaning: {
            vi: 'Cuốn sách này rất tiện để nhớ chữ kanji.',
            en: 'This book is handy for memorizing kanji.'
          }
        },
        {
          ja: 'この {部|へ}{屋|や}は {会|かい}{議|ぎ}に {使|つか}います。',
          meaning: {
            vi: 'Căn phòng này dùng để họp.',
            en: 'This room is used for meetings.'
          }
        }
      ],
      clozes: [
        {
          before: 'この はさみは {花|はな}を {切|き}る',
          answer: 'のに',
          after: ' {使|つか}います。',
          distractors: ['ので', 'のは', 'ように'],
          meaning: {
            vi: 'Cái kéo này dùng để cắt hoa.',
            en: 'These scissors are used for cutting flowers.'
          }
        },
        {
          before: 'この かばんは {大|おお}きくて、{旅|りょ}{行|こう}',
          answer: 'に',
          after: ' {便|べん}{利|り}です。',
          distractors: ['で', 'のに', 'を'],
          meaning: {
            vi: 'Cái túi này to nên tiện cho việc đi du lịch.',
            en: "This bag is big, so it's handy for traveling."
          }
        },
        {
          before: '{電|でん}{話|わ}{番|ばん}{号|ごう}を {調|しら}べる',
          answer: 'のに',
          after: ' {時|じ}{間|かん}が かかりました。',
          distractors: ['ので', 'のは', 'から'],
          meaning: {
            vi: 'Tôi mất nhiều thời gian để tra số điện thoại.',
            en: 'It took me a long time to look up the phone number.'
          }
        }
      ],
      title: {
        vi: 'Công dụng hoặc phù hợp (〜のに / N に)',
        en: 'Use or suitability (〜のに / N に)'
      },
      explanation: {
        vi: 'V-thể từ điển + の hoặc danh từ + に chỉ mục đích sử dụng hoặc sự phù hợp. Vị ngữ hay gặp: {使|つか}います, いいです, {便|べん}{利|り}です, {役|やく}に{立|た}ちます, {時|じ}{間|かん}/お{金|かね}が かかります, {適|てき}しています.',
        en: 'A verb in the dictionary form + の, or a noun, followed by に says what something is used for or good for. These often come after it: {使|つか}います, いいです, {便|べん}{利|り}です, {役|やく}に{立|た}ちます, {時|じ}{間|かん}/お{金|かね}が かかります, {適|てき}しています.'
      },

      examples: [
        {
          ja: 'この はさみは {花|はな}を {切|き}るのに {使|つか}います。',
          meaning: {
            vi: 'Cái kéo này dùng để cắt hoa.',
            en: 'These scissors are used for cutting flowers.'
          }
        },
        {
          ja: 'この かばんは {大|おお}きくて、{旅|りょ}{行|こう}に {便|べん}{利|り}です。',
          meaning: {
            vi: 'Cái túi này to nên rất tiện cho du lịch.',
            en: "This bag is big, so it's convenient for traveling."
          }
        },
        {
          ja: 'この {靴|くつ}は {山|やま}を {歩|ある}くのに {適|てき}しています。',
          meaning: {
            vi: 'Đôi giày này thích hợp cho đi bộ trên núi.',
            en: 'These shoes are suitable for walking in the mountains.'
          }
        },
        {
          ja: '{電|でん}{話|わ}{番|ばん}{号|ごう}を {調|しら}べるのに {時|じ}{間|かん}が かかりました。',
          meaning: {
            vi: 'Tôi đã mất thời gian để tìm số điện thoại.',
            en: 'It took me time to find the phone number.'
          }
        }
      ]
    },
    {
      pattern: 'Quantifier ＋ は / も',
      flashcardSentences: [
        {
          ja: '{駅|えき}まで {歩|ある}いて {３０分|さんじゅっぷん}は かかります。',
          meaning: {
            vi: 'Đi bộ đến ga mất ít nhất 30 phút.',
            en: 'It takes at least 30 minutes to walk to the station.'
          }
        },
        {
          ja: 'その かばんは {２０|にじゅう}{万|まん}{円|えん}も しました。',
          meaning: {
            vi: 'Cái cặp đó giá tận 200.000 yên.',
            en: 'That bag cost as much as 200,000 yen.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は ボーナスの {半|はん}{分|ぶん}',
          answer: 'は',
          after: ' {貯|ちょ}{金|きん}する つもりです。',
          distractors: ['も', 'が', 'を'],
          meaning: {
            vi: 'Tôi định để dành ít nhất một nửa tiền thưởng. (mức tối thiểu)',
            en: 'I plan to save at least half of my bonus. (a minimum)'
          }
        },
        {
          before: 'えっ、{半|はん}{分|ぶん}',
          answer: 'も',
          after: ' {貯|ちょ}{金|きん}するんですか。',
          distractors: ['は', 'が', 'を'],
          meaning: {
            vi: 'Hả, bạn để dành những một nửa cơ à? (ngạc nhiên vì nhiều)',
            en: "What, you're saving as much as half? (surprised that it is so much)"
          }
        },
        {
          before: 'この {仕|し}{事|ごと}は {少|すく}なくても {１週|いっしゅう}{間|かん}',
          answer: 'は',
          after: ' かかります。',
          distractors: ['も', 'が', 'を'],
          meaning: {
            vi: 'Công việc này ít nhất cũng mất 1 tuần.',
            en: 'This job will take at least one week.'
          }
        }
      ],
      title: {
        vi: 'Nhấn mức lượng (は / も)',
        en: 'Stressing an amount (は / も)'
      },
      explanation: {
        vi: 'Sau lượng từ, は nêu mức tối thiểu: {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}する (để dành ít nhất một nửa). も cho thấy người nói thấy con số lớn: {半|はん}{分|ぶん}も {貯|ちょ}{金|きん}する (để dành tới tận một nửa).',
        en: 'After an amount, は gives a minimum: {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}する (to save at least half). も shows that the speaker feels the amount is large: {半|はん}{分|ぶん}も {貯|ちょ}{金|きん}する (to save as much as half).'
      },

      examples: [
        {
          ja: '{私|わたし}は ボーナスの {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}する つもりです。',
          meaning: {
            vi: 'Tôi định tiết kiệm ít nhất một nửa tiền thưởng.',
            en: 'I plan to save at least half of my bonus.'
          }
        },
        {
          ja: '……えっ、{半|はん}{分|ぶん}も {貯|ちょ}{金|きん}するんですか。',
          meaning: {
            vi: '...Ôi, anh/chị để tiết kiệm một nửa luôn á?',
            en: "...What? You're saving as much as half?"
          }
        }
      ]
    },
    {
      pattern: 'N ＋ によって',
      flashcardSentences: [
        {
          ja: 'この {絵|え}は ピカソによって {描|えが}かれました。',
          meaning: {
            vi: 'Bức tranh này do Picasso vẽ.',
            en: 'This picture was painted by Picasso.'
          }
        }
      ],
      clozes: [
        {
          before: 'チキンラーメンは １９５８{年|ねん}に {安|あん}{藤|どう}{百|もも}{福|ふく}',
          answer: 'によって',
          after: ' {発|はつ}{明|めい}されました。',
          distractors: ['に', 'から', 'で'],
          meaning: {
            vi: 'Mì gà ăn liền được Ando Momofuku phát minh năm 1958.',
            en: 'Chicken Ramen (an instant noodle) was invented by Momofuku Ando in 1958.'
          }
        },
        {
          before:
            '「{源|げん}{氏|じ}{物|もの}{語|がたり}」は {紫|むらさき}{式|しき}{部|ぶ}によって ',
          answer: '{書|か}かれました',
          after: '。',
          distractors: ['{書|か}きました', '{書|か}けました', '{書|か}かせました'],
          meaning: {
            vi: 'Truyện Genji do Murasaki Shikibu viết.',
            en: 'The Tale of Genji was written by Murasaki Shikibu.'
          }
        },
        {
          before: '{電|でん}{話|わ}は ベル',
          answer: 'によって',
          after: ' {発|はつ}{明|めい}されました。',
          distractors: ['に', 'から', 'で'],
          meaning: {
            vi: 'Điện thoại được Bell phát minh.',
            en: 'The telephone was invented by Bell.'
          }
        }
      ],
      title: {
        vi: 'Tác nhân bị động sáng tạo (〜によって)',
        en: 'Who created it, in passive sentences (〜によって)'
      },
      explanation: {
        vi: 'Với động từ bị động biểu thị sáng tạo/phát minh ({書|か}きます, {発|はつ}{明|めい}します, {発|はっ}{見|けん}します, v.v.), tác nhân dùng によって thay cho に.',
        en: 'When a passive verb is about creating, inventing or discovering something ({書|か}きます, {発|はつ}{明|めい}します, {発|はっ}{見|けん}します, etc.), the person who did it takes によって instead of に.'
      },

      examples: [
        {
          ja: 'チキンラーメンは １９５８{年|ねん}に {安|あん}{藤|どう}{百|もも}{福|ふく}によって {発|はつ}{明|めい}されました。',
          meaning: {
            vi: 'Ramen vị gà được Ando Momofuku sáng chế ra vào năm 1958.',
            en: 'Chicken Ramen was invented by Momofuku Ando in 1958.'
          }
        }
      ]
    }
  ]
};
