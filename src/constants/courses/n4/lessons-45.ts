import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 45 (〜場合は, 〜のに). */
export const n4Lesson45: Lesson = {
  id: 'lesson-45',
  number: 45,
  title: { vi: 'Học rồi mà vẫn quên' },
  focus: {
    vi: 'Hướng dẫn trong tình huống với 〜場合は và nêu sự tương phản giữa kỳ vọng và kết quả với 〜のに.'
  },
  vocab: [
    {
      word: '{信|しん}じます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tin, tin tưởng' }
    },
    {
      word: 'キャンセルします',
      partOfSpeech: 'verb',
      meaning: { vi: 'hủy bỏ' }
    },
    {
      word: '{知|し}らせます',
      partOfSpeech: 'verb',
      meaning: { vi: 'thông báo' }
    },
    {
      word: '{保|ほ}{証|しょう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phiếu bảo hành' }
    },
    {
      word: '{領|りょう}{収|しゅう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hóa đơn, biên lai' }
    },
    {
      word: 'キャンプ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'camp - cắm trại' }
    },
    {
      word: '{中|ちゅう}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'hủy bỏ' }
    },
    {
      word: '{点|てん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'điểm, điểm số' }
    },
    {
      word: '{梅|うめ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hoa mơ, mơ' }
    },
    {
      word: '110{番|ばん}',
      partOfSpeech: 'noun',
      meaning: { vi: '110 (số báo cảnh sát khẩn cấp)' }
    },
    {
      word: '119{番|ばん}',
      partOfSpeech: 'noun',
      meaning: { vi: '119 (số báo cháy và cấp cứu khẩn cấp)' }
    },
    {
      word: '{急|きゅう}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'đột nhiên' }
    },
    {
      word: '{無|む}{理|り}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cố, gắng (làm không hợp lý)' }
    },
    {
      word: '{楽|たの}しみに しています',
      partOfSpeech: 'expression',
      meaning: { vi: 'tôi rất mong chờ' }
    },
    {
      word: '{係|かかり}{員|いん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'người phụ trách' }
    },
    {
      word: 'コース',
      partOfSpeech: 'noun',
      meaning: { vi: 'course - đường chạy ma-ra-tông' }
    },
    {
      word: 'スタート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'start - xuất phát' }
    },
    {
      word: '{一|いち}{位|い}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'hạng nhất' }
    },
    {
      word: '{優|ゆう}{勝|しょう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chiến thắng, vô địch' }
    },
    {
      word: '{悩|なや}み',
      partOfSpeech: 'noun',
      meaning: { vi: 'điều bận tâm, điều khổ tâm' }
    },
    {
      word: '{目|め}{覚|ざ}まし[{時|ど}{計|けい}]',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồng hồ báo thức' }
    },
    {
      word: '{目|め}が {覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tỉnh giấc, thức giấc' }
    },
    {
      word: '{大|だい}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sinh viên đại học' }
    },
    {
      word: '{回|かい}{答|とう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'câu trả lời (～します: trả lời)' }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'reng, kêu [báo thức ~]' }
    },
    {
      word: 'セットします',
      partOfSpeech: 'verb',
      meaning: { vi: 'đặt (giờ báo thức)' }
    },
    {
      word: 'それでも',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'kể cả như thế, mặc dù vậy' }
    }
  ],
  phrases: [
    {
      word: '{以|い}{上|じょう}です。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin hết.' }
    },
    {
      word: '{楽|たの}しみに しています。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi rất mong chờ.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson45-marathon',
      title: { vi: 'Tôi đã luyện tập nhiều, thế mà...' },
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
          meaning: {
            vi: 'Mọi người, ma-ra-tông hôm nay vì sức khỏe. Đừng cố quá sức. Nếu thấy người khó chịu thì hãy nói với người phụ trách nhé.'
          }
        },
        {
          speakerId: 'p1',
          ja: 'すみません。コースを {間|ま}{違|ちが}えた {場|ば}{合|あい}は どう しますか。',
          meaning: { vi: 'Xin lỗi, trường hợp nhầm đường chạy thì phải làm thế nào?' }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {間|ま}{違|ちが}えた {所|ところ}へ {戻|もど}って、また {走|はし}って ください。',
          meaning: { vi: 'Trường hợp đó thì hãy quay lại chỗ nhầm và tiếp tục chạy.' }
        },
        {
          speakerId: 'p2',
          ja: '{途|と}{中|ちゅう}で やめたい {場|ば}{合|あい}は どう しますか。',
          meaning: { vi: 'Nếu muốn bỏ cuộc giữa chừng thì sao?' }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {近|ちか}くの {係|かかり}{員|いん}に {名|な}{前|まえ}を {言|い}って {帰|かえ}って ください。それでは スタートです。',
          meaning: {
            vi: 'Trường hợp đó thì hãy nói tên với người phụ trách gần nhất rồi về. Bây giờ xuất phát.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ミラーさん、マラソンは どう でしたか。',
          meaning: { vi: 'Anh Miller, ma-ra-tông thế nào?' }
        },
        {
          speakerId: 'miller',
          ja: '2{位|い} でした。',
          meaning: { vi: 'Tôi xếp thứ 2.' }
        },
        {
          speakerId: 'suzuki',
          ja: '2{位|い}ですか。すごいですね。',
          meaning: { vi: 'Thứ 2 ấy à? Anh giỏi quá nhỉ.' }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。たくさん {練|れん}{習|しゅう}した のに、1{位|い}に なれませんでした。',
          meaning: { vi: 'Không đâu. Tôi đã luyện tập nhiều, thế mà không thể về nhất.' }
        },
        {
          speakerId: 'suzuki',
          ja: '{来|らい}{年|ねん} また あります よ。',
          meaning: { vi: 'Sang năm lại có nữa mà.' }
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
          meaning: {
            vi: 'Nếu đến muộn thì hãy liên lạc với tôi. (nói trang trọng, như trong thông báo)'
          }
        }
      ],

      clozes: [
        {
          before: '{故|こ}{障|しょう}',
          answer: 'した',
          after: ' {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          distractors: ['する', 'して', 'しない'],
          meaning: { vi: 'Trong trường hợp bị hỏng, hãy gọi vào số này.' }
        },
        {
          before: '{火|か}{事|じ}や {地|じ}{震|しん}',
          answer: 'の',
          after: ' {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          distractors: ['な', 'だ', 'に'],
          meaning: { vi: 'Trong trường hợp hỏa hoạn hay động đất, xin đừng dùng thang máy.' }
        },
        {
          before: '{電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}',
          answer: 'は',
          after: '、{会|かい}{社|しゃ}に います。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Trong trường hợp tàu điện không chạy, tôi sẽ ở lại công ty.' }
        }
      ],
      highlights: ['場合', 'は'],
      title: { vi: 'Trong trường hợp ~ (〜場合は)' },
      explanation: {
        vi: 'Thể thường + {場|ば}{合|あい}(は): trong trường hợp ~, dùng để hướng dẫn hoặc khuyên. Danh từ thêm の, tính từ な giữ な. は thường được lược bỏ.'
      },

      examples: [
        {
          ja: '{地|じ}{震|しん}で {電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}は、{無|む}{理|り}に {帰|かえ}らないで {会|かい}{社|しゃ}に います。',
          meaning: {
            vi: 'Trường hợp tàu điện không hoạt động do động đất thì đừng cố về nhà mà hãy ở lại công ty.'
          }
        },
        {
          ja: 'この パソコンは {保|ほ}{証|しょう}{書|しょ}が あります。{故|こ}{障|しょう}した {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          meaning: { vi: 'Máy vi tính này có phiếu bảo hành. Trường hợp hỏng thì hãy gọi số này.' }
        },
        {
          ja: '{火|か}{事|じ}や {地|じ}{震|しん}の {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          meaning: { vi: 'Trường hợp hỏa hoạn hoặc động đất thì tuyệt đối không dùng thang máy.' }
        }
      ]
    },
    {
      pattern: 'V-た / Adj {普|ふ}{通|つう}{形|けい} のに',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}なのに、{会|かい}{社|しゃ}へ {行|い}かなければ なりません。',
          meaning: { vi: 'Chủ nhật vậy mà tôi vẫn phải đi làm.' }
        }
      ],

      clozes: [
        {
          before: '{約|やく}{束|そく}した ',
          answer: 'のに',
          after: '、{来|き}ませんでした。',
          distractors: ['ので', 'から', 'ために'],
          meaning: { vi: 'Đã hẹn rồi vậy mà anh ấy không đến.' }
        },
        {
          before: 'よく {練|れん}{習|しゅう}',
          answer: 'した',
          after: ' のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          distractors: ['して', 'する', 'しないで'],
          meaning: { vi: 'Đã luyện tập kỹ vậy mà giữa chừng tôi lại quên.' }
        },
        {
          before: '{冬|ふゆ}',
          answer: 'な',
          after: 'のに、{桜|さくら}が {咲|さ}いていますね。',
          distractors: ['だ', 'の', 'で'],
          meaning: { vi: 'Đang mùa đông vậy mà hoa anh đào lại nở nhỉ.' }
        }
      ],
      highlights: ['の', 'に'],
      title: { vi: 'Mặc dù ~ (〜のに)' },
      explanation: {
        vi: 'A のに、B: A là thật, nhưng B lại trái với điều A khiến người ta chờ đợi, và người nói thấy tiếc, bực hoặc bất ngờ. Trước のに dùng thể thường, danh từ và tính từ な thì thêm な ({休|やす}みなのに, {暇|ひま}なのに). Khác với が / けど chỉ nêu tương phản, のに luôn mang cảm xúc của người nói, nên vế B không thể là lời nhờ hay mong muốn.'
      },

      examples: [
        {
          ja: '{約|やく}{束|そく}した のに、{来|き}ませんでした。',
          meaning: { vi: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.' }
        },
        {
          ja: 'よく {練|れん}{習|しゅう}した のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          meaning: { vi: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.' }
        },
        {
          ja: '{冬|ふゆ}なのに、{桜|さくら}が {咲|さ}いていますね。',
          meaning: { vi: 'Mùa đông vậy mà hoa anh đào nở nhỉ.' },

          dialogueGroup: 'qa-11-45',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'あれは {桜|さくら}じゃ なくて、{梅|うめ}ですよ。',
          meaning: { vi: 'Đó không phải hoa anh đào đâu, là hoa mơ đấy.' },

          dialogueGroup: 'qa-11-45',
          speaker: { name: '林', gender: 'female' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson45-alarm',
      title: { vi: 'Anh Tanaka và chiếc đồng hồ báo thức' },
      titleJa: '{田|た}{中|なか}さんの {目|め}{覚|ざ}まし{時|ど}{計|けい}',

      lines: [
        {
          ja: '{大|だい}{学|がく}{生|せい}の {田|た}{中|なか}さんは {朝|あさ} {起|お}きるのが {苦|にが}{手|て}です。',
          meaning: { vi: 'Anh Tanaka, sinh viên đại học, rất khó dậy vào buổi sáng.' }
        },
        {
          ja: '{目|め}{覚|ざ}まし{時|ど}{計|けい}を 6{時|じ}に セットした のに、{気|き}が つかないで {寝|ね}て しまいます。',
          meaning: { vi: 'Dù đã cài báo thức lúc 6 giờ, anh vẫn ngủ quên mà không hay biết.' }
        },
        {
          ja: 'きのうも {授|じゅ}{業|ぎょう}に {遅|おく}れて しまいました。',
          meaning: { vi: 'Hôm qua anh lại đến lớp muộn.' }
        },
        {
          ja: '{友|とも}{達|だち}に {相|そう}{談|だん}すると、「{起|お}きられない {場|ば}{合|あい}は、{時|と}{計|けい}を ベッドから {遠|とお}い {所|ところ}に {置|お}いたら？」と {言|い}われました。',
          meaning: {
            vi: 'Khi anh hỏi ý kiến bạn, người bạn nói: "Nếu không dậy được thì sao không để đồng hồ xa giường?"'
          }
        },
        {
          ja: 'それから、{田|た}{中|なか}さんは {毎|まい}{朝|あさ} {遅|おく}れないで {学|がっ}{校|こう}へ {行|い}けるように なりました。',
          meaning: { vi: 'Từ đó anh Tanaka sáng nào cũng đến trường đúng giờ.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Anh Tanaka kém việc gì?' },
          ja: '{田|た}{中|なか}さんは {何|なに}が {苦|にが}{手|て}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Dậy buổi sáng' },
              ja: '{朝|あさ} {起|お}きる こと'
            },
            {
              id: 'b',
              label: { vi: 'Nấu ăn' },
              ja: '{料|りょう}{理|り}を {作|つく}る こと'
            },
            {
              id: 'c',
              label: { vi: 'Nhớ chữ Hán' },
              ja: '{漢|かん}{字|じ}を {覚|おぼ}える こと'
            },
            {
              id: 'd',
              label: { vi: 'Tập thể dục' },
              ja: '{運|うん}{動|どう}する こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người bạn đã gợi ý gì?' },
          ja: '{友|とも}{達|だち}は {何|なん}と {言|い}いましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Để đồng hồ xa giường' },
              ja: '{時|と}{計|けい}を ベッドから {遠|とお}い {所|ところ}に {置|お}く'
            },
            {
              id: 'b',
              label: { vi: 'Đi ngủ sớm hơn' },
              ja: 'もっと {早|はや}く {寝|ね}る'
            },
            {
              id: 'c',
              label: { vi: 'Mua đồng hồ mới' },
              ja: '{新|あたら}しい {時|と}{計|けい}を {買|か}う'
            },
            {
              id: 'd',
              label: { vi: 'Nghỉ học' },
              ja: '{授|じゅ}{業|ぎょう}を {休|やす}む'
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
      title: { vi: 'Các khoa bệnh viện' },
      introTerm: {
        ja: '{病|びょう}{院|いん}'
      },
      layout: 'stacked',
      rows: [
        { ja: '{内|ない}{科|か}', meaning: { vi: 'khoa nội' } },
        { ja: '{外|げ}{科|か}', meaning: { vi: 'khoa ngoại' } },
        { ja: '{小|しょう}{児|に}{科|か}', meaning: { vi: 'khoa nhi' } },
        { ja: '{眼|がん}{科|か}', meaning: { vi: 'khoa mắt' } },
        { ja: '{耳|じ}{鼻|び}{咽|いん}{喉|こう}{科|か}', meaning: { vi: 'khoa tai mũi họng' } },
        { ja: '{皮|ひ}{膚|ふ}{科|か}', meaning: { vi: 'khoa da liễu' } },
        { ja: '{整|せい}{形|けい}{外|げ}{科|か}', meaning: { vi: 'khoa chấn thương chỉnh hình' } },
        { ja: '{産|さん}{婦|ふ}{人|じん}{科|か}', meaning: { vi: 'khoa sản' } },
        { ja: '{歯|し}{科|か}', meaning: { vi: 'khoa nha' } },
        { ja: '{受|うけ}{付|つけ}', meaning: { vi: 'lễ tân' } },
        { ja: '{薬|やっ}{局|きょく}', meaning: { vi: 'quầy thuốc' } }
      ]
    }
  ]
};
