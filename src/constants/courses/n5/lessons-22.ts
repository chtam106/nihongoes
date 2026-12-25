import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 22 (plain form + N, relative clauses). */
export const n5Lesson22: Lesson = {
  id: 'lesson-22',
  number: 22,
  title: { vi: 'Cái bánh mẹ tôi làm' },
  focus: {
    vi: 'Dùng cả một câu đứng trước danh từ để nói rõ đó là người nào, vật nào. Nói về thời gian, lời hẹn, việc phải làm, việc mặc quần áo, và rủ người khác cùng làm với ましょうか.'
  },
  vocab: [
    {
      word: '{着|き}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mặc (áo sơ mi, áo khoác, com lê: シャツを～)' }
    },
    {
      word: 'はきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi (giày, tất), mặc (quần, váy): 靴を～' }
    },
    {
      word: 'かぶります',
      partOfSpeech: 'verb',
      meaning: { vi: 'đội (mũ: 帽子を～)' }
    },
    {
      word: 'かけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đeo (kính: 眼鏡を～)' }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đeo (cà vạt: ネクタイを～)' }
    },
    {
      word: '{生|う}まれます',
      partOfSpeech: 'verb',
      meaning: { vi: 'được sinh ra, chào đời' }
    },
    {
      word: 'コート',
      partOfSpeech: 'noun',
      meaning: { vi: 'coat - áo khoác dài' }
    },
    {
      word: 'スーツ',
      partOfSpeech: 'noun',
      meaning: { vi: 'suit - com lê, bộ vest' }
    },
    {
      word: 'セーター',
      partOfSpeech: 'noun',
      meaning: { vi: 'sweater - áo len' }
    },
    {
      word: '{帽|ぼう}{子|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mũ, nón' }
    },
    {
      word: '{眼|め}{鏡|がね}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kính, mắt kính' }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thường xuyên, hay (làm gì đó)' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'đây, cái này, người này (cách nói lịch sự của これ)' }
    },
    {
      word: '{家|や}{賃|ちん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền thuê nhà' }
    },
    {
      word: 'うーん',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ừm... (phân vân, thấy khó quyết)' }
    },
    {
      word: 'ダイニングキッチン',
      partOfSpeech: 'noun',
      meaning: { vi: 'dining kitchen - bếp kết hợp phòng ăn' }
    },
    {
      word: '{和|わ}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phòng kiểu Nhật' }
    },
    {
      word: '{押|お}し{入|い}れ',
      partOfSpeech: 'noun',
      meaning: { vi: 'tủ đựng đồ (trong phòng Nhật)' }
    },
    {
      word: '{布|ふ}{団|とん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'futon, chăn nệm kiểu Nhật' }
    },
    {
      word: 'アパート',
      partOfSpeech: 'noun',
      meaning: { vi: 'apartment - căn hộ cho thuê (nhà thấp tầng, gỗ hoặc lắp ghép)' }
    },
    {
      word: 'ケーキ',
      partOfSpeech: 'noun',
      meaning: { vi: 'cake - bánh ngọt, bánh kem' }
    },
    {
      word: '{弁|べん}{当|とう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cơm hộp' }
    },
    {
      word: 'ロボット',
      partOfSpeech: 'noun',
      meaning: { vi: 'robot - rô bốt, người máy' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tìm (đồ, người, nhà)' }
    },
    {
      word: '{都|つ}{合|ごう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giờ giấc có tiện hay không (都合がいい: tiện, rảnh lúc đó)' }
    },
    {
      word: 'パリ',
      partOfSpeech: 'noun',
      meaning: { vi: 'Paris' }
    },
    {
      word: 'では',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'vậy thì, thế thì (cách nói trang trọng)' }
    }
  ],
  phrases: [
    {
      word: 'おめでとうございます。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúc mừng.' }
    },
    {
      word: 'うーん、どうしよう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Ừm, làm sao đây?' }
    },
    {
      word: 'えーと',
      partOfSpeech: 'interjection',
      meaning: { vi: 'À, ừm... (nói lấp chỗ trống khi đang nghĩ)' }
    },
    {
      word: 'お{探|さが}しですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/chị đang tìm gì đó phải không ạ? (nhân viên nói rất lịch sự với khách, học cả câu)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson22-apartment',
      title: { vi: 'Tìm căn hộ' },
      speakers: [
        { id: 'agent', name: '店員', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'agent',
          ja: 'いらっしゃいませ。アパートをお{探|さが}しですか？',
          meaning: { vi: 'Xin chào quý khách. Anh đang tìm căn hộ phải không ạ?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{駅|えき}に{近|ちか}いアパートを{探|さが}しています。',
          meaning: { vi: 'Vâng. Tôi đang tìm căn hộ gần ga.' }
        },
        {
          speakerId: 'agent',
          ja: 'こちらはいかがですか？ダイニングキッチンと{和|わ}{室|しつ}があります。{家|や}{賃|ちん}は{6|ろく}{万|まん}{円|えん}です。',
          meaning: {
            vi: 'Căn này thì sao ạ? Có bếp kết hợp phòng ăn và phòng kiểu Nhật. Tiền thuê là 60.000 yên.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うーん……。{押|お}し{入|い}れは{広|ひろ}いですか？',
          meaning: { vi: 'Ừm... Tủ đựng đồ có rộng không?' }
        },
        {
          speakerId: 'agent',
          ja: 'はい、{広|ひろ}いですよ。{今日|きょう}、いっしょに{見|み}に{行|い}きましょうか？',
          meaning: { vi: 'Có, rộng lắm ạ. Hôm nay mình đi xem luôn nhé?' }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{今日|きょう}は{友|とも}{達|だち}に{会|あ}う{約|やく}{束|そく}があります。あしたは{都|つ}{合|ごう}がいいです。',
          meaning: { vi: 'Xin lỗi, hôm nay tôi có hẹn gặp một người bạn. Ngày mai thì tôi tiện.' }
        },
        {
          speakerId: 'agent',
          ja: 'では、あしたの{10|じゅう}{時|じ}に{来|き}てください。',
          meaning: { vi: 'Vậy mời anh đến lúc 10 giờ ngày mai.' }
        }
      ]
    },
    {
      id: 'conv-lesson22-birthday',
      title: { vi: 'Tiệc sinh nhật' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'kim', name: 'キム', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、お{誕|たん}{生|じょう}{日|び}おめでとうございます。',
          meaning: { vi: 'Kim, chúc mừng sinh nhật.' }
        },
        {
          speakerId: 'kim',
          ja: 'ありがとうございます。あ、ケーキですね。',
          meaning: { vi: 'Cảm ơn chị. A, bánh kem.' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、{私|わたし}が{作|つく}ったケーキです。どうぞ。',
          meaning: { vi: 'Vâng, bánh tôi làm đấy. Mời chị.' }
        },
        {
          speakerId: 'kim',
          ja: 'いただきます。……とてもおいしいです。',
          meaning: { vi: 'Tôi xin phép ăn. ... Ngon lắm.' }
        },
        {
          speakerId: 'sato',
          ja: 'あの{赤|あか}いセーターを{着|き}ている{人|ひと}はだれですか？',
          meaning: { vi: 'Người mặc áo len đỏ kia là ai vậy?' }
        },
        {
          speakerId: 'kim',
          ja: '{眼|め}{鏡|がね}をかけている{人|ひと}ですか？{兄|あに}です。パリの{会|かい}{社|しゃ}で{働|はたら}いています。',
          meaning: {
            vi: 'Người đeo kính ấy ạ? Anh trai tôi đấy. Anh ấy làm ở một công ty ở Paris.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'そうですか。すてきなセーターですね。',
          meaning: { vi: 'Vậy à. Áo len đẹp nhỉ.' }
        },
        {
          speakerId: 'kim',
          ja: 'ええ、{私|わたし}があげたセーターです。あそこでいっしょに{話|はな}しましょうか？',
          meaning: { vi: 'Vâng, áo tôi tặng đấy. Mình ra đằng kia nói chuyện cùng nhé?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、そうしましょう。',
          meaning: { vi: 'Vâng, làm vậy đi.' }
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
          meaning: { vi: 'Đây là cái bánh mẹ tôi làm.' }
        },
        {
          ja: 'パーティーに{来|こ}なかった{人|ひと}に{電|でん}{話|わ}しました。',
          meaning: { vi: 'Tôi đã gọi điện cho những người không đến bữa tiệc.' }
        },
        {
          ja: '{10歳|じゅっさい}の{子|こ}どもがいます。',
          meaning: { vi: 'Tôi có một đứa con 10 tuổi.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}がよく',
          answer: '{着|き}る',
          after: 'コートです。',
          distractors: ['{着|き}ます', '{着|き}て', '{着|き}るの'],
          meaning: { vi: 'Đây là cái áo khoác tôi hay mặc.' }
        },
        {
          before: '{家|や}{賃|ちん}が',
          answer: '{高|たか}い',
          after: 'アパートは{借|か}りません。',
          distractors: ['{高|たか}いな', '{高|たか}いの', '{高|たか}くて'],
          meaning: { vi: 'Tôi không thuê căn hộ có tiền thuê cao.' }
        },
        {
          before: '{親|しん}{切|せつ}',
          answer: 'な',
          after: '{人|ひと}が{好|す}きです。',
          distractors: ['の', 'だ', 'い'],
          meaning: { vi: 'Tôi thích người tốt bụng.' }
        }
      ],
      title: { vi: 'Từ và câu đứng trước danh từ' },
      explanation: {
        vi: 'Phần nói rõ thêm về một danh từ luôn đứng ngay trước danh từ đó, ngược với tiếng Việt. Ví dụ: {母|はは}が {作|つく}った ケーキ (cái bánh mẹ tôi làm). Trước danh từ dùng:\n- Động từ: thể thường ({行|い}く {人|ひと}, {行|い}かない {人|ひと}, {行|い}った {人|ひと}, {行|い}かなかった {人|ひと}).\n- Tính từ い: giữ nguyên ({高|たか}い {人|ひと}).\n- Tính từ な: giữ な ({親|しん}{切|せつ}な {人|ひと}).\n- Danh từ: thêm の ({10歳|じゅっさい}の {人|ひと}).\nKhông dùng thể ます hay です trước danh từ.'
      },

      examples: [
        {
          ja: '{私|わたし}がよく{着|き}るコートです。',
          meaning: { vi: 'Đây là cái áo khoác tôi hay mặc.' }
        },
        {
          ja: '{眼|め}{鏡|がね}をかけている{人|ひと}はミラーさんです。',
          meaning: { vi: 'Người đang đeo kính là anh Miller.' }
        },
        {
          ja: '{家|や}{賃|ちん}が{高|たか}いアパートは{借|か}りません。',
          meaning: { vi: 'Tôi không thuê căn hộ có tiền thuê cao.' }
        },
        {
          ja: '{親|しん}{切|せつ}な{人|ひと}が{好|す}きです。',
          meaning: { vi: 'Tôi thích người tốt bụng.' }
        },
        {
          ja: '{10歳|じゅっさい}の{子|こ}どもがいます。',
          meaning: { vi: 'Tôi có một đứa con 10 tuổi.' }
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{前|まえ}にある{店|みせ}で{買|か}いました。',
          meaning: { vi: 'Tôi đã mua nó ở cửa hàng trước nhà ga.' }
        },
        {
          ja: '{兄|あに}が{書|か}いた{本|ほん}を{読|よ}みました。',
          meaning: { vi: 'Tôi đã đọc cuốn sách anh trai tôi viết.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'が',
          after: '{生|う}まれた{町|まち}は{小|ちい}さいです。',
          distractors: ['を', 'で', 'は'],
          meaning: { vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.' }
        },
        {
          before: 'ミラーさんが',
          answer: '{撮|と}った',
          after: '{写|しゃ}{真|しん}を{見|み}ました。',
          distractors: ['{撮|と}りた', '{撮|と}ったの', '{撮|と}りました'],
          meaning: { vi: 'Tôi đã xem những bức ảnh anh Miller chụp.' }
        },
        {
          before: '{和|わ}{室|しつ}',
          answer: 'の',
          after: 'あるアパートを{見|み}せてください。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.' }
        }
      ],
      title: { vi: 'Cả một câu đứng trước danh từ' },
      explanation: {
        vi: 'Cả một câu ở thể thường cũng có thể đứng trước danh từ để nói rõ đó là người nào, vật nào, nơi nào. Ví dụ: {私|わたし}が {生|う}まれた {町|まち} (thị trấn nơi tôi sinh ra). Cả cụm này dùng như một danh từ bình thường: làm chủ đề, hay đứng trước が, を, に, へ, で.\nChủ ngữ của câu đứng trước danh từ dùng が, không dùng は. が này có thể đổi thành の mà nghĩa không đổi. Ví dụ: {和|わ}{室|しつ}の ある アパート = {和|わ}{室|しつ}が ある アパート.'
      },

      examples: [
        {
          ja: 'ここは{私|わたし}が{住|す}んでいるアパートです。',
          meaning: { vi: 'Đây là căn hộ tôi đang ở.' }
        },
        {
          ja: '{和|わ}{室|しつ}のあるアパートを{見|み}せてください。',
          meaning: { vi: 'Cho tôi xem căn hộ có phòng kiểu Nhật.' }
        },
        {
          ja: '{私|わたし}が{生|う}まれた{町|まち}は{小|ちい}さいです。',
          meaning: { vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.' }
        },
        {
          ja: 'ミラーさんが{撮|と}った{写|しゃ}{真|しん}を{見|み}ました。',
          meaning: { vi: 'Tôi đã xem những bức ảnh anh Miller chụp.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi người nào đó là ai thì đặt câu tả người trước {人|ひと}, rồi thêm は だれですか. Trả lời bằng tên.'
        },
        examples: [
          {
            ja: '{帽|ぼう}{子|し}をかぶっている{人|ひと}はだれですか？',
            meaning: { vi: 'Người đội mũ là ai?' },

            dialogueGroup: 'qa-22-2-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'カリナさんです。',
            meaning: { vi: 'Là chị Karina.' },
            dialogueGroup: 'qa-22-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',
      flashcardSentences: [
        {
          ja: '{朝|あさ}ごはんを{食|た}べる{時|じ}{間|かん}がありません。',
          meaning: { vi: 'Tôi không có thời gian ăn sáng.' }
        }
      ],

      clozes: [
        {
          before: 'けさは{朝|あさ}ごはんを{食|た}べる',
          answer: '{時|じ}{間|かん}',
          after: 'がありませんでした。',
          distractors: ['{約|やく}{束|そく}', '{用|よう}{事|じ}', 'こと'],
          meaning: { vi: 'Sáng nay tôi không có thời gian ăn sáng.' }
        },
        {
          before: '{友|とも}{達|だち}と{映|えい}{画|が}を',
          answer: '{見|み}る',
          after: '{約|やく}{束|そく}をしました。',
          distractors: ['{見|み}ます', '{見|み}て', '{見|み}た'],
          meaning: { vi: 'Tôi đã hẹn đi xem phim với bạn bè.' }
        },
        {
          before: '{午|ご}{後|ご}、{銀|ぎん}{行|こう}へ{行|い}く',
          answer: '{用|よう}{事|じ}',
          after: 'があります。',
          distractors: ['{時|じ}{間|かん}', '{約|やく}{束|そく}', 'こと'],
          meaning: { vi: 'Chiều nay tôi có việc phải ra ngân hàng.' }
        }
      ],
      title: { vi: 'Thời gian, lời hẹn, việc phải làm' },
      explanation: {
        vi: '{時|じ}{間|かん} (thời gian), {約|やく}{束|そく} (lời hẹn), {用|よう}{事|じ} (việc bận) cũng là danh từ, nên việc sẽ làm đứng ngay trước, động từ ở thể nguyên dạng:\n- V {時|じ}{間|かん}が あります: có thời gian để làm V.\n- V {約|やく}{束|そく}を します / が あります: hẹn làm V / có hẹn làm V.\n- V {用|よう}{事|じ}が あります: có việc phải làm V.'
      },

      examples: [
        {
          ja: 'あした、スーツを{買|か}いに{行|い}く{時|じ}{間|かん}があります。',
          meaning: { vi: 'Ngày mai tôi có thời gian đi mua com lê.' }
        },
        {
          ja: '{友|とも}{達|だち}と{映|えい}{画|が}を{見|み}る{約|やく}{束|そく}をしました。',
          meaning: { vi: 'Tôi đã hẹn đi xem phim với bạn bè.' }
        },
        {
          ja: '{午|ご}{後|ご}、{銀|ぎん}{行|こう}へ{行|い}く{用|よう}{事|じ}があります。',
          meaning: { vi: 'Chiều nay tôi có việc phải ra ngân hàng.' }
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',
      flashcardSentences: [
        {
          ja: '{寒|さむ}い{日|ひ}はコートを{着|き}ます。',
          meaning: { vi: 'Những ngày lạnh tôi mặc áo khoác.' }
        },
        { ja: 'この{靴|くつ}をはきます。', meaning: { vi: 'Tôi đi đôi giày này.' } },
        {
          ja: '{暑|あつ}い{日|ひ}は{帽|ぼう}{子|し}をかぶります。',
          meaning: { vi: 'Những ngày nóng tôi đội mũ.' }
        },
        {
          ja: '{車|くるま}を{運|うん}{転|てん}する{前|まえ}に、{眼|め}{鏡|がね}をかけます。',
          meaning: { vi: 'Trước khi lái xe, tôi đeo kính.' }
        }
      ],

      clozes: [
        {
          before: '{仕|し}{事|ごと}の{日|ひ}はスーツを',
          answer: '{着|き}ます',
          after: '。',
          distractors: ['はきます', 'かぶります', 'かけます'],
          meaning: { vi: 'Ngày đi làm tôi mặc com lê.' }
        },
        {
          before: '{黒|くろ}い{靴|くつ}を',
          answer: 'はきます',
          after: '。',
          distractors: ['{着|き}ます', 'かぶります', 'かけます'],
          meaning: { vi: 'Tôi đi giày đen.' }
        },
        {
          before: '{帽|ぼう}{子|し}をかぶって、{眼|め}{鏡|がね}を',
          answer: 'かけて',
          after: '{散|さん}{歩|ぽ}します。',
          distractors: ['{着|き}て', 'はいて', 'かぶって'],
          meaning: { vi: 'Tôi đội mũ, đeo kính rồi đi dạo.' }
        }
      ],
      title: { vi: 'Mặc, đi, đội, đeo' },
      explanation: {
        vi: 'Mỗi loại đồ đi với một động từ:\n- {着|き}ます: áo, com lê, áo khoác.\n- はきます: quần, váy, giày, tất.\n- かぶります: mũ.\n- かけます: kính.\n- します: cà vạt.\nCác động từ này chỉ hành động mặc vào. Tả người đang mặc, đang đeo thì dùng ～て います. Ví dụ: {眼|め}{鏡|がね}を かけて います (đang đeo kính).'
      },

      examples: [
        {
          ja: '{仕|し}{事|ごと}の{日|ひ}はスーツを{着|き}て、{黒|くろ}い{靴|くつ}をはきます。',
          meaning: { vi: 'Ngày đi làm tôi mặc com lê và đi giày đen.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は{帽|ぼう}{子|し}をかぶって、{眼|め}{鏡|がね}をかけて{散|さん}{歩|ぽ}します。',
          meaning: { vi: 'Chủ nhật tôi đội mũ, đeo kính rồi đi dạo.' }
        },
        {
          ja: 'ミラーさんは{黒|くろ}いネクタイをしています。',
          meaning: { vi: 'Anh Miller đang đeo cà vạt đen.' }
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      flashcardSentences: [
        {
          ja: 'そろそろ{帰|かえ}りましょうか？',
          meaning: { vi: 'Chúng ta về thôi nhỉ? (rủ cùng làm)' }
        },
        {
          ja: 'ええ、そうしましょう。',
          meaning: { vi: 'Vâng, làm vậy đi. (trả lời câu "Chúng ta về thôi nhỉ?")' }
        }
      ],
      clozes: [
        {
          before: 'そろそろ{帰|かえ}り',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ましたか', 'ませんでしたか'],
          meaning: { vi: 'Chúng ta về thôi nhỉ? (hỏi ý người nghe)' }
        },
        {
          before: '「そろそろ{帰|かえ}りましょうか？」「ええ、',
          answer: 'そうしましょう',
          after: '。」',
          distractors: ['そうしました', 'そうです', 'そうしません'],
          meaning: { vi: 'Chúng ta về thôi nhỉ? - Vâng, làm vậy đi.' }
        },
        {
          before: '{駅|えき}までタクシーで{行|い}き',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ましたか', 'ませんでしたか'],
          meaning: { vi: 'Mình đi taxi đến ga nhé? (hỏi ý người nghe)' }
        }
      ],
      title: { vi: 'Chúng ta ... nhé?' },
      explanation: {
        vi: 'Ở bài 14, V-ましょうか là lời đề nghị làm giúp người nghe. Mẫu này cũng dùng để rủ người nghe cùng làm việc gì đó, giống "mình ... nhé?". Khác với V-ませんか (bài 6): V-ませんか hỏi xem người nghe có muốn không, còn V-ましょうか dùng khi gần như chắc người nghe cũng muốn.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý thì nói ええ、そうしましょう (vâng, làm vậy đi) hoặc nhắc lại động từ với ましょう. Muốn làm cách khác thì nói lý do với から rồi đề nghị lại bằng ましょう.'
        },
        examples: [
          {
            ja: 'そろそろ{帰|かえ}りましょうか？',
            meaning: { vi: 'Chúng ta về thôi nhỉ?' },

            dialogueGroup: 'qa-22-5-1',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: 'ええ、そうしましょう。',
            meaning: { vi: 'Vâng, làm vậy đi.' },
            dialogueGroup: 'qa-22-5-1',
            speaker: { name: '林', gender: 'female' }
          },
          {
            ja: '{駅|えき}までタクシーで{行|い}きましょうか？',
            meaning: { vi: 'Mình đi taxi đến ga nhé?' },

            dialogueGroup: 'qa-22-5-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{近|ちか}いですから、{歩|ある}いて{行|い}きましょう。',
            meaning: { vi: 'Gần mà, mình đi bộ đi.' },

            dialogueGroup: 'qa-22-5-2',
            speaker: { name: 'ワット', gender: 'male' }
          }
        ]
      }
    }
  ]
};
