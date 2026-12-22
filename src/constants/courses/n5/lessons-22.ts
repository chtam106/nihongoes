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
    en: 'Modify nouns with plain-form verbs and adjectives, use relative clauses, and talk about time, promises, and errands with dictionary-form verbs.',
    vi: 'Bổ nghĩa danh từ bằng động từ và tính từ thể thường, dùng mệnh đề quan hệ, và nói về thời gian, lời hẹn, việc cần làm với thể từ điển.'
  },
  vocab: [
    {
      word: '{着|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (upper body: シャツを～)',
        vi: 'mặc (phần trên: シャツを～)'
      }
    },
    {
      word: 'はきます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (lower body: 靴を～)',
        vi: 'mặc, đi (phần dưới: 靴を～)'
      }
    },
    {
      word: 'かぶります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (on the head: 帽子を～)',
        vi: 'đội, đeo (trên đầu: 帽子を～)'
      }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to put on, to wear (on the face: 眼鏡を～)',
        vi: 'đeo (trên mặt: 眼鏡を～)'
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
      meaning: { en: 'to be born', vi: 'sinh ra, được sinh ra' }
    },
    {
      word: 'コート',
      partOfSpeech: 'noun',
      meaning: { en: 'coat', vi: 'coat - áo khoác' }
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
      word: 'おめでとうございます',
      partOfSpeech: 'expression',
      meaning: { en: 'Congratulations.', vi: 'Chúc mừng.' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: {
        en: 'this way; this person (polite, for introductions)',
        vi: 'phía này, người này (lịch sự, giới thiệu)'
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
        vi: 'apartment - căn hộ (nhà gỗ, nhà lắp ghép)'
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
      word: '{都|つ}{合|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'convenience (of time or plans)',
        vi: 'sự thuận tiện (về thời gian, lịch hẹn)'
      }
    },
    {
      word: 'パリ',
      partOfSpeech: 'noun',
      meaning: { en: 'Paris', vi: 'Paris' }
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
      meaning: { en: 'Are you looking for something?', vi: 'Anh/chị đang tìm gì ạ?' }
    },
    {
      word: 'では',
      partOfSpeech: 'conjunction',
      meaning: { en: 'well then', vi: 'vậy thì, thế thì' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson22-apartment',
      title: { en: 'Looking at an apartment', vi: 'Xem căn hộ' },
      speakers: [
        { id: 'agent', name: '不動産屋', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'agent',
          ja: 'こちらが アパートです。{家|や}{賃|ちん}は 6{万|まん}{円|えん}です。',
          meaning: {
            en: 'This is the apartment. The rent is 60,000 yen.',
            vi: 'Đây là căn hộ. Tiền thuê là 6 vạn yên.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん、いいですね。{和|わ}{室|しつ}は ありますか。',
          meaning: {
            en: 'Hmm, nice. Is there a Japanese-style room?',
            vi: 'Ừm, đẹp đấy. Có phòng kiểu Nhật không?'
          }
        },
        {
          speakerId: 'agent',
          ja: 'はい、6{畳|じょう}の {和|わ}{室|しつ}が あります。{押|お}{入|い}れも {広|ひろ}いです。',
          meaning: {
            en: 'Yes, there is a six-mat Japanese room. The closet is spacious too.',
            vi: 'Có, có phòng kiểu Nhật 6 tấm. Tủ đựng cũng rộng.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ダイニングキッチンは {明|あか}るい {部|へ}{屋|や}ですね。',
          meaning: {
            en: 'The dining kitchen is a bright room, is it not?',
            vi: 'Bếp kết hợp phòng ăn là phòng sáng nhỉ.'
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
          meaning: {
            en: 'Kim, happy birthday. Congratulations.',
            vi: 'Kim, chúc mừng sinh nhật.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'ありがとうございます。{私|わたし}は パリで {生|う}まれました。',
          meaning: {
            en: 'Thank you. I was born in Paris.',
            vi: 'Cảm ơn. Tôi sinh ra ở Paris.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'そうですか。パリは きれいな {町|まち}ですね。',
          meaning: {
            en: 'Is that so? Paris is a beautiful city.',
            vi: 'Thế à. Paris là một thành phố đẹp nhỉ.'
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
          ja: '10{歳|さい}の {娘|むすめ}が います。',
          meaning: { en: 'I have a 10-year-old daughter.', vi: 'Tôi có một con gái 10 tuổi.' }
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
      title: { en: 'Modifying nouns (普通形＋N)', vi: 'Bổ nghĩa danh từ (普通形＋N)' },
      explanation: {
        en: 'A word or clause that describes a noun always comes right before it. Inside the clause:\n- Verbs: plain form ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}).\n- い-adjectives: unchanged ({高|たか}い {人|ひと}).\n- な-adjectives: keep な ({親|しん}{切|せつ}な {人|ひと}).\n- Nouns: add の (10{歳|さい}の {人|ひと}).',
        vi: 'Từ hay mệnh đề bổ nghĩa luôn đứng ngay trước danh từ. Trong mệnh đề:\n- Động từ: thể thường ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}).\n- Tính từ い: giữ nguyên ({高|たか}い {人|ひと}).\n- Tính từ な: giữ な ({親|しん}{切|せつ}な {人|ひと}).\n- Danh từ: thêm の (10{歳|さい}の {人|ひと}).'
      },

      examples: [
        {
          ja: '{私|わたし}が よく {着|き}る コートです。',
          meaning: { en: 'This is the coat I often wear.', vi: 'Đây là áo khoác tôi hay mặc.' }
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
            vi: 'Tôi không thuê căn hộ tiền thuê cao.'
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
          after: ' ある {部|へ}{屋|や}を {見|み}せて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'Please show me a place with a Japanese-style room.',
            vi: 'Cho tôi xem căn phòng có phòng kiểu Nhật.'
          }
        }
      ],
      highlights: [],
      title: { en: 'Relative clauses', vi: 'Mệnh đề quan hệ' },
      explanation: {
        en: 'A clause in plain form before a noun works like "who/which/that" in English. A noun with a clause in front works like any other noun: as the subject, as the object, or before に and へ. The subject inside the clause takes が, not は ({私|わたし}が {生|う}まれた {町|まち}).',
        vi: 'Mệnh đề ở thể thường đứng trước danh từ để bổ nghĩa, giống "người/cái mà..." trong tiếng Việt. Danh từ có mệnh đề bổ nghĩa đứng trước dùng như mọi danh từ khác: làm chủ ngữ, tân ngữ, hay đứng trước に, へ. Chủ ngữ trong mệnh đề đánh dấu bằng が, không dùng は ({私|わたし}が {生|う}まれた {町|まち}).'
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
          ja: '{和|わ}{室|しつ}の ある {部|へ}{屋|や}を {見|み}せて ください。',
          meaning: {
            en: 'Please show me a place that has a Japanese-style room.',
            vi: 'Cho tôi xem căn có phòng kiểu Nhật.'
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
          before: '{来|らい}{週|しゅう} {引|ひ}っ{越|こ}しの ',
          answer: '{用|よう}{事|じ}',
          after: 'が あります。',
          distractors: ['{時|じ}{間|かん}', '{約|やく}{束|そく}', 'こと'],
          meaning: {
            en: 'Next week I have the move to take care of.',
            vi: 'Tuần sau tôi có việc chuyển nhà.'
          }
        }
      ],
      highlights: ['時間', '約束', '用事'],
      title: {
        en: 'Time, promises, and errands (V＋時間/約束/用事)',
        vi: 'Thời gian, lời hẹn, việc cần làm (V＋時間/約束/用事)'
      },
      explanation: {
        en: 'With {時|じ}{間|かん}, {約|やく}{束|そく}, or {用|よう}{事|じ}, use the dictionary form of the verb to say what you will do.',
        vi: 'Với {時|じ}{間|かん}, {約|やく}{束|そく}, hoặc {用|よう}{事|じ}, dùng thể từ điển của động từ để nói việc sẽ làm.'
      },

      examples: [
        {
          ja: '{明|あ}{日|した} スーツを {試|し}{着|ちゃく}する {時|じ}{間|かん}が あります。',
          meaning: {
            en: 'I have time to try on a suit tomorrow.',
            vi: 'Ngày mai tôi có thời gian thử com lê.'
          }
        },
        {
          ja: '{友|とも}{達|だち}と {映|えい}{画|が}を {見|み}る {約|やく}{束|そく}を しました。',
          meaning: {
            en: 'I made a promise to watch a movie with a friend.',
            vi: 'Tôi hẹn với bạn bè xem phim.'
          }
        },
        {
          ja: '{来|らい}{週|しゅう} {引|ひ}っ{越|こ}しの {用|よう}{事|じ}が あります。',
          meaning: {
            en: 'I have moving errands next week.',
            vi: 'Tuần sau tôi có việc chuyển nhà.'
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
          before: '{会|かい}{社|しゃ}へ {行|い}く とき スーツを ',
          answer: '{着|き}ます',
          after: '。',
          distractors: ['はきます', 'かぶります', 'かけます'],
          meaning: { en: 'I wear a suit when I go to work.', vi: 'Khi đi làm, tôi mặc com lê.' }
        },
        {
          before: '{靴|くつ}も ',
          answer: 'はきます',
          after: '。',
          distractors: ['{着|き}ます', 'かぶります', 'かけます'],
          meaning: { en: 'I put on shoes too.', vi: 'Tôi cũng đi giày.' }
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
        en: 'Wearing clothes (N を 着/はく/かぶる/かける)',
        vi: 'Mặc đồ (N を 着/はく/かぶる/かける)'
      },
      explanation: {
        en: 'Use different verbs for wearing items: {着|き}ます (upper body), はきます (lower body/shoes), かぶります (head), かけます (glasses).',
        vi: 'Dùng động từ khác nhau khi mặc đồ: {着|き}ます (phần trên), はきます (phần dưới/giày), かぶります (đầu), かけます (kính).'
      },

      examples: [
        {
          ja: '{会|かい}{社|しゃ}へ {行|い}く とき スーツを {着|き}ます。{靴|くつ}も はきます。',
          meaning: {
            en: 'When I go to the office I wear a suit. I wear shoes too.',
            vi: 'Khi đi làm tôi mặc com lê. Cũng đi giày.'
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
        en: 'In Lesson 14, V-ましょうか offers to do something for the listener. It can also suggest doing something together, like "Shall we ...?".',
        vi: 'Ở bài 14, V-ましょうか là lời đề nghị làm giúp người nghe. Mẫu này cũng dùng để rủ người nghe cùng làm việc gì đó, giống "mình ... nhé?".'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'To agree, say ええ、そうしましょう or repeat the verb with ましょう.',
          vi: 'Đồng ý thì nói ええ、そうしましょう hoặc nhắc lại động từ với ましょう.'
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
      title: { en: 'Getting dressed for work', vi: 'Mặc đồ đi làm' },
      titleJa: '{仕|し}{事|ごと}の {服|ふく}',

      lines: [
        {
          ja: 'ミラーさんは {毎|まい}{朝|あさ} 6{時|じ}に {起|お}きます。',
          meaning: {
            en: 'Mr. Miller gets up at 6 every morning.',
            vi: 'Anh Miller dậy lúc 6 giờ sáng mỗi ngày.'
          }
        },
        {
          ja: '{冬|ふゆ}は よく セーターを {着|き}て、コートを {着|き}ます。',
          meaning: {
            en: 'In winter he often wears a sweater and a coat.',
            vi: 'Mùa đông anh ấy hay mặc áo len và áo khoác.'
          }
        },
        {
          ja: '{眼|め}{鏡|がね}を かけない {日|ひ}も ありますが、{仕|し}{事|ごと}の ときは {必|かなら}ず かけます。',
          meaning: {
            en: 'Some days he does not wear glasses, but at work he always does.',
            vi: 'Có ngày anh ấy không đeo kính, nhưng lúc làm việc thì luôn đeo.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What time does Mr. Miller get up?', vi: 'Anh Miller dậy lúc mấy giờ?' },
          ja: 'ミラーさんは {何|なん}{時|じ}に {起|お}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: '6:00', vi: '6 giờ' },
              ja: '6{時|じ}'
            },
            {
              id: 'b',
              label: { en: '7:00', vi: '7 giờ' },
              ja: '7{時|じ}'
            },
            {
              id: 'c',
              label: { en: '8:00', vi: '8 giờ' },
              ja: '8{時|じ}'
            },
            {
              id: 'd',
              label: { en: '9:00', vi: '9 giờ' },
              ja: '9{時|じ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does he often wear in winter?', vi: 'Mùa đông anh ấy hay mặc gì?' },
          ja: '{冬|ふゆ}は よく {何|なに}を {着|き}ますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Sweater and coat', vi: 'Áo len và áo khoác' },
              ja: 'セーターと コート'
            },
            {
              id: 'b',
              label: { en: 'Hat only', vi: 'Chỉ mũ' },
              ja: '{帽|ぼう}{子|し}だけ'
            },
            { id: 'c', label: { en: 'Suit only', vi: 'Chỉ com lê' }, ja: 'スーツだけ' },
            {
              id: 'd',
              label: { en: 'Kimono', vi: 'Kimono' },
              ja: '{着|き}{物|もの}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson22-housing',
      title: { en: 'Choosing a place to live', vi: 'Chọn chỗ ở' },
      titleJa: '{住|す}む ところ',

      lines: [
        {
          ja: '{私|わたし}は {家|や}{賃|ちん}が {安|やす}い アパートを {探|さが}しています。',
          meaning: {
            en: 'I am looking for an apartment with cheap rent.',
            vi: 'Tôi đang tìm căn hộ tiền thuê rẻ.'
          }
        },
        {
          ja: '{和|わ}{室|しつ}が あって {押|お}{入|い}れが {大|おお}きい {部|へ}{屋|や}が いいです。',
          meaning: {
            en: 'I want a room with a Japanese-style room and a large closet.',
            vi: 'Tôi muốn phòng có phòng kiểu Nhật và tủ rộng.'
          }
        },
        {
          ja: '{明|あか}るい {部|へ}{屋|や}が いいです。',
          meaning: { en: 'A bright room would be good.', vi: 'Phòng sáng sủa thì tốt.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What kind of apartment is the speaker looking for?',
            vi: 'Người nói tìm căn hộ thế nào?'
          },
          ja: 'どんな アパートを {探|さが}していますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Cheap rent', vi: 'Tiền thuê rẻ' },
              ja: '{家|や}{賃|ちん}が {安|やす}い'
            },
            {
              id: 'b',
              label: { en: 'Near the station only', vi: 'Chỉ gần ga' },
              ja: '{駅|えき}の {近|ちか}くだけ'
            },
            {
              id: 'c',
              label: { en: 'Very large', vi: 'Rất rộng' },
              ja: 'とても {広|ひろ}い'
            },
            { id: 'd', label: { en: 'In Paris', vi: 'Ở Paris' }, ja: 'パリ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What feature does the speaker want?', vi: 'Người nói muốn điểm gì?' },
          ja: 'どんな {部|へ}{屋|や}が いいですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Japanese room and big closet', vi: 'Phòng Nhật và tủ lớn' },
              ja: '{和|わ}{室|しつ}と {大|おお}きい {押|お}{入|しい}れ'
            },
            { id: 'b', label: { en: 'Swimming pool', vi: 'Hồ bơi' }, ja: 'プール' },
            {
              id: 'c',
              label: { en: 'Garden only', vi: 'Chỉ vườn' },
              ja: '{庭|にわ}だけ'
            },
            { id: 'd', label: { en: 'No futon', vi: 'Không futon' }, ja: 'ふとんが ない' }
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
        },
        {
          word: 'みんなの アンケート',
          partOfSpeech: 'noun',
          meaning: {
            en: '"Everyone\'s Survey" (a made-up survey)',
            vi: '"Khảo sát của mọi người" (tên một bảng khảo sát giả định)'
          }
        }
      ]
    }
  ]
};
