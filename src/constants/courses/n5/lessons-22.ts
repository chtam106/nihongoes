import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 22 (plain form + N, relative clauses). */
export const n5Lesson22: Lesson<Bilingual> = {
  id: 'lesson-22',
  number: 22,
  title: {
    vi: 'Cái bánh mẹ tôi làm',
    en: 'The cake my mother made'
  },
  focus: {
    vi: 'Dùng cả một câu đứng trước danh từ để nói rõ đó là người nào, vật nào. Nói về thời gian, lời hẹn, việc phải làm, việc mặc quần áo, và rủ người khác cùng làm với ましょうか.',
    en: 'Put a whole sentence before a noun to say which person or thing you mean. Talk about time, plans, errands and wearing clothes, and suggest doing something together with ましょうか.'
  },
  vocab: [
    {
      word: '{着|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mặc (áo sơ mi, áo khoác, com lê, ...) (シャツを〜: mặc áo sơ mi)',
        en: 'to put on, to wear (a shirt, a coat, a suit, ...) (シャツを〜: put on a shirt)'
      }
    },
    {
      word: 'はきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi (giày, tất, ...), mặc (quần, váy, ...) (靴を〜: đi giày)',
        en: 'to put on, to wear (shoes, socks, pants, a skirt, ...) (靴を〜: put on shoes)'
      }
    },
    {
      word: 'かぶります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đội (mũ: 帽子を〜)',
        en: 'to put on, to wear (a hat: 帽子を〜)'
      }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đeo (kính: 眼鏡を〜)',
        en: 'to put on, to wear (glasses: 眼鏡を〜)'
      }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đeo (cà vạt: ネクタイを〜)',
        en: 'to put on, to wear (a tie: ネクタイを〜)'
      }
    },
    {
      word: '{生|う}まれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được sinh ra, chào đời',
        en: 'to be born'
      }
    },
    {
      word: 'コート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'coat - áo khoác dài',
        en: 'coat'
      }
    },
    {
      word: 'スーツ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'suit - com lê, bộ vest',
        en: 'suit'
      }
    },
    {
      word: 'セーター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sweater - áo len',
        en: 'sweater'
      }
    },
    {
      word: '{帽|ぼう}{子|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mũ, nón',
        en: 'hat, cap'
      }
    },
    {
      word: '{眼鏡|めがね}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kính, mắt kính',
        en: 'glasses'
      }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thường xuyên, hay (làm gì đó)',
        en: 'often'
      }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'đây, cái này, người này (cách nói lịch sự của これ)',
        en: 'this, this one, this person (polite way to say これ)'
      }
    },
    {
      word: '{家|や}{賃|ちん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền thuê nhà',
        en: 'rent (for a home)'
      }
    },
    {
      word: 'うーん',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Ừm... (phân vân, thấy khó quyết)',
        en: 'Hmm... (hesitating, finding it hard to decide)'
      }
    },
    {
      word: 'ダイニングキッチン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dining kitchen - bếp kết hợp phòng ăn',
        en: 'eat-in kitchen (a kitchen and dining room in one)'
      }
    },
    {
      word: '{和|わ}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phòng kiểu Nhật',
        en: 'Japanese-style room'
      }
    },
    {
      word: '{押|お}し{入|い}れ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tủ đựng đồ (trong phòng Nhật)',
        en: 'closet (in a Japanese-style room)'
      }
    },
    {
      word: '{布|ふ}{団|とん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'futon, chăn nệm kiểu Nhật',
        en: 'futon, Japanese-style bedding'
      }
    },
    {
      word: 'アパート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'apartment - căn hộ cho thuê (nhà thấp tầng, gỗ hoặc lắp ghép)',
        en: 'apartment (in a low building, wooden or prefabricated)'
      }
    },
    {
      word: 'ケーキ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cake - bánh ngọt, bánh kem',
        en: 'cake'
      }
    },
    {
      word: 'お{弁|べん}{当|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơm hộp',
        en: 'boxed lunch'
      }
    },
    {
      word: 'ロボット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'robot',
        en: 'robot'
      }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tìm (đồ, người, nhà, ...)',
        en: 'to look for (a thing, a person, a home, ...)'
      }
    },
    {
      word: '{都|つ}{合|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giờ giấc có tiện hay không (都合がいい: tiện, rảnh lúc đó)',
        en: 'whether a time suits you (都合がいい: the time is convenient, you are free then)'
      }
    },
    {
      word: 'パリ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Paris',
        en: 'Paris'
      }
    },
    {
      word: 'では',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'vậy thì, thế thì (cách nói trang trọng)',
        en: 'well then, in that case (formal)'
      }
    }
  ],
  phrases: [
    {
      word: 'おめでとうございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúc mừng.',
        en: 'Congratulations.'
      }
    },
    {
      word: 'うーん、どうしよう。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ừm, làm sao đây?',
        en: 'Hmm, what should I do?'
      }
    },
    {
      word: 'えーと',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'À, ừm... (nói khi đang nghĩ, cách viết khác của ええと)',
        en: 'Um, let me see... (said while thinking, another spelling of ええと)'
      }
    },
    {
      word: 'お{探|さが}しですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị đang tìm gì đó phải không ạ? (nhân viên nói rất lịch sự với khách, học cả câu)',
        en: 'Are you looking for something? (very polite, said by staff to customers; learn it as a whole phrase)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson22-apartment',
      title: {
        vi: 'Tìm căn hộ',
        en: 'Looking for an apartment'
      },
      summary: {
        vi: 'Anh Miller nhờ nhân viên tìm giúp một căn hộ gần ga.',
        en: 'Mr. Miller asks an agent to help him find an apartment near the station.'
      },
      speakers: [
        {
          id: 'agent',
          name: '店員',
          gender: 'male'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'agent',
          ja: 'いらっしゃいませ。アパートをお{探|さが}しですか？',
          meaning: {
            vi: 'Xin chào quý khách. Anh đang tìm căn hộ phải không ạ?',
            en: 'Welcome. Are you looking for an apartment?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{駅|えき}に{近|ちか}いアパートを{探|さが}しています。',
          meaning: {
            vi: 'Vâng. Tôi đang tìm căn hộ gần ga.',
            en: "Yes. I'm looking for an apartment near the station."
          }
        },
        {
          speakerId: 'agent',
          ja: 'こちらはいかがですか？{駅|えき}から{歩|ある}いて{５|ご}{分|ふん}です。ダイニングキッチンと{和|わ}{室|しつ}があります。{家|や}{賃|ちん}は{６|ろく}{万|まん}{円|えん}です。',
          meaning: {
            vi: 'Căn này thì sao ạ? Từ ga đi bộ mất 5 phút. Có bếp kết hợp phòng ăn và phòng kiểu Nhật. Tiền thuê là 60.000 yên.',
            en: "How about this one? It's a 5-minute walk from the station. It has an eat-in kitchen and a Japanese-style room. The rent is 60,000 yen."
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん……。{押|お}し{入|い}れは{広|ひろ}いですか？',
          meaning: {
            vi: 'Ừm... Tủ đựng đồ có rộng không?',
            en: 'Hmm... Is the closet big?'
          }
        },
        {
          speakerId: 'agent',
          ja: 'はい、{広|ひろ}いですよ。{今日|きょう}、いっしょに{見|み}に{行|い}きましょうか？',
          meaning: {
            vi: 'Có, rộng lắm ạ. Hôm nay mình đi xem luôn nhé?',
            en: "Yes, it's very roomy. Shall we go and see it together today?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{今日|きょう}は{友|とも}{達|だち}に{会|あ}う{約|やく}{束|そく}があります。あしたは{都|つ}{合|ごう}がいいです。',
          meaning: {
            vi: 'Xin lỗi, hôm nay tôi có hẹn gặp một người bạn. Ngày mai thì tôi rảnh.',
            en: "I'm sorry, I have plans to meet a friend today. Tomorrow works for me."
          }
        },
        {
          speakerId: 'agent',
          ja: 'では、あしたの{１０|じゅう}{時|じ}に{来|き}てください。',
          meaning: {
            vi: 'Vậy mời anh đến lúc 10 giờ ngày mai.',
            en: "Then please come at 10 o'clock tomorrow."
          }
        }
      ]
    },
    {
      id: 'conv-lesson22-birthday',
      title: {
        vi: 'Tiệc sinh nhật',
        en: 'Birthday party'
      },
      summary: {
        vi: 'Chị Sato đến mừng sinh nhật chị Kim và hỏi về một vị khách.',
        en: "Ms. Sato celebrates Ms. Kim's birthday and asks about one of the guests."
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        },
        {
          id: 'kim',
          name: 'キム',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、お{誕|たん}{生|じょう}{日|び}おめでとうございます。',
          meaning: {
            vi: 'Chị Kim, chúc mừng sinh nhật.',
            en: 'Happy birthday, Ms. Kim.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'ありがとうございます。あ、ケーキですね。',
          meaning: {
            vi: 'Cảm ơn chị. A, bánh kem.',
            en: 'Thank you. Oh, a cake!'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、{私|わたし}が{作|つく}ったケーキです。どうぞ。',
          meaning: {
            vi: 'Vâng, bánh tôi làm đấy. Mời chị.',
            en: "Yes, it's a cake I made. Please have some."
          }
        },
        {
          speakerId: 'kim',
          ja: 'いただきます。……とてもおいしいです。',
          meaning: {
            vi: 'Vậy tôi ăn nhé. ... Ngon lắm.',
            en: "Thank you, I'll have some. ... It's delicious."
          }
        },
        {
          speakerId: 'sato',
          ja: 'あの{赤|あか}いセーターを{着|き}ている{人|ひと}はだれですか？',
          meaning: {
            vi: 'Người mặc áo len đỏ kia là ai vậy?',
            en: 'Who is that person wearing the red sweater?'
          }
        },
        {
          speakerId: 'kim',
          ja: '{眼鏡|めがね}をかけている{人|ひと}ですか？{兄|あに}です。パリの{会|かい}{社|しゃ}で{働|はたら}いています。',
          meaning: {
            vi: 'Người đeo kính ấy ạ? Anh trai tôi đấy. Anh ấy làm ở một công ty ở Paris.',
            en: "The person wearing glasses? That's my older brother. He works at a company in Paris."
          }
        },
        {
          speakerId: 'sato',
          ja: 'そうですか。すてきなセーターですね。',
          meaning: {
            vi: 'Vậy à. Áo len đẹp quá nhỉ.',
            en: "I see. That's a lovely sweater."
          }
        },
        {
          speakerId: 'kim',
          ja: 'ええ、{私|わたし}があげたセーターです。あそこで{兄|あに}といっしょに{話|はな}しましょうか？',
          meaning: {
            vi: 'Vâng, áo tôi tặng đấy. Mình ra đằng kia nói chuyện với anh ấy nhé?',
            en: "Yes, it's a sweater I gave him. Shall we go over there and talk with him?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、そうしましょう。',
          meaning: {
            vi: 'Vâng, vậy đi.',
            en: "Yes, let's."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      flashcardSentences: [
        {
          ja: 'これは{母|はは}が{作|つく}ったケーキです。',
          meaning: {
            vi: 'Đây là cái bánh mẹ tôi làm.',
            en: 'This is a cake my mother made.'
          }
        },
        {
          ja: 'パーティーに{来|こ}なかった{人|ひと}に{電|でん}{話|わ}しました。',
          meaning: {
            vi: 'Tôi đã gọi điện cho những người không đến bữa tiệc.',
            en: "I called the people who didn't come to the party."
          }
        },
        {
          ja: '{１０歳|じゅっさい}の{子|こ}どもがいます。',
          meaning: {
            vi: 'Tôi có một đứa con 10 tuổi.',
            en: 'I have a 10-year-old child.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}がよく',
          answer: '{着|き}る',
          after: 'コートです。',
          distractors: ['{着|き}ます', '{着|き}て', '{着|き}るの'],
          meaning: {
            vi: 'Đây là cái áo khoác tôi hay mặc.',
            en: 'This is a coat I often wear.'
          }
        },
        {
          before: '{家|や}{賃|ちん}が',
          answer: '{高|たか}い',
          after: 'アパートは{借|か}りません。',
          distractors: ['{高|たか}いな', '{高|たか}いの', '{高|たか}くて'],
          meaning: {
            vi: 'Tôi không thuê căn hộ có giá thuê cao.',
            en: "I won't rent an apartment with high rent."
          }
        },
        {
          before: '{親|しん}{切|せつ}',
          answer: 'な',
          after: '{人|ひと}が{好|す}きです。',
          distractors: ['の', 'だ', 'い'],
          meaning: {
            vi: 'Tôi thích người tốt bụng.',
            en: 'I like kind people.'
          }
        }
      ],
      title: {
        vi: 'Từ và câu đứng trước danh từ',
        en: 'Words and phrases before a noun'
      },
      explanation: {
        vi: 'Phần nói rõ thêm về một danh từ luôn đứng ngay trước danh từ đó, ngược với tiếng Việt. Ví dụ: {母|はは}が {作|つく}った ケーキ (cái bánh mẹ tôi làm). Trước danh từ dùng:\n- Động từ: thể thường ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}, {行|い}かなかった {人|ひと}).\n- Tính từ い: giữ nguyên ({高|たか}い {人|ひと}).\n- Tính từ な: giữ な ({親|しん}{切|せつ}な {人|ひと}).\n- Danh từ: thêm の ({１０歳|じゅっさい}の {人|ひと}).\n- Tính từ và danh từ ở dạng phủ định hoặc quá khứ: giữ nguyên thể thường, không thêm な hay の ({高|たか}くない アパート, {親|しん}{切|せつ}じゃない {人|ひと}, {学|がく}{生|せい}だった {人|ひと}).\nKhông dùng thể ます hay です trước danh từ.',
        en: 'Whatever describes a noun always comes right before it. English puts longer descriptions after the noun ("the cake my mother made"), but Japanese puts them all in front: {母|はは}が {作|つく}った ケーキ (the cake my mother made). Before a noun, use:\n- Verbs: plain form ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}, {行|い}かなかった {人|ひと}).\n- い-adjectives: no change ({高|たか}い {人|ひと}).\n- な-adjectives: keep な ({親|しん}{切|せつ}な {人|ひと}).\n- Nouns: add の ({１０歳|じゅっさい}の {人|ひと}).\n- Adjectives and nouns in the negative or the past: use the plain form as it is, without な or の ({高|たか}くない アパート, {親|しん}{切|せつ}じゃない {人|ひと}, {学|がく}{生|せい}だった {人|ひと}).\nDo not use the ます form or です before a noun.'
      },

      examples: [
        {
          ja: '{私|わたし}がよく{着|き}るコートです。',
          meaning: {
            vi: 'Đây là cái áo khoác tôi hay mặc.',
            en: 'This is a coat I often wear.'
          }
        },
        {
          ja: '{眼鏡|めがね}をかけている{人|ひと}はミラーさんです。',
          meaning: {
            vi: 'Người đang đeo kính là anh Miller.',
            en: 'The person wearing glasses is Mr. Miller.'
          }
        },
        {
          ja: '{家|や}{賃|ちん}が{高|たか}いアパートは{借|か}りません。',
          meaning: {
            vi: 'Tôi không thuê căn hộ có giá thuê cao.',
            en: "I won't rent an apartment with high rent."
          }
        },
        {
          ja: '{親|しん}{切|せつ}な{人|ひと}が{好|す}きです。',
          meaning: {
            vi: 'Tôi thích người tốt bụng.',
            en: 'I like kind people.'
          }
        },
        {
          ja: '{１０歳|じゅっさい}の{子|こ}どもがいます。',
          meaning: {
            vi: 'Tôi có một đứa con 10 tuổi.',
            en: 'I have a 10-year-old child.'
          }
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      flashcardSentences: [
        {
          ja: 'これは{駅|えき}の{前|まえ}にある{店|みせ}で{買|か}いました。',
          meaning: {
            vi: 'Cái này tôi mua ở cửa hàng trước nhà ga.',
            en: 'I bought this at the shop in front of the station.'
          }
        },
        {
          ja: '{兄|あに}が{書|か}いた{本|ほん}を{読|よ}みました。',
          meaning: {
            vi: 'Tôi đã đọc quyển sách anh trai tôi viết.',
            en: 'I read the book my older brother wrote.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'が',
          after: '{生|う}まれた{町|まち}は{小|ちい}さいです。',
          distractors: ['を', 'で', 'は'],
          meaning: {
            vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.',
            en: 'The town where I was born is small.'
          }
        },
        {
          before: 'ミラーさんが',
          answer: '{撮|と}った',
          after: '{写|しゃ}{真|しん}を{見|み}ました。',
          distractors: ['{撮|と}りた', '{撮|と}ったの', '{撮|と}りました'],
          meaning: {
            vi: 'Tôi đã xem những bức ảnh anh Miller chụp.',
            en: 'I looked at the photos Mr. Miller took.'
          }
        },
        {
          before: '{和|わ}{室|しつ}',
          answer: 'の',
          after: 'あるアパートを{見|み}せてください。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.',
            en: 'Please show me an apartment that has a Japanese-style room.'
          }
        }
      ],
      title: {
        vi: 'Cả một câu đứng trước danh từ',
        en: 'A whole sentence before a noun'
      },
      explanation: {
        vi: 'Dùng một câu để nói rõ đó là người nào, vật nào, nơi nào. Tiếng Việt đặt phần tả sau danh từ, tiếng Nhật đặt cả câu tả, ở thể thường, ngay trước danh từ.\nVí dụ: ミラーさんが {写|しゃ}{真|しん}を {撮|と}りました → ミラーさんが {撮|と}った {写|しゃ}{真|しん} (bức ảnh anh Miller chụp).\nCả cụm này dùng như một danh từ bình thường: làm chủ đề, hay đứng trước が, を, に, へ, で.\nLưu ý:\n- Chủ ngữ của câu tả dùng が, không dùng は: {私|わたし}が {生|う}まれた {町|まち}.\n- Khi が đứng ngay trước động từ hay tính từ thì có thể đổi thành の, nghĩa không đổi: {和|わ}{室|しつ}が ある アパート = {和|わ}{室|しつ}の ある アパート.\n- Nếu giữa が và động từ còn có N を thì phải giữ が: {私|わたし}が ケーキを {買|か}った {店|みせ} (tiệm tôi mua bánh). Đổi thành の sẽ ra {私|わたし}の ケーキ (bánh của tôi).',
        en: 'Use a sentence to say clearly which person, thing or place you mean. English puts the description after the noun, but Japanese puts the whole describing sentence, in the plain form, right before the noun.\nFor example: ミラーさんが {写|しゃ}{真|しん}を {撮|と}りました → ミラーさんが {撮|と}った {写|しゃ}{真|しん} (the photo Mr. Miller took).\nThe whole phrase works like an ordinary noun: it can be the topic, or come before が, を, に, へ, で.\nNote:\n- The subject of the describing sentence takes が, not は: {私|わたし}が {生|う}まれた {町|まち}.\n- When が comes right before the verb or adjective, you can change it to の with no change in meaning: {和|わ}{室|しつ}が ある アパート = {和|わ}{室|しつ}の ある アパート.\n- If there is an N を between が and the verb, you must keep が: {私|わたし}が ケーキを {買|か}った {店|みせ} (the shop where I bought the cake). With の, it would read {私|わたし}の ケーキ (my cake).'
      },

      examples: [
        {
          ja: 'ここは{私|わたし}が{住|す}んでいるアパートです。',
          meaning: {
            vi: 'Đây là căn hộ tôi đang ở.',
            en: 'This is the apartment where I live.'
          }
        },
        {
          ja: '{和|わ}{室|しつ}のあるアパートを{見|み}せてください。',
          meaning: {
            vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.',
            en: 'Please show me an apartment that has a Japanese-style room.'
          }
        },
        {
          ja: '{私|わたし}が{生|う}まれた{町|まち}は{小|ちい}さいです。',
          meaning: {
            vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.',
            en: 'The town where I was born is small.'
          }
        },
        {
          ja: 'ミラーさんが{撮|と}った{写|しゃ}{真|しん}を{見|み}ました。',
          meaning: {
            vi: 'Tôi đã xem những bức ảnh anh Miller chụp.',
            en: 'I looked at the photos Mr. Miller took.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi một người không biết tên là ai: tả người đó bằng một câu đặt trước {人|ひと}, rồi thêm は だれですか. Trả lời bằng tên.',
          en: 'To ask who someone is when you do not know their name, describe the person with a sentence before {人|ひと}, then add は だれですか. Answer with the name.'
        },
        examples: [
          {
            ja: '{帽|ぼう}{子|し}をかぶっている{人|ひと}はだれですか？',
            meaning: {
              vi: 'Người đội mũ là ai?',
              en: 'Who is the person wearing a hat?'
            },

            dialogueGroup: 'qa-22-2-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'カリナさんです。',
            meaning: {
              vi: 'Là chị Karina.',
              en: "That's Karina."
            },
            dialogueGroup: 'qa-22-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',
      flashcardSentences: [
        {
          ja: '{朝|あさ}ごはんを{食|た}べる{時|じ}{間|かん}がありません。',
          meaning: {
            vi: 'Tôi không có thời gian ăn sáng.',
            en: "I don't have time to eat breakfast."
          }
        }
      ],

      clozes: [
        {
          before: 'けさは{朝|あさ}ごはんを{食|た}べる',
          answer: '{時|じ}{間|かん}',
          after: 'がありませんでした。',
          distractors: ['{約|やく}{束|そく}', '{用|よう}{事|じ}', 'こと'],
          meaning: {
            vi: 'Sáng nay tôi không có thời gian ăn sáng.',
            en: "I didn't have time to eat breakfast this morning."
          }
        },
        {
          before: '{友|とも}{達|だち}と{映|えい}{画|が}を',
          answer: '{見|み}る',
          after: '{約|やく}{束|そく}をしました。',
          distractors: ['{見|み}ます', '{見|み}て', '{見|み}た'],
          meaning: {
            vi: 'Tôi đã hẹn đi xem phim với bạn bè.',
            en: 'I made plans to see a movie with a friend.'
          }
        },
        {
          before: '{午|ご}{後|ご}、{銀|ぎん}{行|こう}へ{行|い}く',
          answer: '{用|よう}{事|じ}',
          after: 'があります。',
          distractors: ['{時|じ}{間|かん}', '{約|やく}{束|そく}', 'こと'],
          meaning: {
            vi: 'Chiều nay tôi có việc phải ra ngân hàng.',
            en: 'I have to go to the bank this afternoon.'
          }
        }
      ],
      explanation: {
        vi: '{時|じ}{間|かん} (thời gian), {約|やく}{束|そく} (lời hẹn), {用|よう}{事|じ} (việc bận) cũng là danh từ, nên việc sẽ làm đứng ngay trước, động từ ở thể nguyên dạng:\n- V {時|じ}{間|かん}が あります: có thời gian để làm V.\n- V {約|やく}{束|そく}を します / が あります: hẹn làm V / có hẹn làm V.\n- V {用|よう}{事|じ}が あります: có việc phải làm V.',
        en: '{時|じ}{間|かん} (time), {約|やく}{束|そく} (a promise, plans with someone) and {用|よう}{事|じ} (an errand) are nouns too, so what you are going to do comes right before them, with the verb in the dictionary form:\n- V {時|じ}{間|かん}が あります: have time to do V.\n- V {約|やく}{束|そく}を します / が あります: make plans to do V / have plans to do V.\n- V {用|よう}{事|じ}が あります: have to do V (an errand).'
      },

      examples: [
        {
          ja: 'あした、スーツを{買|か}いに{行|い}く{時|じ}{間|かん}があります。',
          meaning: {
            vi: 'Ngày mai tôi có thời gian đi mua com lê.',
            en: 'I have time to go and buy a suit tomorrow.'
          }
        },
        {
          ja: '{友|とも}{達|だち}と{映|えい}{画|が}を{見|み}る{約|やく}{束|そく}をしました。',
          meaning: {
            vi: 'Tôi đã hẹn đi xem phim với bạn bè.',
            en: 'I made plans to see a movie with a friend.'
          }
        },
        {
          ja: '{午|ご}{後|ご}、{銀|ぎん}{行|こう}へ{行|い}く{用|よう}{事|じ}があります。',
          meaning: {
            vi: 'Chiều nay tôi có việc phải ra ngân hàng.',
            en: 'I have to go to the bank this afternoon.'
          }
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',
      flashcardSentences: [
        {
          ja: '{寒|さむ}い{日|ひ}はコートを{着|き}ます。',
          meaning: {
            vi: 'Những ngày lạnh tôi mặc áo khoác.',
            en: 'On cold days I wear a coat.'
          }
        },
        {
          ja: 'この{靴|くつ}をはきます。',
          meaning: {
            vi: 'Tôi đi đôi giày này.',
            en: "I'll wear these shoes."
          }
        },
        {
          ja: '{暑|あつ}い{日|ひ}は{帽|ぼう}{子|し}をかぶります。',
          meaning: {
            vi: 'Những ngày nóng tôi đội mũ.',
            en: 'On hot days I wear a hat.'
          }
        },
        {
          ja: '{車|くるま}を{運|うん}{転|てん}する{前|まえ}に、{眼鏡|めがね}をかけます。',
          meaning: {
            vi: 'Trước khi lái xe, tôi đeo kính.',
            en: 'I put on my glasses before I drive.'
          }
        }
      ],

      clozes: [
        {
          before: '{仕|し}{事|ごと}の{日|ひ}はスーツを',
          answer: '{着|き}ます',
          after: '。',
          distractors: ['はきます', 'かぶります', 'かけます'],
          meaning: {
            vi: 'Ngày đi làm tôi mặc com lê.',
            en: 'I wear a suit on work days.'
          }
        },
        {
          before: '{黒|くろ}い{靴|くつ}を',
          answer: 'はきます',
          after: '。',
          distractors: ['{着|き}ます', 'かぶります', 'かけます'],
          meaning: {
            vi: 'Tôi đi giày đen.',
            en: 'I wear black shoes.'
          }
        },
        {
          before: '{帽|ぼう}{子|し}をかぶって、{眼鏡|めがね}を',
          answer: 'かけて',
          after: '{散|さん}{歩|ぽ}します。',
          distractors: ['{着|き}て', 'はいて', 'かぶって'],
          meaning: {
            vi: 'Tôi đội mũ, đeo kính rồi đi dạo.',
            en: 'I put on a hat and glasses and take a walk.'
          }
        }
      ],
      title: {
        vi: 'Mặc, đi, đội, đeo',
        en: 'Wearing clothes'
      },
      explanation: {
        vi: 'Mỗi loại đồ đi với một động từ:\n- {着|き}ます: áo, com lê, áo khoác.\n- はきます: quần, váy, giày, tất.\n- かぶります: mũ.\n- かけます: kính.\n- します: cà vạt.\nCác động từ này chỉ hành động mặc vào. Tả người đang mặc, đang đeo thì dùng [〜て います](n5-15: V-ています (state)). Ví dụ: {眼鏡|めがね}を かけて います (đang đeo kính).',
        en: 'English uses "wear" or "put on" for everything, but Japanese has a different verb for each kind of item:\n- {着|き}ます: shirts, suits, coats.\n- はきます: pants, skirts, shoes, socks.\n- かぶります: hats.\n- かけます: glasses.\n- します: ties.\nThese verbs describe the action of putting something on. To describe what someone is wearing now, use [〜て います](n5-15: V-ています (state)). For example: {眼鏡|めがね}を かけて います (is wearing glasses).'
      },

      examples: [
        {
          ja: '{仕|し}{事|ごと}の{日|ひ}はスーツを{着|き}て、{黒|くろ}い{靴|くつ}をはきます。',
          meaning: {
            vi: 'Ngày đi làm tôi mặc com lê và đi giày đen.',
            en: 'On work days I wear a suit and black shoes.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は{帽|ぼう}{子|し}をかぶって、{眼鏡|めがね}をかけて{散|さん}{歩|ぽ}します。',
          meaning: {
            vi: 'Chủ nhật tôi đội mũ, đeo kính rồi đi dạo.',
            en: 'On Sundays I put on a hat and glasses and take a walk.'
          }
        },
        {
          ja: 'ミラーさんは{黒|くろ}いネクタイをしています。',
          meaning: {
            vi: 'Anh Miller đang đeo cà vạt đen.',
            en: 'Mr. Miller is wearing a black tie.'
          }
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      flashcardSentences: [
        {
          ja: 'そろそろ{帰|かえ}りましょうか？',
          meaning: {
            vi: 'Mình về thôi nhỉ? (rủ cùng làm)',
            en: 'Shall we head home? (suggesting you do it together)'
          }
        },
        {
          ja: 'ええ、そうしましょう。',
          meaning: {
            vi: 'Vâng, vậy đi. (trả lời câu "Mình về thôi nhỉ?")',
            en: 'Yes, let\'s. (answer to "Shall we head home?")'
          }
        }
      ],
      clozes: [
        {
          before: 'そろそろ{帰|かえ}り',
          answer: 'ましょうか',
          after: '？',
          distractors: ['たいですか', 'ましたか', 'ませんでしたか'],
          meaning: {
            vi: 'Mình về thôi nhỉ? (hỏi ý người nghe)',
            en: 'Shall we head home? (asking what the listener thinks)'
          }
        },
        {
          before: '「そろそろ{帰|かえ}りましょうか？」「ええ、',
          answer: 'そうしましょう',
          after: '。」',
          distractors: ['そうしました', 'そうです', 'そうしません'],
          meaning: {
            vi: 'Mình về thôi nhỉ? - Vâng, vậy đi.',
            en: "Shall we head home? - Yes, let's."
          }
        },
        {
          before:
            '「{駅|えき}までタクシーで{行|い}きましょうか？」「{近|ちか}いですから、{歩|ある}いて{行|い}き',
          answer: 'ましょう',
          after: '。」',
          distractors: ['ました', 'ましたか', 'ませんでした'],
          meaning: {
            vi: 'Mình đi taxi đến ga nhé? - Gần mà, mình đi bộ đi.',
            en: "Shall we take a taxi to the station? - It's close, so let's walk."
          }
        }
      ],
      explanation: {
        vi: 'Bạn đã học [V-ましょうか](n5-14: V-ましょうか) là lời đề nghị làm giúp người nghe. Mẫu này cũng dùng để rủ người nghe cùng làm việc gì đó, giống "mình ... nhé?".\nPhân biệt: chỉ người nói làm là làm giúp, cả hai cùng làm (hay câu có いっしょに) là rủ. Ví dụ: {荷|に}{物|もつ}を {持|も}ちましょうか (để tôi cầm hành lý cho) là làm giúp, いっしょに {行|い}きましょうか (mình cùng đi nhé) là rủ.\nBa cách rủ khác nhau ở chỗ người nói đoán người nghe có muốn hay không:\n- [V-ませんか](n5-6: V ませんか): không đoán trước người nghe muốn hay không, nên hỏi để người nghe tự quyết.\n- V-ましょうか: nghĩ người nghe cũng muốn, hỏi để cùng chốt, như khi đang cùng bàn nên đi đâu, làm gì.\n- [V-ましょう](n5-6: V ましょう): chốt luôn "mình ... đi", không hỏi, hay dùng để nhận lời.',
        en: 'You have learned [V-ましょうか](n5-14: V-ましょうか) as an offer to do something for the listener. The same pattern is also used to invite the listener to do something together, like "Shall we ...?".\nTo tell them apart: if only the speaker does it, it is an offer. If both do it (or the sentence has いっしょに), it is an invitation. For example: {荷|に}{物|もつ}を {持|も}ちましょうか (shall I carry your bags?) is an offer, and いっしょに {行|い}きましょうか (shall we go together?) is an invitation.\nThe three ways to invite differ in what the speaker guesses about whether the listener wants to:\n- [V-ませんか](n5-6: V ませんか): you make no guess about what the listener wants, so you ask and let them decide.\n- V-ましょうか: you think the listener wants to as well, and you ask to settle it together, as when you are discussing where to go or what to do.\n- [V-ましょう](n5-6: V ましょう): settles it right away, "Let\'s ...", without asking. It is often used to accept an invitation.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý thì nói ええ、そうしましょう (vâng, vậy đi) hoặc nhắc lại động từ với ましょう. Muốn làm cách khác thì nói lý do với [から](n5-9: 〜から、〜) rồi đề nghị lại bằng ましょう.',
          en: "To agree, say ええ、そうしましょう (yes, let's) or repeat the verb with ましょう. To do it another way, give your reason with [から](n5-9: 〜から、〜), then make your own suggestion with ましょう."
        },
        examples: [
          {
            ja: 'そろそろ{帰|かえ}りましょうか？',
            meaning: {
              vi: 'Mình về thôi nhỉ?',
              en: 'Shall we head home?'
            },

            dialogueGroup: 'qa-22-5-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、そうしましょう。',
            meaning: {
              vi: 'Vâng, vậy đi.',
              en: "Yes, let's."
            },
            dialogueGroup: 'qa-22-5-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          },
          {
            ja: '{駅|えき}までタクシーで{行|い}きましょうか？',
            meaning: {
              vi: 'Mình đi taxi đến ga nhé?',
              en: 'Shall we take a taxi to the station?'
            },

            dialogueGroup: 'qa-22-5-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{近|ちか}いですから、{歩|ある}いて{行|い}きましょう。',
            meaning: {
              vi: 'Gần mà, mình đi bộ đi.',
              en: "It's close, so let's walk."
            },

            dialogueGroup: 'qa-22-5-2',
            speaker: {
              name: 'ワット',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
