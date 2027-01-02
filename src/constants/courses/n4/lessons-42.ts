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
    vi: 'Nói mục đích với 〜ために, nói một vật dùng để làm gì hay tốt cho việc gì với 〜のに, nhấn mạnh số lượng với は/も, và nói một thứ do ai làm ra với 〜によって.',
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
        vi: 'chắc chắn, bền (đồ vật); khỏe mạnh (cơ thể)',
        en: 'sturdy, durable (of things); healthy, strong (of the body)'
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
        vi: 'niềm vui, điều mong chờ',
        en: 'pleasure, something to look forward to'
      }
    },
    {
      word: 'ミキサー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mixer - máy xay sinh tố',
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
        vi: 'nhiệt kế (đo nhiệt độ cơ thể)',
        en: 'thermometer (for body temperature)'
      }
    },
    {
      word: 'なぜ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tại sao (trang trọng hơn どうして)',
        en: 'why (more formal than どうして)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được phát [ボーナスが〜: được phát tiền thưởng]',
        en: 'to be paid out [ボーナスが〜: a bonus is paid out]'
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
      word: '〜によって',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'bởi ~',
        en: 'by ~'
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
        vi: 'phổ biến rộng rãi, truyền bá',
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
        vi: 'rót, đổ vào (nước nóng, trà, ...)',
        en: 'to pour (hot water, tea, ...)'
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
      summary: {
        vi: 'Anh Suzuki, chị Hayashi và anh Ogawa nói về cách dùng tiền thưởng của mình.',
        en: 'Mr. Suzuki, Ms. Hayashi and Mr. Ogawa talk about how they use their bonuses.'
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
          ja: '{林|はやし}さん、ボーナスはいつ{出|で}ますか？',
          meaning: {
            vi: 'Chị Hayashi ơi, bao giờ thì chị có tiền thưởng?',
            en: 'Ms. Hayashi, when do you get your bonus?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{来|らい}{週|しゅう}です。{鈴|すず}{木|き}さんの{会|かい}{社|しゃ}はどうですか？',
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
          ja: 'そうですね。{鈴|すず}{木|き}さんは{何|なに}に{使|つか}いますか？',
          meaning: {
            vi: 'Vâng. Thế anh Suzuki sẽ dùng vào việc gì?',
            en: "Yes, it's exciting. What will you use it for, Mr. Suzuki?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'まず{自|じ}{転|てん}{車|しゃ}を{買|か}います。それから{旅|りょ}{行|こう}に{行|い}きます……。',
          meaning: {
            vi: 'Trước hết tôi sẽ mua một chiếc xe đạp, sau đó sẽ đi du lịch...',
            en: "First I'll buy a bicycle. Then I'll go on a trip..."
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{貯|ちょ}{金|きん}しないんですか？',
          meaning: {
            vi: 'Anh không để dành tiền à?',
            en: "Aren't you going to save any?"
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'あまり{貯|ちょ}{金|きん}のことは{考|かんが}えません。',
          meaning: {
            vi: 'Tôi ít khi nghĩ tới chuyện để dành.',
            en: "I don't think about saving much."
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{私|わたし}は{半|はん}{分|ぶん}は{貯|ちょ}{金|きん}するつもりです。',
          meaning: {
            vi: 'Tôi thì định để dành ít nhất một nửa.',
            en: 'I plan to save at least half.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'えっ、{半|はん}{分|ぶん}も{貯|ちょ}{金|きん}するんですか？',
          meaning: {
            vi: 'Hả..., chị để dành đến một nửa luôn á?',
            en: "What? You're saving as much as half?"
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'はい。いつかイギリスに{留|りゅう}{学|がく}するために、{貯|ちょ}{金|きん}しているんです。',
          meaning: {
            vi: 'Vâng, tôi đang để dành tiền để một ngày nào đó đi du học ở Anh.',
            en: "Yes. I'm saving up so that I can study in the UK someday."
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{独|どく}{身|しん}はいいですね。{全|ぜん}{部|ぶ}、{自|じ}{分|ぶん}のために{使|つか}えますね。',
          meaning: {
            vi: 'Ồ, người độc thân sướng nhỉ. Có thể dùng tất cả tiền cho bản thân mình.',
            en: 'It must be nice to be single. You can use all your money for yourself.'
          }
        },
        {
          speakerId: 'ogawa',
          ja: '{私|わたし}は{家|いえ}のローンを{払|はら}って、{子|こ}どもの{教|きょう}{育|いく}のためにも{貯|ちょ}{金|きん}しなければなりません。ほとんど{残|のこ}りませんよ。',
          meaning: {
            vi: 'Tôi thì phải trả tiền vay mua nhà, lại phải để dành tiền cho con ăn học nữa. Hầu như chẳng còn lại đồng nào.',
            en: "I have to pay my home loan and save for my child's education too. There's almost nothing left."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict / N の ＋ ために、〜',
      flashcardSentences: [
        {
          ja: '{家|いえ}を{買|か}うために、{貯|ちょ}{金|きん}しています。',
          meaning: {
            vi: 'Tôi đang tiết kiệm tiền để mua nhà. (mục đích là một hành động chủ ý)',
            en: "I'm saving money to buy a house. (the goal is a deliberate action)"
          }
        },
        {
          ja: '{家|か}{族|ぞく}のために、{毎|まい}{日|にち}{働|はたら}いています。',
          meaning: {
            vi: 'Tôi làm việc mỗi ngày vì gia đình.',
            en: 'I work every day for my family.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{自|じ}{分|ぶん}の{店|みせ}を{持|も}つ',
          answer: 'ために',
          after: '、{貯|ちょ}{金|きん}しています。',
          distractors: ['ように', 'のを', 'ことに'],
          meaning: {
            vi: 'Tôi đang tiết kiệm tiền để có cửa hàng riêng. (mục đích có chủ ý)',
            en: "I'm saving money to have my own shop. (a deliberate goal)"
          }
        },
        {
          before: '{引|ひ}っ{越|こ}し',
          answer: 'の',
          after: 'ために、{車|くるま}を{借|か}ります。',
          distractors: ['な', 'に', 'を'],
          meaning: {
            vi: 'Tôi thuê xe để chuyển nhà.',
            en: "I'm going to rent a car to move."
          }
        },
        {
          before: '{弁|べん}{護|ご}{士|し}に',
          answer: 'なる',
          after: 'ために、{法|ほう}{律|りつ}を{勉|べん}{強|きょう}しています。',
          distractors: ['なれる', 'なって', 'なり'],
          meaning: {
            vi: 'Tôi đang học luật để trở thành luật sư.',
            en: "I'm studying law to become a lawyer."
          }
        }
      ],
      title: {
        vi: 'Mục đích: để ~',
        en: 'Purpose: in order to ~'
      },
      explanation: {
        vi: 'Nói mục đích mình chủ ý nhắm tới, giống "để ~". Trước ために là động từ thể nguyên dạng hoặc N の.\nN の ために còn có nghĩa "vì N, cho N", tức là vì lợi ích của N: {家|か}{族|ぞく}の ために (vì gia đình).\nKhác với [ように](n4-36: V-dict / V-ない ＋ ように、V):\n- Trước ために là việc mình chủ ý làm: {店|みせ}を {持|も}つ ために (để mở cửa hàng, đó là mục tiêu mình đặt ra).\n- Trước ように là điều mình không tự quyết được, nên hay dùng thể khả năng hoặc thể ない: {店|みせ}が {持|も}てる ように (để mở được cửa hàng, điều mình mong đạt được).\nRiêng なります đi được với cả ために và ように: {弁|べん}{護|ご}{士|し}に なる ために (để trở thành luật sư), {日|に}{本|ほん}{語|ご}が {上手|じょうず}に なる ように (để giỏi tiếng Nhật).',
        en: 'Use this for a purpose you deliberately aim for, like "in order to ~". Before ために comes a verb in the dictionary form, or N の.\nN の ために can also mean "for N", for the good of N: {家|か}{族|ぞく}の ために (for my family).\nHow it differs from [ように](n4-36: V-dict / V-ない ＋ ように、V):\n- Before ために comes something you do on purpose: {店|みせ}を {持|も}つ ために (to open a shop, a goal you set yourself).\n- Before ように comes something you cannot simply decide, so it is often the potential form or the ない form: {店|みせ}が {持|も}てる ように (so that I can open a shop, a situation you hope to reach).\nなります, though, works with both ために and ように: {弁|べん}{護|ご}{士|し}に なる ために (to become a lawyer), {日|に}{本|ほん}{語|ご}が {上手|じょうず}に なる ように (so that my Japanese gets better).'
      },

      examples: [
        {
          ja: '{私|わたし}は{自|じ}{分|ぶん}の{店|みせ}を{持|も}つために、{貯|ちょ}{金|きん}しています。',
          meaning: {
            vi: 'Tôi để dành tiền để mở cửa hàng riêng của mình.',
            en: "I'm saving money to open my own shop."
          }
        },
        {
          ja: '{引|ひ}っ{越|こ}しのために、{車|くるま}を{借|か}ります。',
          meaning: {
            vi: 'Tôi thuê xe để chuyển nhà.',
            en: "I'm going to rent a car to move."
          }
        },
        {
          ja: '{健|けん}{康|こう}のために、{毎|まい}{朝|あさ}{走|はし}っています。',
          meaning: {
            vi: 'Mỗi sáng tôi chạy vì sức khỏe.',
            en: 'I run every morning for my health.'
          }
        },
        {
          ja: '{家|か}{族|ぞく}のために、{家|いえ}を{建|た}てます。',
          meaning: {
            vi: 'Tôi xây nhà cho gia đình.',
            en: "I'm going to build a house for my family."
          }
        },
        {
          ja: '{弁|べん}{護|ご}{士|し}になるために、{法|ほう}{律|りつ}を{勉|べん}{強|きょう}しています。',
          meaning: {
            vi: 'Tôi học luật để trở thành luật sư.',
            en: "I'm studying law in order to become a lawyer."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi mục đích: {何|なん}の ために 〜か. Trả lời bằng ために.',
          en: 'To ask about a purpose, say {何|なん}の ために 〜か. Answer with ために.'
        },
        examples: [
          {
            ja: '{何|なん}のために{貯|ちょ}{金|きん}しているんですか？',
            meaning: {
              vi: 'Chị tiết kiệm tiền để làm gì vậy?',
              en: 'What are you saving money for?'
            },
            dialogueGroup: 'qa-42-1-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: '{留|りゅう}{学|がく}するために、{貯|ちょ}{金|きん}しているんです。',
            meaning: {
              vi: 'Tôi tiết kiệm tiền để đi du học.',
              en: "I'm saving money to study abroad."
            },
            dialogueGroup: 'qa-42-1-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-dict の / N ＋ に 〜',
      flashcardSentences: [
        {
          ja: 'この{本|ほん}は{漢|かん}{字|じ}を{覚|おぼ}えるのに{便|べん}{利|り}です。',
          meaning: {
            vi: 'Cuốn sách này rất tiện để nhớ chữ Hán.',
            en: 'This book is handy for memorizing kanji.'
          }
        },
        {
          ja: 'この{部屋|へや}は{会|かい}{議|ぎ}に{使|つか}います。',
          meaning: {
            vi: 'Căn phòng này dùng để họp.',
            en: 'This room is used for meetings.'
          }
        }
      ],
      clozes: [
        {
          before: 'このはさみは{花|はな}を{切|き}る',
          answer: 'のに',
          after: '{使|つか}います。',
          distractors: ['のを', 'のは', 'ように'],
          meaning: {
            vi: 'Cái kéo này dùng để cắt hoa.',
            en: 'These scissors are used for cutting flowers.'
          }
        },
        {
          before: 'このかばんは{大|おお}きくて、{旅|りょ}{行|こう}',
          answer: 'に',
          after: '{便|べん}{利|り}です。',
          distractors: ['へ', 'のに', 'を'],
          meaning: {
            vi: 'Cái túi này to nên tiện cho việc đi du lịch.',
            en: "This bag is big, so it's handy for traveling."
          }
        },
        {
          before: '{電|でん}{話|わ}{番|ばん}{号|ごう}を',
          answer: '{調|しら}べる',
          after: 'のに{時|じ}{間|かん}がかかりました。',
          distractors: ['{調|しら}べて', '{調|しら}べ', '{調|しら}べます'],
          meaning: {
            vi: 'Tôi mất nhiều thời gian để tra số điện thoại.',
            en: 'It took me a long time to look up the phone number.'
          }
        }
      ],
      title: {
        vi: 'Công dụng, tiện cho việc gì',
        en: 'What something is good for'
      },
      explanation: {
        vi: 'Dùng khi nói một vật dùng để làm gì, tốt hay tiện cho việc gì, hoặc làm một việc thì tốn bao nhiêu thời gian, tiền bạc. Việc đó đứng trước に:\n- Động từ: thể nguyên dạng + の rồi mới thêm に ({切|き}るのに).\n- Danh từ: thêm thẳng に, không có の ({旅|りょ}{行|こう}に).\nSau に thường là {使|つか}います, いいです, {便|べん}{利|り}です, {必|ひつ}{要|よう}です, {役|やく}に {立|た}ちます (có ích), {時|じ}{間|かん}が かかります, お{金|かね}が かかります.\nLưu ý: khác với [ために](n4-42: V-dict / N の ＋ ために、〜). ために nói mình làm một việc để đạt mục đích gì, còn mẫu này nói về công dụng, sự tiện lợi hoặc thời gian, tiền bạc phải bỏ ra.',
        en: 'Use it to say what something is used for, what it is good or handy for, or how much time or money doing something takes. That action comes before に:\n- Verbs: the dictionary form + の, then に ({切|き}るのに).\n- Nouns: add に directly, without の ({旅|りょ}{行|こう}に).\nAfter に you often find {使|つか}います, いいです, {便|べん}{利|り}です, {必|ひつ}{要|よう}です, {役|やく}に {立|た}ちます (to be useful), {時|じ}{間|かん}が かかります, お{金|かね}が かかります.\nNote: it differs from [ために](n4-42: V-dict / N の ＋ ために、〜). ために says you do something to reach a goal, while this pattern is about what something is used for, how handy it is, or the time and money it takes.'
      },

      examples: [
        {
          ja: 'このはさみは{花|はな}を{切|き}るのに{使|つか}います。',
          meaning: {
            vi: 'Cái kéo này dùng để cắt hoa.',
            en: 'These scissors are used for cutting flowers.'
          }
        },
        {
          ja: 'このかばんは{大|おお}きくて、{旅|りょ}{行|こう}に{便|べん}{利|り}です。',
          meaning: {
            vi: 'Cái túi này to nên rất tiện cho du lịch.',
            en: "This bag is big, so it's convenient for traveling."
          }
        },
        {
          ja: 'この{靴|くつ}は{山|やま}を{歩|ある}くのにいいです。',
          meaning: {
            vi: 'Đôi giày này rất hợp để đi bộ trên núi.',
            en: 'These shoes are good for walking in the mountains.'
          }
        },
        {
          ja: '{電|でん}{話|わ}{番|ばん}{号|ごう}を{調|しら}べるのに{時|じ}{間|かん}がかかりました。',
          meaning: {
            vi: 'Tôi đã mất thời gian để tìm số điện thoại.',
            en: 'It took me time to find the phone number.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi dùng để làm gì: {何|なに}に {使|つか}いますか. Hỏi tốn bao nhiêu thời gian, tiền bạc: 〜のに どのくらい かかりますか.',
          en: 'To ask what something is used for, say {何|なに}に {使|つか}いますか. To ask how much time or money something takes, say 〜のに どのくらい かかりますか.'
        },
        examples: [
          {
            ja: 'これは{何|なに}に{使|つか}うんですか？',
            meaning: {
              vi: 'Cái này dùng để làm gì vậy?',
              en: 'What is this used for?'
            },
            dialogueGroup: 'qa-42-2-1',
            speaker: {
              name: '高橋',
              gender: 'male'
            }
          },
          {
            ja: '{缶|かん}{詰|づめ}を{開|あ}けるのに{使|つか}います。',
            meaning: {
              vi: 'Dùng để mở đồ hộp.',
              en: "It's used for opening cans."
            },
            dialogueGroup: 'qa-42-2-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          },
          {
            ja: '{家|いえ}を{建|た}てるのにどのくらいかかりますか？',
            meaning: {
              vi: 'Xây nhà thì mất khoảng bao lâu?',
              en: 'How long does it take to build a house?'
            },
            dialogueGroup: 'qa-42-2-2',
            speaker: {
              name: '渡辺',
              gender: 'female'
            }
          },
          {
            ja: '{１|いち}{年|ねん}ぐらいかかります。',
            meaning: {
              vi: 'Mất khoảng một năm.',
              en: 'It takes about a year.'
            },
            dialogueGroup: 'qa-42-2-2',
            speaker: {
              name: 'シュミット',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Quantifier ＋ は / も',
      flashcardSentences: [
        {
          ja: '{駅|えき}まで{歩|ある}いて{３０分|さんじゅっぷん}はかかります。',
          meaning: {
            vi: 'Đi bộ đến ga mất ít nhất 30 phút.',
            en: 'It takes at least 30 minutes to walk to the station.'
          }
        },
        {
          ja: '{引|ひ}っ{越|こ}しに{２０|にじゅう}{万|まん}{円|えん}もかかりました。',
          meaning: {
            vi: 'Chuyển nhà tốn tới tận 200.000 yên.',
            en: 'Moving cost as much as 200,000 yen.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はボーナスの{半|はん}{分|ぶん}',
          answer: 'は',
          after: '{貯|ちょ}{金|きん}するつもりです。',
          distractors: ['も', 'が', 'に'],
          meaning: {
            vi: 'Tôi định để dành ít nhất một nửa tiền thưởng. (mức tối thiểu)',
            en: 'I plan to save at least half of my bonus. (a minimum)'
          }
        },
        {
          before: 'えっ、{半|はん}{分|ぶん}',
          answer: 'も',
          after: '{貯|ちょ}{金|きん}するんですか？',
          distractors: ['は', 'が', 'に'],
          meaning: {
            vi: 'Hả, anh/chị để dành những một nửa cơ à? (ngạc nhiên vì nhiều)',
            en: "What, you're saving as much as half? (surprised that it is so much)"
          }
        },
        {
          before: 'この{仕|し}{事|ごと}は',
          answer: '{１週|いっしゅう}{間|かん}',
          after: 'はかかります。',
          distractors: ['{１|いち}{時|じ}', '{１|いち}{月|がつ}', '{１|いち}{番|ばん}'],
          meaning: {
            vi: 'Công việc này ít nhất cũng mất 1 tuần.',
            en: 'This job will take at least one week.'
          }
        }
      ],
      title: {
        vi: 'Ít nhất / tới tận',
        en: 'At least / as many as'
      },
      explanation: {
        vi: 'Thêm は hoặc も ngay sau số lượng:\n- は nghĩa là "ít nhất": {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}します (để dành ít nhất một nửa).\n- も nghĩa là "tới tận", người nói thấy như vậy là nhiều: {半|はん}{分|ぶん}も {貯|ちょ}{金|きん}します (để dành tới tận một nửa).',
        en: 'Put は or も right after an amount:\n- は means "at least": {半|はん}{分|ぶん}は {貯|ちょ}{金|きん}します (to save at least half).\n- も means "as much as" or "as many as". The speaker feels it is a lot: {半|はん}{分|ぶん}も {貯|ちょ}{金|きん}します (to save as much as half).'
      },

      examples: [
        {
          ja: 'きのうは{１０|じゅう}{時|じ}{間|かん}も{寝|ね}ました。',
          meaning: {
            vi: 'Hôm qua tôi ngủ tới tận 10 tiếng.',
            en: 'I slept for as long as ten hours yesterday.'
          }
        },
        {
          ja: '{私|わたし}はボーナスの{半|はん}{分|ぶん}は{貯|ちょ}{金|きん}するつもりです。',
          meaning: {
            vi: 'Tôi định để dành ít nhất một nửa tiền thưởng.',
            en: 'I plan to save at least half of my bonus.'
          },
          dialogueGroup: 'qa-42-3-1',
          speaker: {
            name: '林',
            gender: 'female'
          }
        },
        {
          ja: 'えっ、{半|はん}{分|ぶん}も{貯|ちょ}{金|きん}するんですか？',
          meaning: {
            vi: 'Ủa, chị để dành tới tận một nửa cơ à?',
            en: "What? You're saving as much as half?"
          },
          dialogueGroup: 'qa-42-3-1',
          speaker: {
            name: '鈴木',
            gender: 'male'
          }
        }
      ]
    },
    {
      pattern: 'N ＋ によって',
      flashcardSentences: [
        {
          ja: 'この{絵|え}はピカソによって{描|か}かれました。',
          meaning: {
            vi: 'Bức tranh này do Picasso vẽ.',
            en: 'This picture was painted by Picasso.'
          }
        }
      ],
      clozes: [
        {
          before:
            'チキンラーメンは{１９５８|せんきゅうひゃくごじゅうはち}{年|ねん}に{安|あん}{藤|どう}{百|もも}{福|ふく}',
          answer: 'によって',
          after: '{発|はつ}{明|めい}されました。',
          distractors: ['に', 'から', 'で'],
          meaning: {
            vi: 'Mì ăn liền Chicken Ramen do Ando Momofuku phát minh năm 1958.',
            en: 'Chicken Ramen instant noodles were invented by Momofuku Ando in 1958.'
          }
        },
        {
          before: '「{源|げん}{氏|じ}{物|もの}{語|がたり}」は{紫|むらさき}{式|しき}{部|ぶ}によって',
          answer: '{書|か}かれました',
          after: '。',
          distractors: ['{書|か}きました', '{書|か}けました', '{書|か}いてありました'],
          meaning: {
            vi: 'Truyện Genji do Murasaki Shikibu viết.',
            en: 'The Tale of Genji was written by Murasaki Shikibu.'
          }
        },
        {
          before: 'ベルによって{電|でん}{話|わ}',
          answer: 'が',
          after: '{発|はつ}{明|めい}されました。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Điện thoại do Bell phát minh.',
            en: 'The telephone was invented by Bell.'
          }
        }
      ],
      title: {
        vi: 'Do ai làm ra',
        en: 'Who made it'
      },
      explanation: {
        vi: 'Khi câu bị động nói về việc sáng tác, phát minh, phát hiện ({書|か}きます, {発|はつ}{明|めい}します, {発|はっ}{見|けん}します, ...), người làm ra đi với によって, không dùng に như trong [câu bị động thông thường](n4-37: N1 は N2 に V-passive).',
        en: 'When a passive sentence is about writing, inventing or discovering something ({書|か}きます, {発|はつ}{明|めい}します, {発|はっ}{見|けん}します, ...), the person who did it takes によって, not に as in [an ordinary passive sentence](n4-37: N1 は N2 に V-passive).'
      },

      examples: [
        {
          ja: 'チキンラーメンは{１９５８|せんきゅうひゃくごじゅうはち}{年|ねん}に{安|あん}{藤|どう}{百|もも}{福|ふく}によって{発|はつ}{明|めい}されました。',
          meaning: {
            vi: 'Mì ăn liền Chicken Ramen do Ando Momofuku phát minh năm 1958.',
            en: 'Chicken Ramen instant noodles were invented by Momofuku Ando in 1958.'
          }
        }
      ]
    }
  ]
};
