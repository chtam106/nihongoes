import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 18 (dictionary form, できる, hobbies, 前に). */
export const n5Lesson18: Lesson = {
  id: 'lesson-18',
  number: 18,
  title: { vi: 'Bạn có biết bơi không?' },
  focus: {
    vi: 'Dùng thể nguyên dạng, nói khả năng với ～ことができます, nói về sở thích, và nói "trước khi".'
  },
  vocab: [
    {
      word: 'できます',
      partOfSpeech: 'verb',
      meaning: { vi: 'có thể, biết (làm gì) (日本語が～: biết tiếng Nhật)' }
    },
    {
      word: '{洗|あら}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'rửa, giặt (手を～: rửa tay)' }
    },
    {
      word: '{弾|ひ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'chơi, đánh (đàn) (ピアノを～: chơi đàn piano)' }
    },
    {
      word: '{歌|うた}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'hát (歌を～: hát một bài hát)' }
    },
    {
      word: '{集|あつ}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'sưu tầm, thu thập (切手を～: sưu tầm tem)' }
    },
    {
      word: '{捨|す}てます',
      partOfSpeech: 'verb',
      meaning: { vi: 'vứt, bỏ đi' }
    },
    {
      word: '{換|か}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổi (tiền) (円に～: đổi sang yên)' }
    },
    {
      word: '{運|うん}{転|てん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'lái (xe)' }
    },
    {
      word: '{予|よ}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đặt trước (ホテルを～: đặt khách sạn)' }
    },
    {
      word: 'ピアノ',
      partOfSpeech: 'noun',
      meaning: { vi: 'đàn piano' }
    },
    {
      word: '～メートル',
      partOfSpeech: 'suffix',
      meaning: { vi: '~ mét (100メートル: 100 mét)' }
    },
    {
      word: '{現|げん}{金|きん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền mặt' }
    },
    {
      word: '{趣|しゅ}{味|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sở thích, thú vui' }
    },
    {
      word: '{日|にっ}{記|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhật ký' }
    },
    {
      word: 'お{祈|いの}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'việc cầu nguyện (～を します: cầu nguyện)' }
    },
    {
      word: '{課|か}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tổ trưởng' }
    },
    {
      word: '{部|ぶ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trưởng phòng' }
    },
    {
      word: '{社|しゃ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giám đốc công ty' }
    },
    {
      word: '{動|どう}{物|ぶつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'động vật' }
    },
    {
      word: '{馬|うま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngựa' }
    },
    {
      word: 'インターネット',
      partOfSpeech: 'noun',
      meaning: { vi: 'In-tơ-nét, Internet' }
    },
    {
      word: '{特|とく}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'đặc biệt là' }
    },
    {
      word: 'なかなか',
      partOfSpeech: 'adverb',
      meaning: { vi: 'khó mà, mãi mà không (đi với động từ phủ định)' }
    },
    {
      word: 'ぜひ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'nhất định (dùng khi muốn, nhờ hoặc mời)' }
    }
  ],
  phrases: [
    {
      word: 'へえ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Thế á! (biểu thị sự ngạc nhiên)' }
    },
    {
      word: 'それは{面|おも}{白|しろ}いですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chuyện đó thú vị thật nhỉ.' }
    },
    {
      word: '{本|ほん}{当|とう}ですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Thật không ạ?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson18-hobby',
      title: { vi: 'Sưu tầm tem' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'アレックスさん、{週|しゅう}{末|まつ}はいつも{何|なに}をしますか？',
          meaning: { vi: 'Anh Alex, cuối tuần anh thường làm gì?' }
        },
        {
          speakerId: 'alex',
          ja: '{家|うち}で{切|きっ}{手|て}を{見|み}ます。{私|わたし}の{趣|しゅ}{味|み}は{切|きっ}{手|て}を{集|あつ}めることです。',
          meaning: { vi: 'Tôi ở nhà xem tem. Sở thích của tôi là sưu tầm tem.' }
        },
        {
          speakerId: 'yamada',
          ja: 'へえ、それは{面|おも}{白|しろ}いですね。どんな{切|きっ}{手|て}がありますか？',
          meaning: { vi: 'Thế á! Thú vị thật nhỉ. Anh có những con tem nào?' }
        },
        {
          speakerId: 'alex',
          ja: '{動|どう}{物|ぶつ}の{切|きっ}{手|て}がたくさんあります。{特|とく}に{猫|ねこ}の{切|きっ}{手|て}が{好|す}きです。{3|さん}{年|ねん}{前|まえ}に、{友|とも}{達|だち}にもらいました。',
          meaning: {
            vi: 'Tôi có nhiều tem động vật. Tôi đặc biệt thích con tem hình mèo. Một người bạn tặng tôi cách đây 3 năm.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{古|ふる}い{切|きっ}{手|て}もありますか？',
          meaning: { vi: 'Anh có cả tem cổ không?' }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ。{古|ふる}い{切|きっ}{手|て}はなかなか{買|か}うことができません。',
          meaning: { vi: 'Không. Tem cổ thì khó mà mua được.' }
        },
        {
          speakerId: 'yamada',
          ja: '{駅|えき}の{近|ちか}くに{古|ふる}い{切|きっ}{手|て}の{店|みせ}がありますよ。カードで{払|はら}うことができませんから、{現|げん}{金|きん}を{持|も}って{行|い}ってください。',
          meaning: {
            vi: 'Gần ga có cửa hàng bán tem cổ đấy. Ở đó không trả bằng thẻ được nên anh mang tiền mặt đi nhé.'
          }
        },
        {
          speakerId: 'alex',
          ja: '{本|ほん}{当|とう}ですか？じゃ、{週|しゅう}{末|まつ}にぜひ{行|い}きたいです。',
          meaning: { vi: 'Thật không ạ? Vậy cuối tuần tôi rất muốn đi.' }
        }
      ]
    },
    {
      id: 'conv-lesson18-ability',
      title: { vi: 'Anh biết lái xe không?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは{運|うん}{転|てん}ができますか？',
          meaning: { vi: 'Anh Miller biết lái xe không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、できます。アメリカでよく{運|うん}{転|てん}しました。でも、{日|に}{本|ほん}では{運|うん}{転|てん}しません。{車|くるま}がありませんから。',
          meaning: {
            vi: 'Có, tôi biết lái. Ở Mỹ tôi hay lái. Nhưng ở Nhật tôi không lái, vì tôi không có xe.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{車|くるま}を{借|か}りることができますよ。',
          meaning: { vi: 'Anh có thể thuê xe đấy.' }
        },
        {
          speakerId: 'miller',
          ja: '{本|ほん}{当|とう}ですか？じゃ、{週|しゅう}{末|まつ}に{車|くるま}を{借|か}りて、{海|うみ}へ{行|い}きたいです。',
          meaning: { vi: 'Thật không ạ? Vậy cuối tuần tôi muốn thuê xe đi biển.' }
        }
      ]
    },
    {
      id: 'conv-lesson18-diary',
      title: { vi: 'Trước khi đi ngủ' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: '{佐|さ}{藤|とう}さんの{趣|しゅ}{味|み}は{何|なん}ですか？',
          meaning: { vi: 'Chị Sato, sở thích của chị là gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{音|おん}{楽|がく}です。ピアノを{少|すこ}し{弾|ひ}くことができます。',
          meaning: { vi: 'Là âm nhạc. Tôi chơi được piano một chút.' }
        },
        {
          speakerId: 'kim',
          ja: 'すごいですね。{毎|まい}{日|にち}、{弾|ひ}きますか？',
          meaning: { vi: 'Giỏi thật. Ngày nào chị cũng chơi à?' }
        },
        {
          speakerId: 'sato',
          ja: 'はい、{晩|ばん}ごはんの{前|まえ}に、{30分|さんじゅっぷん}ぐらい{弾|ひ}きます。',
          meaning: { vi: 'Vâng, trước bữa tối tôi chơi khoảng 30 phút.' }
        },
        {
          speakerId: 'kim',
          ja: 'じゃ、{寝|ね}る{前|まえ}に{何|なに}をしますか？',
          meaning: { vi: 'Thế trước khi ngủ chị làm gì?' }
        },
        {
          speakerId: 'sato',
          ja: 'いつも{日|にっ}{記|き}を{書|か}きます。{日|にっ}{記|き}を{書|か}いてから、{寝|ね}ます。',
          meaning: { vi: 'Tôi luôn viết nhật ký. Viết nhật ký xong tôi mới ngủ.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V (dictionary form)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん}、{日|にっ}{記|き}を{書|か}く。',
          meaning: { vi: 'Mỗi tối tôi viết nhật ký. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を',
          answer: '{読|よ}む',
          after: '。',
          distractors: ['{読|よ}みる', '{読|よ}る', '{読|よ}ぬ'],
          meaning: { vi: 'Mỗi sáng tôi đọc báo. (nói thân mật)' }
        },
        {
          before: 'あした{京|きょう}{都|と}へ',
          answer: '{行|い}く',
          after: '。',
          distractors: ['{行|い}きる', '{行|い}る', '{行|い}つ'],
          meaning: { vi: 'Ngày mai tôi đi Kyoto. (nói thân mật)' }
        },
        {
          before: '{毎|まい}{晩|ばん}{11|じゅういち}{時|じ}に',
          answer: '{寝|ね}る',
          after: '。',
          distractors: ['{寝|ね}む', '{寝|ね}く', '{寝|ね}ます'],
          meaning: { vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ. (nói thân mật)' }
        }
      ],
      title: { vi: 'Thể nguyên dạng' },
      explanation: {
        vi: 'Thể nguyên dạng là dạng dùng để tra từ điển. Khi nói thân mật với bạn bè, người nhà thì dùng thể này thay cho ます. Bài này ghép nó vào các mẫu ことが できます, {趣|しゅ}{味|み}は ～ことです và {前|まえ}に.'
      },

      link: {
        href: `${routes.practice.verbs.dictionary}#guide`,
        label: { vi: 'Xem cách đổi từ thể ます sang thể nguyên dạng' }
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みます。',
          meaning: { vi: 'Mỗi sáng tôi đọc báo.' }
        },
        {
          ja: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}む。',
          meaning: { vi: 'Mỗi sáng tôi đọc báo. (nói thân mật)' }
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',
      flashcardSentences: [
        {
          ja: '{私|わたし}はピアノを{弾|ひ}くことができます。',
          meaning: { vi: 'Tôi biết chơi piano.' }
        },
        {
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}ができます。',
          meaning: { vi: 'Anh Miller biết tiếng Nhật.' }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは{漢|かん}{字|じ}を{読|よ}む',
          answer: 'こと',
          after: 'ができます。',
          distractors: ['の', 'もの', 'が'],
          meaning: { vi: 'Anh Miller đọc được chữ Hán.' }
        },
        {
          before: 'カードで',
          answer: '{払|はら}う',
          after: 'ことができますか？',
          distractors: ['{払|はら}い', '{払|はら}って', '{払|はら}わ'],
          meaning: { vi: 'Tôi trả bằng thẻ được không?' }
        },
        {
          before: '{運|うん}{転|てん}',
          answer: 'が',
          after: 'できますか？',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Bạn có biết lái xe không?' }
        }
      ],
      title: { vi: 'Nói khả năng (～ことができます)' },
      explanation: {
        vi: 'できます nghĩa là biết làm, hoặc làm được vì hoàn cảnh cho phép.\n- Danh từ (ngôn ngữ, môn thể thao, kỹ năng): N が できます. Động từ dạng danh từ + します thì bỏ します là ra danh từ: {運|うん}{転|てん}します → {運|うん}{転|てん}が できます.\n- Động từ: thể nguyên dạng + ことが できます. こと nghĩa là "việc", đặt sau động từ để biến nó thành danh từ ({読|よ}む こと: việc đọc), vì が phải đứng sau danh từ. Tân ngữ của động từ vẫn giữ を ({漢|かん}{字|じ}を {読|よ}む ことが できます).'
      },

      examples: [
        {
          ja: 'ミラーさんは{漢|かん}{字|じ}を{読|よ}むことができます。',
          meaning: { vi: 'Anh Miller đọc được chữ Hán.' }
        },
        {
          ja: '{雪|ゆき}がたくさん{降|ふ}りましたから、{今年|ことし}はスキーができます。',
          meaning: { vi: 'Tuyết rơi nhiều nên năm nay trượt tuyết được.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời ngắn: はい、できます (có, được) hoặc いいえ、できません (không, không được). Nhân viên từ chối khách thì xin lỗi rồi nói cách khác.'
        },
        examples: [
          {
            ja: '{泳|およ}ぐことができますか？',
            meaning: { vi: 'Anh/Chị có biết bơi không?' },

            dialogueGroup: 'qa-18-2-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'はい、{100|ひゃく}メートルぐらい{泳|およ}ぐことができます。',
            meaning: { vi: 'Có, tôi bơi được khoảng 100 mét.' },
            dialogueGroup: 'qa-18-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'カードで{払|はら}うことができますか？',
            meaning: { vi: 'Tôi trả bằng thẻ được không?' },

            dialogueGroup: 'qa-18-2-2',
            speaker: { name: 'ワット', gender: 'male' }
          },
          {
            ja: 'すみません。{現|げん}{金|きん}で{払|はら}ってください。',
            meaning: { vi: 'Xin lỗi, anh/chị vui lòng trả bằng tiền mặt.' },

            dialogueGroup: 'qa-18-2-2',
            speaker: { name: '店員', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',
      flashcardSentences: [
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{写|しゃ}{真|しん}を{撮|と}ることです。',
          meaning: { vi: 'Sở thích của tôi là chụp ảnh.' }
        },
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。',
          meaning: { vi: 'Sở thích của tôi là âm nhạc.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}く',
          answer: 'こと',
          after: 'です。',
          distractors: ['もの', 'が', 'を'],
          meaning: { vi: 'Sở thích của tôi là nghe nhạc.' }
        },
        {
          before: '{趣|しゅ}{味|み}は{古|ふる}い{時|と}{計|けい}を',
          answer: '{集|あつ}める',
          after: 'ことです。',
          distractors: ['{集|あつ}めます', '{集|あつ}めて', '{集|あつ}めり'],
          meaning: { vi: 'Sở thích của tôi là sưu tầm đồng hồ cổ.' }
        },
        {
          before: '{私|わたし}の{趣|しゅ}{味|み}はピアノを',
          answer: '{弾|ひ}く',
          after: 'ことです。',
          distractors: ['{弾|ひ}きます', '{弾|ひ}いて', '{弾|ひ}かない'],
          meaning: { vi: 'Sở thích của tôi là chơi piano.' }
        }
      ],
      title: { vi: 'Nói về sở thích' },
      explanation: {
        vi: '{私|わたし}の {趣|しゅ}{味|み}は N です nói sở thích bằng danh từ ({音|おん}{楽|がく}). Nói cụ thể hơn thì dùng thể nguyên dạng + こと ({音|おん}{楽|がく}を {聞|き}く こと: việc nghe nhạc), vì động từ không đứng ngay trước です được, phải thêm こと để thành danh từ.'
      },

      examples: [
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。',
          meaning: { vi: 'Sở thích của tôi là âm nhạc.' }
        },
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}くことです。',
          meaning: { vi: 'Sở thích của tôi là nghe nhạc.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{趣|しゅ}{味|み}は{何|なん}ですか？',
            meaning: { vi: 'Sở thích của anh/chị là gì?' },

            dialogueGroup: 'qa-18-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{古|ふる}い{時|と}{計|けい}を{集|あつ}めることです。',
            meaning: { vi: 'Là sưu tầm đồng hồ cổ.' },

            dialogueGroup: 'qa-18-3-1',
            speaker: { name: '小川', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V / N の / time {前|まえ}に',
      flashcardSentences: [
        {
          ja: 'テレビを{見|み}る{前|まえ}に、{宿|しゅく}{題|だい}をします。',
          meaning: { vi: 'Tôi làm bài tập trước khi xem tivi.' }
        },
        {
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、カメラを{買|か}いました。',
          meaning: { vi: 'Trước chuyến du lịch, tôi đã mua máy ảnh.' }
        },
        {
          ja: '{3|さん}{年|ねん}{前|まえ}に{日|に}{本|ほん}へ{来|き}ました。',
          meaning: { vi: 'Tôi đến Nhật cách đây 3 năm.' }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}へ',
          answer: '{来|く}る',
          after: '{前|まえ}に、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しました。',
          distractors: ['{来|き}ます', '{来|き}て', '{来|こ}ない'],
          meaning: { vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.' }
        },
        {
          before: '',
          answer: '{寝|ね}る',
          after: '{前|まえ}に、{本|ほん}を{読|よ}みます。',
          distractors: ['{寝|ね}ます', '{寝|ね}て', '{寝|ね}ない'],
          meaning: { vi: 'Trước khi đi ngủ, tôi đọc sách.' }
        },
        {
          before: '{食|しょく}{事|じ}',
          answer: 'の',
          after: '{前|まえ}に、{手|て}を{洗|あら}います。',
          distractors: ['が', 'を', 'に'],
          meaning: { vi: 'Trước bữa ăn, tôi rửa tay.' }
        }
      ],
      title: { vi: 'Trước khi (～{前|まえ}に)' },
      explanation: {
        vi: 'A {前|まえ}に、B: việc B làm trước, việc A làm sau. Thì nằm ở động từ cuối câu.\n- Động từ: thể nguyên dạng, kể cả khi nói chuyện đã qua ({日|に}{本|ほん}へ {来|く}る {前|まえ}に、{勉|べん}{強|きょう}しました).\n- Danh từ chỉ việc làm hoặc sự việc: thêm の ({食|しょく}{事|じ}の {前|まえ}に: trước bữa ăn).\n- Khoảng thời gian: không thêm の, nghĩa là "cách đây" (1{時|じ}{間|かん} {前|まえ}に: cách đây 1 tiếng).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}へ{来|く}る{前|まえ}に、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しました。',
          meaning: { vi: 'Trước khi đến Nhật tôi đã học tiếng Nhật.' }
        },
        {
          ja: '{寝|ね}る{前|まえ}に、{本|ほん}を{読|よ}みます。',
          meaning: { vi: 'Trước khi đi ngủ, tôi đọc sách.' }
        },
        {
          ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を{洗|あら}います。',
          meaning: { vi: 'Trước bữa ăn, tôi rửa tay.' }
        },
        {
          ja: '{田|た}{中|なか}さんは{1|いち}{時|じ}{間|かん}{前|まえ}に{出|で}かけました。',
          meaning: { vi: 'Anh Tanaka ra ngoài cách đây 1 tiếng.' }
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      flashcardSentences: [
        { ja: 'バスがなかなか{来|き}ません。', meaning: { vi: 'Xe buýt mãi mà không đến.' } }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}では',
          answer: 'なかなか',
          after: '{馬|うま}を{見|み}ることができません。',
          distractors: ['ぜひ', 'よく', 'たくさん'],
          meaning: { vi: 'Ở Nhật khó mà thấy được ngựa.' }
        },
        {
          before: '{忙|いそが}しいですから、なかなか{日|にっ}{記|き}を{書|か}くことができ',
          answer: 'ません',
          after: '。',
          distractors: ['ます', 'ました', 'ましょう'],
          meaning: { vi: 'Tôi bận nên khó mà viết nhật ký được.' }
        },
        {
          before: 'バスがなかなか',
          answer: '{来|き}ません',
          after: '。',
          distractors: ['{来|き}ます', '{来|き}ました', '{来|き}てください'],
          meaning: { vi: 'Xe buýt mãi mà không đến.' }
        }
      ],
      title: { vi: 'Khó mà (なかなか)' },
      explanation: {
        vi: 'なかなか đi với động từ phủ định: việc khó làm được, hoặc chờ mãi mà không xảy ra.\n{日|に}{本|ほん}では: thêm は sau で để đưa nơi chốn lên làm chủ đề, nghĩa là "ở Nhật thì".'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}ではなかなか{馬|うま}を{見|み}ることができません。',
          meaning: { vi: 'Ở Nhật khó mà thấy được ngựa.' }
        },
        { ja: 'バスがなかなか{来|き}ません。', meaning: { vi: 'Xe buýt mãi mà không đến.' } }
      ]
    },
    {
      pattern: 'ぜひ',
      flashcardSentences: [
        {
          ja: 'ぜひ{日|に}{本|ほん}へ{来|き}てください。',
          meaning: { vi: 'Nhất định hãy đến Nhật nhé.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ぜひ',
          after: '{北|ほっ}{海|かい}{道|どう}へ{行|い}きたいです。',
          distractors: ['なかなか', 'あまり', '{全|ぜん}{然|ぜん}'],
          meaning: { vi: 'Tôi rất muốn đi Hokkaido.' }
        },
        {
          before: '',
          answer: 'ぜひ',
          after: '{遊|あそ}びに{来|き}てください。',
          distractors: ['なかなか', 'あまり', 'もう'],
          meaning: { vi: 'Nhất định anh/chị phải đến chơi nhé.' }
        },
        {
          before: 'ぜひ{私|わたし}の{家|うち}へ{遊|あそ}びに',
          answer: '{来|き}てください',
          after: '。',
          distractors: [
            '{来|こ}ないでください',
            '{来|こ}なければなりません',
            '{来|こ}なくてもいいです'
          ],
          meaning: { vi: 'Nhất định hãy đến nhà tôi chơi nhé.' }
        }
      ],
      title: { vi: 'Nhất định (ぜひ)' },
      explanation: {
        vi: 'ぜひ làm mạnh thêm điều mình muốn (～たいです), lời nhờ hoặc lời mời (～て ください). Không dùng ぜひ trong câu phủ định.'
      },
      examples: [
        {
          ja: 'ぜひ{北|ほっ}{海|かい}{道|どう}へ{行|い}きたいです。',
          meaning: { vi: 'Tôi rất muốn đi Hokkaido.' }
        },
        {
          ja: 'ぜひ{遊|あそ}びに{来|き}てください。',
          meaning: { vi: 'Nhất định anh/chị phải đến chơi nhé.' }
        }
      ]
    }
  ]
};
