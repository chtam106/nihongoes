import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 27 (potential verbs, 見える/聞こえる, しか). */
export const n4Lesson27: Lesson<Bilingual> = {
  id: 'lesson-27',
  number: 27,
  title: {
    vi: 'Tôi nói được một chút tiếng Nhật',
    en: 'I can speak a little Japanese'
  },
  focus: {
    vi: 'Diễn tả khả năng bằng động từ thể khả năng, cảm nhận tự nhiên với 見えます/聞こえます, và giới hạn với しか.',
    en: 'Say what you can do with the potential form, what you naturally see and hear with 見えます/聞こえます, and what is limited with しか.'
  },
  vocab: [
    {
      word: '{飼|か}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nuôi (thú cưng)',
        en: 'to keep, to have (a pet)'
      }
    },
    {
      word: '{走|はし}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chạy [道を～: trên đường]',
        en: 'to run [道を～: along the road]'
      }
    },
    {
      word: '{見|み}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhìn thấy (tự lọt vào mắt) [山が～: núi]',
        en: 'to be visible, can be seen (comes into view by itself) [山が～: mountains]'
      }
    },
    {
      word: '{聞|き}こえます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghe thấy (tự lọt vào tai) [音が～: âm thanh]',
        en: 'to be audible, can be heard (reaches your ears by itself) [音が～: a sound]'
      }
    },
    {
      word: 'できます [{道|みち}が～]',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được xây xong, làm xong; mới có',
        en: 'to be built, to be finished; to newly open or appear'
      }
    },
    {
      word: '{開|ひら}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mở, tổ chức [教室を～: lớp học]',
        en: 'to open, to hold [教室を～: a class]'
      }
    },
    {
      word: '{心|しん}{配|ぱい} [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'lo, thấy lo (tính từ, 将来が～です: lo về tương lai)',
        en: 'worried, anxious (adjective, 将来が～です: worried about the future)'
      }
    },
    {
      word: 'ペット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pet - thú cưng',
        en: 'pet'
      }
    },
    {
      word: '{鳥|とり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chim',
        en: 'bird'
      }
    },
    {
      word: '{声|こえ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giọng nói, tiếng (của người, con vật)',
        en: 'voice, sound (made by a person or an animal)'
      }
    },
    {
      word: '{波|なみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sóng (biển, nước)',
        en: 'wave (in the sea or other water)'
      }
    },
    {
      word: '{花|はな}{火|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pháo hoa',
        en: 'fireworks'
      }
    },
    {
      word: '{道|どう}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dụng cụ',
        en: 'tool'
      }
    },
    {
      word: 'クリーニング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cleaning - giặt là ở tiệm, đồ gửi tiệm giặt',
        en: 'dry cleaning (the service, or the clothes you take there)'
      }
    },
    {
      word: 'マンション',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mansion - chung cư',
        en: 'apartment building, condominium'
      }
    },
    {
      word: 'キッチン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kitchen - nhà bếp (từ mượn)',
        en: 'kitchen (loanword)'
      }
    },
    {
      word: '～{教|きょう}{室|しつ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'lớp dạy ~ (料理教室: lớp dạy nấu ăn)',
        en: '~ class (料理教室: cooking class)'
      }
    },
    {
      word: 'パーティールーム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'party room - phòng tiệc',
        en: 'party room'
      }
    },
    {
      word: '{方|かた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vị (cách nói lịch sự của ひと, あの 方: vị kia)',
        en: 'person (polite word for ひと, あの 方: that person over there)'
      }
    },
    {
      word: '～{後|ご}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ sau (１週間後: 1 tuần sau)',
        en: '~ later (１週間後: one week later)'
      }
    },
    {
      word: '～しか',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'chỉ ~ (đi với phủ định)',
        en: 'only ~ (used with a negative)'
      }
    },
    {
      word: 'ほかの',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: '~ khác (đứng ngay trước danh từ, ほかの人: người khác)',
        en: 'other ~, another ~ (comes right before a noun, ほかの人: other people)'
      }
    },
    {
      word: 'はっきり',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'rõ, rõ ràng (nhìn, nghe, nói, ...)',
        en: 'clearly (seeing, hearing, speaking, ...)'
      }
    },
    {
      word: '{家|か}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ nội thất',
        en: 'furniture'
      }
    },
    {
      word: '{本|ほん}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giá sách',
        en: 'bookshelf'
      }
    },
    {
      word: 'いつか',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lúc nào đó, một ngày nào đó',
        en: 'sometime, someday'
      }
    },
    {
      word: '{建|た}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xây dựng, xây (nhà, tòa nhà, ...)',
        en: 'to build (a house, a building, ...)'
      }
    },
    {
      word: 'すばらしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tuyệt vời (ước mơ, tác phẩm, cảnh đẹp, ...)',
        en: 'wonderful (a dream, a work of art, a view, ...)'
      }
    },
    {
      word: '{子|こ}どもたち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bọn trẻ, các em',
        en: 'children, kids'
      }
    },
    {
      word: '{大|だい}{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'rất thích',
        en: 'to like very much, to love'
      }
    },
    {
      word: '{主|しゅ}{人|じん}{公|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhân vật chính',
        en: 'main character'
      }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hình dạng',
        en: 'shape, form'
      }
    },
    {
      word: '{不|ふ}{思|し}{議|ぎ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'kỳ lạ, kỳ diệu (khó giải thích)',
        en: 'strange, mysterious (hard to explain)'
      }
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pocket - túi (trên quần áo, cặp, ...)',
        en: 'pocket (on clothes, a bag, ...)'
      }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'ví dụ',
        en: 'for example'
      }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gắn, đính [ポケットを～: túi]',
        en: 'to attach [ポケットを～: a pocket]'
      }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tự do, theo ý mình',
        en: 'freely, as you like'
      }
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bầu trời',
        en: 'sky'
      }
    },
    {
      word: '{飛|と}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bay',
        en: 'to fly'
      }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày xưa',
        en: 'long ago, the old days'
      }
    },
    {
      word: '{自|じ}{分|ぶん}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'bản thân',
        en: 'oneself'
      }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tương lai',
        en: 'future'
      }
    }
  ],
  phrases: [
    {
      word: '{何|なん}でもできますね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị cái gì cũng làm được nhỉ.',
        en: "You can do anything, can't you?"
      }
    },
    {
      word: 'すばらしい{夢|ゆめ}ですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ước mơ tuyệt vời quá.',
        en: 'What a wonderful dream.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson27-piano',
      title: {
        vi: 'Căn phòng nhìn ra biển',
        en: 'A room with a view of the sea'
      },
      summary: {
        vi: 'Anh Miller đến nhà chị Sato, hai người nói chuyện về lớp dạy piano của chị.',
        en: "Mr. Miller visits Ms. Sato's home and they talk about her piano class."
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'いい{部屋|へや}ですね。{窓|まど}から{海|うみ}が{見|み}えますね。',
          meaning: {
            vi: 'Phòng đẹp quá. Từ cửa sổ nhìn thấy cả biển nhỉ.',
            en: 'What a nice room. You can see the sea from the window.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。{静|しず}かな{日|ひ}には{波|なみ}の{音|おと}も{聞|き}こえるんですよ。',
          meaning: {
            vi: 'Vâng. Hôm nào yên tĩnh còn nghe thấy cả tiếng sóng đấy.',
            en: 'Yes. On quiet days you can hear the waves too.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{大|おお}きいピアノですね。',
          meaning: {
            vi: 'Thích thật. Đàn piano to quá.',
            en: "How nice. That's a big piano."
          }
        },
        {
          speakerId: 'sato',
          ja: 'ここで{子|こ}どもたちのピアノ{教|きょう}{室|しつ}を{開|ひら}いているんです。',
          meaning: {
            vi: 'Tôi mở lớp dạy piano cho bọn trẻ ở đây.',
            en: 'I run a piano class for children here.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{何|なん}{人|にん}{来|き}ますか？',
          meaning: {
            vi: 'Vậy à. Có mấy em đến học?',
            en: 'I see. How many children come?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{先|せん}{月|げつ}{始|はじ}めました。{土|ど}{曜|よう}{日|び}は{３|さん}{人|にん}{来|き}ますが、{日|にち}{曜|よう}{日|び}は{１人|ひとり}しか{来|き}ません。',
          meaning: {
            vi: 'Tôi mới mở tháng trước. Thứ bảy có 3 em đến, nhưng chủ nhật chỉ có 1 em thôi.',
            en: 'I started it last month. Three children come on Saturdays, but only one comes on Sundays.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'あの{本|ほん}{棚|だな}はおもしろい{形|かたち}ですね。どこで{買|か}ったんですか？',
          meaning: {
            vi: 'Cái giá sách kia hình dáng thú vị nhỉ. Chị mua ở đâu vậy?',
            en: 'That bookshelf has an interesting shape. Where did you buy it?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{父|ちち}に{作|つく}ってもらったんです。きのうできました。{父|ちち}は{家|か}{具|ぐ}が{作|つく}れるんです。',
          meaning: {
            vi: 'Bố tôi làm cho đấy. Hôm qua mới xong. Bố tôi đóng được đồ nội thất.',
            en: 'My father made it for me. It was finished yesterday. He can make furniture.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'お{父|とう}さんは{何|なん}でもできますね。',
          meaning: {
            vi: 'Bố chị cái gì cũng làm được nhỉ.',
            en: "Your father can do anything, can't he?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。いつか{父|ちち}と{家|いえ}を{建|た}てて、{大|おお}きい{教|きょう}{室|しつ}を{開|ひら}きたいです。',
          meaning: {
            vi: 'Vâng. Một ngày nào đó, tôi muốn cùng bố xây một ngôi nhà rồi mở lớp học lớn.',
            en: 'Yes. Someday I want to build a house with him and open a big class there.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すばらしい{夢|ゆめ}ですね。',
          meaning: {
            vi: 'Ước mơ tuyệt vời quá.',
            en: 'What a wonderful dream.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-potential',
      flashcardSentences: [
        {
          ja: 'トムさんは{漢|かん}{字|じ}が{書|か}けます。',
          meaning: {
            vi: 'Anh Tom viết được chữ Hán. (nói gọn bằng một động từ)',
            en: 'Tom can write kanji. (said with just one verb)'
          }
        },
        {
          ja: 'いいえ、{泳|およ}げません。',
          meaning: {
            vi: 'Không, tôi không bơi được. (trả lời câu "Anh/Chị có bơi được không?")',
            en: 'No, I can\'t swim. (answer to "Can you swim?")'
          }
        },
        {
          ja: '{泳|およ}げますか？',
          meaning: {
            vi: 'Anh/Chị có bơi được không?',
            en: 'Can you swim?'
          }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんはあしたのパーティーに',
          answer: 'こられます',
          after: '。',
          distractors: ['きられます', 'きえます', 'きます'],
          meaning: {
            vi: 'Bữa tiệc ngày mai anh Tanaka đến dự được.',
            en: 'Mr. Tanaka can come to the party tomorrow.'
          }
        },
        {
          before: 'この{図|と}{書|しょ}{館|かん}でビデオが',
          answer: '{借|か}りられます',
          after: '。',
          distractors: ['{借|か}ります', '{借|か}りせます', '{借|か}られます'],
          meaning: {
            vi: 'Ở thư viện này mượn được băng video.',
            en: 'You can borrow videos at this library.'
          }
        },
        {
          before: '「{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}が{読|よ}めますか？」「いいえ、',
          answer: '{読|よ}めません',
          after: '。」',
          distractors: ['{読|よ}みません', '{読|よ}まれません', '{読|よ}めます'],
          meaning: {
            vi: 'Anh/Chị có đọc được báo tiếng Nhật không? - Không, tôi không đọc được.',
            en: "Can you read Japanese newspapers? - No, I can't."
          }
        }
      ],
      title: {
        vi: 'Động từ thể khả năng',
        en: 'Potential verbs'
      },
      explanation: {
        vi: 'Thể khả năng nghĩa là "làm được, có thể làm", cùng nghĩa với thể nguyên dạng + ことが できます (bài 18) nhưng gọn hơn và hay dùng hơn khi nói chuyện. Dùng khi một người có năng lực làm việc đó, hoặc khi hoàn cảnh cho phép.\nCách chia xem bảng bên dưới. Chia xong, động từ này đổi dạng như nhóm II ({書|か}ける, {書|か}けない, {書|か}けて).\n- を đổi thành が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます).\n- Các trợ từ khác giữ nguyên ({友|とも}{達|だち}に {会|あ}えます). を chỉ nơi đi qua (bài 23) cũng giữ nguyên ({空|そら}を {飛|と}べます).\n- わかります tự nó đã nghĩa là "hiểu được" nên không nói わかれます.\nいただけませんか ở bài 26 chính là thể khả năng của いただきます.',
        en: 'The potential form means "can do, to be able to do". It means the same as the dictionary form + ことが できます (Lesson 18), but it is shorter and more common in conversation. Use it when someone has the ability to do something, or when the situation allows it.\nSee the table below for how to make it. The new verb then conjugates like a Group 2 verb ({書|か}ける, {書|か}けない, {書|か}けて).\n- を becomes が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます).\n- Other particles stay the same ({友|とも}{達|だち}に {会|あ}えます). The を that marks a place you pass through (Lesson 23) also stays ({空|そら}を {飛|と}べます).\n- わかります already includes the idea of "can understand", so わかれます is not used.\nいただけませんか in Lesson 26 is in fact the potential form of いただきます.'
      },
      formTables: [
        {
          title: {
            vi: 'Nhóm I',
            en: 'Group 1'
          },
          summary: {
            vi: 'Đổi âm trước ます từ hàng い sang hàng え.',
            en: 'Change the sound before ます from the い row to the え row.'
          },
          rows: [
            {
              label: {
                vi: 'かいます (mua)',
                en: 'かいます (buy)'
              },
              polite: { ja: '{買|か}えます' },
              plain: { ja: '{買|か}える' }
            },
            {
              label: {
                vi: 'かきます',
                en: 'かきます'
              },
              polite: { ja: '{書|か}けます' },
              plain: { ja: '{書|か}ける' }
            },
            {
              label: {
                vi: 'およぎます',
                en: 'およぎます'
              },
              polite: { ja: '{泳|およ}げます' },
              plain: { ja: '{泳|およ}げる' }
            },
            {
              label: {
                vi: 'はなします',
                en: 'はなします'
              },
              polite: { ja: '{話|はな}せます' },
              plain: { ja: '{話|はな}せる' }
            },
            {
              label: {
                vi: 'まちます',
                en: 'まちます'
              },
              polite: { ja: '{待|ま}てます' },
              plain: { ja: '{待|ま}てる' }
            },
            {
              label: {
                vi: 'あそびます',
                en: 'あそびます'
              },
              polite: { ja: '{遊|あそ}べます' },
              plain: { ja: '{遊|あそ}べる' }
            },
            {
              label: {
                vi: 'よみます',
                en: 'よみます'
              },
              polite: { ja: '{読|よ}めます' },
              plain: { ja: '{読|よ}める' }
            },
            {
              label: {
                vi: 'かえります',
                en: 'かえります'
              },
              polite: { ja: '{帰|かえ}れます' },
              plain: { ja: '{帰|かえ}れる' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm II',
            en: 'Group 2'
          },
          summary: {
            vi: 'Bỏ ます, thêm られます.',
            en: 'Drop ます and add られます.'
          },
          rows: [
            {
              label: {
                vi: 'たべます',
                en: 'たべます'
              },
              polite: { ja: '{食|た}べられます' },
              plain: { ja: '{食|た}べられる' }
            },
            {
              label: {
                vi: 'かります',
                en: 'かります'
              },
              polite: { ja: '{借|か}りられます' },
              plain: { ja: '{借|か}りられる' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm III',
            en: 'Group 3'
          },
          summary: {
            vi: 'Học thuộc. Danh từ + します thì đổi します thành できます.',
            en: 'Learn these by heart. For noun + します, change します to できます.'
          },
          rows: [
            {
              label: {
                vi: 'きます',
                en: 'きます'
              },
              polite: { ja: '{来|こ}られます' },
              plain: { ja: '{来|こ}られる' }
            },
            {
              label: {
                vi: 'します',
                en: 'します'
              },
              polite: { ja: 'できます' },
              plain: { ja: 'できる' }
            }
          ]
        }
      ],

      examples: [
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}が{話|はな}せます。',
          meaning: {
            vi: 'Tôi nói được tiếng Nhật.',
            en: 'I can speak Japanese.'
          }
        },
        {
          ja: 'この{図|と}{書|しょ}{館|かん}でビデオが{借|か}りられます。',
          meaning: {
            vi: 'Ở thư viện này mượn được băng video.',
            en: 'You can borrow videos at this library.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng thể khả năng: はい、{読|よ}めます / いいえ、{読|よ}めません.',
          en: 'Answer with the potential form: はい、{読|よ}めます / いいえ、{読|よ}めません.'
        },

        examples: [
          {
            ja: '{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}が{読|よ}めますか？',
            meaning: {
              vi: 'Chị đọc được báo tiếng Nhật không?',
              en: 'Can you read Japanese newspapers?'
            },

            dialogueGroup: 'qa-27-1-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{読|よ}めません。',
            meaning: {
              vi: 'Không, tôi không đọc được.',
              en: "No, I can't."
            },

            dialogueGroup: 'qa-27-1-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{一人|ひとり}で{病|びょう}{院|いん}へ{行|い}けますか？',
            meaning: {
              vi: 'Anh đi bệnh viện một mình được không?',
              en: 'Can you go to the hospital by yourself?'
            },

            dialogueGroup: 'qa-27-1-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{行|い}けます。',
            meaning: {
              vi: 'Được, tôi đi được.',
              en: 'Yes, I can.'
            },

            dialogueGroup: 'qa-27-1-2',
            speaker: {
              name: 'タワポン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',
      flashcardSentences: [
        {
          ja: '{鳥|とり}の{声|こえ}が{聞|き}こえます。',
          meaning: {
            vi: 'Tôi nghe thấy tiếng chim hót.',
            en: 'I can hear birds singing.'
          }
        },
        {
          ja: '{窓|まど}から{山|やま}が{見|み}えます。',
          meaning: {
            vi: 'Từ cửa sổ nhìn thấy núi.',
            en: 'You can see the mountains from the window.'
          }
        }
      ],

      clozes: [
        {
          before: '{山|やま}がはっきり',
          answer: '{見|み}えます',
          after: '。',
          distractors: ['{見|み}られます', '{見|み}ます', '{見|み}せます'],
          meaning: {
            vi: 'Nhìn thấy núi rất rõ. (tự nhiên lọt vào mắt)',
            en: 'You can see the mountains clearly. (they come into view by themselves)'
          }
        },
        {
          before: '{鳥|とり}の{声|こえ}が',
          answer: '{聞|き}こえます',
          after: '。',
          distractors: ['{聞|き}けます', '{聞|き}きます', '{聞|き}かせます'],
          meaning: {
            vi: 'Nghe thấy tiếng chim hót. (tự nhiên lọt vào tai)',
            en: 'You can hear birds singing. (the sound reaches your ears by itself)'
          }
        },
        {
          before: '{新|しん}{宿|じゅく}で{今|いま}、{黒|くろ}{沢|さわ}の{映|えい}{画|が}が',
          answer: '{見|み}られます',
          after: '。',
          distractors: ['{見|み}えます', '{見|み}ます', '{見|み}せます'],
          meaning: {
            vi: 'Bây giờ ở Shinjuku có thể xem phim của đạo diễn Kurosawa. (có cơ hội xem)',
            en: "You can see Kurosawa's films in Shinjuku now. (there is a chance to see them)"
          }
        }
      ],
      title: {
        vi: 'Nhìn/nghe thấy tự nhiên (見えます/聞こえます)',
        en: 'Seeing and hearing without trying (見えます/聞こえます)'
      },
      explanation: {
        vi: '{見|み}えます và {聞|き}こえます dùng khi cảnh hay âm thanh tự lọt vào mắt, vào tai, mình không cần cố. {見|み}られます và {聞|き}けます là thể khả năng của {見|み}ます, {聞|き}きます: mình muốn xem, muốn nghe và có điều kiện để làm việc đó. Thứ nhìn thấy, nghe thấy đi với が.',
        en: '{見|み}えます and {聞|き}こえます are used when a sight or a sound comes to you by itself, without any effort. {見|み}られます and {聞|き}けます are the potential forms of {見|み}ます and {聞|き}きます: you want to see or hear something, and you have the chance to do it. The thing you see or hear takes が.'
      },

      examples: [
        {
          ja: '{山|やま}がはっきり{見|み}えます。',
          meaning: {
            vi: 'Nhìn thấy núi rất rõ.',
            en: 'You can see the mountains clearly.'
          }
        },
        {
          ja: '{鳥|とり}の{声|こえ}が{聞|き}こえます。',
          meaning: {
            vi: 'Tôi nghe thấy tiếng chim hót.',
            en: 'I can hear birds singing.'
          }
        },
        {
          ja: '{新|しん}{宿|じゅく}で{今|いま}、{黒|くろ}{沢|さわ}の{映|えい}{画|が}が{見|み}られます。',
          meaning: {
            vi: 'Bây giờ ở Shinjuku có thể xem phim của đạo diễn Kurosawa.',
            en: "You can see Kurosawa's films in Shinjuku now."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng chính động từ đó: はい、{見|み}えます / いいえ、{見|み}えません, はい、{聞|き}こえます / いいえ、{聞|き}こえません.',
          en: 'Answer with the same verb: はい、{見|み}えます / いいえ、{見|み}えません, はい、{聞|き}こえます / いいえ、{聞|き}こえません.'
        },
        examples: [
          {
            ja: 'ここから{海|うみ}が{見|み}えますか？',
            meaning: {
              vi: 'Từ đây có nhìn thấy biển không?',
              en: 'Can you see the sea from here?'
            },
            dialogueGroup: 'qa-27-2-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{見|み}えません。でも、{波|なみ}の{音|おと}は{聞|き}こえますよ。',
            meaning: {
              vi: 'Không, không nhìn thấy. Nhưng tiếng sóng thì nghe thấy đấy.',
              en: "No, you can't. But you can hear the sound of the waves."
            },
            dialogueGroup: 'qa-27-2-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N が できます',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{近|ちか}くに{新|あたら}しい{公|こう}{園|えん}ができました。',
          meaning: {
            vi: 'Gần nhà ga vừa có thêm một công viên mới.',
            en: 'A new park has opened near the station.'
          }
        },
        {
          ja: 'パンはもうすぐできます。',
          meaning: {
            vi: 'Bánh mì sắp xong rồi.',
            en: 'The bread will be ready soon.'
          }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}の{前|まえ}',
          answer: 'に',
          after: '{大|おお}きいスーパーができました。',
          distractors: ['で', 'を', 'へ'],
          meaning: {
            vi: 'Trước ga vừa mở một siêu thị lớn.',
            en: 'A big supermarket has opened in front of the station.'
          }
        },
        {
          before: '{晩|ばん}ごはん',
          answer: 'が',
          after: 'できましたよ。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Cơm tối xong rồi đấy.',
            en: 'Dinner is ready.'
          }
        },
        {
          before: 'クリーニングはいつ',
          answer: 'できます',
          after: 'か？',
          distractors: ['できました', 'します', 'なります'],
          meaning: {
            vi: 'Đồ giặt khi nào thì xong ạ?',
            en: 'When will my dry cleaning be ready?'
          }
        }
      ],
      title: {
        vi: 'Xong, mới có (できます)',
        en: 'Being finished, newly appearing (できます)'
      },
      explanation: {
        vi: 'Ngoài nghĩa "có thể", できます còn dùng khi một thứ mới xuất hiện (cửa hàng, con đường, tòa nhà mới xây xong) hoặc khi làm xong một thứ (bữa ăn, đồ giặt). Thứ mới có hoặc làm xong đi với が, nơi chốn đi với に.',
        en: 'Besides "can do", できます is also used when something new appears (a store, a road, a building that has just been built) or when something is finished and ready (a meal, dry cleaning). The new or finished thing takes が, and the place takes に.'
      },
      examples: [
        {
          ja: '{駅|えき}の{前|まえ}に{大|おお}きいスーパーができました。',
          meaning: {
            vi: 'Trước ga vừa mở một siêu thị lớn.',
            en: 'A big supermarket has opened in front of the station.'
          }
        },
        {
          ja: '{晩|ばん}ごはんができましたよ。',
          meaning: {
            vi: 'Cơm tối xong rồi đấy.',
            en: 'Dinner is ready.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'クリーニングはいつできますか？',
            meaning: {
              vi: 'Đồ giặt khi nào thì xong ạ?',
              en: 'When will my dry cleaning be ready?'
            },
            dialogueGroup: 'qa-27-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{土|ど}{曜|よう}{日|び}にできます。',
            meaning: {
              vi: 'Thứ bảy là xong ạ.',
              en: 'It will be ready on Saturday.'
            },

            dialogueGroup: 'qa-27-3-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N しか V-negative',
      flashcardSentences: [
        {
          ja: '{財|さい}{布|ふ}に{１００|ひゃく}{円|えん}しかありません。',
          meaning: {
            vi: 'Trong ví tôi chỉ có 100 yên. (nhấn mạnh là ít, câu phủ định)',
            en: 'I only have 100 yen in my wallet. (stresses how little it is, negative sentence)'
          }
        }
      ],
      clozes: [
        {
          before: 'ローマ{字|じ}',
          answer: 'しか',
          after: '{書|か}けません。',
          distractors: ['だけ', 'も', 'でも'],
          meaning: {
            vi: 'Tôi chỉ viết được chữ La Mã.',
            en: 'I can only write romaji.'
          }
        },
        {
          before:
            '{私|わたし}の{会|かい}{社|しゃ}は{夏|なつ}{休|やす}みが{１週|いっしゅう}{間|かん}しか',
          answer: 'ありません',
          after: '。',
          distractors: ['あります', 'ありました', 'いません'],
          meaning: {
            vi: 'Công ty tôi chỉ được nghỉ hè một tuần.',
            en: 'At my company, summer vacation is only one week.'
          }
        },
        {
          before: 'この{花|はな}は{北|ほっ}{海|かい}{道|どう}',
          answer: 'でしか',
          after: '{見|み}られません。',
          distractors: ['しかで', 'でだけ', 'でも'],
          meaning: {
            vi: 'Hoa này chỉ ngắm được ở Hokkaido.',
            en: 'You can only see this flower in Hokkaido.'
          }
        }
      ],
      title: {
        vi: 'Chỉ ~ (しか + phủ định)',
        en: 'Only ~ (しか + negative)'
      },
      explanation: {
        vi: 'しか đi với động từ phủ định nhưng cả câu nghĩa là "chỉ ~", kèm cảm giác là ít, không đủ. だけ (bài 11) thì động từ vẫn khẳng định và chỉ nêu giới hạn, không có ý chê ít. Ví dụ: ローマ{字|じ}だけ {書|か}けます.\nしか thay chỗ が và を, còn với các trợ từ khác thì đứng sau (にしか, でしか).',
        en: 'しか goes with a negative verb, but the whole sentence means "only ~", with the feeling that it is little or not enough. With だけ (Lesson 11), the verb stays affirmative and the sentence just states the limit, without saying it is too little. Example: ローマ{字|じ}だけ {書|か}けます.\nしか replaces が and を, and it comes after other particles (にしか, でしか).'
      },
      examples: [
        {
          ja: 'ローマ{字|じ}しか{書|か}けません。',
          meaning: {
            vi: 'Tôi chỉ viết được chữ La Mã.',
            en: 'I can only write romaji.'
          }
        },
        {
          ja: '{私|わたし}の{会|かい}{社|しゃ}は{夏|なつ}{休|やす}みが{１週|いっしゅう}{間|かん}しかありません。',
          meaning: {
            vi: 'Công ty tôi chỉ được nghỉ hè một tuần.',
            en: 'At my company, summer vacation is only one week.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}にしか{兄|あに}に{会|あ}えません。',
          meaning: {
            vi: 'Tôi chỉ gặp được anh trai vào chủ nhật.',
            en: 'I can only see my older brother on Sundays.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{学|がく}{生|せい}は{何|なん}{人|にん}{来|き}ましたか？',
            meaning: {
              vi: 'Có mấy sinh viên đến?',
              en: 'How many students came?'
            },
            dialogueGroup: 'qa-27-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{３|さん}{人|にん}しか{来|き}ませんでした。',
            meaning: {
              vi: 'Chỉ có 3 người đến. (ít hơn mình nghĩ)',
              en: 'Only three came. (fewer than expected)'
            },
            dialogueGroup: 'qa-27-4-1',
            speaker: {
              name: '小川',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      flashcardSentences: [
        {
          ja: 'ひらがなは{読|よ}めますが、{漢|かん}{字|じ}は{読|よ}めません。',
          meaning: {
            vi: 'Hiragana thì tôi đọc được, còn chữ Hán thì không.',
            en: "I can read hiragana, but I can't read kanji."
          }
        }
      ],
      clozes: [
        {
          before: 'ワインは{飲|の}みますが、ビール',
          answer: 'は',
          after: '{飲|の}みません。',
          distractors: ['が', 'を', 'も'],
          meaning: {
            vi: 'Rượu vang thì tôi uống, còn bia thì không.',
            en: "I drink wine, but I don't drink beer."
          }
        },
        {
          before: '{平|へい}{日|じつ}は{忙|いそが}しいですが、{週|しゅう}{末|まつ}は',
          answer: '{暇|ひま}です',
          after: '。',
          distractors: ['{暇|ひま}じゃありません', '{忙|いそが}しいです', 'にぎやかです'],
          meaning: {
            vi: 'Ngày thường thì tôi bận, còn cuối tuần thì rảnh.',
            en: "I'm busy on weekdays, but I'm free on weekends."
          }
        },
        {
          before: '{肉|にく}は{食|た}べます',
          answer: 'が',
          after: '、{魚|さかな}は{食|た}べません。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            vi: 'Thịt thì tôi ăn, nhưng cá thì không.',
            en: "I eat meat, but I don't eat fish."
          }
        }
      ],
      title: {
        vi: 'は đối lập',
        en: 'Contrast with は'
      },
      explanation: {
        vi: 'Khi đặt hai thứ cạnh nhau để so sánh trái ngược (cái này thì ..., còn cái kia thì ...), đánh dấu cả hai bằng は. は này thay chỗ が và を (ワインを {飲|の}みます → ワインは {飲|の}みます). Hai vế thường nối bằng が ("nhưng").\nBài 17 và bài 26 đã đổi を, が thành は. Ở bài 26, bạn cũng đã so hai thứ với {好|す}きです, {嫌|きら}いです. Cách so này còn dùng được với các động từ khác, và với từ chỉ thời gian như {平|へい}{日|じつ}, {週|しゅう}{末|まつ}.',
        en: 'When you put two things side by side to contrast them (this one does ..., but that one doesn\'t), mark both with は. This は replaces が and を (ワインを {飲|の}みます → ワインは {飲|の}みます). The two parts are usually joined with が ("but").\nIn Lessons 17 and 26, を and が were already changed to は. In Lesson 26 you also compared two things with {好|す}きです and {嫌|きら}いです. You can make the same contrast with other verbs, and with time words such as {平|へい}{日|じつ} and {週|しゅう}{末|まつ}.'
      },
      examples: [
        {
          ja: 'ワインは{飲|の}みますが、ビールは{飲|の}みません。',
          meaning: {
            vi: 'Rượu vang thì tôi uống, còn bia thì không.',
            en: "I drink wine, but I don't drink beer."
          }
        },
        {
          ja: '{平|へい}{日|じつ}は{忙|いそが}しいですが、{週|しゅう}{末|まつ}は{暇|ひま}です。',
          meaning: {
            vi: 'Ngày thường thì tôi bận, còn cuối tuần thì rảnh.',
            en: "I'm busy on weekdays, but I'm free on weekends."
          }
        }
      ]
    },
    {
      pattern: 'N では / N には',
      flashcardSentences: [
        {
          ja: '{私|わたし}の{町|まち}には{大|おお}きい{病|びょう}{院|いん}がありません。',
          meaning: {
            vi: 'Ở thị trấn của tôi không có bệnh viện lớn.',
            en: 'There is no big hospital in my town.'
          }
        }
      ],
      clozes: [
        {
          before: '{天|てん}{気|き}のいい{日|ひ}',
          answer: 'には',
          after: '{海|うみ}が{見|み}えるんです。',
          distractors: ['では', 'からは', 'を'],
          meaning: {
            vi: 'Ngày đẹp trời thì nhìn thấy biển.',
            en: 'On days with nice weather, you can see the sea.'
          }
        },
        {
          before: 'ここ',
          answer: 'からは',
          after: '{東|とう}{京|きょう}スカイツリーが{見|み}えません。',
          distractors: ['には', 'では', 'へは'],
          meaning: {
            vi: 'Từ đây không nhìn thấy Tokyo Skytree.',
            en: "You can't see Tokyo Skytree from here."
          }
        },
        {
          before: 'このマンション',
          answer: 'では',
          after: '{鳥|とり}や{小|ちい}さい{魚|さかな}しか{飼|か}えません。',
          distractors: ['には', 'からは', 'へは'],
          meaning: {
            vi: 'Ở chung cư này chỉ nuôi được mấy con như chim, cá nhỏ.',
            en: 'In this apartment building, you can only keep pets like birds and small fish.'
          }
        }
      ],
      title: {
        vi: 'Nhấn mạnh với は sau trợ từ',
        en: 'Adding は after a particle for emphasis'
      },
      explanation: {
        vi: 'Khi muốn lấy danh từ đã có trợ từ làm chủ đề, hoặc nhấn mạnh nó để so với chỗ khác, lúc khác, đặt は sau trợ từ: に → には, で → では, から → からは. Trợ từ vẫn giữ nghĩa cũ, は chỉ thêm ý "thì". Bạn đã gặp cách này ở {日|に}{本|ほん}では (bài 18). Riêng が và を thì は thay luôn.',
        en: 'To make a noun that already has a particle the topic, or to stress it in contrast with other places or times, put は after the particle: に → には, で → では, から → からは. The particle keeps its meaning, and は only adds the idea of "as for this one". You have already seen this in {日|に}{本|ほん}では (Lesson 18). With が and を, は simply replaces them.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}のいい{日|ひ}には{海|うみ}が{見|み}えるんです。',
          meaning: {
            vi: 'Ngày đẹp trời thì nhìn thấy biển.',
            en: 'On days with nice weather, you can see the sea.'
          }
        },
        {
          ja: 'ここからは{東|とう}{京|きょう}スカイツリーが{見|み}えません。',
          meaning: {
            vi: 'Từ đây không nhìn thấy Tokyo Skytree.',
            en: "You can't see Tokyo Skytree from here."
          }
        },
        {
          ja: 'このマンションでは{鳥|とり}や{小|ちい}さい{魚|さかな}しか{飼|か}えません。',
          meaning: {
            vi: 'Ở chung cư này chỉ nuôi được mấy con như chim, cá nhỏ.',
            en: 'In this apartment building, you can only keep pets like birds and small fish.'
          }
        }
      ]
    }
  ]
};
