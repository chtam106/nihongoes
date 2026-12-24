import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 32 (〜ほうがいい, 〜でしょう, 〜かもしれません, 〜ましょう, 量詞+で). */
export const n4Lesson32: Lesson = {
  id: 'lesson-32',
  number: 32,
  title: { vi: 'Bạn nên đi ngủ sớm' },
  focus: {
    vi: 'Khuyên với 〜ほうがいいです, đoán với 〜でしょう và 〜かもしれません, đề nghị hành động với 〜ましょう, và giới hạn với lượng từ + で.'
  },
  vocab: [
    {
      word: '{運|うん}{動|どう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'vận động, tập thể dục' }
    },
    {
      word: '{成|せい}{功|こう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'thành công' }
    },
    {
      word: '{失|しっ}{敗|ぱい}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'thất bại, trượt [試験に～: kỳ thi]' }
    },
    {
      word: '{合|ごう}{格|かく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đỗ [試験に～: kỳ thi]' }
    },
    {
      word: 'やみます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tạnh [雨が～: mưa]' }
    },
    {
      word: '{晴|は}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'quang đãng, nắng' }
    },
    {
      word: '{曇|くも}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'có mây' }
    },
    {
      word: '{続|つづ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'kéo dài [熱が～: sốt]' }
    },
    {
      word: 'ひきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị cảm [風邪を～: cảm]' }
    },
    {
      word: '{冷|ひ}やします',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm mát, làm lạnh' }
    },
    {
      word: '{込|こ}みます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'đông [道が～: đường]' }
    },
    {
      word: 'すきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'vắng [道が～: đường]' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tham gia [試合に～: trận đấu, パーティーに～: tiệc]' }
    },
    {
      word: '{無|む}{理|り}をします',
      partOfSpeech: 'verb',
      meaning: { vi: 'gắng sức quá, làm việc quá sức' }
    },
    {
      word: '{十|じゅう}{分|ぶん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đầy đủ, đủ' }
    },
    {
      word: 'おかしい',
      partOfSpeech: 'adjective',
      meaning: { vi: '(kỳ) lạ, thú vị' }
    },
    {
      word: 'うるさい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ồn ào' }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bác sĩ (cách gọi khi đi khám)' }
    },
    {
      word: 'やけど',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'bỏng (~を します: bị ~)' }
    },
    {
      word: 'けが',
      partOfSpeech: 'noun',
      meaning: { vi: 'thương tích (~を します: bị ~)' }
    },
    {
      word: 'せき',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'ho (~を します: ho)' }
    },
    {
      word: 'インフルエンザ',
      partOfSpeech: 'noun',
      meaning: { vi: 'influenza - cúm' }
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bầu trời' }
    },
    {
      word: '{太|たい}{陽|よう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mặt trời' }
    },
    {
      word: '{星|ほし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngôi sao' }
    },
    {
      word: '{風|かぜ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'gió; cảm (bệnh)' }
    },
    {
      word: '{東|ひがし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phía đông, hướng đông' }
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phía tây, hướng tây' }
    },
    {
      word: '{南|みなみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phía nam, hướng nam' }
    },
    {
      word: '{北|きた}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phía bắc, hướng bắc' }
    },
    {
      word: '{国|こく}{際|さい}～',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: '~ quốc tế' }
    },
    {
      word: '{水|すい}{道|どう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước máy' }
    },
    {
      word: 'エンジン',
      partOfSpeech: 'noun',
      meaning: { vi: 'engine - động cơ' }
    },
    {
      word: 'チーム',
      partOfSpeech: 'noun',
      meaning: { vi: 'team - đội' }
    },
    {
      word: '{今|こん}{夜|や}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tối nay' }
    },
    {
      word: '{夕|ゆう}{方|がた}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chiều tối' }
    },
    {
      word: 'まえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'trước (thời gian), cách đây' }
    },
    {
      word: '{遅|おそ}く',
      partOfSpeech: 'adverb',
      meaning: { vi: 'muộn, trễ' }
    },
    {
      word: 'こんなに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'như thế này' }
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'như thế đó' }
    },
    {
      word: 'あんなに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'như thế kia' }
    },
    {
      word: '{元|げん}{気|き}',
      partOfSpeech: 'adjective',
      meaning: { vi: 'khỏe' }
    },
    {
      word: '{胃|い}',
      partOfSpeech: 'noun',
      meaning: { vi: 'dạ dày' }
    },
    {
      word: 'ストレス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'stress - căng thẳng' }
    },
    {
      word: '{星|ほし}{占|うらな}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'bói sao' }
    },
    {
      word: '{牡|おう}{牛|し}{座|ざ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cung Kim Ngưu' }
    },
    {
      word: '{働|はたら}きすぎ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'làm việc quá sức' }
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'khó khăn, lúng túng' }
    },
    {
      word: '{宝|たから}{く|く}{じ|じ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vé số, xổ số' }
    },
    {
      word: '{当|あ}たります',
      partOfSpeech: 'verb',
      meaning: { vi: 'trúng [宝くじが～: xổ số]' }
    },
    {
      word: '{健|けん}{康|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sức khỏe' }
    },
    {
      word: '{恋|れん}{愛|あい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tình yêu' }
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'người yêu' }
    },
    {
      word: 'ラッキーアイテム',
      partOfSpeech: 'noun',
      meaning: { vi: 'lucky item - vật may mắn (theo bói toán)' }
    },
    {
      word: '{石|いし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hòn đá, viên đá' }
    }
  ],
  phrases: [
    {
      word: 'それは いけませんね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Thế thì thật không tốt.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson32-overwork',
      title: { vi: 'Anh đừng làm việc quá sức' },
      speakers: [
        { id: 'ogawa', name: '小川', gender: 'male' },
        { id: 'schmidt', name: 'シュミット', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'ogawa',
          ja: 'シュミットさん、{元|げん}{気|き}が ないですね。どう しましたか。',
          meaning: { vi: 'Anh Schmidt, anh có vẻ không khỏe. Anh bị sao?' }
        },
        {
          speakerId: 'schmidt',
          ja: 'このごろ {体|たい}{調|ちょう}が よく ありません。{時|とき}{々|どき} {頭|あたま}が {痛|いた}くなったり、{胃|い}が {痛|いた}くなったり します。',
          meaning: { vi: 'Gần đây sức khỏe không tốt. Thỉnh thoảng đau đầu, đau dạ dày.' }
        },
        {
          speakerId: 'ogawa',
          ja: 'それは いけませんね。{仕|し}{事|ごと}が {忙|いそが}しいんですか。',
          meaning: { vi: 'Thế thì không tốt. Công việc bận lắm à?' }
        },
        {
          speakerId: 'schmidt',
          ja: 'はい。{残|ざん}{業|ぎょう}が {多|おお}いんです。',
          meaning: { vi: 'Vâng. Tôi làm thêm giờ nhiều.' }
        },
        {
          speakerId: 'ogawa',
          ja: 'ストレスが {原|げん}{因|いん}かも しれませんね。{一|いち}{度|ど} {病|びょう}{院|いん}で {先|せん}{生|せい}に {診|み}て もらった ほうが いいですよ。',
          meaning: { vi: 'Có lẽ do căng thẳng. Anh nên đi đến bệnh viện khám một lần.' }
        },
        {
          speakerId: 'schmidt',
          ja: 'はい、そう します。',
          meaning: { vi: 'Vâng, chắc phải vậy.' }
        },
        {
          speakerId: 'ogawa',
          ja: '{無|む}{理|り}を しない ほうが いいですよ。',
          meaning: { vi: 'Anh không nên làm việc quá sức.' }
        },
        {
          speakerId: 'schmidt',
          ja: '{今|いま} {担|たん}{当|とう}している {仕|し}{事|ごと}が {終|お}わったら、{休|やす}みを {取|と}る つもりです。',
          meaning: { vi: 'Sau khi xong việc đang phụ trách, tôi định xin nghỉ phép.' }
        },
        {
          speakerId: 'ogawa',
          ja: 'それが いいですね。',
          meaning: { vi: 'Như thế thì tốt đấy.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      flashcardSentences: [
        { ja: '{早|はや}く {寝|ね}た ほうが いいですよ。', meaning: { vi: 'Bạn nên đi ngủ sớm.' } },
        {
          ja: 'たばこを {吸|す}わない ほうが いいですよ。',
          meaning: { vi: 'Bạn không nên hút thuốc.' }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち} {運|うん}{動|どう}',
          answer: 'した',
          after: ' ほうが いいです。',
          distractors: ['する', 'して', 'しない'],
          meaning: { vi: 'Bạn nên vận động mỗi ngày.' }
        },
        {
          before: '{熱|ねつ}が あるなら、お{風|ふ}{呂|ろ}に ',
          answer: '{入|はい}らない',
          after: ' ほうが いいですよ。',
          distractors: ['{入|はい}った', '{入|はい}らなかった', '{入|はい}りない'],
          meaning: { vi: 'Nếu bị sốt thì bạn không nên tắm bồn.' }
        },
        {
          before: '{風|か}{邪|ぜ}を ひいたんです。……じゃ、{無|む}{理|り}を ',
          answer: 'しない',
          after: ' ほうが いいですよ。',
          distractors: ['した', 'しなかった', 'さない'],
          meaning: { vi: 'Tôi bị cảm rồi. - Vậy bạn đừng gắng sức thì hơn.' }
        }
      ],
      highlights: ['ほう', 'が', 'いい'],
      title: { vi: 'Lời khuyên (〜ほうがいいです)' },
      explanation: {
        vi: 'Thể た hoặc ない + ほうが いいです khuyên hoặc cảnh báo. Muốn gợi ý nhẹ hơn thì dùng 〜たら いいです (Bài 26).'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち} {運|うん}{動|どう}した ほうが いいです。',
          meaning: { vi: 'Hàng ngày nên vận động.' }
        },
        {
          ja: '{熱|ねつ}が あるんです。',
          meaning: { vi: 'Tôi bị sốt.' },

          dialogueGroup: 'qa-9-32',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'じゃ、お{風|ふ}{呂|ろ}に {入|はい}らない ほうが いいですよ。',
          meaning: { vi: 'Thế thì không nên tắm.' },

          dialogueGroup: 'qa-9-32',
          speaker: { name: '看護師', gender: 'female' }
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      flashcardSentences: [
        {
          ja: 'あしたは {晴|は}れるでしょう。',
          meaning: { vi: 'Ngày mai có lẽ trời sẽ nắng. (khá chắc chắn, như dự báo thời tiết)' }
        }
      ],
      clozes: [
        {
          before: 'あしたは {雪|ゆき}が ',
          answer: '{降|ふ}る',
          after: 'でしょう。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}り'],
          meaning: { vi: 'Có lẽ ngày mai trời sẽ có tuyết.' }
        },
        {
          before: 'タワポンさんは {合|ごう}{格|かく}する',
          answer: 'でしょうか',
          after: '。',
          distractors: ['ましょうか', 'ですか', 'かもしれませんか'],
          meaning: { vi: 'Liệu anh Thawaphon có đỗ không nhỉ?' }
        },
        {
          before: 'あしたは いい {天|てん}{気|き}',
          answer: 'でしょう',
          after: '。',
          distractors: ['だでしょう', 'なでしょう', 'ましょう'],
          meaning: { vi: 'Có lẽ ngày mai trời sẽ đẹp.' }
        }
      ],
      highlights: ['でしょう'],
      title: { vi: 'Suy đoán có lẽ (〜でしょう)' },
      explanation: {
        vi: 'Thể thường + でしょう nói điều mình nghĩ có lẽ sẽ xảy ra, kém chắc chắn hơn câu khẳng định. Dự báo thời tiết hay dùng mẫu này. Với danh từ và tính từ な thì bỏ だ. Khác với でしょう đọc lên giọng ở bài 21, ở đây đọc xuống giọng.'
      },
      examples: [
        {
          ja: 'あしたは {雪|ゆき}が {降|ふ}るでしょう。',
          meaning: { vi: 'Ngày mai chắc có tuyết.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'タワポンさんは {合|ごう}{格|かく}するでしょうか。',
            meaning: { vi: 'Anh Thawaphon có đỗ không?' },

            dialogueGroup: 'qa-32-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、きっと {合|ごう}{格|かく}するでしょう。',
            meaning: { vi: 'Vâng, chắc chắn sẽ đỗ.' },

            dialogueGroup: 'qa-32-2-1',
            speaker: { name: '小川', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Plain form + かもしれません',
      flashcardSentences: [
        {
          ja: '{午|ご}{後|ご}は {雨|あめ}が {降|ふ}るかも しれません。',
          meaning: { vi: 'Buổi chiều có thể trời sẽ mưa. (chỉ là có khả năng, không chắc)' }
        }
      ],
      clozes: [
        {
          before: '{約|やく}{束|そく}の {時|じ}{間|かん}に ',
          answer: '{間|ま}に{合|あ}わない',
          after: 'かも しれません。',
          distractors: [
            '{間|ま}に{合|あ}いません',
            '{間|ま}に{合|あ}わなくて',
            '{間|ま}に{合|あ}いない'
          ],
          meaning: { vi: 'Có thể tôi sẽ không kịp giờ hẹn.' }
        },
        {
          before: 'エンジンの {音|おと}が おかしいですね。{故|こ}{障|しょう}',
          answer: 'かも',
          after: ' しれません。',
          distractors: ['だかも', 'なかも', 'のかも'],
          meaning: { vi: 'Tiếng động cơ lạ nhỉ. Có thể bị hỏng rồi.' }
        },
        {
          before: '{夕|ゆう}{方|がた}から {雨|あめ}が {降|ふ}る',
          answer: 'かも しれません',
          after: '。',
          distractors: ['でしょうか', 'ほうが いいです', 'つもりです'],
          meaning: { vi: 'Có thể từ chiều tối trời sẽ mưa. (không chắc lắm)' }
        }
      ],
      highlights: ['か', 'も', 'し', 'れ'],
      title: { vi: 'Khả năng (〜かもしれません)' },
      explanation: {
        vi: 'Thể thường + かもしれません nghĩa là "có thể", "biết đâu": người nói thấy có khả năng nhưng kém chắc chắn hơn でしょう. Với danh từ và tính từ な thì bỏ だ. Ví dụ: {雨|あめ}かもしれません.'
      },

      examples: [
        {
          ja: '{約|やく}{束|そく}の {時|じ}{間|かん}に {間|ま}に {合|あ}わないかも しれません。',
          meaning: { vi: 'Có thể tôi không kịp giờ hẹn.' }
        },
        {
          ja: 'エンジンの {音|おと}が おかしいんですが。',
          meaning: { vi: 'Tiếng động cơ lạ quá.' },

          dialogueGroup: 'qa-7-32',
          speaker: { name: 'リン', gender: 'female' }
        },
        {
          ja: '{故|こ}{障|しょう}かも しれません。ちょっと {調|しら}べましょう。',
          meaning: { vi: 'Có thể hỏng rồi. Để tôi xem thử.' },

          dialogueGroup: 'qa-7-32',
          speaker: { name: '山田', gender: 'male' }
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      flashcardSentences: [
        {
          ja: 'じゃ、{私|わたし}が {調|しら}べましょう。',
          meaning: { vi: 'Vậy để tôi tra cho. (quyết định sẽ làm, không hỏi ý)' }
        }
      ],
      clozes: [
        {
          before: '{故|こ}{障|しょう}かも しれません。ちょっと {調|しら}べ',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: { vi: 'Có thể bị hỏng rồi. Để tôi kiểm tra một chút. (quyết định sẽ làm)' }
        },
        {
          before: '{重|おも}いですね。{私|わたし}が {持|も}ち',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: { vi: 'Nặng nhỉ. Để tôi xách cho. (quyết định sẽ làm, không hỏi ý)' }
        },
        {
          before: 'じゃ、{私|わたし}が {先|せん}{生|せい}に {連|れん}{絡|らく}し',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: { vi: 'Vậy để tôi liên lạc với thầy giáo. (quyết định sẽ làm, không hỏi ý)' }
        }
      ],
      highlights: ['ましょう'],
      title: { vi: 'Hãy làm (〜ましょう)' },
      explanation: {
        vi: 'Gốc ます + ましょう còn dùng khi người nói tự nhận sẽ làm việc gì đó, dứt khoát hơn 〜ましょうか. Ví dụ: ちょっと {調|しら}べましょう.'
      },

      examples: []
    },
    {
      pattern: 'Quantifier + で',
      flashcardSentences: [
        {
          ja: 'この {仕|し}{事|ごと}は 1{時|じ}{間|かん}で {終|お}わります。',
          meaning: { vi: 'Công việc này một tiếng là xong.' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで 30{分|ぷん}',
          answer: 'で',
          after: ' {行|い}けますか。',
          distractors: ['に', 'を', 'が'],
          meaning: { vi: 'Đi đến ga trong 30 phút có kịp không?' }
        },
        {
          before: 'この {仕|し}{事|ごと}は 1{時|じ}{間|かん}',
          answer: 'で',
          after: ' {終|お}わります。',
          distractors: ['に', 'から', 'まで'],
          meaning: { vi: 'Công việc này sẽ xong trong 1 tiếng.' }
        },
        {
          before: '{全|ぜん}{部|ぶ}',
          answer: 'で',
          after: ' いくらですか。',
          distractors: ['に', 'を', 'が'],
          meaning: { vi: 'Tất cả là bao nhiêu tiền?' }
        }
      ],
      highlights: ['で'],
      title: { vi: 'Trong giới hạn (lượng từ + で)' },
      explanation: { vi: 'Lượng từ + で đánh dấu giới hạn thời gian hoặc số lượng.' },
      examples: [
        {
          ja: '{駅|えき}まで 30{分|ぷん}で {行|い}けますか。',
          meaning: { vi: '30 phút có tới ga được không?' }
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      flashcardSentences: [
        {
          ja: '{何|なに}か {楽|たの}しい ことが ありましたか。',
          meaning: { vi: 'Có chuyện gì vui à?' }
        }
      ],
      clozes: [
        {
          before: '{何|なに}か {心|しん}{配|ぱい}',
          answer: 'な',
          after: ' ことが あるんですか。',
          distractors: ['の', 'だ', 'に'],
          meaning: { vi: 'Bạn có chuyện gì lo lắng à?' }
        },
        {
          before: '{何|なに}か ',
          answer: 'おもしろい',
          after: ' ことが ありましたか。',
          distractors: ['おもしろいな', 'おもしろくて', 'おもしろの'],
          meaning: { vi: 'Có chuyện gì vui không?' }
        },
        {
          before: '',
          answer: '{何|なに}か',
          after: ' {冷|つめ}たい ものが {飲|の}みたいです。',
          distractors: ['{何|なに}が', '{何|なに}も', '{何|なん}で'],
          meaning: { vi: 'Tôi muốn uống thứ gì đó lạnh.' }
        }
      ],
      highlights: ['なに', 'か', 'こと'],
      title: { vi: 'なにか + tính từ + こと' },
      explanation: {
        vi: 'Dùng {何|なに}か + tính từ + こと (không nói {心|しん}{配|ぱい}な {何|なに}か). Tương tự: {何|なに}か ～もの, どこか ～ところ.'
      },

      examples: [
        {
          ja: '{何|なに}か {心|しん}{配|ぱい}な ことが あるんですか。',
          meaning: { vi: 'Anh/chị có gì lo lắng à?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson32-horoscope',
      title: { vi: 'Bói sao tuần này' },
      titleJa: '{今|こん}{週|しゅう}の {星|ほし}{占|うらな}い',

      lines: [
        {
          ja: '{今|こん}{週|しゅう}の {牡|おう}{牛|し}{座|ざ}は {働|はたら}きすぎに {注|ちゅう}{意|い}です。',
          meaning: { vi: 'Tuần này cung Kim Ngưu cần chú ý làm việc quá sức.' }
        },
        {
          ja: '{健|けん}{康|こう}{運|うん}は {普|ふ}{通|つう}ですが、{恋|れん}{愛|あい}{運|うん}は いいかも しれません。ラッキーアイテムは {石|いし}です。',
          meaning: {
            vi: 'Vận sức khỏe bình thường, vận tình yêu có thể tốt. Vật may mắn là hòn đá.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Kim Ngưu cần chú ý gì?' },
          ja: '{牡|おう}{牛|し}{座|ざ}は {何|なに}に {注|ちゅう}{意|い}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Làm việc quá sức' },
              ja: '{働|はたら}きすぎ'
            },
            {
              id: 'b',
              label: { vi: 'Mua vé số' },
              ja: '{宝|たから}くじ'
            },
            {
              id: 'c',
              label: { vi: 'Du lịch nước ngoài' },
              ja: '{海|かい}{外|がい}{旅|りょ}{行|こう}'
            },
            {
              id: 'd',
              label: { vi: 'Bỏ bữa' },
              ja: '{食|しょく}{事|じ}を {抜|ぬ}く'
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
      title: { vi: 'Thuật ngữ dự báo thời tiết' },
      introTerm: {
        ja: '{天|てん}{気|き}{予|よ}{報|ほう}'
      },
      layout: 'stacked',
      rows: [
        { ja: '{晴|は}れ', meaning: { vi: 'nắng, quang' } },
        { ja: '{曇|くも}り', meaning: { vi: 'có mây' } },
        { ja: '{降|こう}{水|すい}{確|かく}{率|りつ}', meaning: { vi: 'xác suất mưa' } },
        { ja: '{台|たい}{風|ふう}', meaning: { vi: 'bão' } }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: 'ヨーロッパ',
          partOfSpeech: 'noun',
          meaning: { vi: 'Europe - châu Âu' }
        }
      ]
    }
  ]
};
