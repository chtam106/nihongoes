import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 45 (〜場合は, 〜のに). */
export const n4Lesson45: Lesson = {
  id: 'lesson-45',
  number: 45,
  title: 'Học rồi mà vẫn quên',
  focus:
    'Hướng dẫn trong tình huống với 〜場合は và nêu sự tương phản giữa kỳ vọng và kết quả với 〜のに.',
  vocab: [
    {
      word: '{信|しん}じます',
      partOfSpeech: 'verb',
      meaning: 'tin, tin tưởng'
    },
    {
      word: 'キャンセルします',
      partOfSpeech: 'verb',
      meaning: 'hủy bỏ'
    },
    {
      word: '{知|し}らせます',
      partOfSpeech: 'verb',
      meaning: 'thông báo'
    },
    {
      word: '{保|ほ}{証|しょう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: 'phiếu bảo hành'
    },
    {
      word: '{領|りょう}{収|しゅう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: 'hóa đơn, biên lai'
    },
    {
      word: 'キャンプ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'camp - cắm trại'
    },
    {
      word: '{中|ちゅう}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'hủy bỏ'
    },
    {
      word: '{点|てん}',
      partOfSpeech: 'noun',
      meaning: 'điểm, điểm số'
    },
    {
      word: '{梅|うめ}',
      partOfSpeech: 'noun',
      meaning: 'hoa mơ, mơ'
    },
    {
      word: '{110|ひゃくとお}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: '110 (số báo cảnh sát khẩn cấp)'
    },
    {
      word: '{119|ひゃくじゅうきゅう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: '119 (số báo cháy và cấp cứu khẩn cấp)'
    },
    {
      word: '{急|きゅう}に',
      partOfSpeech: 'adverb',
      meaning: 'đột nhiên'
    },
    {
      word: '{無|む}{理|り}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'verb',
      meaning: 'cố, gắng (làm không hợp lý)'
    },
    {
      word: '{楽|たの}しみに しています',
      partOfSpeech: 'expression',
      meaning: 'tôi rất mong chờ'
    },
    {
      word: '{係|かかり}{員|いん}',
      partOfSpeech: 'noun',
      meaning: 'người phụ trách'
    },
    {
      word: 'コース',
      partOfSpeech: 'noun',
      meaning: 'course - đường chạy marathon'
    },
    {
      word: 'スタート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'start - xuất phát'
    },
    {
      word: '{一|いち}{位|い}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: 'hạng nhất'
    },
    {
      word: '{優|ゆう}{勝|しょう}します',
      partOfSpeech: 'verb',
      meaning: 'chiến thắng, vô địch'
    },
    {
      word: '{悩|なや}み',
      partOfSpeech: 'noun',
      meaning: 'điều bận tâm, điều khổ tâm'
    },
    {
      word: '{目|め}{覚|ざ}まし[{時|ど}{計|けい}]',
      partOfSpeech: 'noun',
      meaning: 'đồng hồ báo thức'
    },
    {
      word: '{目|め}が {覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: 'tỉnh giấc, thức giấc'
    },
    {
      word: '{大|だい}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: 'sinh viên đại học'
    },
    {
      word: '{回|かい}{答|とう}',
      partOfSpeech: 'noun',
      meaning: 'câu trả lời (～します: trả lời)'
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: 'reng, kêu [báo thức ~]'
    },
    {
      word: 'セットします',
      partOfSpeech: 'verb',
      meaning: 'đặt (giờ báo thức)'
    },
    {
      word: 'それでも',
      partOfSpeech: 'conjunction',
      meaning: 'kể cả như thế, mặc dù vậy'
    },
    {
      word: '{薬|やっ}{局|きょく}',
      partOfSpeech: 'noun',
      meaning: 'hiệu thuốc, quầy thuốc'
    }
  ],
  phrases: [
    {
      word: '{以|い}{上|じょう}です。',
      partOfSpeech: 'expression',
      meaning: 'Xin hết.'
    },
    {
      word: '{楽|たの}しみに しています。',
      partOfSpeech: 'expression',
      meaning: 'Tôi rất mong chờ.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson45-marathon',
      title: 'Tôi đã luyện tập nhiều, thế mà...',
      speakers: [
        { id: 'staff', name: '係員', gender: 'female' },
        { id: 'p1', name: '参加者１', gender: 'male' },
        { id: 'p2', name: '参加者２', gender: 'female' },
        { id: 'suzuki', name: '鈴木', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: '{皆|みな}さん、{今日|きょう}の マラソンは {健|けん}{康|こう}の ための {大|たい}{会|かい}です。{無|む}{理|り}に {走|はし}らないで ください。{体|たい}{調|ちょう}が {悪|わる}い {場|ば}{合|あい}は {係|かかり}{員|いん}に {知|し}らせて ください。',
          meaning:
            'Mọi người, marathon hôm nay vì sức khỏe. Đừng cố quá sức. Nếu thấy người khó chịu thì hãy nói với người phụ trách nhé.'
        },
        {
          speakerId: 'p1',
          ja: 'すみません。コースを {間|ま}{違|ちが}えた {場|ば}{合|あい}は どう しますか。',
          meaning: 'Xin lỗi, trường hợp nhầm đường chạy thì phải làm thế nào?'
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {間|ま}{違|ちが}えた {所|ところ}へ {戻|もど}って、また {走|はし}って ください。',
          meaning: 'Trường hợp đó thì hãy quay lại chỗ nhầm và tiếp tục chạy.'
        },
        {
          speakerId: 'p2',
          ja: '{途|と}{中|ちゅう}で やめたい {場|ば}{合|あい}は どう しますか。',
          meaning: 'Nếu muốn bỏ cuộc giữa chừng thì sao?'
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {近|ちか}くの {係|かかり}{員|いん}に {名|な}{前|まえ}を {言|い}って {帰|かえ}って ください。それでは スタートです。',
          meaning:
            'Trường hợp đó thì hãy nói tên với người phụ trách gần nhất rồi về. Bây giờ xuất phát.'
        },
        {
          speakerId: 'suzuki',
          ja: 'ミラーさん、マラソンは どう でしたか。',
          meaning: 'Anh Miller, marathon thế nào?'
        },
        {
          speakerId: 'miller',
          ja: '2{位|い} でした。',
          meaning: 'Tôi xếp thứ 2.'
        },
        {
          speakerId: 'suzuki',
          ja: '2{位|い}ですか。すごいですね。',
          meaning: 'Thứ 2 ấy à? Anh giỏi quá nhỉ.'
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。たくさん {練|れん}{習|しゅう}した のに、1{位|い}に なれませんでした。',
          meaning: 'Không đâu. Tôi đã luyện tập nhiều, thế mà không thể về nhất.'
        },
        {
          speakerId: 'suzuki',
          ja: '{来|らい}{年|ねん} また あります よ。',
          meaning: 'Sang năm lại có nữa mà.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / V-た / Adj {普|ふ}{通|つう}{形|けい} {場|ば}{合|あい}は',
      flashcardSentences: [
        {
          ja: '{遅|おく}れる {場|ば}{合|あい}は、{連|れん}{絡|らく}して ください。',
          meaning: 'Nếu đến muộn thì hãy liên lạc với tôi. (nói trang trọng, như trong thông báo)'
        }
      ],

      clozes: [
        {
          before: '{故|こ}{障|しょう}',
          answer: 'した',
          after: ' {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          distractors: ['する', 'して', 'しない'],
          meaning: 'Trong trường hợp bị hỏng, hãy gọi vào số này.'
        },
        {
          before: '{火|か}{事|じ}や {地|じ}{震|しん}',
          answer: 'の',
          after: ' {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          distractors: ['な', 'だ', 'に'],
          meaning: 'Trong trường hợp hỏa hoạn hay động đất, xin đừng dùng thang máy.'
        },
        {
          before: '{電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}',
          answer: 'は',
          after: '、{会|かい}{社|しゃ}に います。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Trong trường hợp tàu điện không chạy, tôi sẽ ở lại công ty.'
        }
      ],
      title: 'Trong trường hợp ~ (〜場合は)',
      explanation:
        'Thể thường + {場|ば}{合|あい}(は): trong trường hợp ~, dùng để hướng dẫn hoặc khuyên. Danh từ thêm の, tính từ な giữ な. は thường được lược bỏ.',

      examples: [
        {
          ja: '{地|じ}{震|しん}で {電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}は、{無|む}{理|り}に {帰|かえ}らないで {会|かい}{社|しゃ}に います。',
          meaning:
            'Trường hợp tàu điện không hoạt động do động đất thì đừng cố về nhà mà hãy ở lại công ty.'
        },
        {
          ja: 'この パソコンは {保|ほ}{証|しょう}{書|しょ}が あります。{故|こ}{障|しょう}した {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          meaning: 'Máy vi tính này có phiếu bảo hành. Trường hợp hỏng thì hãy gọi số này.'
        },
        {
          ja: '{火|か}{事|じ}や {地|じ}{震|しん}の {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          meaning: 'Trường hợp hỏa hoạn hoặc động đất thì tuyệt đối không dùng thang máy.'
        }
      ]
    },
    {
      pattern: 'V-た / Adj {普|ふ}{通|つう}{形|けい} のに',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}なのに、{会|かい}{社|しゃ}へ {行|い}かなければ なりません。',
          meaning: 'Chủ nhật vậy mà tôi vẫn phải đi làm.'
        }
      ],

      clozes: [
        {
          before: '{約|やく}{束|そく}した ',
          answer: 'のに',
          after: '、{来|き}ませんでした。',
          distractors: ['ので', 'から', 'ために'],
          meaning: 'Đã hẹn rồi vậy mà anh ấy không đến.'
        },
        {
          before: 'よく {練|れん}{習|しゅう}',
          answer: 'した',
          after: ' のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          distractors: ['して', 'する', 'しないで'],
          meaning: 'Đã luyện tập kỹ vậy mà giữa chừng tôi lại quên.'
        },
        {
          before: '{冬|ふゆ}',
          answer: 'な',
          after: 'のに、{桜|さくら}が {咲|さ}いていますね。',
          distractors: ['だ', 'の', 'で'],
          meaning: 'Đang mùa đông vậy mà hoa anh đào lại nở nhỉ.'
        }
      ],
      title: 'Mặc dù ~ (〜のに)',
      explanation:
        'A のに、B: A là thật, nhưng B lại trái với điều A khiến người ta chờ đợi, và người nói thấy tiếc, bực hoặc bất ngờ. Trước のに dùng thể thường, danh từ và tính từ な thì thêm な ({休|やす}みなのに, {暇|ひま}なのに). Khác với が / けど chỉ nêu tương phản, のに luôn mang cảm xúc của người nói, nên vế B không thể là lời nhờ hay mong muốn.',

      examples: [
        {
          ja: '{約|やく}{束|そく}した のに、{来|き}ませんでした。',
          meaning: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.'
        },
        {
          ja: 'よく {練|れん}{習|しゅう}した のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          meaning: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.'
        },
        {
          ja: '{冬|ふゆ}なのに、{桜|さくら}が {咲|さ}いていますね。',
          meaning: 'Mùa đông vậy mà hoa anh đào nở nhỉ.',

          dialogueGroup: 'qa-11-45',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'あれは {桜|さくら}じゃ なくて、{梅|うめ}ですよ。',
          meaning: 'Đó không phải hoa anh đào đâu, là hoa mơ đấy.',

          dialogueGroup: 'qa-11-45',
          speaker: { name: '林', gender: 'female' }
        }
      ]
    }
  ]
};
