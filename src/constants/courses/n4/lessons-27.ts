import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 27 (potential verbs, 見える/聞こえる, しか). */
export const n4Lesson27: Lesson = {
  id: 'lesson-27',
  number: 27,
  title: {
    en: 'I can speak a little Japanese',
    vi: 'Tôi nói được một chút tiếng Nhật'
  },
  focus: {
    en: 'Express ability with potential verbs, natural perception with 見えます/聞こえます, and limits with しか.',
    vi: 'Diễn tả khả năng bằng động từ thể khả năng, cảm nhận tự nhiên với 見えます/聞こえます, và giới hạn với しか.'
  },
  vocab: [
    {
      word: '{飼|か}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to keep, to raise (a pet)', vi: 'nuôi (thú cưng)' }
    },
    {
      word: '{走|はし}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to run [道を～: on the road]', vi: 'chạy [道を～: trên đường]' }
    },
    {
      word: '{見|み}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to be visible [山が～: mountains]', vi: 'nhìn thấy [山が～: núi]' }
    },
    {
      word: '{聞|き}こえます',
      partOfSpeech: 'verb',
      meaning: { en: 'to be heard [音が～: a sound]', vi: 'nghe thấy [音が～: âm thanh]' }
    },
    {
      word: 'できます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be completed, to be built [道が～: a road]',
        vi: 'hoàn thành, được làm [道が～: con đường]'
      }
    },
    {
      word: '{開|ひら}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to open, to hold [教室を～: a class]',
        vi: 'mở, tổ chức [教室を～: lớp học]'
      }
    },
    {
      word: '{心|しん}{配|ぱい} [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'worried', vi: 'lo lắng' }
    },
    {
      word: 'ペット',
      partOfSpeech: 'noun',
      meaning: { en: 'pet', vi: 'pet - thú cưng' }
    },
    {
      word: '{鳥|とり}',
      partOfSpeech: 'noun',
      meaning: { en: 'bird', vi: 'chim' }
    },
    {
      word: '{声|こえ}',
      partOfSpeech: 'noun',
      meaning: { en: 'voice', vi: 'tiếng, giọng nói' }
    },
    {
      word: '{波|なみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wave', vi: 'sóng (biển, nước)' }
    },
    {
      word: '{花|はな}{火|び}',
      partOfSpeech: 'noun',
      meaning: { en: 'fireworks', vi: 'pháo hoa' }
    },
    {
      word: '{道|どう}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: { en: 'tool', vi: 'dụng cụ' }
    },
    {
      word: 'クリーニング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'dry cleaning', vi: 'cleaning - giặt là' }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: { en: 'house, home', vi: 'nhà' }
    },
    {
      word: 'マンション',
      partOfSpeech: 'noun',
      meaning: { en: 'apartment building', vi: 'mansion - chung cư' }
    },
    {
      word: 'キッチン',
      partOfSpeech: 'noun',
      meaning: { en: 'kitchen', vi: 'kitchen - bếp' }
    },
    {
      word: '～{教|きょう}{室|しつ}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ classroom', vi: 'lớp ~' }
    },
    {
      word: 'パーティールーム',
      partOfSpeech: 'noun',
      meaning: { en: 'party room', vi: 'party room - phòng tiệc' }
    },
    {
      word: '{方|かた}',
      partOfSpeech: 'noun',
      meaning: { en: 'person (honorific of ひと)', vi: 'vị, ngài (kính ngữ của ひと)' }
    },
    {
      word: '～{後|ご}',
      partOfSpeech: 'suffix',
      meaning: { en: 'after ~ (time)', vi: '~ sau (thời gian)' }
    },
    {
      word: '～しか',
      partOfSpeech: 'particle',
      meaning: { en: 'only ~ (with negative)', vi: 'chỉ ~ (đi với phủ định)' }
    },
    {
      word: 'ほかの',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'other', vi: 'khác (cái khác, người khác)' }
    },
    {
      word: 'はっきり',
      partOfSpeech: 'adverb',
      meaning: { en: 'clearly', vi: 'rõ ràng' }
    },
    {
      word: '{家|か}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: { en: 'furniture', vi: 'đồ nội thất' }
    },
    {
      word: '{本|ほん}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: { en: 'bookshelf', vi: 'giá sách' }
    },
    {
      word: 'いつか',
      partOfSpeech: 'adverb',
      meaning: { en: 'sometime, someday', vi: 'lúc nào đó, một ngày nào đó' }
    },
    {
      word: '{建|た}てます',
      partOfSpeech: 'verb',
      meaning: { en: 'to build', vi: 'xây dựng, xây (nhà)' }
    },
    {
      word: 'すばらしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'wonderful, splendid', vi: 'tuyệt vời' }
    },
    {
      word: '{子|こ}どもたち',
      partOfSpeech: 'noun',
      meaning: { en: 'children', vi: 'bọn trẻ, các em' }
    },
    {
      word: '{大|だい}{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'love, like very much', vi: 'rất thích' }
    },
    {
      word: '{主|しゅ}{人|じん}{公|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'main character', vi: 'nhân vật chính' }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: { en: 'shape, form', vi: 'hình dạng' }
    },
    {
      word: '{不|ふ}{思|し}{議|ぎ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'strange, mysterious', vi: 'kỳ lạ' }
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: { en: 'pocket', vi: 'pocket - túi áo' }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'for example', vi: 'ví dụ' }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to attach, to put on', vi: 'gắn, đính' }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'freely', vi: 'tự do, thoải mái' }
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: { en: 'sky', vi: 'bầu trời' }
    },
    {
      word: '{飛|と}びます',
      partOfSpeech: 'verb',
      meaning: { en: 'to fly', vi: 'bay' }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: { en: 'old days, long ago', vi: 'ngày xưa' }
    },
    {
      word: '{自|じ}{分|ぶん}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'oneself', vi: 'bản thân' }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: { en: 'future', vi: 'tương lai' }
    }
  ],
  phrases: [
    {
      word: '{何|なん}でも できますね。',
      partOfSpeech: 'expression',
      meaning: { en: 'You can do anything.', vi: 'Anh/chị cái gì cũng làm được nhỉ.' }
    },
    {
      word: 'すばらしい {夢|ゆめ}ですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'What a wonderful dream.', vi: 'Một ước mơ tuyệt vời nhỉ.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson27-apartment',
      title: { en: 'You can do anything', vi: 'Cái gì cũng làm được' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'suzuki', name: '鈴木', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|へ}{屋|や}が {明|あか}るくて いいですね。',
          meaning: { en: 'The room is bright and nice.', vi: 'Phòng sáng sủa và đẹp nhỉ.' }
        },
        {
          speakerId: 'suzuki',
          ja: 'はい。{天|てん}{気|き}の いい {日|ひ}には {海|うみ}が {見|み}えます。',
          meaning: {
            en: 'Yes. On clear days you can see the sea.',
            vi: 'Vâng. Ngày đẹp trời thì nhìn thấy biển.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'この テーブル、デザインが おもしろいですね。どこで {買|か}いましたか。',
          meaning: {
            en: 'This table has an interesting design. Where did you buy it?',
            vi: 'Cái bàn này thiết kế hay nhỉ. Anh mua ở đâu?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'いいえ、{自|じ}{分|ぶん}で {作|つく}りました。',
          meaning: { en: 'No, I made it myself.', vi: 'Không, tôi tự làm.' }
        },
        {
          speakerId: 'miller',
          ja: 'えっ、{本|ほん}{当|とう}ですか。',
          meaning: { en: 'Really?', vi: 'Thật à?' }
        },
        {
          speakerId: 'suzuki',
          ja: 'はい。{趣|しゅ}{味|み}は {家|か}{具|ぐ}を {自|じ}{分|ぶん}で {作|つく}る ことです。',
          meaning: {
            en: 'Yes. My hobby is making furniture myself.',
            vi: 'Vâng. Sở thích của tôi là tự làm đồ nội thất.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。あの {本|ほん}{棚|だな}も {作|つく}りましたか。',
          meaning: {
            en: 'I see. Did you make that bookshelf too?',
            vi: 'Vậy à. Giá sách kia cũng anh làm à?'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'はい。',
          meaning: { en: 'Yes.', vi: 'Vâng.' }
        },
        {
          speakerId: 'miller',
          ja: 'すごいですね。{鈴|すず}{木|き}さんは {何|なん}でも できますね。',
          meaning: {
            en: 'That is amazing. Mr. Suzuki, you can do anything.',
            vi: 'Giỏi quá. Anh Suzuki cái gì cũng làm được nhỉ.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'いつか {自|じ}{分|ぶん}で {家|いえ}を {建|た}てるのが {夢|ゆめ}です。',
          meaning: {
            en: 'My dream is to build a house by myself someday.',
            vi: 'Mơ ước của tôi là một ngày nào đó tự xây nhà.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すばらしい {夢|ゆめ}ですね。',
          meaning: { en: 'What a wonderful dream.', vi: 'Một ước mơ tuyệt vời nhỉ.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-られる / V-potential',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは {漢|かん}{字|じ}が {書|か}けます。',
          meaning: {
            en: 'Mr. Tanaka can write kanji. (say it with a single verb)',
            vi: 'Anh Tanaka viết được chữ kanji. (nói gọn bằng một động từ)'
          }
        },
        {
          ja: 'いいえ、{泳|およ}げません。',
          meaning: {
            en: 'No, I can\'t swim. (answer to "Can you swim?")',
            vi: 'Không, tôi không bơi được. (trả lời câu "Bạn có bơi được không?")'
          }
        },
        {
          ja: '{泳|およ}げますか。',
          meaning: { en: 'Can you swim?', vi: 'Bạn có bơi được không?' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {日|に}{本|ほん}{語|ご}が ',
          answer: '{話|はな}せます',
          after: '。',
          distractors: ['{話|はな}られます', '{話|はな}しえます', '{話|はな}せられます'],
          meaning: { en: 'I can speak Japanese.', vi: 'Tôi nói được tiếng Nhật.' }
        },
        {
          before: 'この {銀|ぎん}{行|こう}で ドルが ',
          answer: '{換|か}えられます',
          after: '。',
          distractors: ['{換|か}えます', '{換|か}えせます', '{換|か}わります'],
          meaning: {
            en: 'You can exchange dollars at this bank.',
            vi: 'Ở ngân hàng này có thể đổi được đô la.'
          }
        },
        {
          before: '「{新|しん}{聞|ぶん}が {読|よ}めますか。」「いいえ、',
          answer: '{読|よ}めません',
          after: '。」',
          distractors: ['{読|よ}みません', '{読|よ}まれません', '{読|よ}めます'],
          meaning: {
            en: "Can you read a newspaper? - No, I can't.",
            vi: 'Bạn có đọc được báo không? - Không, tôi không đọc được.'
          }
        }
      ],
      highlights: ['られる'],
      title: { en: 'Potential verbs', vi: 'Động từ thể khả năng' },
      explanation: {
        en: 'The potential form means "can do": a person\'s ability ({日|に}{本|ほん}{語|ご}が {話|はな}せます) or something possible in a situation (この {銀|ぎん}{行|こう}で ドルが {換|か}えられます).\n- Group I: change the sound before ます from the い row to the え row ({書|か}きます → {書|か}けます, {話|はな}します → {話|はな}せます).\n- Group II: drop ます, add られます ({食|た}べます → {食|た}べられます).\n- Group III: {来|き}ます → {来|こ}られます, します → できます.\nPotential verbs then conjugate like Group II ({書|か}ける, {書|か}けない, {書|か}けて). The object takes が instead of を ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます); other particles stay the same. わかります already means "can understand", so わかれます is not used.',
        vi: 'Thể khả năng nghĩa "có thể làm": năng lực của một người ({日|に}{本|ほん}{語|ご}が {話|はな}せます) hoặc việc làm được trong một hoàn cảnh (この {銀|ぎん}{行|こう}で ドルが {換|か}えられます).\n- Nhóm I: đổi âm trước ます từ hàng い sang hàng え ({書|か}きます → {書|か}けます, {話|はな}します → {話|はな}せます).\n- Nhóm II: bỏ ます, thêm られます ({食|た}べます → {食|た}べられます).\n- Nhóm III: {来|き}ます → {来|こ}られます, します → できます.\nĐộng từ thể khả năng chia tiếp như nhóm II ({書|か}ける, {書|か}けない, {書|か}けて). Tân ngữ đổi từ を sang が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます), các trợ từ khác giữ nguyên. わかります đã mang nghĩa "hiểu được", nên không nói わかれます.'
      },

      examples: [
        {
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}が {話|はな}せます。',
          meaning: { en: 'I can speak Japanese.', vi: 'Tôi có thể nói tiếng Nhật.' }
        },
        {
          ja: 'この {銀|ぎん}{行|こう}で ドルが {換|か}えられます。',
          meaning: {
            en: 'You can exchange dollars at this bank.',
            vi: 'Ở ngân hàng này đổi được đô-la.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'Answer with the potential form: はい、{読|よ}めます / いいえ、{読|よ}めません.',
          vi: 'Trả lời bằng thể khả năng: はい、{読|よ}めます / いいえ、{読|よ}めません.'
        },

        examples: [
          {
            ja: '{新|しん}{聞|ぶん}が {読|よ}めますか。',
            meaning: { en: 'Can you read newspapers?', vi: 'Anh/chị đọc được báo không?' },

            dialogueGroup: 'qa-27-1-1'
          },
          {
            ja: '……いいえ、{読|よ}めません。',
            meaning: { en: '...No, I cannot.', vi: '...Không, tôi không đọc được.' },

            dialogueGroup: 'qa-27-1-1'
          },
          {
            ja: '{一|ひと}{人|り}で {病|びょう}{院|いん}へ {行|い}けますか。',
            meaning: {
              en: 'Can you go to the hospital alone?',
              vi: 'Một mình đi đến bệnh viện được không?'
            },

            dialogueGroup: 'qa-27-1-2'
          },
          {
            ja: 'はい、{行|い}けます。',
            meaning: { en: 'Yes, I can.', vi: 'Được, tôi đi được.' },

            dialogueGroup: 'qa-27-1-2'
          }
        ]
      }
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',
      flashcardSentences: [
        {
          ja: '{鳥|とり}の {声|こえ}が {聞|き}こえます。',
          meaning: { en: 'I can hear the birds singing.', vi: 'Tôi nghe thấy tiếng chim hót.' }
        },
        {
          ja: '{窓|まど}から {山|やま}が {見|み}えます。',
          meaning: {
            en: 'I can see the mountains from the window.',
            vi: 'Từ cửa sổ nhìn thấy núi.'
          }
        }
      ],

      clozes: [
        {
          before: '{山|やま}が はっきり ',
          answer: '{見|み}えます',
          after: '。',
          distractors: ['{見|み}られます', '{見|み}ます', '{見|み}せます'],
          meaning: {
            en: 'You can see the mountain clearly. (it comes into view)',
            vi: 'Nhìn thấy núi rất rõ. (tự nhiên lọt vào mắt)'
          }
        },
        {
          before: '{鳥|とり}の {声|こえ}が ',
          answer: '{聞|き}こえます',
          after: '。',
          distractors: ['{聞|き}けます', '{聞|き}きます', '{聞|き}かれます'],
          meaning: {
            en: 'You can hear birds singing. (it reaches your ears)',
            vi: 'Nghe thấy tiếng chim hót. (tự nhiên lọt vào tai)'
          }
        },
        {
          before: '{新|しん}{宿|じゅく}で {今|いま} {黒|くろ}{沢|さわ}の {映|えい}{画|が}が ',
          answer: '{見|み}られます',
          after: '。',
          distractors: ['{見|み}えます', '{見|み}ます', '{見|み}せます'],
          meaning: {
            en: "You can see Kurosawa's films in Shinjuku now. (there is a chance to)",
            vi: 'Bây giờ ở Shinjuku có thể xem phim của Kurosawa. (có cơ hội xem)'
          }
        }
      ],
      highlights: ['が', '見', 'え', '聞', 'こ', 'え'],
      title: {
        en: 'Natural seeing and hearing (見えます/聞こえます)',
        vi: 'Nhìn/nghe thấy tự nhiên (見えます/聞こえます)'
      },
      explanation: {
        en: '{見|み}えます and {聞|き}こえます describe what comes into sight or hearing without trying. For intentional looking/listening use {見|み}られます/{聞|き}けます.',
        vi: '{見|み}えます và {聞|き}こえます nói cảnh hay âm thanh tự lọt vào mắt, vào tai. Khi chủ động nhìn hay nghe được thì dùng {見|み}られます / {聞|き}けます.'
      },

      examples: [
        {
          ja: '{山|やま}が はっきり {見|み}えます。',
          meaning: { en: 'The mountains are clearly visible.', vi: 'Nhìn thấy núi rất rõ.' }
        },
        {
          ja: '{鳥|とり}の {声|こえ}が {聞|き}こえます。',
          meaning: { en: 'I can hear birds.', vi: 'Nghe thấy tiếng chim.' }
        },
        {
          ja: '{新|しん}{宿|じゅく}で {今|いま} {黒|くろ}{沢|さわ}の {映|えい}{画|が}が {見|み}られます。',
          meaning: {
            en: 'You can watch Kurosawa films in Shinjuku now.',
            vi: 'Ở Shinjuku bây giờ xem được phim Kurosawa.'
          }
        }
      ]
    },
    {
      pattern: 'N が できます',
      flashcardSentences: [
        {
          ja: '{駅|えき}の {近|ちか}くに {新|あたら}しい {公|こう}{園|えん}が できました。',
          meaning: {
            en: 'A new park has opened near the station.',
            vi: 'Gần nhà ga mới có một công viên.'
          }
        },
        {
          ja: 'パンは もうすぐ できます。',
          meaning: { en: 'The bread will be ready soon.', vi: 'Bánh mì sắp làm xong rồi.' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}の {前|まえ}に {大|おお}きい スーパーが ',
          answer: 'できました',
          after: '。',
          distractors: ['できます', 'しました', 'なりました'],
          meaning: {
            en: 'A big supermarket has opened in front of the station.',
            vi: 'Trước ga mới mở một siêu thị lớn.'
          }
        },
        {
          before: '{晩|ばん}ごはんが ',
          answer: 'できました',
          after: 'よ。',
          distractors: ['できます', 'しました', 'なりました'],
          meaning: { en: 'Dinner is ready.', vi: 'Cơm tối xong rồi đấy.' }
        },
        {
          before: 'クリーニングは いつ ',
          answer: 'できます',
          after: 'か。',
          distractors: ['できました', 'します', 'なります'],
          meaning: { en: 'When will the cleaning be ready?', vi: 'Khi nào thì giặt xong ạ?' }
        }
      ],
      highlights: ['が', 'できます'],
      title: { en: 'Completion and creation (できます)', vi: 'Hoàn thành, phát sinh (できます)' },
      explanation: {
        en: 'できます can mean something comes into existence or is completed.',
        vi: 'Ngoài nghĩa "có thể", できます còn có nghĩa là mới được xây, mới mở ra, hoặc đã làm xong.'
      },
      examples: [
        {
          ja: '{駅|えき}の {前|まえ}に {大|おお}きい スーパーが できました。',
          meaning: {
            en: 'A large supermarket was built in front of the station.',
            vi: 'Trước ga có siêu thị lớn được xây lên.'
          }
        },
        {
          ja: '{晩|ばん}ごはんが できましたよ。',
          meaning: { en: 'Dinner is ready.', vi: 'Cơm tối xong rồi đấy.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'クリーニングは いつ できますか。',
            meaning: {
              en: 'When will the dry cleaning be ready?',
              vi: 'Đồ giặt khi nào thì xong ạ?'
            },
            dialogueGroup: 'qa-27-3-1'
          },
          {
            ja: '……{土|ど}{曜|よう}{日|び}に できます。',
            meaning: { en: '...It will be ready on Saturday.', vi: '...Thứ bảy là xong.' },

            dialogueGroup: 'qa-27-3-1'
          }
        ]
      }
    },
    {
      pattern: 'N しか V-negative',
      flashcardSentences: [
        {
          ja: '{財|さい}{布|ふ}に 100{円|えん}しか ありません。',
          meaning: {
            en: 'I only have 100 yen in my wallet. (stress how little, negative sentence)',
            vi: 'Trong ví tôi chỉ có 100 yên. (nhấn mạnh là ít, câu phủ định)'
          }
        }
      ],
      clozes: [
        {
          before: 'ローマ{字|じ}',
          answer: 'しか',
          after: ' {書|か}けません。',
          distractors: ['だけ', 'も', 'でも'],
          meaning: { en: 'I can only write in romaji.', vi: 'Tôi chỉ viết được chữ La Mã.' }
        },
        {
          before: 'うちの {会|かい}{社|しゃ}は {夏|なつ}{休|やす}みが 1{週|しゅう}{間|かん}しか ',
          answer: 'ありません',
          after: '。',
          distractors: ['あります', 'ありました', 'いません'],
          meaning: {
            en: 'Our company only has one week of summer holiday.',
            vi: 'Công ty tôi chỉ có 1 tuần nghỉ hè.'
          }
        },
        {
          before: '{私|わたし}は ひらがな',
          answer: 'しか',
          after: ' {読|よ}めません。',
          distractors: ['だけ', 'も', 'でも'],
          meaning: { en: 'I can only read hiragana.', vi: 'Tôi chỉ đọc được hiragana.' }
        }
      ],
      highlights: ['しか'],
      title: { en: 'Only ~ (しか + negative)', vi: 'Chỉ ~ (しか + phủ định)' },
      explanation: {
        en: 'しか after a noun or quantity requires a negative predicate and means "only that, nothing else". With が/を objects the particle is dropped; with other particles しか follows them.',
        vi: 'しか sau danh từ/số lượng đi với vị ngữ phủ định, nghĩa "chỉ có thế". Với が/を thì bỏ trợ từ, với trợ từ khác thì しか đứng sau.'
      },
      examples: [
        {
          ja: 'ローマ{字|じ}しか {書|か}けません。',
          meaning: { en: 'I can only write romaji.', vi: 'Tôi chỉ viết được chữ La Mã.' }
        },
        {
          ja: 'うちの {会|かい}{社|しゃ}は {夏|なつ}{休|やす}みが 1{週|しゅう}{間|かん}しか ありません。',
          meaning: {
            en: 'At my company summer vacation is only one week.',
            vi: 'Công ty tôi chỉ được nghỉ hè một tuần.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      flashcardSentences: [
        {
          ja: '{平|ひら}{仮|が}{名|な}は {読|よ}めますが、{漢|かん}{字|じ}は {読|よ}めません。',
          meaning: {
            en: 'I can read hiragana, but not kanji.',
            vi: 'Hiragana thì tôi đọc được, còn kanji thì không.'
          }
        }
      ],
      clozes: [
        {
          before: 'ワインは {飲|の}みますが、ビール',
          answer: 'は',
          after: ' {飲|の}みません。',
          distractors: ['が', 'を', 'も'],
          meaning: {
            en: 'I drink wine, but not beer.',
            vi: 'Rượu vang thì tôi uống, nhưng bia thì không.'
          }
        },
        {
          before: '{平|へい}{日|じつ}は {忙|いそが}しいですが、{週|しゅう}{末|まつ}',
          answer: 'は',
          after: ' {暇|ひま}です。',
          distractors: ['が', 'も', 'に'],
          meaning: {
            en: 'Weekdays are busy, but weekends are free.',
            vi: 'Ngày thường thì bận, còn cuối tuần thì rảnh.'
          }
        },
        {
          before: '{肉|にく}は {食|た}べますが、{魚|さかな}',
          answer: 'は',
          after: ' {食|た}べません。',
          distractors: ['を', 'が', 'も'],
          meaning: { en: 'I eat meat, but not fish.', vi: 'Thịt thì tôi ăn, còn cá thì không.' }
        }
      ],
      highlights: ['は'],
      title: { en: 'Contrastive は', vi: 'は đối lập' },
      explanation: {
        en: 'は can mark contrast between two items.',
        vi: 'は còn dùng để so sánh đối lập hai sự việc.'
      },
      examples: [
        {
          ja: 'ワインは {飲|の}みますが、ビールは {飲|の}みません。',
          meaning: {
            en: 'I drink wine, but I do not drink beer.',
            vi: 'Rượu vang thì uống, còn bia thì không.'
          }
        },
        {
          ja: '{平|へい}{日|じつ}は {忙|いそが}しいですが、{週|しゅう}{末|まつ}は {暇|ひま}です。',
          meaning: {
            en: "I'm busy on weekdays, but free at the weekend.",
            vi: 'Ngày thường thì tôi bận, còn cuối tuần thì rảnh.'
          }
        }
      ]
    },
    {
      pattern: 'N では / N には',
      flashcardSentences: [
        {
          ja: '{私|わたし}の {町|まち}には {大|おお}きい {病|びょう}{院|いん}が ありません。',
          meaning: {
            en: "There's no big hospital in my town.",
            vi: 'Ở thị trấn của tôi không có bệnh viện lớn.'
          }
        }
      ],
      clozes: [
        {
          before: '{天|てん}{気|き}の いい {日|ひ}',
          answer: 'には',
          after: ' {海|うみ}が {見|み}えるんです。',
          distractors: ['では', 'からは', 'を'],
          meaning: {
            en: 'On clear days you can see the sea.',
            vi: 'Vào những ngày đẹp trời thì nhìn thấy cả biển.'
          }
        },
        {
          before: 'ここ',
          answer: 'からは',
          after: ' {東|とう}{京|きょう}スカイツリーが {見|み}えません。',
          distractors: ['には', 'では', 'へは'],
          meaning: {
            en: "You can't see Tokyo Skytree from here.",
            vi: 'Từ đây thì không nhìn thấy Tokyo Skytree.'
          }
        },
        {
          before: 'この マンション',
          answer: 'では',
          after: ' {鳥|とり}や {小|ちい}さな {魚|さかな}しか {飼|か}えません。',
          distractors: ['には', 'からは', 'へは'],
          meaning: {
            en: 'In this apartment building you can only keep birds and small fish.',
            vi: 'Ở chung cư này chỉ được nuôi chim và cá nhỏ.'
          }
        }
      ],
      highlights: ['は'],
      title: { en: 'Emphasizing particles with は', vi: 'Nhấn mạnh với は sau trợ từ' },
      explanation: {
        en: 'When は emphasizes a noun that already has a particle, は follows that particle. For example: {日|に}{本|ほん}では, {天|てん}{気|き}の いい {日|ひ}には. With が/を the original particle is dropped.',
        vi: 'Khi は nhấn mạnh danh từ đã có trợ từ, は đứng sau trợ từ đó. Ví dụ: {日|に}{本|ほん}では, {天|てん}{気|き}の いい {日|ひ}には. Với が/を thì bỏ trợ từ gốc.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}の いい {日|ひ}には {海|うみ}が {見|み}えるんです。',
          meaning: {
            en: 'On clear days you can see the sea.',
            vi: 'Ngày đẹp trời thì nhìn thấy biển.'
          }
        },
        {
          ja: 'ここからは {東|とう}{京|きょう}スカイツリーが {見|み}えません。',
          meaning: {
            en: 'From here you cannot see Tokyo Skytree.',
            vi: 'Từ đây không nhìn thấy Tokyo Skytree.'
          }
        },
        {
          ja: 'この マンションでは {鳥|とり}や {小|ちい}さな {魚|さかな}しか {飼|か}えません。',
          meaning: {
            en: 'In this apartment building you can only keep birds or small fish.',
            vi: 'Ở chung cư này chỉ nuôi được chim hoặc cá nhỏ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson27-doraemon',
      title: { en: 'Doraemon', vi: 'Doraemon' },
      titleJa: 'ドラえもん',
      lines: [
        {
          ja: '{子|こ}どもたちは ドラえもんが {大|だい}{好|す}きです。',
          meaning: { en: 'Children love Doraemon.', vi: 'Trẻ em rất thích Doraemon.' }
        },
        {
          ja: 'ドラえもんは {未|み}{来|らい}から {来|き}た ネコ{型|がた}の ロボットです。',
          meaning: {
            en: 'Doraemon is a cat-shaped robot who came from the future.',
            vi: 'Doraemon là chú mèo máy đến từ tương lai.'
          }
        },
        {
          ja: 'ポケットから {不|ふ}{思|し}{議|ぎ}な {道|どう}{具|ぐ}が いろいろ {出|だ}せます。',
          meaning: {
            en: 'He can take all kinds of amazing gadgets out of his pocket.',
            vi: 'Cậu ấy có thể lấy ra đủ loại bảo bối kỳ diệu từ túi.'
          }
        },
        {
          ja: '{例|たと}えば「タケコプター」を {使|つか}うと、{空|そら}を {自|じ}{由|ゆう}に {飛|と}べます。',
          meaning: {
            en: 'For example, with the "Take-copter" you can fly freely in the sky.',
            vi: 'Ví dụ dùng "chong chóng tre" thì có thể bay tự do trên trời.'
          }
        },
        {
          ja: 'でも、そんな {道|どう}{具|ぐ}は {漫|まん}{画|が}の {中|なか}にしか ありません。',
          meaning: {
            en: 'But gadgets like that exist only in the manga.',
            vi: 'Nhưng những bảo bối như thế chỉ có trong truyện tranh.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What can Doraemon take out of his pocket?',
            vi: 'Doraemon có thể lấy gì ra từ túi?'
          },
          ja: 'ドラえもんは ポケットから {何|なに}が {出|だ}せますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Amazing gadgets', vi: 'Bảo bối kỳ diệu' },
              ja: '{不|ふ}{思|し}{議|ぎ}な {道|どう}{具|ぐ}'
            },
            {
              id: 'b',
              label: { en: 'Money', vi: 'Tiền' },
              ja: 'お{金|かね}'
            },
            {
              id: 'c',
              label: { en: 'Real birds', vi: 'Chim thật' },
              ja: '{本|ほん}{物|もの}の {鳥|とり}'
            },
            {
              id: 'd',
              label: { en: 'Food', vi: 'Đồ ăn' },
              ja: '{食|た}べ{物|もの}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Where do gadgets like that exist?',
            vi: 'Những bảo bối như thế có ở đâu?'
          },
          ja: 'そんな {道|どう}{具|ぐ}は どこに ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Only in the manga', vi: 'Chỉ trong truyện tranh' },
              ja: '{漫|まん}{画|が}の {中|なか}'
            },
            {
              id: 'b',
              label: { en: 'At a department store', vi: 'Ở trung tâm thương mại' },
              ja: 'デパート'
            },
            {
              id: 'c',
              label: { en: 'At school', vi: 'Ở trường học' },
              ja: '{学|がっ}{校|こう}'
            },
            {
              id: 'd',
              label: { en: 'At a shop by the station', vi: 'Ở cửa hàng trước ga' },
              ja: '{駅|えき}{前|まえ}の {店|みせ}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Shoe and bag repair', vi: 'Sửa giày và túi' },
      introTerm: {
        ja: '{靴|くつ}・{鞄|かばん}{修|しゅう}{理|り}、{合|あ}い{鍵|かぎ}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'ヒール・かかと{修|しゅう}{理|り}',

          meaning: { en: 'Heel repair', vi: 'Sửa gót giày' }
        },
        {
          ja: 'つま{先|さき}{修|しゅう}{理|り}',

          meaning: { en: 'Toe repair', vi: 'Sửa mũi giày' }
        },
        {
          ja: '{中|なか}{敷|じ}き{交|こう}{換|かん}',

          meaning: { en: 'Insole replacement', vi: 'Thay lót giày' }
        },
        {
          ja: 'クリーニング',
          meaning: { en: 'Bag cleaning', vi: 'Giặt túi' }
        },
        {
          ja: 'ファスナー{交|こう}{換|かん}',

          meaning: { en: 'Zipper replacement', vi: 'Thay dây kéo' }
        },
        {
          ja: 'ハンドル・{持|も}ち{手|て}{交|こう}{換|かん}',

          meaning: { en: 'Handle replacement', vi: 'Thay quai túi' }
        },
        {
          ja: 'ほつれ・{縫|ぬ}い{目|め}の{修|しゅう}{理|り}',

          meaning: { en: 'Stitch and seam repair', vi: 'Sửa chỉ và đường may' }
        },
        {
          ja: '{合|あ}い{鍵|かぎ}',

          meaning: { en: 'Spare key', vi: 'Chìa khóa dự phòng' }
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'Dry cleaner', vi: 'Hiệu giặt là' },
      introTerm: {
        ja: 'クリーニング{屋|や}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'ドライクリーニング',
          meaning: { en: 'Dry cleaning', vi: 'Giặt khô' }
        },
        {
          ja: '{水|みず}{洗|あら}い',

          meaning: { en: 'Laundry (water wash)', vi: 'Giặt nước' }
        },
        {
          ja: '{染|し}み{抜|ぬ}き',

          meaning: { en: 'Stain removal', vi: 'Tẩy vết bẩn' }
        },
        {
          ja: 'はっ{水|すい}{加|か}{工|こう}',

          meaning: { en: 'Water-repellent treatment', vi: 'Xử lý chống thấm nước' }
        },
        {
          ja: 'サイズ{直|なお}し',

          meaning: { en: 'Alterations (resize)', vi: 'Chỉnh size' }
        },
        {
          ja: '{縮|ちぢ}む',

          meaning: { en: 'to shrink', vi: 'co lại' }
        },
        {
          ja: '{伸|の}びる',

          meaning: { en: 'to stretch', vi: 'dãn ra' }
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'Convenience store services', vi: 'Dịch vụ cửa hàng tiện lợi' },
      introTerm: { ja: 'コンビニ' },
      layout: 'stacked',
      rows: [
        {
          ja: '{宅|たく}{配|はい}{便|びん}の{受|う}け{付|つ}け',

          meaning: { en: 'Parcel drop-off and pickup', vi: 'Nhận gửi hàng giao tận nhà' }
        },
        {
          ja: 'ATM',
          meaning: { en: 'ATM (cash withdrawal)', vi: 'Máy rút tiền' }
        },
        {
          ja: '{公|こう}{共|きょう}{料|りょう}{金|きん}{等|とう}の{支|し}{払|はら}い',

          meaning: {
            en: 'Utility and public bill payment',
            vi: 'Thanh toán hóa đơn điện nước, dịch vụ công'
          }
        },
        {
          ja: 'コピー、ファクス',
          meaning: { en: 'Copy and fax', vi: 'Photocopy, fax' }
        },
        {
          ja: 'はがき・{切|き}{手|って}の{販|はん}{売|ばい}',

          meaning: { en: 'Postcards and stamps', vi: 'Bán bưu thiếp và tem' }
        },
        {
          ja: 'コンサートチケットの{販|はん}{売|ばい}',

          meaning: { en: 'Concert ticket sales', vi: 'Bán vé concert' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{法|ほう}{隆|りゅう}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Hōryūji Temple (Nara)', vi: 'Chùa Hōryūji (Nara)' }
        },
        {
          word: 'ドラえもん',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Doraemon (manga character name)',
            vi: 'Doraemon (tên nhân vật truyện tranh)'
          }
        }
      ]
    }
  ]
};
