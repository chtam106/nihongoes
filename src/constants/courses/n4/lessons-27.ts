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
      meaning: {
        en: 'to be visible, can be seen [山が～: mountains]',
        vi: 'nhìn thấy (tự lọt vào mắt) [山が～: núi]'
      }
    },
    {
      word: '{聞|き}こえます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be audible, can be heard [音が～: a sound]',
        vi: 'nghe thấy (tự lọt vào tai) [音が～: âm thanh]'
      }
    },
    {
      word: 'できます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be completed, to be built [道が～: a road]',
        vi: 'được xây xong, làm xong, mới có [道が～: con đường]'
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
      meaning: { en: 'voice', vi: 'giọng nói, tiếng (của người, con vật)' }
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
      meaning: { en: 'dry cleaning', vi: 'cleaning - giặt là, đồ giặt là' }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: { en: 'house, home', vi: 'ngôi nhà, nhà' }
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
      meaning: {
        en: '~ class (料理教室: cooking class)',
        vi: 'lớp dạy ~ (料理教室: lớp dạy nấu ăn)'
      }
    },
    {
      word: 'パーティールーム',
      partOfSpeech: 'noun',
      meaning: { en: 'party room', vi: 'party room - phòng tiệc' }
    },
    {
      word: '{方|かた}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'person (honorific of ひと)',
        vi: 'vị (cách nói lịch sự của ひと, あの 方: vị kia)'
      }
    },
    {
      word: '～{後|ご}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ later (1週間後: a week later)', vi: '~ sau (1週間後: 1 tuần sau)' }
    },
    {
      word: '～しか',
      partOfSpeech: 'particle',
      meaning: { en: 'only ~ (with a negative)', vi: 'chỉ ~ (đi với phủ định)' }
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
      meaning: { en: 'clearly', vi: 'rõ, rõ ràng (nhìn, nghe, nói)' }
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
      meaning: { en: 'pocket', vi: 'pocket - túi (trên quần áo)' }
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
      id: 'conv-lesson27-piano',
      title: { en: 'The room by the sea', vi: 'Căn phòng nhìn ra biển' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'いい {部|へ}{屋|や}ですね。{窓|まど}から {海|うみ}が {見|み}えますね。',
          meaning: {
            en: 'What a nice room. You can see the sea from the window.',
            vi: 'Phòng đẹp quá. Từ cửa sổ nhìn thấy cả biển nhỉ.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。{静|しず}かな {日|ひ}には {波|なみ}の {音|おと}も {聞|き}こえるんですよ。',
          meaning: {
            en: 'Yes. On quiet days you can hear the waves too.',
            vi: 'Vâng. Hôm nào yên tĩnh còn nghe thấy cả tiếng sóng đấy.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{大|おお}きい ピアノですね。',
          meaning: { en: 'That is nice. What a big piano.', vi: 'Thích thật. Đàn piano to quá.' }
        },
        {
          speakerId: 'sato',
          ja: 'ここで {子|こ}どもたちの ピアノ{教|きょう}{室|しつ}を {開|ひら}いて いるんです。',
          meaning: {
            en: 'I run a piano class for children here.',
            vi: 'Tôi mở lớp dạy piano cho bọn trẻ ở đây.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{何|なん}{人|にん} {来|き}ますか。',
          meaning: { en: 'I see. How many children come?', vi: 'Vậy à. Có mấy em đến học?' }
        },
        {
          speakerId: 'sato',
          ja: '{先|せん}{月|げつ} {始|はじ}めましたから、3{人|にん}しか {来|き}ません。',
          meaning: {
            en: 'I started last month, so only three come.',
            vi: 'Tôi mới mở tháng trước nên chỉ có 3 học viên đến thôi.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'あの {本|ほん}{棚|だな}は おもしろい {形|かたち}ですね。どこで {買|か}ったんですか。',
          meaning: {
            en: 'That bookshelf has an interesting shape. Where did you buy it?',
            vi: 'Cái giá sách kia hình dáng thú vị nhỉ. Chị mua ở đâu vậy?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{父|ちち}に {作|つく}って もらったんです。{父|ちち}は {家|か}{具|ぐ}が {作|つく}れるんです。',
          meaning: {
            en: 'My father made it for me. He can make furniture.',
            vi: 'Bố tôi làm cho đấy. Bố tôi đóng được đồ nội thất.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'お{父|とう}さんは {何|なん}でも できますね。',
          meaning: { en: 'Your father can do anything.', vi: 'Bố chị cái gì cũng làm được nhỉ.' }
        },
        {
          speakerId: 'sato',
          ja: '{私|わたし}も いつか {父|ちち}と {家|いえ}を {建|た}てて、{大|おお}きい {教|きょう}{室|しつ}を {開|ひら}きたいです。',
          meaning: {
            en: 'Someday I want to build a house with my father and open a big class.',
            vi: 'Tôi cũng muốn một ngày nào đó cùng bố xây một ngôi nhà rồi mở lớp học lớn.'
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
      pattern: 'V-potential',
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
          before: 'この {図|と}{書|しょ}{館|かん}で ビデオが ',
          answer: '{借|か}りられます',
          after: '。',
          distractors: ['{借|か}ります', '{借|か}りせます', '{借|か}られます'],
          meaning: {
            en: 'You can borrow videos at this library.',
            vi: 'Ở thư viện này mượn được băng video.'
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
      highlights: ['が', ['せます', 'られます', 'めます', 'めません', 'けます']],
      title: { en: 'Potential verbs', vi: 'Động từ thể khả năng' },
      explanation: {
        en: 'The potential form means "can do". It is a single verb with the same meaning as V-ることが できます (lesson 18), and is more common in conversation. Use it for a person\'s ability ({日|に}{本|ほん}{語|ご}が {話|はな}せます) or for something possible in a situation (この {図|と}{書|しょ}{館|かん}で ビデオが {借|か}りられます).\n- Group I: change the sound before ます from the い row to the え row ({書|か}きます → {書|か}けます, {話|はな}します → {話|はな}せます).\n- Group II: drop ます, add られます ({食|た}べます → {食|た}べられます).\n- Group III: {来|き}ます → {来|こ}られます, します → できます ({予|よ}{約|やく}します → {予|よ}{約|やく}できます).\nPotential verbs conjugate like Group II ({書|か}ける, {書|か}けない, {書|か}けて). を changes to が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます), other particles stay the same ({友|とも}{達|だち}に {会|あ}えます). を for the place you pass through (lesson 23) also stays ({空|そら}を {飛|と}べます). わかります already means "can understand", so わかれます is not used.',
        vi: 'Thể khả năng nghĩa là "làm được, có thể làm". Chỉ cần một động từ là đủ, cùng nghĩa với V-ることが できます (bài 18) và hay dùng hơn khi nói chuyện. Dùng cho năng lực của một người ({日|に}{本|ほん}{語|ご}が {話|はな}せます) hoặc việc làm được trong một hoàn cảnh (この {図|と}{書|しょ}{館|かん}で ビデオが {借|か}りられます).\n- Nhóm I: đổi âm trước ます từ hàng い sang hàng え ({書|か}きます → {書|か}けます, {話|はな}します → {話|はな}せます).\n- Nhóm II: bỏ ます, thêm られます ({食|た}べます → {食|た}べられます).\n- Nhóm III: {来|き}ます → {来|こ}られます, します → できます ({予|よ}{約|やく}します → {予|よ}{約|やく}できます).\nĐộng từ ở thể khả năng chia tiếp như nhóm II ({書|か}ける, {書|か}けない, {書|か}けて). を đổi thành が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます), các trợ từ khác giữ nguyên ({友|とも}{達|だち}に {会|あ}えます). Riêng を chỉ nơi đi qua (bài 23) cũng giữ nguyên ({空|そら}を {飛|と}べます). わかります đã mang nghĩa "hiểu được" nên không nói わかれます.'
      },

      examples: [
        {
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}が {話|はな}せます。',
          meaning: { en: 'I can speak Japanese.', vi: 'Tôi nói được tiếng Nhật.' }
        },
        {
          ja: 'この {図|と}{書|しょ}{館|かん}で ビデオが {借|か}りられます。',
          meaning: {
            en: 'You can borrow videos at this library.',
            vi: 'Ở thư viện này mượn được băng video.'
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
            ja: 'いいえ、{読|よ}めません。',
            meaning: { en: 'No, I cannot.', vi: 'Không, tôi không đọc được.' },

            dialogueGroup: 'qa-27-1-1'
          },
          {
            ja: '{一|ひと}{人|り}で {病|びょう}{院|いん}へ {行|い}けますか。',
            meaning: {
              en: 'Can you go to the hospital alone?',
              vi: 'Bạn đi bệnh viện một mình được không?'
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
      highlights: ['が', ['見えます', '聞こえます', '見えません'], '見られます'],
      title: {
        en: 'Natural seeing and hearing (見えます/聞こえます)',
        vi: 'Nhìn/nghe thấy tự nhiên (見えます/聞こえます)'
      },
      explanation: {
        en: '{見|み}えます and {聞|き}こえます are used when something comes into your sight or hearing by itself, without trying. {見|み}られます and {聞|き}けます are the potential forms of {見|み}ます and {聞|き}きます: you want to see or hear something and there is a way to do it. The thing seen or heard takes が.',
        vi: '{見|み}えます và {聞|き}こえます dùng khi cảnh hay âm thanh tự lọt vào mắt, vào tai, mình không cần cố. {見|み}られます và {聞|き}けます là thể khả năng của {見|み}ます, {聞|き}きます: mình muốn xem, muốn nghe và có điều kiện để làm việc đó. Thứ nhìn thấy, nghe thấy đi với が.'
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
            vi: 'Bây giờ ở Shinjuku có thể xem phim của Kurosawa.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'ここから {海|うみ}が {見|み}えますか。',
            meaning: {
              en: 'Can you see the sea from here?',
              vi: 'Từ đây có nhìn thấy biển không?'
            },
            dialogueGroup: 'qa-27-2-1'
          },
          {
            ja: 'いいえ、{見|み}えません。でも、{波|なみ}の {音|おと}は {聞|き}こえますよ。',
            meaning: {
              en: 'No, you cannot. But you can hear the sound of the waves.',
              vi: 'Không, không nhìn thấy. Nhưng tiếng sóng thì nghe được đấy.'
            },
            dialogueGroup: 'qa-27-2-1'
          }
        ]
      }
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
      highlights: ['が', ['できます', 'できました']],
      title: { en: 'Completion and creation (できます)', vi: 'Hoàn thành, phát sinh (できます)' },
      explanation: {
        en: 'Besides "can do", できます also means that something new comes into being (a shop, a road, a building) or that something is finished and ready (a meal, dry cleaning). The new or finished thing takes が, and the place takes に.',
        vi: 'Ngoài nghĩa "có thể", できます còn dùng khi một thứ mới xuất hiện (cửa hàng, con đường, tòa nhà mới xây xong) hoặc khi làm xong một thứ (bữa ăn, đồ giặt). Thứ mới có hoặc làm xong đi với が, nơi chốn đi với に.'
      },
      examples: [
        {
          ja: '{駅|えき}の {前|まえ}に {大|おお}きい スーパーが できました。',
          meaning: {
            en: 'A big supermarket has opened in front of the station.',
            vi: 'Trước ga mới có một siêu thị lớn.'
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
            ja: '{土|ど}{曜|よう}{日|び}に できます。',
            meaning: { en: 'It will be ready on Saturday.', vi: 'Thứ bảy là xong.' },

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
        en: 'しか always goes with a negative verb, but the sentence means "only ~", with the feeling that it is little or not enough. だけ (lesson 11) goes with an affirmative verb and just states the limit: ローマ{字|じ}だけ {書|か}けます. しか replaces が and を, and follows other particles (にしか, でしか).',
        vi: 'しか luôn đi với động từ phủ định nhưng cả câu nghĩa là "chỉ ~", kèm cảm giác là ít, không đủ. だけ (bài 11) đi với động từ khẳng định và chỉ nêu giới hạn: ローマ{字|じ}だけ {書|か}けます. しか thay chỗ が và を, còn với các trợ từ khác thì đứng sau (にしか, でしか).'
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
        },
        {
          ja: '{兄|あに}には {日|にち}{曜|よう}{日|び}にしか {会|あ}えません。',
          meaning: {
            en: 'I can only meet my brother on Sundays.',
            vi: 'Tôi chỉ gặp được anh trai vào chủ nhật.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{学|がく}{生|せい}は {何|なん}{人|にん} {来|き}ましたか。',
            meaning: { en: 'How many students came?', vi: 'Có mấy sinh viên đến?' },
            dialogueGroup: 'qa-27-4-1'
          },
          {
            ja: '3{人|にん}しか {来|き}ませんでした。',
            meaning: {
              en: 'Only three came. (fewer than expected)',
              vi: 'Chỉ có 3 người đến. (ít hơn mình nghĩ)'
            },
            dialogueGroup: 'qa-27-4-1'
          }
        ]
      }
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      flashcardSentences: [
        {
          ja: 'ひらがなは {読|よ}めますが、{漢|かん}{字|じ}は {読|よ}めません。',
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
        en: 'To contrast two things, mark both with は. This は replaces が and を (ワインを {飲|の}みます → ワインは {飲|の}みます). The two halves are usually joined with が ("but").',
        vi: 'Khi đặt hai thứ cạnh nhau để so sánh trái ngược (cái này thì ..., còn cái kia thì ...), đánh dấu cả hai bằng は. は này thay chỗ が và を (ワインを {飲|の}みます → ワインは {飲|の}みます). Hai vế thường nối bằng が ("nhưng").'
      },
      examples: [
        {
          ja: 'ワインは {飲|の}みますが、ビールは {飲|の}みません。',
          meaning: {
            en: 'I drink wine, but I do not drink beer.',
            vi: 'Rượu vang thì tôi uống, còn bia thì không.'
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
          after: ' {鳥|とり}や {小|ちい}さい {魚|さかな}しか {飼|か}えません。',
          distractors: ['には', 'からは', 'へは'],
          meaning: {
            en: 'In this apartment building you can only keep birds and small fish.',
            vi: 'Ở chung cư này chỉ nuôi được những con như chim, cá nhỏ.'
          }
        }
      ],
      highlights: [['では', 'には', 'からは']],
      title: { en: 'Emphasizing particles with は', vi: 'Nhấn mạnh với は sau trợ từ' },
      explanation: {
        en: 'To make a noun that already has a particle the topic, or to contrast it, put は after the particle: に → には, で → では, から → からは. The particle keeps its meaning, は only adds "as for ~". With が and を, は replaces them.',
        vi: 'Khi muốn lấy danh từ đã có trợ từ làm chủ đề, hoặc nhấn mạnh nó để so với chỗ khác, lúc khác, đặt は sau trợ từ: に → には, で → では, から → からは. Trợ từ vẫn giữ nghĩa cũ, は chỉ thêm ý "thì". Riêng が và を thì は thay luôn.'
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
          ja: 'この マンションでは {鳥|とり}や {小|ちい}さい {魚|さかな}しか {飼|か}えません。',
          meaning: {
            en: 'In this apartment building you can only keep birds or small fish.',
            vi: 'Ở chung cư này chỉ nuôi được những con như chim, cá nhỏ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson27-popo',
      title: { en: 'Popo, the mysterious bird', vi: 'Chú chim kỳ lạ Popo' },
      titleJa: '{不|ふ}{思|し}{議|ぎ}な {鳥|とり}、ポポ',
      lines: [
        {
          ja: 'ポポは {子|こ}どもの {本|ほん}の {主|しゅ}{人|じん}{公|こう}です。{子|こ}どもたちは ポポが {大|だい}{好|す}きです。',
          meaning: {
            en: "Popo is the main character of a children's book. Children love Popo.",
            vi: 'Popo là nhân vật chính của một cuốn sách thiếu nhi. Bọn trẻ rất thích Popo.'
          }
        },
        {
          ja: 'ポポは {小|ちい}さい {鳥|とり}ですが、{不|ふ}{思|し}{議|ぎ}な {道|どう}{具|ぐ}が {作|つく}れます。',
          meaning: {
            en: 'Popo is a small bird, but can make mysterious tools.',
            vi: 'Popo là một chú chim nhỏ, nhưng làm được những dụng cụ kỳ lạ.'
          }
        },
        {
          ja: 'ポポは {自|じ}{分|ぶん}で {服|ふく}に ポケットを {付|つ}けました。{小|ちい}さい {道|どう}{具|ぐ}は この ポケットに {入|い}れます。',
          meaning: {
            en: 'Popo attached a pocket to his clothes himself. He puts small tools in this pocket.',
            vi: 'Popo tự đính một cái túi lên áo. Những dụng cụ nhỏ thì cho vào túi này.'
          }
        },
        {
          ja: '{例|たと}えば、{古|ふる}い {眼|め}{鏡|がね}です。この {眼|め}{鏡|がね}を かけると、{昔|むかし}の {町|まち}が はっきり {見|み}えます。',
          meaning: {
            en: 'For example, an old pair of glasses. When you put on these glasses, you can clearly see the town of long ago.',
            vi: 'Ví dụ như cái kính cũ. Hễ đeo cái kính này vào là nhìn thấy rất rõ thị trấn ngày xưa.'
          }
        },
        {
          ja: '{赤|あか}い {傘|かさ}も あります。この {傘|かさ}で {空|そら}を {自|じ}{由|ゆう}に {飛|と}べます。',
          meaning: {
            en: 'There is also a red umbrella. With this umbrella you can fly freely in the sky.',
            vi: 'Còn có cả cái ô màu đỏ. Với cái ô này thì bay được tự do trên bầu trời.'
          }
        },
        {
          ja: 'でも、{傘|かさ}は 1{日|にち}に 10{分|ぷん}しか {使|つか}えません。',
          meaning: {
            en: 'But the umbrella can only be used for ten minutes a day.',
            vi: 'Nhưng cái ô chỉ dùng được 10 phút một ngày.'
          }
        },
        {
          ja: '{夏|なつ}の {晩|ばん}、ポポは {子|こ}どもたちと {空|そら}を {飛|と}びました。{空|そら}から きれいな {花|はな}{火|び}が {見|み}えました。',
          meaning: {
            en: 'One summer evening, Popo flew in the sky with the children. They could see beautiful fireworks from the sky.',
            vi: 'Một tối mùa hè, Popo cùng bọn trẻ bay trên bầu trời. Từ trên trời nhìn thấy pháo hoa rất đẹp.'
          }
        },
        {
          ja: '10{分|ぷん}{後|ご}に、みんなは {急|いそ}いで うちへ {帰|かえ}りました。',
          meaning: {
            en: 'Ten minutes later, everyone hurried home.',
            vi: '10 phút sau, cả nhóm vội vàng về nhà.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What can Popo do?', vi: 'Popo làm được gì?' },
          ja: 'ポポは {何|なに}が できますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Write books', vi: 'Viết được sách' },
              ja: '{本|ほん}が {書|か}けます'
            },
            {
              id: 'b',
              label: { en: 'Make tools', vi: 'Làm được dụng cụ' },
              ja: '{道|どう}{具|ぐ}が {作|つく}れます'
            },
            {
              id: 'c',
              label: { en: 'Make fireworks', vi: 'Làm được pháo hoa' },
              ja: '{花|はな}{火|び}が {作|つく}れます'
            },
            {
              id: 'd',
              label: { en: 'Repair glasses', vi: 'Sửa được kính' },
              ja: '{眼|め}{鏡|がね}が {直|なお}せます'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: {
            en: 'What can you see when you put on the old glasses?',
            vi: 'Đeo cái kính cũ vào thì nhìn thấy gì?'
          },
          ja: '{古|ふる}い {眼|め}{鏡|がね}を かけると、{何|なに}が {見|み}えますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Beautiful fireworks', vi: 'Pháo hoa đẹp' },
              ja: 'きれいな {花|はな}{火|び}'
            },
            {
              id: 'b',
              label: { en: 'Other birds', vi: 'Những con chim khác' },
              ja: 'ほかの {鳥|とり}'
            },
            {
              id: 'c',
              label: { en: 'A red umbrella', vi: 'Cái ô màu đỏ' },
              ja: '{赤|あか}い {傘|かさ}'
            },
            {
              id: 'd',
              label: { en: 'The town of long ago', vi: 'Thị trấn ngày xưa' },
              ja: '{昔|むかし}の {町|まち}'
            }
          ],
          correctId: 'd'
        },
        {
          id: 'q3',
          question: {
            en: 'How long can the red umbrella be used in a day?',
            vi: 'Mỗi ngày dùng được cái ô đỏ bao lâu?'
          },
          ja: '{赤|あか}い {傘|かさ}は、1{日|にち}に どのくらい {使|つか}えますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Only ten minutes', vi: 'Chỉ 10 phút' },
              ja: '10{分|ぷん}だけ'
            },
            {
              id: 'b',
              label: { en: 'Only one hour', vi: 'Chỉ 1 tiếng' },
              ja: '1{時|じ}{間|かん}だけ'
            },
            {
              id: 'c',
              label: { en: 'Only in the evening', vi: 'Chỉ buổi tối' },
              ja: '{晩|ばん}だけ'
            },
            { id: 'd', label: { en: 'Anytime', vi: 'Lúc nào cũng được' }, ja: 'いつでも' }
          ],
          correctId: 'a'
        },
        {
          id: 'q4',
          question: {
            en: 'What did Popo do on the summer evening?',
            vi: 'Tối mùa hè, Popo đã làm gì?'
          },
          ja: '{夏|なつ}の {晩|ばん}、ポポは {何|なに}を しましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'He watched fireworks from home', vi: 'Xem pháo hoa từ nhà' },
              ja: 'うちから {花|はな}{火|び}を {見|み}ました'
            },
            {
              id: 'b',
              label: { en: 'He went to the sea alone', vi: 'Đi biển một mình' },
              ja: '{一|ひと}{人|り}で {海|うみ}へ {行|い}きました'
            },
            {
              id: 'c',
              label: {
                en: 'He flew in the sky with the children',
                vi: 'Bay trên trời cùng bọn trẻ'
              },
              ja: '{子|こ}どもたちと {空|そら}を {飛|と}びました'
            },
            {
              id: 'd',
              label: { en: 'He read a book to the children', vi: 'Đọc sách cho bọn trẻ' },
              ja: '{子|こ}どもたちに {本|ほん}を {読|よ}みました'
            }
          ],
          correctId: 'c'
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
    }
  ]
};
