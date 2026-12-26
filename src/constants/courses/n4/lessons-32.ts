import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 32 (〜ほうがいい, 〜でしょう, 〜かもしれません, 〜ましょう, 量詞+で). */
export const n4Lesson32: Lesson = {
  id: 'lesson-32',
  number: 32,
  title: 'Bạn nên đi ngủ sớm',
  focus:
    'Khuyên với 〜ほうがいいです, đoán với 〜でしょう và 〜かもしれません, đề nghị hành động với 〜ましょう, và giới hạn với lượng từ + で.',
  vocab: [
    {
      word: '{運|うん}{動|どう}します',
      partOfSpeech: 'verb',
      meaning: 'vận động, tập thể dục'
    },
    {
      word: '{成|せい}{功|こう}します',
      partOfSpeech: 'verb',
      meaning: 'thành công'
    },
    {
      word: '{失|しっ}{敗|ぱい}します',
      partOfSpeech: 'verb',
      meaning: 'thất bại, trượt [試験に～: kỳ thi]'
    },
    {
      word: '{合|ごう}{格|かく}します',
      partOfSpeech: 'verb',
      meaning: 'đỗ [試験に～: kỳ thi]'
    },
    {
      word: 'やみます',
      partOfSpeech: 'verb',
      meaning: 'tạnh [雨が～: mưa]'
    },
    {
      word: '{晴|は}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'quang đãng, nắng'
    },
    {
      word: '{曇|くも}ります',
      partOfSpeech: 'verb',
      meaning: 'có mây'
    },
    {
      word: '{続|つづ}きます',
      partOfSpeech: 'verb',
      meaning: 'kéo dài [熱が～: sốt]'
    },
    {
      word: 'ひきます',
      partOfSpeech: 'verb',
      meaning: 'bị cảm [風邪を～: cảm]'
    },
    {
      word: '{冷|ひ}やします',
      partOfSpeech: 'verb',
      meaning: 'làm mát, làm lạnh'
    },
    {
      word: '{込|こ}みます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'đông [道が～: đường]'
    },
    {
      word: 'すきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'vắng [道が～: đường]'
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: 'tham gia [試合に～: trận đấu, パーティーに～: tiệc]'
    },
    {
      word: '{無|む}{理|り}をします',
      partOfSpeech: 'verb',
      meaning: 'gắng sức quá, làm việc quá sức'
    },
    {
      word: '{十|じゅう}{分|ぶん} [な]',
      partOfSpeech: 'adjective',
      meaning: 'đầy đủ, đủ'
    },
    {
      word: 'おかしい',
      partOfSpeech: 'adjective',
      meaning: '(kỳ) lạ, thú vị'
    },
    {
      word: 'うるさい',
      partOfSpeech: 'adjective',
      meaning: 'ồn ào'
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: 'bác sĩ (cách gọi khi đi khám)'
    },
    {
      word: 'やけど',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'bỏng (~を します: bị ~)'
    },
    {
      word: 'けが',
      partOfSpeech: 'noun',
      meaning: 'thương tích (~を します: bị ~)'
    },
    {
      word: 'せき',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'ho (~を します: ho)'
    },
    {
      word: 'インフルエンザ',
      partOfSpeech: 'noun',
      meaning: 'influenza - cúm'
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: 'bầu trời'
    },
    {
      word: '{太|たい}{陽|よう}',
      partOfSpeech: 'noun',
      meaning: 'mặt trời'
    },
    {
      word: '{星|ほし}',
      partOfSpeech: 'noun',
      meaning: 'ngôi sao'
    },
    {
      word: '{風|かぜ}',
      partOfSpeech: 'noun',
      meaning: 'gió; cảm (bệnh)'
    },
    {
      word: '{東|ひがし}',
      partOfSpeech: 'noun',
      meaning: 'phía đông, hướng đông'
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: 'phía tây, hướng tây'
    },
    {
      word: '{南|みなみ}',
      partOfSpeech: 'noun',
      meaning: 'phía nam, hướng nam'
    },
    {
      word: '{北|きた}',
      partOfSpeech: 'noun',
      meaning: 'phía bắc, hướng bắc'
    },
    {
      word: '{国|こく}{際|さい}～',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: '~ quốc tế'
    },
    {
      word: '{水|すい}{道|どう}',
      partOfSpeech: 'noun',
      meaning: 'nước máy'
    },
    {
      word: 'エンジン',
      partOfSpeech: 'noun',
      meaning: 'engine - động cơ'
    },
    {
      word: 'チーム',
      partOfSpeech: 'noun',
      meaning: 'team - đội'
    },
    {
      word: '{今|こん}{夜|や}',
      partOfSpeech: 'noun',
      meaning: 'tối nay'
    },
    {
      word: '{夕|ゆう}{方|がた}',
      partOfSpeech: 'noun',
      meaning: 'chiều tối'
    },
    {
      word: 'まえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'trước (thời gian), cách đây'
    },
    {
      word: '{遅|おそ}く',
      partOfSpeech: 'adverb',
      meaning: 'muộn, trễ'
    },
    {
      word: 'こんなに',
      partOfSpeech: 'adverb',
      meaning: 'như thế này'
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: 'như thế đó'
    },
    {
      word: 'あんなに',
      partOfSpeech: 'adverb',
      meaning: 'như thế kia'
    },
    {
      word: '{元|げん}{気|き}',
      partOfSpeech: 'adjective',
      meaning: 'khỏe'
    },
    {
      word: '{胃|い}',
      partOfSpeech: 'noun',
      meaning: 'dạ dày'
    },
    {
      word: 'ストレス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: 'stress - căng thẳng'
    },
    {
      word: '{星|ほし}{占|うらな}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'bói sao'
    },
    {
      word: '{牡|おう}{牛|し}{座|ざ}',
      partOfSpeech: 'noun',
      meaning: 'cung Kim Ngưu'
    },
    {
      word: '{働|はたら}きすぎ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'làm việc quá sức'
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'khó khăn, lúng túng'
    },
    {
      word: '{宝|たから}{く|く}{じ|じ}',
      partOfSpeech: 'noun',
      meaning: 'vé số, xổ số'
    },
    {
      word: '{当|あ}たります',
      partOfSpeech: 'verb',
      meaning: 'trúng [宝くじが～: xổ số]'
    },
    {
      word: '{健|けん}{康|こう}',
      partOfSpeech: 'noun',
      meaning: 'sức khỏe'
    },
    {
      word: '{恋|れん}{愛|あい}',
      partOfSpeech: 'noun',
      meaning: 'tình yêu'
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: 'người yêu'
    },
    {
      word: 'ラッキーアイテム',
      partOfSpeech: 'noun',
      meaning: 'lucky item - vật may mắn (theo bói toán)'
    },
    {
      word: '{石|いし}',
      partOfSpeech: 'noun',
      meaning: 'hòn đá, viên đá'
    }
  ],
  phrases: [
    {
      word: 'それは いけませんね。',
      partOfSpeech: 'expression',
      meaning: 'Thế thì thật không tốt.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson32-overwork',
      title: 'Anh đừng làm việc quá sức',
      speakers: [
        { id: 'ogawa', name: '小川', gender: 'male' },
        { id: 'schmidt', name: 'シュミット', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'ogawa',
          ja: 'シュミットさん、{元|げん}{気|き}が ないですね。どう しましたか。',
          meaning: 'Anh Schmidt, anh có vẻ không khỏe. Anh bị sao?'
        },
        {
          speakerId: 'schmidt',
          ja: 'このごろ {体|たい}{調|ちょう}が よく ありません。{時|とき}{々|どき} {頭|あたま}が {痛|いた}くなったり、{胃|い}が {痛|いた}くなったり します。',
          meaning: 'Gần đây sức khỏe không tốt. Thỉnh thoảng đau đầu, đau dạ dày.'
        },
        {
          speakerId: 'ogawa',
          ja: 'それは いけませんね。{仕|し}{事|ごと}が {忙|いそが}しいんですか。',
          meaning: 'Thế thì không tốt. Công việc bận lắm à?'
        },
        {
          speakerId: 'schmidt',
          ja: 'はい。{残|ざん}{業|ぎょう}が {多|おお}いんです。',
          meaning: 'Vâng. Tôi làm thêm giờ nhiều.'
        },
        {
          speakerId: 'ogawa',
          ja: 'ストレスが {原|げん}{因|いん}かも しれませんね。{一|いち}{度|ど} {病|びょう}{院|いん}で {先|せん}{生|せい}に {診|み}て もらった ほうが いいですよ。',
          meaning: 'Có lẽ do căng thẳng. Anh nên đi đến bệnh viện khám một lần.'
        },
        {
          speakerId: 'schmidt',
          ja: 'はい、そう します。',
          meaning: 'Vâng, chắc phải vậy.'
        },
        {
          speakerId: 'ogawa',
          ja: '{無|む}{理|り}を しない ほうが いいですよ。',
          meaning: 'Anh không nên làm việc quá sức.'
        },
        {
          speakerId: 'schmidt',
          ja: '{今|いま} {担|たん}{当|とう}している {仕|し}{事|ごと}が {終|お}わったら、{休|やす}みを {取|と}る つもりです。',
          meaning: 'Sau khi xong việc đang phụ trách, tôi định xin nghỉ phép.'
        },
        {
          speakerId: 'ogawa',
          ja: 'それが いいですね。',
          meaning: 'Như thế thì tốt đấy.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      flashcardSentences: [
        { ja: '{早|はや}く {寝|ね}た ほうが いいですよ。', meaning: 'Bạn nên đi ngủ sớm.' },
        {
          ja: 'たばこを {吸|す}わない ほうが いいですよ。',
          meaning: 'Bạn không nên hút thuốc.'
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち} {運|うん}{動|どう}',
          answer: 'した',
          after: ' ほうが いいです。',
          distractors: ['する', 'して', 'しない'],
          meaning: 'Bạn nên vận động mỗi ngày.'
        },
        {
          before: '{熱|ねつ}が あるなら、お{風|ふ}{呂|ろ}に ',
          answer: '{入|はい}らない',
          after: ' ほうが いいですよ。',
          distractors: ['{入|はい}った', '{入|はい}らなかった', '{入|はい}りない'],
          meaning: 'Nếu bị sốt thì bạn không nên tắm bồn.'
        },
        {
          before: '{風|か}{邪|ぜ}を ひいたんです。……じゃ、{無|む}{理|り}を ',
          answer: 'しない',
          after: ' ほうが いいですよ。',
          distractors: ['した', 'しなかった', 'さない'],
          meaning: 'Tôi bị cảm rồi. - Vậy bạn đừng gắng sức thì hơn.'
        }
      ],
      title: 'Lời khuyên (〜ほうがいいです)',
      explanation:
        'Thể た hoặc ない + ほうが いいです khuyên hoặc cảnh báo. Muốn gợi ý nhẹ hơn thì dùng 〜たら いいです (Bài 26).',
      examples: [
        {
          ja: '{毎|まい}{日|にち} {運|うん}{動|どう}した ほうが いいです。',
          meaning: 'Hàng ngày nên vận động.'
        },
        {
          ja: '{熱|ねつ}が あるんです。',
          meaning: 'Tôi bị sốt.',

          dialogueGroup: 'qa-9-32',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'じゃ、お{風|ふ}{呂|ろ}に {入|はい}らない ほうが いいですよ。',
          meaning: 'Thế thì không nên tắm.',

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
          meaning: 'Ngày mai có lẽ trời sẽ nắng. (khá chắc chắn, như dự báo thời tiết)'
        }
      ],
      clozes: [
        {
          before: 'あしたは {雪|ゆき}が ',
          answer: '{降|ふ}る',
          after: 'でしょう。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}り'],
          meaning: 'Có lẽ ngày mai trời sẽ có tuyết.'
        },
        {
          before: 'タワポンさんは {合|ごう}{格|かく}する',
          answer: 'でしょうか',
          after: '。',
          distractors: ['ましょうか', 'ですか', 'かもしれませんか'],
          meaning: 'Liệu anh Thawaphon có đỗ không nhỉ?'
        },
        {
          before: 'あしたは いい {天|てん}{気|き}',
          answer: 'でしょう',
          after: '。',
          distractors: ['だでしょう', 'なでしょう', 'ましょう'],
          meaning: 'Có lẽ ngày mai trời sẽ đẹp.'
        }
      ],
      title: 'Suy đoán có lẽ (〜でしょう)',
      explanation:
        'Thể thường + でしょう nói điều mình nghĩ có lẽ sẽ xảy ra, kém chắc chắn hơn câu khẳng định. Dự báo thời tiết hay dùng mẫu này. Với danh từ và tính từ な thì bỏ だ. Khác với でしょう đọc lên giọng ở bài 21, ở đây đọc xuống giọng.',
      examples: [
        {
          ja: 'あしたは {雪|ゆき}が {降|ふ}るでしょう。',
          meaning: 'Ngày mai chắc có tuyết.'
        }
      ],
      answers: {
        examples: [
          {
            ja: 'タワポンさんは {合|ごう}{格|かく}するでしょうか。',
            meaning: 'Anh Thawaphon có đỗ không?',

            dialogueGroup: 'qa-32-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、きっと {合|ごう}{格|かく}するでしょう。',
            meaning: 'Vâng, chắc chắn sẽ đỗ.',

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
          meaning: 'Buổi chiều có thể trời sẽ mưa. (chỉ là có khả năng, không chắc)'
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
          meaning: 'Có thể tôi sẽ không kịp giờ hẹn.'
        },
        {
          before: 'エンジンの {音|おと}が おかしいですね。{故|こ}{障|しょう}',
          answer: 'かも',
          after: ' しれません。',
          distractors: ['だかも', 'なかも', 'のかも'],
          meaning: 'Tiếng động cơ lạ nhỉ. Có thể bị hỏng rồi.'
        },
        {
          before: '{夕|ゆう}{方|がた}から {雨|あめ}が {降|ふ}る',
          answer: 'かも しれません',
          after: '。',
          distractors: ['でしょうか', 'ほうが いいです', 'つもりです'],
          meaning: 'Có thể từ chiều tối trời sẽ mưa. (không chắc lắm)'
        }
      ],
      title: 'Khả năng (〜かもしれません)',
      explanation:
        'Thể thường + かもしれません nghĩa là "có thể", "biết đâu": người nói thấy có khả năng nhưng kém chắc chắn hơn でしょう. Với danh từ và tính từ な thì bỏ だ. Ví dụ: {雨|あめ}かもしれません.',

      examples: [
        {
          ja: '{約|やく}{束|そく}の {時|じ}{間|かん}に {間|ま}に {合|あ}わないかも しれません。',
          meaning: 'Có thể tôi không kịp giờ hẹn.'
        },
        {
          ja: 'エンジンの {音|おと}が おかしいんですが。',
          meaning: 'Tiếng động cơ lạ quá.',

          dialogueGroup: 'qa-7-32',
          speaker: { name: 'リン', gender: 'female' }
        },
        {
          ja: '{故|こ}{障|しょう}かも しれません。ちょっと {調|しら}べましょう。',
          meaning: 'Có thể hỏng rồi. Để tôi xem thử.',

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
          meaning: 'Vậy để tôi tra cho. (quyết định sẽ làm, không hỏi ý)'
        }
      ],
      clozes: [
        {
          before: '{故|こ}{障|しょう}かも しれません。ちょっと {調|しら}べ',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: 'Có thể bị hỏng rồi. Để tôi kiểm tra một chút. (quyết định sẽ làm)'
        },
        {
          before: '{重|おも}いですね。{私|わたし}が {持|も}ち',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: 'Nặng nhỉ. Để tôi xách cho. (quyết định sẽ làm, không hỏi ý)'
        },
        {
          before: 'じゃ、{私|わたし}が {先|せん}{生|せい}に {連|れん}{絡|らく}し',
          answer: 'ましょう',
          after: '。',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: 'Vậy để tôi liên lạc với thầy giáo. (quyết định sẽ làm, không hỏi ý)'
        }
      ],
      title: 'Hãy làm (〜ましょう)',
      explanation:
        'Gốc ます + ましょう còn dùng khi người nói tự nhận sẽ làm việc gì đó, dứt khoát hơn 〜ましょうか. Ví dụ: ちょっと {調|しら}べましょう.',

      examples: []
    },
    {
      pattern: 'Quantifier + で',
      flashcardSentences: [
        {
          ja: 'この {仕|し}{事|ごと}は {1|いち}{時|じ}{間|かん}で {終|お}わります。',
          meaning: 'Công việc này một tiếng là xong.'
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで 30{分|ぷん}',
          answer: 'で',
          after: ' {行|い}けますか。',
          distractors: ['に', 'を', 'が'],
          meaning: 'Đi đến ga trong 30 phút có kịp không?'
        },
        {
          before: 'この {仕|し}{事|ごと}は 1{時|じ}{間|かん}',
          answer: 'で',
          after: ' {終|お}わります。',
          distractors: ['に', 'から', 'まで'],
          meaning: 'Công việc này sẽ xong trong 1 tiếng.'
        },
        {
          before: '{全|ぜん}{部|ぶ}',
          answer: 'で',
          after: ' いくらですか。',
          distractors: ['に', 'を', 'が'],
          meaning: 'Tất cả là bao nhiêu tiền?'
        }
      ],
      title: 'Trong giới hạn (lượng từ + で)',
      explanation: 'Lượng từ + で đánh dấu giới hạn thời gian hoặc số lượng.',
      examples: [
        {
          ja: '{駅|えき}まで 30{分|ぷん}で {行|い}けますか。',
          meaning: '30 phút có tới ga được không?'
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      flashcardSentences: [
        {
          ja: '{何|なに}か {楽|たの}しい ことが ありましたか。',
          meaning: 'Có chuyện gì vui à?'
        }
      ],
      clozes: [
        {
          before: '{何|なに}か {心|しん}{配|ぱい}',
          answer: 'な',
          after: ' ことが あるんですか。',
          distractors: ['の', 'だ', 'に'],
          meaning: 'Bạn có chuyện gì lo lắng à?'
        },
        {
          before: '{何|なに}か ',
          answer: 'おもしろい',
          after: ' ことが ありましたか。',
          distractors: ['おもしろいな', 'おもしろくて', 'おもしろの'],
          meaning: 'Có chuyện gì vui không?'
        },
        {
          before: '',
          answer: '{何|なに}か',
          after: ' {冷|つめ}たい ものが {飲|の}みたいです。',
          distractors: ['{何|なに}が', '{何|なに}も', '{何|なん}で'],
          meaning: 'Tôi muốn uống thứ gì đó lạnh.'
        }
      ],
      title: 'なにか + tính từ + こと',
      explanation:
        'Dùng {何|なに}か + tính từ + こと (không nói {心|しん}{配|ぱい}な {何|なに}か). Tương tự: {何|なに}か ～もの, どこか ～ところ.',

      examples: [
        {
          ja: '{何|なに}か {心|しん}{配|ぱい}な ことが あるんですか。',
          meaning: 'Anh/chị có gì lo lắng à?'
        }
      ]
    }
  ]
};
