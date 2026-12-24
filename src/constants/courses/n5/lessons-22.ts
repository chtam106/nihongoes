import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 22 (plain form + N, relative clauses). */
export const n5Lesson22: Lesson = {
  id: 'lesson-22',
  number: 22,
  title: {
    en: 'The cake my mother made',
    vi: 'Cái bánh mẹ tôi làm'
  },
  focus: {
    en: 'Put a whole clause before a noun to say which person or thing you mean, talk about time, promises and errands, and say what you wear.',
    vi: 'Dùng cả một câu đứng trước danh từ để nói rõ đó là người nào, vật nào, nói về thời gian, lời hẹn, việc phải làm, và nói về việc mặc quần áo.'
  },
  vocab: [
    {
      word: '{着|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (upper body: シャツを～)',
        vi: 'mặc (áo sơ mi, áo khoác, com lê: シャツを～)'
      }
    },
    {
      word: 'はきます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (lower body: 靴を～)',
        vi: 'đi (giày, tất), mặc (quần, váy): 靴を～'
      }
    },
    {
      word: 'かぶります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (on the head: 帽子を～)',
        vi: 'đội (mũ: 帽子を～)'
      }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (on the face: 眼鏡を～)',
        vi: 'đeo (kính: 眼鏡を～)'
      }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: { en: 'to wear (a tie: ネクタイを～)', vi: 'đeo (cà vạt: ネクタイを～)' }
    },
    {
      word: '{生|う}まれます',
      partOfSpeech: 'verb',
      meaning: { en: 'to be born', vi: 'được sinh ra, chào đời' }
    },
    {
      word: 'コート',
      partOfSpeech: 'noun',
      meaning: { en: 'coat', vi: 'coat - áo khoác dài' }
    },
    {
      word: 'スーツ',
      partOfSpeech: 'noun',
      meaning: { en: 'suit', vi: 'suit - com lê, bộ vest' }
    },
    {
      word: 'セーター',
      partOfSpeech: 'noun',
      meaning: { en: 'sweater', vi: 'sweater - áo len' }
    },
    {
      word: '{帽|ぼう}{子|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'hat, cap', vi: 'mũ, nón' }
    },
    {
      word: '{眼|め}{鏡|がね}',
      partOfSpeech: 'noun',
      meaning: { en: 'glasses, spectacles', vi: 'kính, mắt kính' }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: { en: 'often', vi: 'thường xuyên, hay (làm gì đó)' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: {
        en: 'this way; this person (polite, for introductions)',
        vi: 'phía này, người này (cách nói lịch sự, hay dùng khi giới thiệu)'
      }
    },
    {
      word: '{家|や}{賃|ちん}',
      partOfSpeech: 'noun',
      meaning: { en: 'rent (for housing)', vi: 'tiền thuê nhà' }
    },
    {
      word: 'うーん',
      partOfSpeech: 'interjection',
      meaning: { en: 'hmm, let me see (thinking aloud)', vi: 'ừm, để xem (suy nghĩ)' }
    },
    {
      word: 'ダイニングキッチン',
      partOfSpeech: 'noun',
      meaning: {
        en: 'dining kitchen (combined living and kitchen)',
        vi: 'dining kitchen - bếp kết hợp phòng ăn'
      }
    },
    {
      word: '{和|わ}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'Japanese-style room', vi: 'phòng kiểu Nhật' }
    },
    {
      word: '{押|おし}{入|い}れ',
      partOfSpeech: 'noun',
      meaning: { en: 'closet (in a Japanese room)', vi: 'tủ đựng đồ (trong phòng Nhật)' }
    },
    {
      word: '{布|ふ}{団|とん}',
      partOfSpeech: 'noun',
      meaning: { en: 'futon, Japanese bedding', vi: 'futon, nệm gấp kiểu Nhật' }
    },
    {
      word: 'アパート',
      partOfSpeech: 'noun',
      meaning: {
        en: 'apartment (wooden or prefab building)',
        vi: 'apartment - căn hộ cho thuê (nhà thấp tầng, gỗ hoặc lắp ghép)'
      }
    },
    {
      word: 'ケーキ',
      partOfSpeech: 'noun',
      meaning: { en: 'cake', vi: 'cake - bánh ngọt, bánh kem' }
    },
    {
      word: 'ロボット',
      partOfSpeech: 'noun',
      meaning: { en: 'robot', vi: 'robot - rô bốt, người máy' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to look for, to search for', vi: 'tìm (đồ, người, nhà)' }
    },
    {
      word: '{都|つ}{合|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'convenience (of time or plans)',
        vi: 'giờ giấc có tiện hay không (都合がいい: tiện, rảnh lúc đó)'
      }
    },
    {
      word: 'パリ',
      partOfSpeech: 'noun',
      meaning: { en: 'Paris', vi: 'Paris' }
    },
    {
      word: 'では',
      partOfSpeech: 'conjunction',
      meaning: { en: 'well then', vi: 'vậy thì, thế thì' }
    }
  ],
  phrases: [
    {
      word: 'おめでとうございます。',
      partOfSpeech: 'expression',
      meaning: { en: 'Congratulations.', vi: 'Chúc mừng.' }
    },
    {
      word: 'うーん、どうしよう。',
      partOfSpeech: 'expression',
      meaning: { en: 'Hmm, what should I do?', vi: 'Ừm, làm sao đây?' }
    },
    {
      word: 'えーと',
      partOfSpeech: 'interjection',
      meaning: { en: 'um, let me see', vi: 'ừ, à (khi đang nghĩ)' }
    },
    {
      word: 'お{探|さが}しですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Are you looking for something? (very polite, said by staff)',
        vi: 'Anh/chị đang tìm gì ạ? (nhân viên nói rất lịch sự với khách, học cả câu)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson22-apartment',
      title: { en: 'Looking for an apartment', vi: 'Tìm căn hộ' },
      speakers: [
        { id: 'agent', name: '不動産屋', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'agent',
          ja: 'いらっしゃいませ。アパートを お{探|さが}しですか。',
          meaning: {
            en: 'Welcome. Are you looking for an apartment?',
            vi: 'Xin chào quý khách. Anh đang tìm căn hộ ạ?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{駅|えき}に {近|ちか}い アパートを {探|さが}しています。',
          meaning: {
            en: "Yes. I'm looking for an apartment near the station.",
            vi: 'Vâng. Tôi đang tìm căn hộ gần ga.'
          }
        },
        {
          speakerId: 'agent',
          ja: 'こちらは いかがですか。ダイニングキッチンと {和|わ}{室|しつ}が あります。{家|や}{賃|ちん}は 6{万|まん}{円|えん}です。',
          meaning: {
            en: 'How about this one? It has a dining kitchen and a Japanese-style room. The rent is 60,000 yen.',
            vi: 'Căn này thì sao ạ? Có bếp kết hợp phòng ăn và phòng kiểu Nhật. Tiền thuê là 60.000 yên.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん……。{押|おし}{入|い}れは {広|ひろ}いですか。',
          meaning: { en: 'Hmm... Is the closet spacious?', vi: 'Ừm... Tủ đựng đồ có rộng không?' }
        },
        {
          speakerId: 'agent',
          ja: 'はい、{広|ひろ}いですよ。きょう {見|み}に {行|い}きませんか。',
          meaning: {
            en: 'Yes, it is. Would you like to go and see it today?',
            vi: 'Có, rộng lắm ạ. Hôm nay anh đi xem luôn không?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。きょうは {友|とも}{達|だち}に {会|あ}う {約|やく}{束|そく}が あります。あしたは {都|つ}{合|ごう}が いいです。',
          meaning: {
            en: "I'm sorry. I have plans to meet a friend today. Tomorrow works for me.",
            vi: 'Xin lỗi, hôm nay tôi có hẹn gặp bạn. Ngày mai thì tôi tiện.'
          }
        },
        {
          speakerId: 'agent',
          ja: 'では、あしたの 10{時|じ}に {来|き}て ください。',
          meaning: {
            en: "Then please come at 10 o'clock tomorrow.",
            vi: 'Vậy mời anh đến lúc 10 giờ ngày mai.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson22-birthday',
      title: { en: 'Congratulations', vi: 'Chúc mừng' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'kim', name: 'キム', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、お{誕|たん}{生|じょう}{日|び} おめでとうございます。',
          meaning: { en: 'Kim, happy birthday.', vi: 'Kim, chúc mừng sinh nhật.' }
        },
        {
          speakerId: 'kim',
          ja: 'ありがとうございます。あ、ケーキですね。',
          meaning: { en: 'Thank you. Oh, a cake.', vi: 'Cảm ơn chị. A, bánh kem.' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、{私|わたし}が {作|つく}った ケーキです。どうぞ。',
          meaning: {
            en: 'Yes, I made this cake. Here you are.',
            vi: 'Vâng, bánh tôi làm đấy. Mời chị.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'いただきます。……とても おいしいです。',
          meaning: {
            en: "Thank you, I'll have some. ... It's delicious.",
            vi: 'Tôi xin phép ăn. ... Ngon lắm.'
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
          ja: 'これは {母|はは}が {作|つく}った ケーキです。',
          meaning: { en: 'This is a cake my mother made.', vi: 'Đây là chiếc bánh mẹ tôi làm.' }
        },
        {
          ja: 'パーティーに {来|こ}なかった {人|ひと}に {電|でん}{話|わ}しました。',
          meaning: {
            en: "I phoned the people who didn't come to the party.",
            vi: 'Tôi đã gọi điện cho những người không đến bữa tiệc.'
          }
        },
        {
          ja: '10{歳|さい}の {子|こ}どもが います。',
          meaning: { en: 'I have a 10-year-old child.', vi: 'Tôi có một đứa con 10 tuổi.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}が よく ',
          answer: '{着|き}る',
          after: ' コートです。',
          distractors: ['{着|き}ます', '{着|き}て', '{着|き}るの'],
          meaning: { en: 'This is the coat I often wear.', vi: 'Đây là cái áo khoác tôi hay mặc.' }
        },
        {
          before: '{家|や}{賃|ちん}が ',
          answer: '{高|たか}い',
          after: ' アパートは {借|か}りません。',
          distractors: ['{高|たか}いな', '{高|たか}いの', '{高|たか}くて'],
          meaning: {
            en: "I won't rent an apartment with high rent.",
            vi: 'Tôi không thuê căn hộ có tiền thuê nhà đắt.'
          }
        },
        {
          before: '{親|しん}{切|せつ}',
          answer: 'な',
          after: ' {人|ひと}が {好|す}きです。',
          distractors: ['の', 'だ', 'い'],
          meaning: { en: 'I like kind people.', vi: 'Tôi thích người tốt bụng.' }
        }
      ],
      highlights: [],
      title: { en: 'Describing a noun', vi: 'Từ và câu đứng trước danh từ' },
      explanation: {
        en: 'Whatever describes a noun always comes right before it: {母|はは}が {作|つく}った ケーキ is "the cake my mother made". Before the noun use:\n- Verbs: plain form ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}).\n- い-adjectives: unchanged ({高|たか}い {人|ひと}).\n- な-adjectives: keep な ({親|しん}{切|せつ}な {人|ひと}).\n- Nouns: add の (10{歳|さい}の {人|ひと}).\nDo not use the ます form or です before a noun.',
        vi: 'Phần nói rõ thêm về một danh từ luôn đứng ngay trước danh từ đó, ngược với tiếng Việt: {母|はは}が {作|つく}った ケーキ là "cái bánh mẹ tôi làm". Trước danh từ dùng:\n- Động từ: thể thường ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}).\n- Tính từ い: giữ nguyên ({高|たか}い {人|ひと}).\n- Tính từ な: giữ な ({親|しん}{切|せつ}な {人|ひと}).\n- Danh từ: thêm の (10{歳|さい}の {人|ひと}).\nKhông dùng thể ます hay です trước danh từ.'
      },

      examples: [
        {
          ja: '{私|わたし}が よく {着|き}る コートです。',
          meaning: { en: 'This is the coat I often wear.', vi: 'Đây là cái áo khoác tôi hay mặc.' }
        },
        {
          ja: '{眼|め}{鏡|がね}を かけている {人|ひと}は ミラーさんです。',
          meaning: {
            en: 'The person wearing glasses is Mr. Miller.',
            vi: 'Người đang đeo kính là anh Miller.'
          }
        },
        {
          ja: '{家|や}{賃|ちん}が {高|たか}い アパートは {借|か}りません。',
          meaning: {
            en: 'I will not rent an apartment with high rent.',
            vi: 'Tôi không thuê căn hộ có tiền thuê cao.'
          }
        },
        {
          ja: '{親|しん}{切|せつ}な {人|ひと}が {好|す}きです。',
          meaning: { en: 'I like kind people.', vi: 'Tôi thích người tốt bụng.' }
        },
        {
          ja: '10{歳|さい}の {子|こ}どもが います。',
          meaning: { en: 'I have a 10-year-old child.', vi: 'Tôi có một đứa con 10 tuổi.' }
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の {前|まえ}に ある {店|みせ}で {買|か}いました。',
          meaning: {
            en: 'I bought it at the shop in front of the station.',
            vi: 'Tôi đã mua nó ở cửa hàng trước nhà ga.'
          }
        },
        {
          ja: '{兄|あに}が {書|か}いた {本|ほん}を {読|よ}みました。',
          meaning: {
            en: 'I read the book my older brother wrote.',
            vi: 'Tôi đã đọc cuốn sách anh trai tôi viết.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'が',
          after: ' {生|う}まれた {町|まち}は {小|ちい}さいです。',
          distractors: ['を', 'で', 'は'],
          meaning: {
            en: 'The town where I was born is small.',
            vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.'
          }
        },
        {
          before: 'ミラーさんが ',
          answer: '{撮|と}った',
          after: ' {写|しゃ}{真|しん}を {見|み}ました。',
          distractors: ['{撮|と}りた', '{撮|と}ったの', '{撮|と}りました'],
          meaning: {
            en: 'I saw the photo Mr. Miller took.',
            vi: 'Tôi đã xem bức ảnh anh Miller chụp.'
          }
        },
        {
          before: '{和|わ}{室|しつ}',
          answer: 'の',
          after: ' ある アパートを {見|み}せて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'Please show me an apartment with a Japanese-style room.',
            vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.'
          }
        }
      ],
      highlights: [],
      title: { en: 'Relative clauses', vi: 'Cả một câu đứng trước danh từ' },
      explanation: {
        en: 'A whole clause in plain form can also come before a noun to say which person, thing or place it is: {私|わたし}が {生|う}まれた {町|まち} is "the town where I was born". The whole group works like any other noun: as the topic, or before を, に, へ, で.\nThe subject inside the clause takes が, not は. This が can change to の with the same meaning: {和|わ}{室|しつ}の ある アパート = {和|わ}{室|しつ}が ある アパート.',
        vi: 'Cả một câu ở thể thường cũng có thể đứng trước danh từ để nói rõ đó là người nào, vật nào, nơi nào: {私|わたし}が {生|う}まれた {町|まち} là "thị trấn nơi tôi sinh ra". Cả cụm này dùng như một danh từ bình thường: làm chủ đề, hay đứng trước を, に, へ, で.\nChủ ngữ của câu đứng trước danh từ dùng が, không dùng は. が này có thể đổi thành の mà nghĩa không đổi: {和|わ}{室|しつ}の ある アパート = {和|わ}{室|しつ}が ある アパート.'
      },

      examples: [
        {
          ja: 'こちらは {私|わたし}が {住|す}んで いる アパートです。',
          meaning: {
            en: 'This is the apartment where I live.',
            vi: 'Đây là căn hộ tôi đang ở.'
          }
        },
        {
          ja: '{和|わ}{室|しつ}の ある アパートを {見|み}せて ください。',
          meaning: {
            en: 'Please show me an apartment that has a Japanese-style room.',
            vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.'
          }
        },
        {
          ja: '{私|わたし}が {生|う}まれた {町|まち}は {小|ちい}さいです。',
          meaning: {
            en: 'The town where I was born is small.',
            vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.'
          }
        },
        {
          ja: 'ミラーさんが {撮|と}った {写|しゃ}{真|しん}を {見|み}ました。',
          meaning: {
            en: 'I looked at the photos Mr. Miller took.',
            vi: 'Tôi đã xem những bức ảnh anh Miller chụp.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{帽|ぼう}{子|し}を かぶっている {人|ひと}は だれですか。',
            meaning: { en: 'Who is the person wearing a hat?', vi: 'Người đội mũ là ai?' },

            dialogueGroup: 'qa-22-2-1'
          },
          {
            ja: '……カリナさんです。',
            meaning: { en: "...That's Karina.", vi: '...Là chị Karina.' },
            dialogueGroup: 'qa-22-2-1'
          }
        ]
      }
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',
      flashcardSentences: [
        {
          ja: '{朝|あさ}ごはんを {食|た}べる {時|じ}{間|かん}が ありません。',
          meaning: {
            en: "I don't have time to eat breakfast.",
            vi: 'Tôi không có thời gian ăn sáng.'
          }
        }
      ],

      clozes: [
        {
          before: '{今|け}{朝|さ}は {朝|あさ}ごはんを {食|た}べる ',
          answer: '{時|じ}{間|かん}',
          after: 'が ありませんでした。',
          distractors: ['{約|やく}{束|そく}', '{用|よう}{事|じ}', 'こと'],
          meaning: {
            en: "I didn't have time to eat breakfast this morning.",
            vi: 'Sáng nay tôi không có thời gian ăn sáng.'
          }
        },
        {
          before: '{友|とも}{達|だち}と {映|えい}{画|が}を ',
          answer: '{見|み}る',
          after: ' {約|やく}{束|そく}を しました。',
          distractors: ['{見|み}ます', '{見|み}て', '{見|み}た'],
          meaning: {
            en: 'I made plans to see a movie with friends.',
            vi: 'Tôi đã hẹn đi xem phim với bạn bè.'
          }
        },
        {
          before: '{午|ご}{後|ご} {銀|ぎん}{行|こう}へ {行|い}く ',
          answer: '{用|よう}{事|じ}',
          after: 'が あります。',
          distractors: ['{時|じ}{間|かん}', '{約|やく}{束|そく}', 'こと'],
          meaning: {
            en: 'I have to go to the bank this afternoon.',
            vi: 'Chiều nay tôi có việc phải ra ngân hàng.'
          }
        }
      ],
      highlights: ['時間', '約束', '用事'],
      title: {
        en: 'Time, promises, and errands (V＋時間/約束/用事)',
        vi: 'Thời gian, lời hẹn, việc cần làm (V＋時間/約束/用事)'
      },
      explanation: {
        en: '{時|じ}{間|かん} (time), {約|やく}{束|そく} (promise, plans) and {用|よう}{事|じ} (errand) are nouns too, so what you will do comes right before them, with the verb in dictionary form:\n- V {時|じ}{間|かん}が あります: have time to do V.\n- V {約|やく}{束|そく}を します / が あります: promise / have plans to do V.\n- V {用|よう}{事|じ}が あります: have to do V (an errand).',
        vi: '{時|じ}{間|かん} (thời gian), {約|やく}{束|そく} (lời hẹn), {用|よう}{事|じ} (việc bận) cũng là danh từ, nên việc sẽ làm đứng ngay trước, động từ ở thể nguyên dạng:\n- V {時|じ}{間|かん}が あります: có thời gian để làm V.\n- V {約|やく}{束|そく}を します / が あります: hẹn làm V / có hẹn làm V.\n- V {用|よう}{事|じ}が あります: có việc phải làm V.'
      },

      examples: [
        {
          ja: '{明|あ}{日|した} スーツを {買|か}いに {行|い}く {時|じ}{間|かん}が あります。',
          meaning: {
            en: 'I have time to go and buy a suit tomorrow.',
            vi: 'Ngày mai tôi có thời gian đi mua com lê.'
          }
        },
        {
          ja: '{友|とも}{達|だち}と {映|えい}{画|が}を {見|み}る {約|やく}{束|そく}を しました。',
          meaning: {
            en: 'I made plans to see a movie with friends.',
            vi: 'Tôi đã hẹn đi xem phim với bạn bè.'
          }
        },
        {
          ja: '{午|ご}{後|ご} {銀|ぎん}{行|こう}へ {行|い}く {用|よう}{事|じ}が あります。',
          meaning: {
            en: 'I have to go to the bank this afternoon.',
            vi: 'Chiều nay tôi có việc phải ra ngân hàng.'
          }
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',
      flashcardSentences: [
        {
          ja: '{寒|さむ}い {日|ひ}は コートを {着|き}ます。',
          meaning: { en: 'On cold days I wear a coat.', vi: 'Những ngày lạnh tôi mặc áo khoác.' }
        },
        {
          ja: 'この {靴|くつ}を はきます。',
          meaning: { en: "I'll wear these shoes.", vi: 'Tôi đi đôi giày này.' }
        },
        {
          ja: '{暑|あつ}い {日|ひ}は {帽|ぼう}{子|し}を かぶります。',
          meaning: { en: 'On hot days I wear a hat.', vi: 'Những ngày nóng tôi đội mũ.' }
        },
        {
          ja: '{車|くるま}を {運|うん}{転|てん}する {前|まえ}に、{眼|め}{鏡|がね}を かけます。',
          meaning: {
            en: 'Before driving, I put on my glasses.',
            vi: 'Trước khi lái xe, tôi đeo kính.'
          }
        }
      ],

      clozes: [
        {
          before: '{仕|し}{事|ごと}の {日|ひ}は スーツを ',
          answer: '{着|き}ます',
          after: '。',
          distractors: ['はきます', 'かぶります', 'かけます'],
          meaning: { en: 'I wear a suit on work days.', vi: 'Ngày đi làm tôi mặc com lê.' }
        },
        {
          before: '{黒|くろ}い {靴|くつ}を ',
          answer: 'はきます',
          after: '。',
          distractors: ['{着|き}ます', 'かぶります', 'かけます'],
          meaning: { en: 'I put on black shoes.', vi: 'Tôi đi giày đen.' }
        },
        {
          before: '{帽|ぼう}{子|し}を かぶって、{眼|め}{鏡|がね}を ',
          answer: 'かけて',
          after: ' {散|さん}{歩|ぽ}します。',
          distractors: ['{着|き}て', 'はいて', 'かぶって'],
          meaning: {
            en: 'I put on a hat and glasses and go for a walk.',
            vi: 'Tôi đội mũ, đeo kính rồi đi dạo.'
          }
        }
      ],
      highlights: ['を', '着ます', 'はきます', 'かぶります', 'かけます'],
      title: {
        en: 'Wearing clothes',
        vi: 'Mặc, đi, đội, đeo'
      },
      explanation: {
        en: 'Each kind of item has its own verb:\n- {着|き}ます: shirts, suits, coats.\n- はきます: trousers, skirts, shoes, socks.\n- かぶります: hats.\n- かけます: glasses.\n- します: ties.\nThese verbs mean the act of putting something on. To describe what someone has on, use ～て います: {眼|め}{鏡|がね}を かけて います (is wearing glasses).',
        vi: 'Mỗi loại đồ đi với một động từ:\n- {着|き}ます: áo, com lê, áo khoác.\n- はきます: quần, váy, giày, tất.\n- かぶります: mũ.\n- かけます: kính.\n- します: cà vạt.\nCác động từ này chỉ hành động mặc vào. Tả người đang mặc, đang đeo thì dùng ～て います: {眼|め}{鏡|がね}を かけて います (đang đeo kính).'
      },

      examples: [
        {
          ja: '{仕|し}{事|ごと}の {日|ひ}は スーツを {着|き}て、{黒|くろ}い {靴|くつ}を はきます。',
          meaning: {
            en: 'On work days I wear a suit and black shoes.',
            vi: 'Ngày đi làm tôi mặc com lê và đi giày đen.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は {帽|ぼう}{子|し}を かぶって、{眼|め}{鏡|がね}を かけて {散|さん}{歩|ぽ}します。',
          meaning: {
            en: 'On Sundays I take a walk wearing a hat and glasses.',
            vi: 'Chủ nhật tôi đội mũ, đeo kính rồi đi dạo.'
          }
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      flashcardSentences: [
        {
          ja: 'そろそろ {帰|かえ}りましょうか。',
          meaning: {
            en: 'Shall we head home? (suggesting doing it together)',
            vi: 'Chúng ta về thôi nhỉ? (rủ cùng làm)'
          }
        },
        {
          ja: 'ええ、そうしましょう。',
          meaning: {
            en: 'Yes, let\'s. (answer to "Shall we head home?")',
            vi: 'Vâng, làm vậy đi. (trả lời câu "Chúng ta về thôi nhỉ?")'
          }
        }
      ],
      clozes: [
        {
          before: 'そろそろ {帰|かえ}り',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ますか', 'ました'],
          meaning: {
            en: 'Shall we head home? (asking the listener)',
            vi: 'Chúng ta về thôi nhỉ? (hỏi ý người nghe)'
          }
        },
        {
          before: '「そろそろ {帰|かえ}りましょうか。」「ええ、',
          answer: 'そうしましょう',
          after: '。」',
          distractors: ['そうしましょうか', 'そうです', 'そうしません'],
          meaning: {
            en: "Shall we head home? - Yes, let's.",
            vi: 'Chúng ta về thôi nhỉ? - Ừ, về thôi.'
          }
        },
        {
          before: '{駅|えき}まで タクシーで {行|い}き',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ますか', 'ました', 'ません'],
          meaning: {
            en: 'Shall we take a taxi to the station? (asking the listener)',
            vi: 'Chúng ta đi taxi đến ga nhé? (hỏi ý người nghe)'
          }
        }
      ],
      highlights: ['ましょうか'],
      title: { en: 'Shall we...?', vi: 'Chúng ta ... nhé?' },
      explanation: {
        en: 'In Lesson 14, V-ましょうか offers to do something for the listener. It can also suggest doing something together, like "Shall we ...?". V-ませんか (Lesson 6) asks whether the listener wants to, while V-ましょうか is used when you are fairly sure they do.',
        vi: 'Ở bài 14, V-ましょうか là lời đề nghị làm giúp người nghe. Mẫu này cũng dùng để rủ người nghe cùng làm việc gì đó, giống "mình ... nhé?". Khác với V-ませんか (bài 6): V-ませんか hỏi xem người nghe có muốn không, còn V-ましょうか dùng khi gần như chắc người nghe cũng muốn.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'To agree, say ええ、そうしましょう (yes, let us do that) or repeat the verb with ましょう.',
          vi: 'Đồng ý thì nói ええ、そうしましょう (vâng, làm vậy đi) hoặc nhắc lại động từ với ましょう.'
        },
        examples: [
          {
            ja: 'そろそろ {帰|かえ}りましょうか。',
            meaning: { en: 'Shall we head home?', vi: 'Chúng ta về thôi nhỉ?' },

            dialogueGroup: 'qa-22-5-1'
          },
          {
            ja: 'ええ、そうしましょう。',
            meaning: { en: "Yes, let's.", vi: 'Vâng, về thôi.' },
            dialogueGroup: 'qa-22-5-1'
          },
          {
            ja: '{駅|えき}まで タクシーで {行|い}きましょうか。',
            meaning: { en: 'Shall we take a taxi to the station?', vi: 'Mình đi taxi đến ga nhé?' },

            dialogueGroup: 'qa-22-5-2'
          },
          {
            ja: '……{近|ちか}いですから、{歩|ある}いて {行|い}きましょう。',
            meaning: { en: "...It's close, so let's walk.", vi: '...Gần mà, mình đi bộ đi.' },

            dialogueGroup: 'qa-22-5-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson22-clothes',
      title: { en: "Mr. Miller's clothes", vi: 'Quần áo của anh Miller' },
      titleJa: 'ミラーさんの {服|ふく}',
      lines: [
        {
          ja: 'ミラーさんは {毎|まい}{朝|あさ} 6{時|じ}に {起|お}きて、スーツを {着|き}ます。',
          meaning: {
            en: 'Mr. Miller gets up at 6 every morning and puts on a suit.',
            vi: 'Sáng nào anh Miller cũng dậy lúc 6 giờ rồi mặc com lê.'
          }
        },
        {
          ja: '{冬|ふゆ}は セーターと コートも {着|き}ます。コートは {去|きょ}{年|ねん} パリで {買|か}った ものです。',
          meaning: {
            en: 'In winter he also wears a sweater and a coat. The coat is one he bought in Paris last year.',
            vi: 'Mùa đông anh ấy mặc thêm áo len và áo khoác. Áo khoác là đồ anh ấy mua ở Paris năm ngoái.'
          }
        },
        {
          ja: '{会|かい}{社|しゃ}では いつも {眼|め}{鏡|がね}を かけて いますが、{休|やす}みの {日|ひ}は かけません。',
          meaning: {
            en: 'He always wears glasses at the office, but not on his days off.',
            vi: 'Ở công ty anh ấy luôn đeo kính, nhưng ngày nghỉ thì không đeo.'
          }
        },
        {
          ja: '{休|やす}みの {日|ひ}は よく {帽|ぼう}{子|し}を かぶって、{散|さん}{歩|ぽ}します。',
          meaning: {
            en: 'On his days off he often puts on a hat and takes a walk.',
            vi: 'Ngày nghỉ anh ấy hay đội mũ đi dạo.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What time does Mr. Miller get up?', vi: 'Anh Miller dậy lúc mấy giờ?' },
          ja: 'ミラーさんは {何|なん}{時|じ}に {起|お}きますか。',
          choices: [
            { id: 'a', label: { en: '6:00', vi: '6 giờ' }, ja: '6{時|じ}' },
            { id: 'b', label: { en: '7:00', vi: '7 giờ' }, ja: '7{時|じ}' },
            { id: 'c', label: { en: '8:00', vi: '8 giờ' }, ja: '8{時|じ}' },
            { id: 'd', label: { en: '9:00', vi: '9 giờ' }, ja: '9{時|じ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did he buy in Paris?', vi: 'Anh ấy đã mua gì ở Paris?' },
          ja: 'パリで {買|か}った ものは {何|なん}ですか。',
          choices: [
            { id: 'a', label: { en: 'A coat', vi: 'Áo khoác' }, ja: 'コート' },
            { id: 'b', label: { en: 'A sweater', vi: 'Áo len' }, ja: 'セーター' },
            { id: 'c', label: { en: 'A suit', vi: 'Com lê' }, ja: 'スーツ' },
            { id: 'd', label: { en: 'A hat', vi: 'Mũ' }, ja: '{帽|ぼう}{子|し}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What does he often wear on his days off?',
            vi: 'Ngày nghỉ anh ấy hay đội gì?'
          },
          ja: '{休|やす}みの {日|ひ}に よく かぶる ものは {何|なん}ですか。',
          choices: [
            { id: 'a', label: { en: 'A hat', vi: 'Mũ' }, ja: '{帽|ぼう}{子|し}' },
            { id: 'b', label: { en: 'Glasses', vi: 'Kính' }, ja: '{眼|め}{鏡|がね}' },
            { id: 'c', label: { en: 'A coat', vi: 'Áo khoác' }, ja: 'コート' },
            { id: 'd', label: { en: 'Shoes', vi: 'Giày' }, ja: '{靴|くつ}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson22-housing',
      title: { en: 'The place I want to live in', vi: 'Chỗ tôi muốn ở' },
      titleJa: '{住|す}みたい ところ',
      lines: [
        {
          ja: '{私|わたし}は {家|や}{賃|ちん}が {安|やす}い アパートを {探|さが}しています。',
          meaning: {
            en: 'I am looking for an apartment with low rent.',
            vi: 'Tôi đang tìm căn hộ có tiền thuê rẻ.'
          }
        },
        {
          ja: '{和|わ}{室|しつ}が あって、{押|おし}{入|い}れが {大|おお}きい アパートが いいです。{押|おし}{入|い}れに {布|ふ}{団|とん}を {入|い}れますから。',
          meaning: {
            en: 'I would like one with a Japanese-style room and a large closet, because I will keep my futon in the closet.',
            vi: 'Tôi muốn căn hộ có phòng kiểu Nhật và tủ đựng đồ rộng, vì tôi sẽ cất nệm futon trong tủ.'
          }
        },
        {
          ja: '{駅|えき}に {近|ちか}い アパートは {家|や}{賃|ちん}が {高|たか}いですから、{借|か}りません。',
          meaning: {
            en: 'The rent is high for apartments near the station, so I will not rent one.',
            vi: 'Căn hộ gần ga thì tiền thuê cao nên tôi không thuê.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What kind of apartment is the writer looking for?',
            vi: 'Người viết đang tìm căn hộ như thế nào?'
          },
          ja: 'どんな アパートを {探|さが}していますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'One with low rent', vi: 'Căn hộ có tiền thuê rẻ' },
              ja: '{家|や}{賃|ちん}が {安|やす}い アパート'
            },
            {
              id: 'b',
              label: { en: 'One near the station', vi: 'Căn hộ gần ga' },
              ja: '{駅|えき}に {近|ちか}い アパート'
            },
            {
              id: 'c',
              label: { en: 'One with no closet', vi: 'Căn hộ không có tủ đựng đồ' },
              ja: '{押|おし}{入|い}れが ない アパート'
            },
            {
              id: 'd',
              label: { en: 'One with high rent', vi: 'Căn hộ có tiền thuê cao' },
              ja: '{家|や}{賃|ちん}が {高|たか}い アパート'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What will go in the closet?', vi: 'Người viết cất gì trong tủ?' },
          ja: '{押|おし}{入|い}れに {何|なに}を {入|い}れますか。',
          choices: [
            { id: 'a', label: { en: 'A futon', vi: 'Nệm futon' }, ja: '{布|ふ}{団|とん}' },
            { id: 'b', label: { en: 'A coat', vi: 'Áo khoác' }, ja: 'コート' },
            { id: 'c', label: { en: 'A hat', vi: 'Mũ' }, ja: '{帽|ぼう}{子|し}' },
            { id: 'd', label: { en: 'A robot', vi: 'Rô bốt' }, ja: 'ロボット' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Housing terms', vi: 'Từ vựng về nhà ở' },
      includeInQuiz: false,
      intro: {
        en: 'Common words for rooms and fixtures in Japanese homes.',
        vi: 'Từ thường gặp về phòng và đồ dùng trong nhà Nhật.'
      },
      items: [
        {
          word: 'リビング',
          partOfSpeech: 'noun',
          meaning: { en: 'living room', vi: 'living - phòng khách' }
        },
        {
          word: '{寝|しん}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'bedroom', vi: 'phòng ngủ' }
        },
        {
          word: '{台|だい}{所|どころ}',
          partOfSpeech: 'noun',
          meaning: { en: 'kitchen', vi: 'bếp, nhà bếp' }
        },
        {
          word: '{風|ふ}{呂|ろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'bath, bathtub', vi: 'bồn tắm, phòng tắm' }
        },
        {
          word: 'トイレ',
          partOfSpeech: 'noun',
          meaning: { en: 'toilet, restroom', vi: 'toilet - nhà vệ sinh' }
        },
        {
          word: '{玄|げん}{関|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'entryway, genkan', vi: 'lối vào, sảnh cửa' }
        },
        {
          word: 'ベランダ',
          partOfSpeech: 'noun',
          meaning: { en: 'balcony, veranda', vi: 'veranda - ban công' }
        },
        {
          word: 'エアコン',
          partOfSpeech: 'noun',
          meaning: { en: 'air conditioner', vi: 'air conditioner - máy lạnh, điều hòa' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Clothes', vi: 'Quần áo' },
      includeInQuiz: false,
      items: [
        {
          word: 'スーツ',
          partOfSpeech: 'noun',
          meaning: { en: 'suit', vi: 'suit - com lê, bộ vest' }
        },
        {
          word: 'ワンピース',
          partOfSpeech: 'noun',
          meaning: { en: 'dress', vi: 'one-piece - váy liền thân' }
        },
        {
          word: '{上|うわ}{着|ぎ}',
          partOfSpeech: 'noun',
          meaning: { en: 'jacket', vi: 'áo khoác (mặc ngoài)' }
        },
        {
          word: 'ズボン',
          partOfSpeech: 'noun',
          meaning: { en: 'trousers', vi: 'quần dài' }
        },
        {
          word: 'パンツ',
          partOfSpeech: 'noun',
          meaning: { en: 'trousers, pants', vi: 'pants - quần dài' }
        },
        {
          word: 'ジーンズ',
          partOfSpeech: 'noun',
          meaning: { en: 'jeans', vi: 'jeans - quần bò, quần jean' }
        },
        {
          word: 'スカート',
          partOfSpeech: 'noun',
          meaning: { en: 'skirt', vi: 'skirt - váy, chân váy' }
        },
        {
          word: 'ブラウス',
          partOfSpeech: 'noun',
          meaning: { en: 'blouse', vi: 'blouse - áo sơ mi nữ' }
        },
        {
          word: 'ワイシャツ',
          partOfSpeech: 'noun',
          meaning: { en: 'dress shirt', vi: 'white shirt - áo sơ mi (thường màu trắng)' }
        },
        {
          word: 'セーター',
          partOfSpeech: 'noun',
          meaning: { en: 'sweater', vi: 'sweater - áo len' }
        },
        {
          word: 'マフラー',
          partOfSpeech: 'noun',
          meaning: { en: 'scarf', vi: 'muffler - khăn quàng cổ' }
        },
        {
          word: '{手|て}{袋|ぶくろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'gloves', vi: 'găng tay' }
        },
        {
          word: '{下|した}{着|ぎ}',
          partOfSpeech: 'noun',
          meaning: { en: 'underwear', vi: 'đồ lót' }
        },
        {
          word: 'くつした',
          partOfSpeech: 'noun',
          meaning: { en: 'socks', vi: 'tất, vớ' }
        },
        {
          word: 'パンティーストッキング',
          partOfSpeech: 'noun',
          meaning: { en: 'tights, pantyhose', vi: 'panty stocking - quần tất' }
        },
        {
          word: '{着|き}{物|もの}',
          partOfSpeech: 'noun',
          meaning: { en: 'kimono', vi: 'kimono' }
        },
        {
          word: '{帯|おび}',
          partOfSpeech: 'noun',
          meaning: { en: 'obi (kimono sash)', vi: 'đai (thắt quanh kimono)' }
        },
        {
          word: 'オーバーコート',
          partOfSpeech: 'noun',
          meaning: { en: 'overcoat', vi: 'overcoat - áo choàng, áo khoác dài' }
        },
        {
          word: 'レインコート',
          partOfSpeech: 'noun',
          meaning: { en: 'raincoat', vi: 'raincoat - áo mưa' }
        },
        {
          word: 'ネクタイ',
          partOfSpeech: 'noun',
          meaning: { en: 'tie', vi: 'necktie - cà vạt' }
        },
        {
          word: 'ベルト',
          partOfSpeech: 'noun',
          meaning: { en: 'belt', vi: 'belt - thắt lưng' }
        },
        {
          word: 'ハイヒール',
          partOfSpeech: 'noun',
          meaning: { en: 'high heels', vi: 'high heels - giày cao gót' }
        },
        {
          word: 'ブーツ',
          partOfSpeech: 'noun',
          meaning: { en: 'boots', vi: 'boots - ủng, giày cao cổ' }
        },
        {
          word: '{運|うん}{動|どう}{靴|ぐつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'sneakers', vi: 'giày thể thao' }
        },
        {
          word: 'ぞうり',
          partOfSpeech: 'noun',
          meaning: { en: 'zori (sandals worn with a kimono)', vi: 'dép zori (đi với kimono)' }
        },
        {
          word: 'たび',
          partOfSpeech: 'noun',
          meaning: { en: 'tabi (socks worn with a kimono)', vi: 'tất tabi (đi với kimono)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{万|ばん}{里|り}の{長|ちょう}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'the Great Wall of China', vi: 'Vạn Lý Trường Thành' }
        }
      ]
    }
  ]
};
