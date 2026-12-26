import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson = {
  id: 'lesson-20',
  number: 20,
  title: 'Mai đi uống cà phê không?',
  focus:
    'Dùng thể thường khi nói thân mật với bạn thân và gia đình, bỏ trợ từ khi rõ nghĩa, và nối câu với けど.',
  vocab: [
    {
      word: '{要|い}ります',
      partOfSpeech: 'verb',
      meaning: 'cần (ビザが～: cần visa)'
    },
    {
      word: '{調|しら}べます',
      partOfSpeech: 'verb',
      meaning: 'tra cứu, tìm hiểu, điều tra'
    },
    {
      word: '{修|しゅう}{理|り}します',
      partOfSpeech: 'verb',
      meaning: 'sửa chữa (máy móc, xe, nhà)'
    },
    {
      word: '{僕|ぼく}',
      partOfSpeech: 'pronoun',
      meaning: 'tôi, tớ (thân mật, nam giới)'
    },
    {
      word: '{君|きみ}',
      partOfSpeech: 'pronoun',
      meaning: 'cậu, em (thân mật, nam giới hay dùng với bạn hoặc người dưới)'
    },
    {
      word: '～{君|くん}',
      partOfSpeech: 'suffix',
      meaning: 'cậu ~, anh ~ (gắn sau tên con trai, thân mật hơn ～さん)'
    },
    {
      word: 'うん',
      partOfSpeech: 'interjection',
      meaning: 'ừ (thân mật)'
    },
    {
      word: 'ううん',
      partOfSpeech: 'interjection',
      meaning: 'không (thân mật)'
    },
    {
      word: 'サラリーマン',
      partOfSpeech: 'noun',
      meaning: 'salaryman - người làm công ăn lương (thường ở công ty)'
    },
    {
      word: '{言|こと}{葉|ば}',
      partOfSpeech: 'noun',
      meaning: 'từ ngữ, ngôn ngữ'
    },
    {
      word: '{物|ぶっ}{価|か}',
      partOfSpeech: 'noun',
      meaning: 'giá cả, vật giá'
    },
    {
      word: '{着|き}{物|もの}',
      partOfSpeech: 'noun',
      meaning: 'kimono'
    },
    {
      word: 'ビザ',
      partOfSpeech: 'noun',
      meaning: 'visa'
    },
    {
      word: '{初|はじ}め',
      partOfSpeech: 'noun',
      meaning: 'phần đầu, lúc đầu'
    },
    {
      word: '{終|お}わり',
      partOfSpeech: 'noun',
      meaning: 'phần cuối, lúc cuối'
    },
    {
      word: 'こっち',
      partOfSpeech: 'pronoun',
      meaning: 'phía này, đằng này (thân mật)'
    },
    {
      word: 'そっち',
      partOfSpeech: 'pronoun',
      meaning: 'phía đó, đằng đó (thân mật)'
    },
    {
      word: 'あっち',
      partOfSpeech: 'pronoun',
      meaning: 'phía kia, đằng kia (thân mật)'
    },
    {
      word: 'どっち',
      partOfSpeech: 'pronoun',
      meaning: 'phía nào, cái nào trong hai cái (thân mật)'
    },
    {
      word: 'この{間|あいだ}',
      partOfSpeech: 'noun',
      meaning: 'hôm nọ, hôm trước'
    },
    {
      word: 'みんなで',
      partOfSpeech: 'adverb',
      meaning: 'mọi người cùng nhau'
    },
    {
      word: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược, hoặc để mở đầu câu rủ, câu hỏi)'
    },
    {
      word: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'noun',
      meaning: 'nhiều thứ, đủ loại'
    }
  ],
  phrases: [
    {
      word: '{国|くに}へ{帰|かえ}るの？',
      partOfSpeech: 'expression',
      meaning: 'Cậu về nước à?'
    },
    {
      word: 'どうするの？',
      partOfSpeech: 'expression',
      meaning: 'Cậu tính sao? / Cậu sẽ làm gì?'
    },
    {
      word: 'どうしようかな。',
      partOfSpeech: 'expression',
      meaning: 'Làm sao đây nhỉ? (tự hỏi khi đang phân vân)'
    },
    {
      word: 'よかったら',
      partOfSpeech: 'expression',
      meaning: 'nếu bạn thích thì (nói khi mời, rủ, cứ học cả cụm)'
    },
    {
      word: 'お{腹|なか}がいっぱいです。',
      partOfSpeech: 'expression',
      meaning: 'Tôi no rồi. (いっぱい ở đây là "đầy", nghĩa đen: bụng đầy)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-trip',
      title: 'Cậu đang tra gì đấy?',
      speakers: [
        { id: 'tanaka', name: '田中', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          ja: 'ミラー{君|くん}、{何|なに}{調|しら}べてるの？',
          meaning: 'Miller, cậu đang tra gì đấy?'
        },
        {
          speakerId: 'miller',
          ja: '{飛|ひ}{行|こう}{機|き}の{時|じ}{間|かん}。',
          meaning: 'Giờ bay.'
        },
        {
          speakerId: 'tanaka',
          ja: '{国|くに}へ{帰|かえ}るの？',
          meaning: 'Cậu về nước à?'
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{帰|かえ}らない。{来|らい}{月|げつ}の{初|はじ}めに、{友|とも}{達|だち}と{韓|かん}{国|こく}へ{行|い}く。',
          meaning: 'Không, tớ không về. Đầu tháng sau tớ đi Hàn Quốc với bạn bè.'
        },
        {
          speakerId: 'tanaka',
          ja: 'いいね。ビザ{要|い}る？',
          meaning: 'Thích nhỉ. Có cần visa không?'
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{要|い}らない。',
          meaning: 'Không, không cần.'
        },
        {
          speakerId: 'tanaka',
          ja: '{言|こと}{葉|ば}は{大|だい}{丈|じょう}{夫|ぶ}？',
          meaning: 'Ngôn ngữ thì ổn chứ?'
        },
        {
          speakerId: 'miller',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}じゃないけど、{電|でん}{子|し}{辞|じ}{書|しょ}を{持|も}ってる。',
          meaning: 'Không ổn đâu, nhưng tớ có từ điển điện tử.'
        },
        {
          speakerId: 'tanaka',
          ja: '{僕|ぼく}もこの{間|あいだ}{行|い}った。{韓|かん}{国|こく}の{本|ほん}{持|も}ってるけど、{読|よ}む？',
          meaning: 'Hôm nọ tớ cũng đi. Tớ có sách về Hàn Quốc, cậu đọc không?'
        },
        {
          speakerId: 'miller',
          ja: 'うん、{読|よ}む。ありがとう。',
          meaning: 'Ừ, tớ đọc. Cảm ơn cậu.'
        }
      ]
    },
    {
      id: 'conv-lesson20-sukiyaki',
      title: 'Thứ bảy rảnh không?',
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'kim', name: 'キム', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、{土|ど}{曜|よう}{日|び}、{暇|ひま}？',
          meaning: 'Kim, thứ bảy rảnh không?'
        },
        {
          speakerId: 'kim',
          ja: '{土|ど}{曜|よう}{日|び}？うん、{暇|ひま}だよ。',
          meaning: 'Thứ bảy à? Ừ, rảnh.'
        },
        {
          speakerId: 'sato',
          ja: '{家|うち}でみんなですき{焼|や}き{食|た}べるけど、よかったら、{来|こ}ない？',
          meaning: 'Mọi người sẽ cùng ăn sukiyaki ở nhà tớ, nếu thích thì cậu đến nhé?'
        },
        {
          speakerId: 'kim',
          ja: 'いいね。{行|い}く。{何|なに}か{要|い}る？',
          meaning: 'Hay quá. Tớ đi. Có cần gì không?'
        },
        {
          speakerId: 'sato',
          ja: '{肉|にく}と{野|や}{菜|さい}はあるけど、{飲|の}み{物|もの}がない。',
          meaning: 'Thịt với rau thì có, nhưng không có đồ uống.'
        },
        {
          speakerId: 'kim',
          ja: '{飲|の}み{物|もの}？どうしようかな。……じゃ、ワイン{持|も}って{行|い}くよ。',
          meaning: 'Đồ uống à? Làm sao đây nhỉ. ... Vậy tớ mang rượu vang đến nhé.'
        },
        {
          speakerId: 'sato',
          ja: 'ありがとう。',
          meaning: 'Cảm ơn cậu.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      flashcardSentences: [
        { ja: 'あした{暇|ひま}？', meaning: 'Mai rảnh không? (nói thân mật)' },
        { ja: 'あした{来|く}る？', meaning: 'Mai cậu có đến không? (nói thân mật)' },
        {
          ja: 'その{本|ほん}、おもしろい？',
          meaning: 'Cuốn sách đó có hay không? (nói thân mật)'
        },
        {
          ja: 'うん、{暇|ひま}だよ。',
          meaning: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)'
        },
        {
          ja: 'うん、{行|い}く。',
          meaning: 'Ừ, tớ sẽ đi. (trả lời câu "Mai cậu có đến không?", nói thân mật)'
        },
        {
          ja: 'ううん、あまりおもしろくない。',
          meaning: 'Không, không hay lắm. (trả lời câu "Cuốn sách đó có hay không?", nói thân mật)'
        },
        {
          ja: 'きのうどこか{行|い}った？',
          meaning: 'Hôm qua cậu có đi đâu không? (nói thân mật)'
        },
        {
          ja: 'ううん、どこも{行|い}かなかった。',
          meaning:
            'Không, tớ không đi đâu cả. (trả lời câu "Hôm qua cậu có đi đâu không?", nói thân mật)'
        }
      ],
      clozes: [
        {
          before: '{僕|ぼく}はサラリーマン',
          answer: 'だ',
          after: '。',
          distractors: ['です', 'な', 'だった'],
          meaning: 'Tôi là người làm công ăn lương. (nói thân mật)'
        },
        {
          before: '「{今|こん}{晩|ばん}、{暇|ひま}？」「うん、',
          answer: '{暇|ひま}だ',
          after: 'よ。」',
          distractors: ['{暇|ひま}い', '{暇|ひま}な', '{暇|ひま}だった'],
          meaning: 'Tối nay rảnh không? - Ừ, rảnh. (nói thân mật)'
        },
        {
          before: '「その{本|ほん}、おもしろい？」「ううん、あまり',
          answer: 'おもしろくない',
          after: '。」',
          distractors: ['おもしろくないだ', 'おもしろいじゃない', 'おもしろくなかった'],
          meaning: 'Cuốn sách đó có hay không? - Không, không hay lắm. (nói thân mật)'
        }
      ],
      title: 'Nói thân mật bằng thể thường',

      formTables: [
        {
          title: 'Động từ',
          summary:
            'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった. Riêng あります có phủ định là ない, không nói あらない.',
          rows: [
            {
              label: 'Khẳng định',
              polite: { ja: '{書|か}きます' },
              plain: { ja: '{書|か}く' }
            },
            {
              label: 'Phủ định',
              polite: { ja: '{書|か}きません' },
              plain: { ja: '{書|か}かない' }
            },
            {
              label: 'Quá khứ',
              polite: { ja: '{書|か}きました' },
              plain: { ja: '{書|か}いた' }
            },
            {
              label: 'Quá khứ phủ định',
              polite: { ja: '{書|か}きませんでした' },
              plain: { ja: '{書|か}かなかった' }
            }
          ]
        },
        {
          title: 'Tính từ い',
          summary:
            'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった. Riêng いい đổi thành よくない, よかった, よくなかった. ～たい và {欲|ほ}しい cũng đổi như vậy.',
          rows: [
            {
              label: 'Khẳng định',
              polite: { ja: '{高|たか}いです' },
              plain: { ja: '{高|たか}い' }
            },
            {
              label: 'Phủ định',
              polite: { ja: '{高|たか}くないです' },
              plain: { ja: '{高|たか}くない' }
            },
            {
              label: 'Quá khứ',
              polite: { ja: '{高|たか}かったです' },
              plain: { ja: '{高|たか}かった' }
            },
            {
              label: 'Quá khứ phủ định',
              polite: { ja: '{高|たか}くなかったです' },
              plain: { ja: '{高|たか}くなかった' }
            }
          ]
        },
        {
          title: 'Tính từ な',
          summary:
            'Đổi です thành だ, じゃありません thành じゃない, でした thành だった, じゃありませんでした thành じゃなかった.',
          rows: [
            {
              label: 'Khẳng định',
              polite: { ja: '{暇|ひま}です' },
              plain: { ja: '{暇|ひま}だ' }
            },
            {
              label: 'Phủ định',
              polite: { ja: '{暇|ひま}じゃありません' },
              plain: { ja: '{暇|ひま}じゃない' }
            },
            {
              label: 'Quá khứ',
              polite: { ja: '{暇|ひま}でした' },
              plain: { ja: '{暇|ひま}だった' }
            },
            {
              label: 'Quá khứ phủ định',
              polite: { ja: '{暇|ひま}じゃありませんでした' },
              plain: { ja: '{暇|ひま}じゃなかった' }
            }
          ]
        },
        {
          title: 'Danh từ',
          summary: 'Đổi giống tính từ な.',
          rows: [
            {
              label: 'Khẳng định',
              polite: {
                ja: '{学|がく}{生|せい}です'
              },
              plain: {
                ja: '{学|がく}{生|せい}だ'
              }
            },
            {
              label: 'Phủ định',
              polite: {
                ja: '{学|がく}{生|せい}じゃありません'
              },
              plain: {
                ja: '{学|がく}{生|せい}じゃない'
              }
            },
            {
              label: 'Quá khứ',
              polite: {
                ja: '{学|がく}{生|せい}でした'
              },
              plain: {
                ja: '{学|がく}{生|せい}だった'
              }
            },
            {
              label: 'Quá khứ phủ định',
              polite: {
                ja: '{学|がく}{生|せい}じゃありませんでした'
              },
              plain: {
                ja: '{学|がく}{生|せい}じゃなかった'
              }
            }
          ]
        }
      ],
      explanation:
        'Thể thường là dạng không có です, ます. Nói thân mật là kết thúc câu bằng thể thường. Dùng với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì dùng thể lịch sự (です, ます), vì nói thân mật với họ là thất lễ. Khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.\nCác mẫu đã học cũng vậy, chỉ đổi phần cuối: ～ても いいです → ～ても いい, ～ては いけません → ～ては いけない, ～なければ なりません → ～なければ ならない, ～ことが できます → ～ことが できる, ～ことが ありません → ～ことが ない.',
      examples: [
        {
          ja: 'あした{友|とも}{達|だち}に{会|あ}う。',
          meaning: 'Ngày mai tôi gặp một người bạn.'
        },
        {
          ja: 'きのうの{映|えい}{画|が}はおもしろかった。',
          meaning: 'Bộ phim hôm qua hay.'
        },
        { ja: '{僕|ぼく}はサラリーマンだ。', meaning: 'Tôi là người làm công ăn lương.' }
      ],
      answers: {
        explanation:
          'Hỏi thân mật thì không thêm か, chỉ lên giọng ở cuối câu. Với danh từ và tính từ な thì bỏ luôn だ ({暇|ひま}？).\nTrả lời bằng うん (ừ) hoặc ううん (không) kèm thể thường. Với danh từ và tính từ な, nói だ trơn nghe cứng, nên thường bỏ だ hoặc thêm よ (うん、{暇|ひま}だよ).\nĐộng từ thể ない lên giọng ở cuối câu thường là lời rủ cùng làm ({食|た}べない？: ăn không?). Khi nói lịch sự thì dùng ～ませんか. Chỉ việc nào hai người có thể cùng làm thì câu mới là lời rủ. Còn わからない？ (không hiểu à?), いない？ (không có ở đó à?) hay tính từ như {寒|さむ}くない？ (không lạnh à?) thì chỉ là câu hỏi.\nKhi hỏi về điều mình vừa thấy hay vừa nghe, hoặc muốn người kia giải thích, thêm の sau thể thường và lên giọng ở cuối câu ({国|くに}へ {帰|かえ}るの？, どうするの？). Với danh từ và tính từ な thì thêm な trước の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). Đây là cách nói thân mật của ～んですか, bài 26 sẽ học kỹ.\nNhờ thân mật thì bỏ ください, chỉ dùng thể て: ちょっと {手|て}{伝|つだ}って (giúp tớ một chút).',

        examples: [
          {
            ja: '{今|こん}{晩|ばん}、{暇|ひま}？',
            meaning: 'Tối nay rảnh không?',

            dialogueGroup: 'qa-20-1-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'うん、{暇|ひま}だよ。',
            meaning: 'Ừ, rảnh.',

            dialogueGroup: 'qa-20-1-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'その{本|ほん}、おもしろい？',
            meaning: 'Cuốn sách đó có hay không?',

            dialogueGroup: 'qa-20-1-2',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'ううん、あまりおもしろくない。',
            meaning: 'Không, không hay lắm.',
            dialogueGroup: 'qa-20-1-2',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        { ja: 'お{茶|ちゃ}{飲|の}む？', meaning: 'Uống trà không? (nói thân mật)' },
        {
          ja: '{近|ちか}くにコンビニある？',
          meaning: 'Gần đây có cửa hàng tiện lợi không? (nói thân mật)'
        }
      ],
      clozes: [
        {
          before: 'この{間|あいだ}、{田|た}{中|なか}さん',
          answer: 'に',
          after: '{電|でん}{話|わ}した？',
          distractors: ['を', 'が', 'で'],
          meaning: 'Hôm nọ cậu có gọi điện cho anh Tanaka không? (nói thân mật)'
        },
        {
          before: '{昼|ひる}ごはん、どこ',
          answer: 'で',
          after: '{食|た}べる？',
          distractors: ['に', 'を', 'へ'],
          meaning: 'Bữa trưa ăn ở đâu? (nói thân mật)'
        },
        {
          before: '{銀|ぎん}{行|こう}、{何|なん}{時|じ}',
          answer: 'まで',
          after: '？',
          distractors: ['から', 'に', 'を'],
          meaning: 'Ngân hàng mở đến mấy giờ? (nói thân mật)'
        }
      ],
      title: 'Bỏ trợ từ',
      explanation:
        'Khi nói thân mật, các trợ từ は、が、を、へ thường được bỏ nếu nghĩa vẫn rõ. Các trợ từ で、に、から、まで、と thì giữ lại, vì bỏ đi câu sẽ không rõ nghĩa. Trong các câu ví dụ, trợ từ bị gạch đỏ là trợ từ được bỏ, trợ từ màu xanh lá là trợ từ phải giữ.',
      examples: [
        {
          ja: 'お{茶|ちゃ}{飲|の}む？',
          display: 'お{茶|ちゃ}〔を〕{飲|の}む？',
          meaning: 'Uống trà không?'
        },
        {
          ja: 'どっち{行|い}く？',
          display: 'どっち〔へ〕{行|い}く？',
          meaning: 'Đi phía nào?'
        },
        {
          ja: 'あした{京|きょう}{都|と}{行|い}かない？',
          display: 'あした{京|きょう}{都|と}〔へ〕{行|い}かない？',
          meaning: 'Mai đi Kyoto không?'
        },
        {
          ja: '{近|ちか}くにコンビニある？',
          display: '{近|ちか}く《に》コンビニ〔が〕ある？',
          meaning: 'Gần đây có cửa hàng tiện lợi không?'
        },
        {
          ja: 'このりんご、おいしいね。',
          display: 'このりんご〔は〕、おいしいね。',
          meaning: 'Táo này ngon nhỉ.'
        },
        {
          ja: 'この{間|あいだ}、{田|た}{中|なか}さんに{電|でん}{話|わ}した？',
          display: 'この{間|あいだ}、{田|た}{中|なか}さん《に》{電|でん}{話|わ}した？',
          meaning: 'Hôm nọ cậu có gọi điện cho anh Tanaka không?'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          ja: 'この{部|へ}{屋|や}は{狭|せま}いけど、{明|あか}るい。',
          meaning: 'Phòng này chật nhưng sáng sủa. (nói thân mật)'
        }
      ],
      clozes: [
        {
          before: 'ちょっと{辛|から}い',
          answer: 'けど',
          after: '、おいしい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: 'Hơi cay nhưng ngon. (nói thân mật)'
        },
        {
          before: '{忙|いそが}しい',
          answer: 'けど',
          after: '、{楽|たの}しい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: 'Bận nhưng vui. (nói thân mật)'
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'だけど',
          after: '、{仕|し}{事|ごと}がある。',
          distractors: ['けど', 'なけど', 'から'],
          meaning: 'Chủ nhật mà tôi vẫn có việc phải làm. (nói thân mật)'
        }
      ],
      title: 'Nhưng, khi nói thân mật (けど)',
      explanation:
        'けど nối hai ý trái nhau, giống が trong ～ですが khi nói lịch sự (bài 8). Đặt sau thể thường.\n- Động từ, tính từ い: thêm けど ({高|たか}いけど).\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).\nけど còn dùng để nói trước một điều rồi mới rủ, hỏi hay nhờ. Lúc đó không dịch là "nhưng", giống が trong すみませんが (bài 14).\nから (vì, bài 9) khi nói thân mật cũng đặt sau thể thường như vậy: {忙|いそが}しいから, {暇|ひま}だから.',

      examples: [
        { ja: 'ちょっと{辛|から}いけど、おいしい。', meaning: 'Hơi cay nhưng ngon.' },
        { ja: '{忙|いそが}しいけど、{楽|たの}しい。', meaning: 'Bận nhưng vui.' },
        {
          ja: '{日|にち}{曜|よう}{日|び}だけど、{仕|し}{事|ごと}がある。',
          meaning: 'Chủ nhật mà tôi vẫn có việc phải làm.'
        },
        {
          ja: '{映|えい}{画|が}のチケットあるけど、いっしょに{行|い}かない？',
          display: '{映|えい}{画|が}のチケット〔が〕あるけど、いっしょに{行|い}かない？',
          meaning: 'Tớ có vé xem phim, đi cùng không?'
        }
      ]
    },
    {
      pattern: 'V-て(い)る',
      flashcardSentences: [
        {
          ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
          meaning: 'Cậu có từ điển không? (nói thân mật)'
        },
        {
          ja: 'うん、{持|も}ってる。',
          meaning: 'Ừ, có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
        },
        {
          ja: 'ううん、{持|も}ってない。',
          meaning: 'Không, tớ không có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
        },
        {
          ja: '{今|いま}、{何|なに}してる？',
          meaning: 'Giờ cậu đang làm gì đấy? (nói thân mật)'
        }
      ],
      answers: {
        examples: [
          {
            ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
            meaning: 'Cậu có từ điển không?',

            dialogueGroup: 'jisho',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'ううん、{持|も}ってない。',
            meaning: 'Không, tớ không có.',

            dialogueGroup: 'jisho',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{今|いま}、{何|なに}してる？',
            meaning: 'Giờ cậu đang làm gì đấy?',

            dialogueGroup: 'now',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'テレビ{見|み}てる。',
            meaning: 'Tớ đang xem tivi.',

            dialogueGroup: 'now',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      },
      clozes: [
        {
          before: '{雨|あめ}、',
          answer: '{降|ふ}ってる',
          after: '。',
          distractors: ['{降|ふ}りてる', '{降|ふ}ってない', '{降|ふ}る'],
          meaning: 'Trời đang mưa. (nói thân mật)'
        },
        {
          before: '「{辞|じ}{書|しょ}、{持|も}ってる？」「ううん、',
          answer: '{持|も}ってない',
          after: '。」',
          distractors: ['{持|も}ってる', '{持|も}ちてない', '{持|も}ってないる'],
          meaning: 'Cậu có từ điển không? - Không, tớ không có. (nói thân mật)'
        },
        {
          before: '「{今|いま}、{何|なに}してる？」「テレビ',
          answer: '{見|み}てる',
          after: '。」',
          distractors: ['{見|み}る', '{見|み}ってる', '{見|み}てない'],
          meaning: 'Giờ cậu đang làm gì đấy? - Tớ đang xem tivi. (nói thân mật)'
        }
      ],
      title: 'Bỏ い trong V-ている',
      explanation:
        'V-ている là thể thường của V-て います. Khi nói thân mật, い thường được bỏ: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた.',

      examples: [
        { ja: '{雨|あめ}、{降|ふ}ってる。', meaning: 'Trời đang mưa.' },
        {
          ja: 'ミラーさんは{東|とう}{京|きょう}に{住|す}んでる。',
          meaning: 'Anh Miller sống ở Tokyo.'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: 'Cách xưng hô',
      intro:
        'Trong gia đình, mọi người gọi nhau theo cách xưng hô của người nhỏ tuổi nhất, nên bố mẹ cũng gọi con lớn là "anh", "chị". Trước mặt con, vợ chồng gọi nhau là "mẹ", "bố", nhưng ngày nay gọi bằng tên ngày càng phổ biến. Ở công ty và cửa hàng, người ta gọi nhau theo chức danh hoặc vai trò.',
      includeInQuiz: false,
      items: [
        {
          word: 'お{兄|にい}ちゃん',
          partOfSpeech: 'noun',
          meaning: 'anh (cả nhà, kể cả bố mẹ, gọi con trai lớn như vậy)'
        },
        {
          word: 'お{姉|ねえ}ちゃん',
          partOfSpeech: 'noun',
          meaning: 'chị (cả nhà, kể cả bố mẹ, gọi con gái lớn như vậy)'
        },
        {
          word: 'お{母|かあ}さん',
          partOfSpeech: 'noun',
          meaning: 'mẹ (chồng gọi vợ như vậy trước mặt con)'
        },
        {
          word: 'ママ',
          partOfSpeech: 'noun',
          meaning: 'mẹ, mama (chồng gọi vợ như vậy trước mặt con)'
        },
        {
          word: 'お{父|とう}さん',
          partOfSpeech: 'noun',
          meaning: 'bố (vợ gọi chồng như vậy trước mặt con)'
        },
        {
          word: 'パパ',
          partOfSpeech: 'noun',
          meaning: 'bố, papa (vợ gọi chồng như vậy trước mặt con)'
        },
        {
          word: '{部|ぶ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: 'trưởng phòng (cấp dưới gọi cấp trên bằng chức danh)'
        },
        {
          word: 'お{客|きゃく}{様|さま}',
          partOfSpeech: 'noun',
          meaning: 'quý khách (nhân viên bán hàng gọi khách)'
        },
        {
          word: '{先|せん}{生|せい}',
          partOfSpeech: 'noun',
          meaning: 'bác sĩ (bệnh nhân gọi bác sĩ như vậy)'
        }
      ]
    }
  ]
};
