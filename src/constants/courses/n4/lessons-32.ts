import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 32 (〜ほうがいい, 〜でしょう, 〜かもしれません, 〜ましょう, 量詞+で). */
export const n4Lesson32: Lesson = {
  id: 'lesson-32',
  number: 32,
  title: 'Bạn nên đi ngủ sớm',
  focus:
    'Khuyên người khác với 〜ほうがいいです, đoán với 〜でしょう và 〜かもしれません, nhận làm giúp với 〜ましょう, nói giới hạn với lượng từ + で, và nói "chuyện gì đó" với 何か + tính từ + こと.',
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
      meaning: 'trời quang, trời nắng'
    },
    {
      word: '{曇|くも}ります',
      partOfSpeech: 'verb',
      meaning: 'trời nhiều mây, trở nên âm u'
    },
    {
      word: '{続|つづ}きます',
      partOfSpeech: 'verb',
      meaning: 'kéo dài [熱が～: sốt]'
    },
    {
      word: 'ひきます',
      partOfSpeech: 'verb',
      meaning: 'mắc (cảm) [風邪を～: bị cảm]'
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
      meaning: 'ra thi đấu, dự (tiệc) [試合に～: trận đấu, パーティーに～: tiệc]'
    },
    {
      word: '{無|む}{理|り}をします',
      partOfSpeech: 'verb',
      meaning: 'gắng sức quá, cố quá sức'
    },
    {
      word: '{十|じゅう}{分|ぶん} [な]',
      partOfSpeech: 'adjective',
      meaning: 'đủ, đầy đủ (không thiếu gì)'
    },
    {
      word: 'おかしい',
      partOfSpeech: 'adjective',
      meaning: 'lạ, bất thường; buồn cười'
    },
    {
      word: 'うるさい',
      partOfSpeech: 'adjective',
      meaning: 'ồn ào (gây khó chịu)'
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
      meaning: 'bỏng [～をします: bị bỏng]'
    },
    {
      word: 'けが',
      partOfSpeech: 'noun',
      meaning: 'thương tích [～をします: bị thương]'
    },
    {
      word: 'せき',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'ho [～をします, ～が出ます: ho]'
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
      meaning: 'gió'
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
      meaning: 'đêm nay, tối nay (hay gặp trong tin tức, dự báo thời tiết)'
    },
    {
      word: '{夕|ゆう}{方|がた}',
      partOfSpeech: 'noun',
      meaning: 'chiều tối (lúc mặt trời sắp lặn)'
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
      meaning: 'muộn (nói kèm hành động: về muộn, ngủ muộn)'
    },
    {
      word: 'こんなに',
      partOfSpeech: 'adverb',
      meaning: 'nhiều như thế này, đến mức này (điều ở ngay trước mắt người nói)'
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: 'nhiều như thế, đến mức đó (điều liên quan đến người nghe hoặc vừa nói tới)'
    },
    {
      word: 'あんなに',
      partOfSpeech: 'adverb',
      meaning: 'nhiều như thế kia, đến mức kia (điều xa cả người nói và người nghe)'
    },
    {
      word: 'ヨーロッパ',
      partOfSpeech: 'noun',
      meaning: 'Europe - châu Âu'
    },
    {
      word: '{元|げん}{気|き}',
      partOfSpeech: 'noun',
      meaning: 'sức sống, vẻ khỏe khoắn [～がない: trông mệt mỏi]'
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
      meaning: 'bói theo cung hoàng đạo'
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
      meaning: 'làm việc quá nhiều'
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'gặp khó khăn, khó xử'
    },
    {
      word: '{宝|たから}くじ',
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
      word: 'それはいけませんね。',
      partOfSpeech: 'expression',
      meaning: 'Vậy thì không ổn rồi. (thông cảm khi nghe người khác bị ốm)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson32-cough',
      title: 'Có thể là cúm đấy',
      speakers: [
        { id: 'takahashi', name: '高橋', gender: 'male' },
        { id: 'hayashi', name: '林', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'takahashi',
          ja: '{林|はやし}さん、{元|げん}{気|き}がないですね。{何|なに}か{心|しん}{配|ぱい}なことがあるんですか？',
          meaning: 'Chị Hayashi, trông chị có vẻ mệt mỏi nhỉ. Chị có chuyện gì lo lắng à?'
        },
        {
          speakerId: 'hayashi',
          ja: 'いいえ、ちょっと{気|き}{分|ぶん}が{悪|わる}いんです。{先|せん}{週|しゅう}からせきが{続|つづ}いています。',
          meaning: 'Không, tôi thấy hơi khó chịu trong người. Tôi bị ho từ tuần trước đến giờ.'
        },
        {
          speakerId: 'takahashi',
          ja: 'それはいけませんね。{熱|ねつ}もあるんですか？',
          meaning: 'Vậy thì không ổn rồi. Chị bị cả sốt nữa à?'
        },
        {
          speakerId: 'hayashi',
          ja: 'ええ、{少|すこ}しあります。',
          meaning: 'Vâng, tôi hơi sốt.'
        },
        {
          speakerId: 'takahashi',
          ja: 'じゃ、インフルエンザかもしれませんよ。{病|びょう}{院|いん}へ{行|い}ったほうがいいですよ。',
          meaning: 'Vậy có thể là cúm đấy. Chị nên đi bệnh viện.'
        },
        {
          speakerId: 'hayashi',
          ja: 'でも、あしたの{会|かい}{議|ぎ}の{資|し}{料|りょう}をまだ{作|つく}っていないんです。',
          meaning: 'Nhưng tôi vẫn chưa làm tài liệu cho cuộc họp ngày mai.'
        },
        {
          speakerId: 'takahashi',
          ja: '{資|し}{料|りょう}は{私|わたし}が{作|つく}りましょう。{1|いち}{時|じ}{間|かん}でできますから。{無|む}{理|り}をしないほうがいいですよ。',
          meaning: 'Tài liệu để tôi làm cho. Một tiếng là xong thôi. Chị đừng gắng sức quá.'
        },
        {
          speakerId: 'hayashi',
          ja: 'ありがとうございます。じゃ、お{願|ねが}いします。',
          meaning: 'Cảm ơn anh. Vậy nhờ anh nhé.'
        },
        {
          speakerId: 'takahashi',
          ja: '{夕|ゆう}{方|がた}は{道|みち}が{込|こ}むでしょう。{早|はや}く{帰|かえ}ったほうがいいですよ。',
          meaning: 'Chiều tối chắc đường sẽ đông. Chị nên về sớm đi.'
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですね。{帰|かえ}りに{病|びょう}{院|いん}へ{行|い}きます。',
          meaning: 'Vâng. Trên đường về tôi sẽ ghé bệnh viện.'
        },
        {
          speakerId: 'takahashi',
          ja: 'お{大|だい}{事|じ}に。',
          meaning: 'Chị giữ gìn sức khỏe nhé.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      flashcardSentences: [
        { ja: '{早|はや}く{寝|ね}たほうがいいですよ。', meaning: 'Bạn nên đi ngủ sớm.' },
        { ja: 'たばこを{吸|す}わないほうがいいですよ。', meaning: 'Bạn không nên hút thuốc.' }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{運|うん}{動|どう}',
          answer: 'した',
          after: 'ほうがいいです。',
          distractors: ['します', 'して', 'しない'],
          meaning: 'Bạn nên vận động mỗi ngày.'
        },
        {
          before: '{熱|ねつ}があるときは、お{風|ふ}{呂|ろ}に',
          answer: '{入|はい}らない',
          after: 'ほうがいいですよ。',
          distractors: ['{入|はい}った', '{入|はい}らなかった', '{入|はい}りない'],
          meaning: 'Khi bị sốt thì bạn không nên tắm bồn.'
        },
        {
          before: '「{風|か}{邪|ぜ}をひいたんです。」「じゃ、{早|はや}く{帰|かえ}った',
          answer: 'ほうがいいです',
          after: 'よ。」',
          distractors: ['ほうです', 'ことがいいです', 'ほうがほしいです'],
          meaning: 'Tôi bị cảm rồi. - Vậy anh nên về sớm đi.'
        }
      ],
      title: 'Lời khuyên (〜ほうがいいです)',
      explanation:
        'Dùng để khuyên hoặc nhắc người nghe:\n- Nên làm: thể た + ほうが いいです. Động từ ở thể た nhưng không nói chuyện quá khứ.\n- Không nên làm: thể ない + ほうが いいです.\nMẫu này nghe khá mạnh, có ý "không làm vậy thì sẽ không tốt". Muốn gợi ý nhẹ nhàng hơn thì dùng 〜たら いいです (bài 26).',
      examples: [
        {
          ja: '{毎|まい}{日|にち}{運|うん}{動|どう}したほうがいいです。',
          meaning: 'Bạn nên vận động mỗi ngày.'
        },
        {
          ja: '{熱|ねつ}があるんです。',
          meaning: 'Tôi bị sốt.',
          dialogueGroup: 'qa-9-32',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'じゃ、お{風|ふ}{呂|ろ}に{入|はい}らないほうがいいですよ。',
          meaning: 'Vậy thì anh không nên tắm bồn.',
          dialogueGroup: 'qa-9-32',
          speaker: { name: '看護師', gender: 'female' }
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      flashcardSentences: [
        {
          ja: 'あしたは{晴|は}れるでしょう。',
          meaning: 'Ngày mai chắc trời sẽ nắng. (khá chắc chắn, như dự báo thời tiết)'
        }
      ],
      clozes: [
        {
          before: 'あしたは{雪|ゆき}が',
          answer: '{降|ふ}る',
          after: 'でしょう。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}り'],
          meaning: 'Ngày mai chắc trời sẽ có tuyết.'
        },
        {
          before: 'タワポンさんは{合|ごう}{格|かく}する',
          answer: 'でしょうか',
          after: '？',
          distractors: ['ましょうか', 'ですか', 'でしょうですか'],
          meaning: 'Liệu anh Thawaphon có đỗ không nhỉ?'
        },
        {
          before: 'あしたはいい{天|てん}{気|き}',
          answer: 'でしょう',
          after: '。',
          distractors: ['だでしょう', 'なでしょう', 'ましょう'],
          meaning: 'Ngày mai chắc trời sẽ đẹp.'
        }
      ],
      title: 'Phỏng đoán (〜でしょう)',
      explanation:
        'Ở bài 21, でしょう lên giọng để hỏi xác nhận, xuống giọng để đoán. Bài này nói kỹ hơn cách thứ hai: người nói đoán rằng việc gì đó chắc là đúng hoặc chắc sẽ xảy ra, nhưng không khẳng định hẳn. Dự báo thời tiết hay dùng mẫu này.\n- Động từ, tính từ い: thể thường ({降|ふ}るでしょう, {寒|さむ}いでしょう).\n- Tính từ な, danh từ: thể thường, bỏ だ ({暇|ひま}でしょう, {雨|あめ}でしょう).\nThường đi với たぶん (có lẽ) hoặc きっと (chắc chắn là).',
      examples: [
        {
          ja: 'あしたは{雪|ゆき}が{降|ふ}るでしょう。',
          meaning: 'Ngày mai chắc trời sẽ có tuyết.'
        }
      ],
      answers: {
        explanation:
          'でしょうか hỏi ý người nghe về điều mà có thể họ cũng không biết chắc, nên nghe nhẹ hơn ですか. Trả lời: ええ、～でしょう hoặc いいえ、～ないでしょう.',
        examples: [
          {
            ja: 'タワポンさんは{合|ごう}{格|かく}するでしょうか？',
            meaning: 'Liệu anh Thawaphon có đỗ không nhỉ?',
            dialogueGroup: 'qa-32-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、きっと{合|ごう}{格|かく}するでしょう。',
            meaning: 'Có chứ, chắc chắn anh ấy sẽ đỗ.',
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
          ja: '{午|ご}{後|ご}は{雨|あめ}が{降|ふ}るかもしれません。',
          meaning: 'Buổi chiều có thể trời sẽ mưa. (chỉ là có khả năng, không chắc)'
        }
      ],
      clozes: [
        {
          before: '{約|やく}{束|そく}の{時|じ}{間|かん}に',
          answer: '{間|ま}に{合|あ}わない',
          after: 'かもしれません。',
          distractors: [
            '{間|ま}に{合|あ}いません',
            '{間|ま}に{合|あ}わなくて',
            '{間|ま}に{合|あ}いない'
          ],
          meaning: 'Có thể tôi sẽ không kịp giờ hẹn.'
        },
        {
          before: 'エンジンの{音|おと}がおかしいですね。{故|こ}{障|しょう}',
          answer: 'かもしれません',
          after: '。',
          distractors: ['だかもしれません', 'なかもしれません', 'のかもしれません'],
          meaning: 'Tiếng động cơ lạ nhỉ. Có thể bị hỏng rồi.'
        },
        {
          before: '{夕|ゆう}{方|がた}から{雨|あめ}が{降|ふ}る',
          answer: 'かもしれません',
          after: '。',
          distractors: ['でしょうか', 'ほうがいいです', 'つもりです'],
          meaning: 'Có thể từ chiều tối trời sẽ mưa. (không chắc lắm)'
        }
      ],
      title: 'Khả năng (〜かもしれません)',
      explanation:
        'Nghĩa là "có thể", "biết đâu": người nói thấy có khả năng, dù chỉ một chút, nên kém chắc chắn hơn でしょう. Cách ghép giống でしょう:\n- Động từ, tính từ い: thể thường ({降|ふ}るかもしれません, {寒|さむ}いかもしれません).\n- Tính từ な, danh từ: thể thường, bỏ だ ({暇|ひま}かもしれません, {雨|あめ}かもしれません).',
      examples: [
        {
          ja: '{約|やく}{束|そく}の{時|じ}{間|かん}に{間|ま}に{合|あ}わないかもしれません。',
          meaning: 'Có thể tôi sẽ không kịp giờ hẹn.'
        },
        {
          ja: 'エンジンの{音|おと}がおかしいんですが……。',
          meaning: 'Tiếng động cơ cứ lạ lạ thế nào ấy...',
          dialogueGroup: 'qa-7-32',
          speaker: { name: '客', gender: 'female' }
        },
        {
          ja: 'そうですね。{故|こ}{障|しょう}かもしれません。',
          meaning: 'Vâng, lạ thật. Có thể bị hỏng rồi.',
          dialogueGroup: 'qa-7-32',
          speaker: { name: '店員', gender: 'male' }
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      flashcardSentences: [
        {
          ja: 'じゃ、{私|わたし}が{調|しら}べましょう。',
          meaning: 'Vậy để tôi tra cho. (nhận làm giúp, không hỏi ý)'
        }
      ],
      clozes: [
        {
          before: '「エンジンの{音|おと}がおかしいんですが……。」「ちょっと{調|しら}べ',
          answer: 'ましょう',
          after: '。」',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning:
            'Tiếng động cơ cứ lạ lạ thế nào ấy... - Để tôi kiểm tra một chút. (nhận làm giúp)'
        },
        {
          before: '{重|おも}いですね。{私|わたし}が',
          answer: '{持|も}ちましょう',
          after: '。',
          distractors: ['{持|も}つましょう', '{持|も}ってましょう', '{持|も}ちませんか'],
          meaning: 'Nặng nhỉ. Để tôi xách cho. (nhận làm giúp)'
        },
        {
          before: 'じゃ、{私|わたし}',
          answer: 'が',
          after: '{先|せん}{生|せい}に{連|れん}{絡|らく}しましょう。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Vậy để tôi liên lạc với thầy giáo. (nhận làm giúp)'
        }
      ],
      title: 'Để tôi làm cho (〜ましょう)',
      explanation:
        'Ở bài 6, V-ましょう dùng để rủ hoặc nhận lời cùng làm. Ở đây người nói tự nhận làm việc gì đó giúp người nghe: "để tôi ... cho". Khác với V-ましょうか (bài 14), mẫu này không hỏi ý người nghe nên nghe dứt khoát hơn. Muốn nói rõ người làm là mình thì thêm {私|わたし}が.',
      examples: [
        {
          ja: '{切|きっ}{符|ぷ}の{予|よ}{約|やく}がまだなんです。',
          meaning: 'Tôi vẫn chưa đặt vé.',
          dialogueGroup: 'qa-32-4-1',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: 'じゃ、{私|わたし}が{予|よ}{約|やく}しましょう。',
          meaning: 'Vậy để tôi đặt cho.',
          dialogueGroup: 'qa-32-4-1',
          speaker: { name: '鈴木', gender: 'male' }
        }
      ]
    },
    {
      pattern: 'Quantifier + で',
      flashcardSentences: [
        {
          ja: 'この{仕|し}{事|ごと}は{1|いち}{時|じ}{間|かん}で{終|お}わります。',
          meaning: 'Công việc này một tiếng là xong.'
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで{30分|さんじゅっぷん}',
          answer: 'で',
          after: '{行|い}けますか？',
          distractors: ['に', 'を', 'が'],
          meaning: '30 phút có đến được ga không?'
        },
        {
          before: 'この{仕|し}{事|ごと}は',
          answer: '{1|いち}{時|じ}{間|かん}で',
          after: '{終|お}わります。',
          distractors: [
            '{1|いち}{時|じ}{間|かん}に',
            '{1|いち}{時|じ}で',
            '{1|いち}{時|じ}{間|かん}を'
          ],
          meaning: 'Công việc này một tiếng là xong.'
        },
        {
          before: 'この{店|みせ}では{500|ごひゃく}{円|えん}',
          answer: 'で',
          after: '{昼|ひる}ごはんが{食|た}べられます。',
          distractors: ['に', 'を', 'と'],
          meaning: 'Ở quán này, 500 yên là ăn được bữa trưa.'
        }
      ],
      title: 'Giới hạn (lượng từ + で)',
      explanation:
        'Lượng từ + で cho biết chỉ cần bấy nhiêu thời gian, tiền hay người là đủ để làm việc phía sau: "một tiếng là xong", "500 yên là mua được". Khác với giờ + に: {1|いち}{時|じ}{間|かん}で là trong vòng một tiếng, còn {1|いち}{時|じ}に là lúc 1 giờ.',
      examples: [
        {
          ja: 'この{仕|し}{事|ごと}は{1|いち}{時|じ}{間|かん}で{終|お}わります。',
          meaning: 'Công việc này một tiếng là xong.'
        }
      ],
      answers: {
        examples: [
          {
            ja: '{駅|えき}まで{30分|さんじゅっぷん}で{行|い}けますか？',
            meaning: '30 phút có đến được ga không?',
            dialogueGroup: 'qa-32-5-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、{20分|にじゅっぷん}で{行|い}けますよ。',
            meaning: 'Được chứ, 20 phút là đến được.',
            dialogueGroup: 'qa-32-5-1',
            speaker: { name: '店員', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'なにか + Adj + こと',
      flashcardSentences: [
        {
          ja: '{何|なに}か{楽|たの}しいことがありましたか？',
          meaning: 'Có chuyện gì vui không?'
        }
      ],
      clozes: [
        {
          before: '{何|なに}か{心|しん}{配|ぱい}',
          answer: 'な',
          after: 'ことがあるんですか？',
          distractors: ['の', 'だ', 'に'],
          meaning: 'Bạn có chuyện gì lo lắng à?'
        },
        {
          before: '{何|なに}か',
          answer: 'おもしろい',
          after: 'ことがありましたか？',
          distractors: ['おもしろいな', 'おもしろくて', 'おもしろいの'],
          meaning: 'Có chuyện gì thú vị không?'
        },
        {
          before: '',
          answer: '{何|なに}か',
          after: '{冷|つめ}たいものが{飲|の}みたいです。',
          distractors: ['{何|なに}が', '{何|なに}も', '{何|なん}で'],
          meaning: 'Tôi muốn uống thứ gì đó lạnh.'
        }
      ],
      title: 'Chuyện gì đó ... (何か + tính từ + こと)',
      explanation:
        'Khi thêm tính từ cho {何|なに}か (bài 13), tính từ đứng sau {何|なに}か và phải có danh từ đi kèm:\n- {何|なに}か ～こと: chuyện gì đó ...\n- {何|なに}か ～もの: thứ gì đó ...\n- どこか ～ところ: chỗ nào đó ...\n- だれか ～{人|ひと}: ai đó ...\n- いつか ～とき: lúc nào đó ...\nTính từ な giữ な ({何|なに}か {心|しん}{配|ぱい}な こと). Không nói {心|しん}{配|ぱい}な {何|なに}か.',
      examples: [
        {
          ja: '{何|なに}か{冷|つめ}たいものが{飲|の}みたいです。',
          meaning: 'Tôi muốn uống thứ gì đó lạnh.'
        },
        {
          ja: '{週|しゅう}{末|まつ}、どこか{静|しず}かなところへ{行|い}きたいです。',
          meaning: 'Cuối tuần tôi muốn đi chỗ nào đó yên tĩnh.'
        }
      ],
      answers: {
        examples: [
          {
            ja: '{何|なに}か{心|しん}{配|ぱい}なことがあるんですか？',
            meaning: 'Chị có chuyện gì lo lắng à?',
            dialogueGroup: 'qa-32-6-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、{母|はは}が{病|びょう}{気|き}なんです。',
            meaning: 'Vâng, mẹ tôi đang bị ốm.',
            dialogueGroup: 'qa-32-6-1',
            speaker: { name: 'マリア', gender: 'female' }
          }
        ]
      }
    }
  ]
};
