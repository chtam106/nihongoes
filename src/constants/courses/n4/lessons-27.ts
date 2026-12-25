import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 27 (potential verbs, 見える/聞こえる, しか). */
export const n4Lesson27: Lesson = {
  id: 'lesson-27',
  number: 27,
  title: { vi: 'Tôi nói được một chút tiếng Nhật' },
  focus: {
    vi: 'Diễn tả khả năng bằng động từ thể khả năng, cảm nhận tự nhiên với 見えます/聞こえます, và giới hạn với しか.'
  },
  vocab: [
    {
      word: '{飼|か}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'nuôi (thú cưng)' }
    },
    {
      word: '{走|はし}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'chạy [道を～: trên đường]' }
    },
    {
      word: '{見|み}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhìn thấy (tự lọt vào mắt) [山が～: núi]' }
    },
    {
      word: '{聞|き}こえます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nghe thấy (tự lọt vào tai) [音が～: âm thanh]' }
    },
    {
      word: 'できます [{道|みち}が～]',
      partOfSpeech: 'verb',
      meaning: { vi: 'được xây xong, làm xong; mới có' }
    },
    {
      word: '{開|ひら}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mở, tổ chức [教室を～: lớp học]' }
    },
    {
      word: '{心|しん}{配|ぱい} [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'lo, thấy lo (tính từ, 将来が～です: lo về tương lai)' }
    },
    {
      word: 'ペット',
      partOfSpeech: 'noun',
      meaning: { vi: 'pet - thú cưng' }
    },
    {
      word: '{鳥|とり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chim' }
    },
    {
      word: '{声|こえ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giọng nói, tiếng (của người, con vật)' }
    },
    {
      word: '{波|なみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sóng (biển, nước)' }
    },
    {
      word: '{花|はな}{火|び}',
      partOfSpeech: 'noun',
      meaning: { vi: 'pháo hoa' }
    },
    {
      word: '{道|どう}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'dụng cụ' }
    },
    {
      word: 'クリーニング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cleaning - giặt là ở tiệm, đồ gửi tiệm giặt' }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngôi nhà (căn nhà để ở, như trong: xây nhà, mua nhà)' }
    },
    {
      word: 'マンション',
      partOfSpeech: 'noun',
      meaning: { vi: 'mansion - chung cư' }
    },
    {
      word: 'キッチン',
      partOfSpeech: 'noun',
      meaning: { vi: 'kitchen - nhà bếp (từ mượn)' }
    },
    {
      word: '～{教|きょう}{室|しつ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'lớp dạy ~ (料理教室: lớp dạy nấu ăn)' }
    },
    {
      word: 'パーティールーム',
      partOfSpeech: 'noun',
      meaning: { vi: 'party room - phòng tiệc' }
    },
    {
      word: '{方|かた}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vị (cách nói lịch sự của ひと, あの 方: vị kia)' }
    },
    {
      word: '～{後|ご}',
      partOfSpeech: 'suffix',
      meaning: { vi: '~ sau (1週間後: 1 tuần sau)' }
    },
    {
      word: '～しか',
      partOfSpeech: 'particle',
      meaning: { vi: 'chỉ ~ (đi với phủ định)' }
    },
    {
      word: 'ほかの',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: '~ khác (đứng ngay trước danh từ, ほかの人: người khác)' }
    },
    {
      word: 'はっきり',
      partOfSpeech: 'adverb',
      meaning: { vi: 'rõ, rõ ràng (nhìn, nghe, nói)' }
    },
    {
      word: '{家|か}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ nội thất' }
    },
    {
      word: '{本|ほん}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giá sách' }
    },
    {
      word: 'いつか',
      partOfSpeech: 'adverb',
      meaning: { vi: 'lúc nào đó, một ngày nào đó' }
    },
    {
      word: '{建|た}てます',
      partOfSpeech: 'verb',
      meaning: { vi: 'xây dựng, xây (nhà)' }
    },
    {
      word: 'すばらしい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'tuyệt vời (ước mơ, tác phẩm, cảnh đẹp)' }
    },
    {
      word: '{子|こ}どもたち',
      partOfSpeech: 'noun',
      meaning: { vi: 'bọn trẻ, các em' }
    },
    {
      word: '{大|だい}{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'rất thích' }
    },
    {
      word: '{主|しゅ}{人|じん}{公|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhân vật chính' }
    },
    {
      word: '{形|かたち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hình dạng' }
    },
    {
      word: '{不|ふ}{思|し}{議|ぎ} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'kỳ lạ' }
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: { vi: 'pocket - túi (trên quần áo)' }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'ví dụ' }
    },
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'gắn, đính' }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'tự do, theo ý mình' }
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bầu trời' }
    },
    {
      word: '{飛|と}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bay' }
    },
    {
      word: '{昔|むかし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày xưa' }
    },
    {
      word: '{自|じ}{分|ぶん}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'bản thân' }
    },
    {
      word: '{将|しょう}{来|らい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tương lai' }
    }
  ],
  phrases: [
    {
      word: '{何|なん}でもできますね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/chị cái gì cũng làm được nhỉ.' }
    },
    {
      word: 'すばらしい{夢|ゆめ}ですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Một ước mơ tuyệt vời nhỉ.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson27-piano',
      title: { vi: 'Căn phòng nhìn ra biển' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'いい{部|へ}{屋|や}ですね。{窓|まど}から{海|うみ}が{見|み}えますね。',
          meaning: { vi: 'Phòng đẹp quá. Từ cửa sổ nhìn thấy cả biển nhỉ.' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ。{静|しず}かな{日|ひ}には{波|なみ}の{音|おと}も{聞|き}こえるんですよ。',
          meaning: { vi: 'Vâng. Hôm nào yên tĩnh còn nghe thấy cả tiếng sóng đấy.' }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{大|おお}きいピアノですね。',
          meaning: { vi: 'Thích thật. Đàn piano to quá.' }
        },
        {
          speakerId: 'sato',
          ja: 'ここで{子|こ}どもたちのピアノ{教|きょう}{室|しつ}を{開|ひら}いているんです。',
          meaning: { vi: 'Tôi mở lớp dạy piano cho bọn trẻ ở đây.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{何|なん}{人|にん}{来|き}ますか？',
          meaning: { vi: 'Vậy à. Có mấy em đến học?' }
        },
        {
          speakerId: 'sato',
          ja: '{先|せん}{月|げつ}{始|はじ}めました。{土|ど}{曜|よう}{日|び}は{3|さん}{人|にん}{来|き}ますが、{日|にち}{曜|よう}{日|び}は{1人|ひとり}しか{来|き}ません。',
          meaning: {
            vi: 'Tôi mới mở tháng trước. Thứ bảy có 3 em đến, nhưng chủ nhật chỉ có 1 em thôi.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'あの{本|ほん}{棚|だな}はおもしろい{形|かたち}ですね。どこで{買|か}ったんですか？',
          meaning: { vi: 'Cái giá sách kia hình dáng thú vị nhỉ. Chị mua ở đâu vậy?' }
        },
        {
          speakerId: 'sato',
          ja: '{父|ちち}に{作|つく}ってもらったんです。きのうできました。{父|ちち}は{家|か}{具|ぐ}が{作|つく}れるんです。',
          meaning: { vi: 'Bố tôi làm cho đấy. Hôm qua mới xong. Bố tôi đóng được đồ nội thất.' }
        },
        {
          speakerId: 'miller',
          ja: 'お{父|とう}さんは{何|なん}でもできますね。',
          meaning: { vi: 'Bố chị cái gì cũng làm được nhỉ.' }
        },
        {
          speakerId: 'sato',
          ja: '{私|わたし}もいつか{父|ちち}と{家|いえ}を{建|た}てて、{大|おお}きい{教|きょう}{室|しつ}を{開|ひら}きたいです。',
          meaning: {
            vi: 'Tôi cũng muốn một ngày nào đó cùng bố xây một ngôi nhà rồi mở lớp học lớn.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すばらしい{夢|ゆめ}ですね。',
          meaning: { vi: 'Một ước mơ tuyệt vời nhỉ.' }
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
          meaning: { vi: 'Anh Tom viết được chữ kanji. (nói gọn bằng một động từ)' }
        },
        {
          ja: 'いいえ、{泳|およ}げません。',
          meaning: { vi: 'Không, tôi không bơi được. (trả lời câu "Bạn có bơi được không?")' }
        },
        { ja: '{泳|およ}げますか？', meaning: { vi: 'Bạn có bơi được không?' } }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんはあしたのパーティーに',
          answer: 'こられます',
          after: '。',
          distractors: ['きられます', 'きえます', 'きます'],
          meaning: { vi: 'Anh Tanaka có thể đến dự bữa tiệc ngày mai.' }
        },
        {
          before: 'この{図|と}{書|しょ}{館|かん}でビデオが',
          answer: '{借|か}りられます',
          after: '。',
          distractors: ['{借|か}ります', '{借|か}りせます', '{借|か}られます'],
          meaning: { vi: 'Ở thư viện này mượn được băng video.' }
        },
        {
          before: '「{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}が{読|よ}めますか？」「いいえ、',
          answer: '{読|よ}めません',
          after: '。」',
          distractors: ['{読|よ}みません', '{読|よ}まれません', '{読|よ}めます'],
          meaning: { vi: 'Bạn có đọc được báo tiếng Nhật không? - Không, tôi không đọc được.' }
        }
      ],
      title: { vi: 'Động từ thể khả năng' },
      explanation: {
        vi: 'Thể khả năng nghĩa là "làm được, có thể làm", cùng nghĩa với thể nguyên dạng + ことが できます (bài 18) nhưng gọn hơn và hay dùng hơn khi nói chuyện. Dùng khi một người có năng lực làm việc đó, hoặc khi hoàn cảnh cho phép.\nCách chia xem bảng bên dưới. Chia xong, động từ này đổi dạng như nhóm II ({書|か}ける, {書|か}けない, {書|か}けて).\n- を đổi thành が ({日|に}{本|ほん}{語|ご}を {話|はな}します → {日|に}{本|ほん}{語|ご}が {話|はな}せます).\n- Các trợ từ khác giữ nguyên ({友|とも}{達|だち}に {会|あ}えます). を chỉ nơi đi qua (bài 23) cũng giữ nguyên ({空|そら}を {飛|と}べます).\n- わかります tự nó đã nghĩa là "hiểu được" nên không nói わかれます.\nいただけませんか ở bài 26 chính là thể khả năng của いただきます.'
      },
      formTables: [
        {
          title: { vi: 'Nhóm I' },
          summary: { vi: 'Đổi âm trước ます từ hàng い sang hàng え.' },
          rows: [
            {
              label: { vi: 'かいます (mua)' },
              polite: { ja: '{買|か}えます' },
              plain: { ja: '{買|か}える' }
            },
            {
              label: { vi: 'かきます' },
              polite: { ja: '{書|か}けます' },
              plain: { ja: '{書|か}ける' }
            },
            {
              label: { vi: 'およぎます' },
              polite: { ja: '{泳|およ}げます' },
              plain: { ja: '{泳|およ}げる' }
            },
            {
              label: { vi: 'はなします' },
              polite: { ja: '{話|はな}せます' },
              plain: { ja: '{話|はな}せる' }
            },
            {
              label: { vi: 'まちます' },
              polite: { ja: '{待|ま}てます' },
              plain: { ja: '{待|ま}てる' }
            },
            {
              label: { vi: 'あそびます' },
              polite: { ja: '{遊|あそ}べます' },
              plain: { ja: '{遊|あそ}べる' }
            },
            {
              label: { vi: 'よみます' },
              polite: { ja: '{読|よ}めます' },
              plain: { ja: '{読|よ}める' }
            },
            {
              label: { vi: 'かえります' },
              polite: { ja: '{帰|かえ}れます' },
              plain: { ja: '{帰|かえ}れる' }
            }
          ]
        },
        {
          title: { vi: 'Nhóm II' },
          summary: { vi: 'Bỏ ます, thêm られます.' },
          rows: [
            {
              label: { vi: 'たべます' },
              polite: { ja: '{食|た}べられます' },
              plain: { ja: '{食|た}べられる' }
            },
            {
              label: { vi: 'かります' },
              polite: { ja: '{借|か}りられます' },
              plain: { ja: '{借|か}りられる' }
            }
          ]
        },
        {
          title: { vi: 'Nhóm III' },
          summary: { vi: 'Học thuộc. Danh từ + します thì đổi します thành できます.' },
          rows: [
            {
              label: { vi: 'きます' },
              polite: { ja: '{来|こ}られます' },
              plain: { ja: '{来|こ}られる' }
            },
            { label: { vi: 'します' }, polite: { ja: 'できます' }, plain: { ja: 'できる' } }
          ]
        }
      ],

      examples: [
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}が{話|はな}せます。',
          meaning: { vi: 'Tôi nói được tiếng Nhật.' }
        },
        {
          ja: 'この{図|と}{書|しょ}{館|かん}でビデオが{借|か}りられます。',
          meaning: { vi: 'Ở thư viện này mượn được băng video.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng thể khả năng: はい、{読|よ}めます / いいえ、{読|よ}めません.'
        },

        examples: [
          {
            ja: '{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}が{読|よ}めますか？',
            meaning: { vi: 'Chị đọc được báo tiếng Nhật không?' },

            dialogueGroup: 'qa-27-1-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'いいえ、{読|よ}めません。',
            meaning: { vi: 'Không, tôi không đọc được.' },

            dialogueGroup: 'qa-27-1-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{一|ひと}{人|り}で{病|びょう}{院|いん}へ{行|い}けますか？',
            meaning: { vi: 'Anh đi bệnh viện một mình được không?' },

            dialogueGroup: 'qa-27-1-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、{行|い}けます。',
            meaning: { vi: 'Được, tôi đi được.' },

            dialogueGroup: 'qa-27-1-2',
            speaker: { name: 'タワポン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',
      flashcardSentences: [
        {
          ja: '{鳥|とり}の{声|こえ}が{聞|き}こえます。',
          meaning: { vi: 'Tôi nghe thấy tiếng chim hót.' }
        },
        {
          ja: '{窓|まど}から{山|やま}が{見|み}えます。',
          meaning: { vi: 'Từ cửa sổ nhìn thấy núi.' }
        }
      ],

      clozes: [
        {
          before: '{山|やま}がはっきり',
          answer: '{見|み}えます',
          after: '。',
          distractors: ['{見|み}られます', '{見|み}ます', '{見|み}せます'],
          meaning: { vi: 'Nhìn thấy núi rất rõ. (tự nhiên lọt vào mắt)' }
        },
        {
          before: '{鳥|とり}の{声|こえ}が',
          answer: '{聞|き}こえます',
          after: '。',
          distractors: ['{聞|き}けます', '{聞|き}きます', '{聞|き}かれます'],
          meaning: { vi: 'Nghe thấy tiếng chim hót. (tự nhiên lọt vào tai)' }
        },
        {
          before: '{新|しん}{宿|じゅく}で{今|いま}、{黒|くろ}{沢|さわ}の{映|えい}{画|が}が',
          answer: '{見|み}られます',
          after: '。',
          distractors: ['{見|み}えます', '{見|み}ます', '{見|み}せます'],
          meaning: {
            vi: 'Bây giờ ở Shinjuku có thể xem phim của đạo diễn Kurosawa. (có cơ hội xem)'
          }
        }
      ],
      title: { vi: 'Nhìn/nghe thấy tự nhiên (見えます/聞こえます)' },
      explanation: {
        vi: '{見|み}えます và {聞|き}こえます dùng khi cảnh hay âm thanh tự lọt vào mắt, vào tai, mình không cần cố. {見|み}られます và {聞|き}けます là thể khả năng của {見|み}ます, {聞|き}きます: mình muốn xem, muốn nghe và có điều kiện để làm việc đó. Thứ nhìn thấy, nghe thấy đi với が.'
      },

      examples: [
        { ja: '{山|やま}がはっきり{見|み}えます。', meaning: { vi: 'Nhìn thấy núi rất rõ.' } },
        {
          ja: '{鳥|とり}の{声|こえ}が{聞|き}こえます。',
          meaning: { vi: 'Nghe thấy tiếng chim.' }
        },
        {
          ja: '{新|しん}{宿|じゅく}で{今|いま}、{黒|くろ}{沢|さわ}の{映|えい}{画|が}が{見|み}られます。',
          meaning: { vi: 'Bây giờ ở Shinjuku có thể xem phim của đạo diễn Kurosawa.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng chính động từ đó: はい、{見|み}えます / いいえ、{見|み}えません, はい、{聞|き}こえます / いいえ、{聞|き}こえません.'
        },
        examples: [
          {
            ja: 'ここから{海|うみ}が{見|み}えますか？',
            meaning: { vi: 'Từ đây có nhìn thấy biển không?' },
            dialogueGroup: 'qa-27-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'いいえ、{見|み}えません。でも、{波|なみ}の{音|おと}は{聞|き}こえますよ。',
            meaning: { vi: 'Không, không nhìn thấy. Nhưng tiếng sóng thì nghe được đấy.' },
            dialogueGroup: 'qa-27-2-1',
            speaker: { name: 'マイ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N が できます',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{近|ちか}くに{新|あたら}しい{公|こう}{園|えん}ができました。',
          meaning: { vi: 'Gần nhà ga mới có một công viên.' }
        },
        { ja: 'パンはもうすぐできます。', meaning: { vi: 'Bánh mì sắp làm xong rồi.' } }
      ],
      clozes: [
        {
          before: '{駅|えき}の{前|まえ}',
          answer: 'に',
          after: '{大|おお}きいスーパーができました。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Trước ga mới có một siêu thị lớn.' }
        },
        {
          before: '{晩|ばん}ごはんが',
          answer: 'できました',
          after: 'よ。',
          distractors: ['できます', 'しました', 'なりました'],
          meaning: { vi: 'Cơm tối xong rồi đấy.' }
        },
        {
          before: 'クリーニングはいつ',
          answer: 'できます',
          after: 'か？',
          distractors: ['できました', 'します', 'なります'],
          meaning: { vi: 'Khi nào thì giặt xong ạ?' }
        }
      ],
      title: { vi: 'Xong, mới có (できます)' },
      explanation: {
        vi: 'Ngoài nghĩa "có thể", できます còn dùng khi một thứ mới xuất hiện (cửa hàng, con đường, tòa nhà mới xây xong) hoặc khi làm xong một thứ (bữa ăn, đồ giặt). Thứ mới có hoặc làm xong đi với が, nơi chốn đi với に.'
      },
      examples: [
        {
          ja: '{駅|えき}の{前|まえ}に{大|おお}きいスーパーができました。',
          meaning: { vi: 'Trước ga mới có một siêu thị lớn.' }
        },
        { ja: '{晩|ばん}ごはんができましたよ。', meaning: { vi: 'Cơm tối xong rồi đấy.' } }
      ],
      answers: {
        examples: [
          {
            ja: 'クリーニングはいつできますか？',
            meaning: { vi: 'Đồ giặt khi nào thì xong ạ?' },
            dialogueGroup: 'qa-27-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{土|ど}{曜|よう}{日|び}にできます。',
            meaning: { vi: 'Thứ bảy là xong ạ.' },

            dialogueGroup: 'qa-27-3-1',
            speaker: { name: '店員', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N しか V-negative',
      flashcardSentences: [
        {
          ja: '{財|さい}{布|ふ}に{100|ひゃく}{円|えん}しかありません。',
          meaning: { vi: 'Trong ví tôi chỉ có 100 yên. (nhấn mạnh là ít, câu phủ định)' }
        }
      ],
      clozes: [
        {
          before: 'ローマ{字|じ}',
          answer: 'しか',
          after: '{書|か}けません。',
          distractors: ['だけ', 'も', 'でも'],
          meaning: { vi: 'Tôi chỉ viết được chữ La Mã.' }
        },
        {
          before:
            '{私|わたし}の{会|かい}{社|しゃ}は{夏|なつ}{休|やす}みが{1週|いっしゅう}{間|かん}しか',
          answer: 'ありません',
          after: '。',
          distractors: ['あります', 'ありました', 'いません'],
          meaning: { vi: 'Công ty tôi chỉ được nghỉ hè một tuần.' }
        },
        {
          before: 'この{花|はな}は{北|ほっ}{海|かい}{道|どう}',
          answer: 'でしか',
          after: '{見|み}られません。',
          distractors: ['しかで', 'でだけ', 'でも'],
          meaning: { vi: 'Hoa này chỉ ngắm được ở Hokkaido.' }
        }
      ],
      title: { vi: 'Chỉ ~ (しか + phủ định)' },
      explanation: {
        vi: 'しか đi với động từ phủ định nhưng cả câu nghĩa là "chỉ ~", kèm cảm giác là ít, không đủ. だけ (bài 11) thì động từ vẫn khẳng định và chỉ nêu giới hạn, không có ý chê ít. Ví dụ: ローマ{字|じ}だけ {書|か}けます.\nしか thay chỗ が và を, còn với các trợ từ khác thì đứng sau (にしか, でしか).'
      },
      examples: [
        {
          ja: 'ローマ{字|じ}しか{書|か}けません。',
          meaning: { vi: 'Tôi chỉ viết được chữ La Mã.' }
        },
        {
          ja: '{私|わたし}の{会|かい}{社|しゃ}は{夏|なつ}{休|やす}みが{1週|いっしゅう}{間|かん}しかありません。',
          meaning: { vi: 'Công ty tôi chỉ được nghỉ hè một tuần.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}にしか{兄|あに}に{会|あ}えません。',
          meaning: { vi: 'Tôi chỉ gặp được anh trai vào chủ nhật.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{学|がく}{生|せい}は{何|なん}{人|にん}{来|き}ましたか？',
            meaning: { vi: 'Có mấy sinh viên đến?' },
            dialogueGroup: 'qa-27-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{3|さん}{人|にん}しか{来|き}ませんでした。',
            meaning: { vi: 'Chỉ có 3 người đến. (ít hơn mình nghĩ)' },
            dialogueGroup: 'qa-27-4-1',
            speaker: { name: '小川', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      flashcardSentences: [
        {
          ja: 'ひらがなは{読|よ}めますが、{漢|かん}{字|じ}は{読|よ}めません。',
          meaning: { vi: 'Hiragana thì tôi đọc được, còn kanji thì không.' }
        }
      ],
      clozes: [
        {
          before: 'ワインは{飲|の}みますが、ビール',
          answer: 'は',
          after: '{飲|の}みません。',
          distractors: ['が', 'を', 'も'],
          meaning: { vi: 'Rượu vang thì tôi uống, nhưng bia thì không.' }
        },
        {
          before: '{平|へい}{日|じつ}は{忙|いそが}しいですが、{週|しゅう}{末|まつ}',
          answer: 'は',
          after: '{暇|ひま}です。',
          distractors: ['が', 'も', 'に'],
          meaning: { vi: 'Ngày thường thì bận, còn cuối tuần thì rảnh.' }
        },
        {
          before: '{肉|にく}は{食|た}べます',
          answer: 'が',
          after: '、{魚|さかな}は{食|た}べません。',
          distractors: ['から', 'と', 'も'],
          meaning: { vi: 'Thịt thì tôi ăn, nhưng cá thì không.' }
        }
      ],
      title: { vi: 'は đối lập' },
      explanation: {
        vi: 'Khi đặt hai thứ cạnh nhau để so sánh trái ngược (cái này thì ..., còn cái kia thì ...), đánh dấu cả hai bằng は. は này thay chỗ が và を (ワインを {飲|の}みます → ワインは {飲|の}みます). Hai vế thường nối bằng が ("nhưng").\nBài 17 và bài 26 đã đổi を, が thành は. Ở bài 26, bạn cũng đã so hai thứ với {好|す}きです, {嫌|きら}いです. Cách so này còn dùng được với các động từ khác, và với từ chỉ thời gian như {平|へい}{日|じつ}, {週|しゅう}{末|まつ}.'
      },
      examples: [
        {
          ja: 'ワインは{飲|の}みますが、ビールは{飲|の}みません。',
          meaning: { vi: 'Rượu vang thì tôi uống, còn bia thì không.' }
        },
        {
          ja: '{平|へい}{日|じつ}は{忙|いそが}しいですが、{週|しゅう}{末|まつ}は{暇|ひま}です。',
          meaning: { vi: 'Ngày thường thì tôi bận, còn cuối tuần thì rảnh.' }
        }
      ]
    },
    {
      pattern: 'N では / N には',
      flashcardSentences: [
        {
          ja: '{私|わたし}の{町|まち}には{大|おお}きい{病|びょう}{院|いん}がありません。',
          meaning: { vi: 'Ở thị trấn của tôi không có bệnh viện lớn.' }
        }
      ],
      clozes: [
        {
          before: '{天|てん}{気|き}のいい{日|ひ}',
          answer: 'には',
          after: '{海|うみ}が{見|み}えるんです。',
          distractors: ['では', 'からは', 'を'],
          meaning: { vi: 'Vào những ngày đẹp trời thì nhìn thấy cả biển.' }
        },
        {
          before: 'ここ',
          answer: 'からは',
          after: '{東|とう}{京|きょう}スカイツリーが{見|み}えません。',
          distractors: ['には', 'では', 'へは'],
          meaning: { vi: 'Từ đây thì không nhìn thấy Tokyo Skytree.' }
        },
        {
          before: 'このマンション',
          answer: 'では',
          after: '{鳥|とり}や{小|ちい}さい{魚|さかな}しか{飼|か}えません。',
          distractors: ['には', 'からは', 'へは'],
          meaning: { vi: 'Ở chung cư này chỉ nuôi được những con như chim, cá nhỏ.' }
        }
      ],
      title: { vi: 'Nhấn mạnh với は sau trợ từ' },
      explanation: {
        vi: 'Khi muốn lấy danh từ đã có trợ từ làm chủ đề, hoặc nhấn mạnh nó để so với chỗ khác, lúc khác, đặt は sau trợ từ: に → には, で → では, から → からは. Trợ từ vẫn giữ nghĩa cũ, は chỉ thêm ý "thì". Bạn đã gặp cách này ở {日|に}{本|ほん}では (bài 18). Riêng が và を thì は thay luôn.'
      },

      examples: [
        {
          ja: '{天|てん}{気|き}のいい{日|ひ}には{海|うみ}が{見|み}えるんです。',
          meaning: { vi: 'Ngày đẹp trời thì nhìn thấy biển.' }
        },
        {
          ja: 'ここからは{東|とう}{京|きょう}スカイツリーが{見|み}えません。',
          meaning: { vi: 'Từ đây không nhìn thấy Tokyo Skytree.' }
        },
        {
          ja: 'このマンションでは{鳥|とり}や{小|ちい}さい{魚|さかな}しか{飼|か}えません。',
          meaning: { vi: 'Ở chung cư này chỉ nuôi được những con như chim, cá nhỏ.' }
        }
      ]
    }
  ]
};
