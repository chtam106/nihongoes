import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson = {
  id: 'lesson-20',
  number: 20,
  title: { vi: 'Mai đi uống cà phê không?' },
  focus: {
    vi: 'Dùng thể thường khi nói thân mật với bạn thân và gia đình, lược trợ từ khi rõ nghĩa, và nối câu với けど.'
  },
  vocab: [
    {
      word: '{要|い}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'cần (ビザが～: cần visa)' }
    },
    {
      word: '{調|しら}べます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tìm hiểu, kiểm tra, điều tra' }
    },
    {
      word: '{直|なお}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'sửa (đồ hỏng, lỗi sai)' }
    },
    {
      word: '{修|しゅう}{理|り}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'sửa chữa (máy móc, xe, nhà)' }
    },
    {
      word: '{僕|ぼく}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'tôi, tớ (thân mật, nam giới)' }
    },
    {
      word: '{君|きみ}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cậu, em (thân mật, nam giới hay dùng với bạn hoặc người dưới)' }
    },
    {
      word: '～{君|くん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'cậu ~, anh ~ (gắn sau tên con trai, thân mật hơn ～さん)' }
    },
    {
      word: 'うん',
      partOfSpeech: 'interjection',
      meaning: { vi: 'ừ (thân mật)' }
    },
    {
      word: 'ううん',
      partOfSpeech: 'interjection',
      meaning: { vi: 'không (thân mật)' }
    },
    {
      word: 'サラリーマン',
      partOfSpeech: 'noun',
      meaning: { vi: 'salaryman - người làm công ăn lương (thường ở công ty)' }
    },
    {
      word: '{言|こと}{葉|ば}',
      partOfSpeech: 'noun',
      meaning: { vi: 'từ ngữ, ngôn ngữ' }
    },
    {
      word: '{物|ぶっ}{価|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giá cả, mức giá' }
    },
    {
      word: '{着|き}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kimono' }
    },
    {
      word: 'ビザ',
      partOfSpeech: 'noun',
      meaning: { vi: 'visa' }
    },
    {
      word: '{初|はじ}め',
      partOfSpeech: 'noun',
      meaning: { vi: 'phần đầu, lúc đầu' }
    },
    {
      word: '{終|お}わり',
      partOfSpeech: 'noun',
      meaning: { vi: 'phần cuối, lúc cuối' }
    },
    {
      word: 'こっち',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'phía này, đằng này (thân mật)' }
    },
    {
      word: 'そっち',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'phía đó, đằng đó (thân mật)' }
    },
    {
      word: 'あっち',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'phía kia, đằng kia (thân mật)' }
    },
    {
      word: 'どっち',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'phía nào, cái nào trong hai cái (thân mật)' }
    },
    {
      word: 'この{間|あいだ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hôm nọ, hôm trước' }
    },
    {
      word: 'みんなで',
      partOfSpeech: 'adverb',
      meaning: { vi: 'mọi người cùng nhau' }
    },
    {
      word: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'conjunction' },
      meaning: {
        vi: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược, hoặc để mở đầu câu rủ, câu hỏi)'
      }
    },
    {
      word: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'nhiều thứ, đủ loại' }
    }
  ],
  phrases: [
    {
      word: '{国|くに}へ{帰|かえ}るの？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cậu về nước à?' }
    },
    {
      word: 'どうするの？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cậu tính sao? / Cậu sẽ làm gì?' }
    },
    {
      word: 'どうしようかな。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Làm sao nhỉ? (tự hỏi khi đang phân vân)' }
    },
    {
      word: 'よかったら',
      partOfSpeech: 'expression',
      meaning: { vi: 'nếu bạn thích thì (nói khi mời, rủ, cứ học cả cụm)' }
    },
    {
      word: 'お{腹|なか}がいっぱいです。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi no rồi. (いっぱい ở đây là "đầy", nghĩa đen: bụng đầy)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-trip',
      title: { vi: 'Cậu đang tìm hiểu gì đấy?' },
      speakers: [
        { id: 'tanaka', name: '田中', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          ja: 'ミラー{君|くん}、{何|なに}{調|しら}べてるの？',
          meaning: { vi: 'Miller, cậu đang tìm hiểu gì đấy?' }
        },
        {
          speakerId: 'miller',
          ja: '{飛|ひ}{行|こう}{機|き}の{時|じ}{間|かん}。',
          meaning: { vi: 'Giờ máy bay.' }
        },
        {
          speakerId: 'tanaka',
          ja: '{国|くに}へ{帰|かえ}るの？',
          meaning: { vi: 'Cậu về nước à?' }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{帰|かえ}らない。{来|らい}{月|げつ}の{初|はじ}めに、{友|とも}{達|だち}と{韓|かん}{国|こく}へ{行|い}く。',
          meaning: { vi: 'Không, tớ không về. Đầu tháng sau tớ đi Hàn Quốc với bạn bè.' }
        },
        {
          speakerId: 'tanaka',
          ja: 'いいね。ビザ{要|い}る？',
          meaning: { vi: 'Thích nhỉ. Có cần visa không?' }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{要|い}らない。',
          meaning: { vi: 'Không, không cần.' }
        },
        {
          speakerId: 'tanaka',
          ja: '{言|こと}{葉|ば}は{大|だい}{丈|じょう}{夫|ぶ}？',
          meaning: { vi: 'Tiếng thì ổn chứ?' }
        },
        {
          speakerId: 'miller',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}じゃないけど、{電|でん}{子|し}{辞|じ}{書|しょ}を{持|も}ってる。',
          meaning: { vi: 'Không ổn đâu, nhưng tớ có từ điển điện tử.' }
        },
        {
          speakerId: 'tanaka',
          ja: '{僕|ぼく}もこの{間|あいだ}{行|い}った。{韓|かん}{国|こく}の{本|ほん}{持|も}ってるけど、{読|よ}む？',
          meaning: { vi: 'Hôm nọ tớ cũng đi. Tớ có sách về Hàn Quốc, cậu đọc không?' }
        },
        {
          speakerId: 'miller',
          ja: 'うん、{読|よ}む。ありがとう。',
          meaning: { vi: 'Ừ, tớ đọc. Cảm ơn cậu.' }
        }
      ]
    },
    {
      id: 'conv-lesson20-sukiyaki',
      title: { vi: 'Thứ Bảy rảnh không?' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'kim', name: 'キム', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、{土|ど}{曜|よう}{日|び}、{暇|ひま}？',
          meaning: { vi: 'Kim, thứ Bảy rảnh không?' }
        },
        {
          speakerId: 'kim',
          ja: '{土|ど}{曜|よう}{日|び}？うん、{暇|ひま}だよ。',
          meaning: { vi: 'Thứ Bảy à? Ừ, rảnh.' }
        },
        {
          speakerId: 'sato',
          ja: 'うちでみんなですき{焼|や}き{食|た}べるけど、よかったら、{来|こ}ない？',
          meaning: { vi: 'Mọi người sẽ cùng ăn sukiyaki ở nhà tớ, nếu thích thì cậu đến nhé?' }
        },
        {
          speakerId: 'kim',
          ja: 'いいね。{行|い}く。{何|なに}か{要|い}る？',
          meaning: { vi: 'Hay quá. Tớ đi. Có cần gì không?' }
        },
        {
          speakerId: 'sato',
          ja: '{肉|にく}と{野|や}{菜|さい}はあるけど、{飲|の}み{物|もの}がない。',
          meaning: { vi: 'Thịt với rau thì có, nhưng không có đồ uống.' }
        },
        {
          speakerId: 'kim',
          ja: '{飲|の}み{物|もの}？どうしようかな。……じゃ、ワイン{持|も}って{行|い}くよ。',
          meaning: { vi: 'Đồ uống à? Làm sao nhỉ. ... Vậy tớ mang rượu vang đến nhé.' }
        },
        {
          speakerId: 'sato',
          ja: 'ありがとう。',
          meaning: { vi: 'Cảm ơn cậu.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      flashcardSentences: [
        { ja: 'あした{暇|ひま}？', meaning: { vi: 'Mai rảnh không? (nói thân mật)' } },
        { ja: 'あした{来|く}る？', meaning: { vi: 'Mai cậu có đến không? (nói thân mật)' } },
        {
          ja: 'その{本|ほん}、おもしろい？',
          meaning: { vi: 'Cuốn sách đó hay không? (nói thân mật)' }
        },
        {
          ja: 'うん、{暇|ひま}だよ。',
          meaning: { vi: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)' }
        },
        {
          ja: 'うん、{行|い}く。',
          meaning: { vi: 'Ừ, tớ sẽ đi. (trả lời câu "Mai cậu có đến không?", nói thân mật)' }
        },
        {
          ja: 'ううん、あまりおもしろくない。',
          meaning: {
            vi: 'Không, không hay lắm. (trả lời câu "Cuốn sách đó hay không?", nói thân mật)'
          }
        },
        {
          ja: 'きのうどこか{行|い}った？',
          meaning: { vi: 'Hôm qua cậu có đi đâu không? (nói thân mật)' }
        },
        {
          ja: 'ううん、どこも{行|い}かなかった。',
          meaning: {
            vi: 'Không, tớ không đi đâu cả. (trả lời câu "Hôm qua cậu có đi đâu không?", nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '{僕|ぼく}はサラリーマン',
          answer: 'だ',
          after: '。',
          distractors: ['です', 'な', 'だった'],
          meaning: { vi: 'Tôi là người làm công ăn lương. (nói thân mật)' }
        },
        {
          before: '「{今|こん}{晩|ばん}、{暇|ひま}？」「うん、',
          answer: '{暇|ひま}だ',
          after: 'よ。」',
          distractors: ['{暇|ひま}い', '{暇|ひま}な', '{暇|ひま}だった'],
          meaning: { vi: 'Tối nay rảnh không? - Ừ, rảnh. (nói thân mật)' }
        },
        {
          before: '「その{本|ほん}、おもしろい？」「ううん、あまり',
          answer: 'おもしろくない',
          after: '。」',
          distractors: ['おもしろくないだ', 'おもしろいじゃない', 'おもしろくなかった'],
          meaning: { vi: 'Cuốn sách đó hay không? - Không, không hay lắm. (nói thân mật)' }
        }
      ],
      title: { vi: 'Nói thân mật bằng thể thường' },

      formTables: [
        {
          title: { vi: 'Động từ' },
          summary: {
            vi: 'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった. Riêng あります có phủ định là ない, không nói あらない.'
          },
          rows: [
            {
              label: { vi: 'Khẳng định' },
              polite: { ja: '{書|か}きます' },
              plain: { ja: '{書|か}く' }
            },
            {
              label: { vi: 'Phủ định' },
              polite: { ja: '{書|か}きません' },
              plain: { ja: '{書|か}かない' }
            },
            {
              label: { vi: 'Quá khứ' },
              polite: { ja: '{書|か}きました' },
              plain: { ja: '{書|か}いた' }
            },
            {
              label: { vi: 'Quá khứ phủ định' },
              polite: { ja: '{書|か}きませんでした' },
              plain: { ja: '{書|か}かなかった' }
            }
          ]
        },
        {
          title: { vi: 'Tính từ い' },
          summary: {
            vi: 'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった. Riêng いい đổi thành よくない, よかった, よくなかった. ～たい và {欲|ほ}しい cũng đổi như vậy.'
          },
          rows: [
            {
              label: { vi: 'Khẳng định' },
              polite: { ja: '{高|たか}いです' },
              plain: { ja: '{高|たか}い' }
            },
            {
              label: { vi: 'Phủ định' },
              polite: { ja: '{高|たか}くないです' },
              plain: { ja: '{高|たか}くない' }
            },
            {
              label: { vi: 'Quá khứ' },
              polite: { ja: '{高|たか}かったです' },
              plain: { ja: '{高|たか}かった' }
            },
            {
              label: { vi: 'Quá khứ phủ định' },
              polite: { ja: '{高|たか}くなかったです' },
              plain: { ja: '{高|たか}くなかった' }
            }
          ]
        },
        {
          title: { vi: 'Tính từ な' },
          summary: {
            vi: 'Đổi です thành だ, じゃありません thành じゃない, でした thành だった, じゃありませんでした thành じゃなかった.'
          },
          rows: [
            {
              label: { vi: 'Khẳng định' },
              polite: { ja: '{暇|ひま}です' },
              plain: { ja: '{暇|ひま}だ' }
            },
            {
              label: { vi: 'Phủ định' },
              polite: { ja: '{暇|ひま}じゃありません' },
              plain: { ja: '{暇|ひま}じゃない' }
            },
            {
              label: { vi: 'Quá khứ' },
              polite: { ja: '{暇|ひま}でした' },
              plain: { ja: '{暇|ひま}だった' }
            },
            {
              label: { vi: 'Quá khứ phủ định' },
              polite: { ja: '{暇|ひま}じゃありませんでした' },
              plain: { ja: '{暇|ひま}じゃなかった' }
            }
          ]
        },
        {
          title: { vi: 'Danh từ' },
          summary: { vi: 'Đổi giống tính từ な.' },
          rows: [
            {
              label: { vi: 'Khẳng định' },
              polite: {
                ja: '{学|がく}{生|せい}です'
              },
              plain: {
                ja: '{学|がく}{生|せい}だ'
              }
            },
            {
              label: { vi: 'Phủ định' },
              polite: {
                ja: '{学|がく}{生|せい}じゃありません'
              },
              plain: {
                ja: '{学|がく}{生|せい}じゃない'
              }
            },
            {
              label: { vi: 'Quá khứ' },
              polite: {
                ja: '{学|がく}{生|せい}でした'
              },
              plain: {
                ja: '{学|がく}{生|せい}だった'
              }
            },
            {
              label: { vi: 'Quá khứ phủ định' },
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
      explanation: {
        vi: 'Thể thường là dạng không có です, ます. Nói thân mật là kết thúc câu bằng thể thường. Dùng với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì dùng thể lịch sự (です, ます), vì nói thân mật với họ là thất lễ. Khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.\nCác mẫu đã học cũng vậy, chỉ đổi phần cuối: ～ても いいです → ～ても いい, ～ては いけません → ～ては いけない, ～なければ なりません → ～なければ ならない, ～ことが できます → ～ことが できる, ～ことが ありません → ～ことが ない.'
      },
      examples: [
        {
          ja: 'あした{友|とも}{達|だち}に{会|あ}う。',
          meaning: { vi: 'Ngày mai tôi gặp một người bạn.' }
        },
        {
          ja: 'きのうの{映|えい}{画|が}はおもしろかった。',
          meaning: { vi: 'Bộ phim hôm qua hay.' }
        },
        { ja: '{僕|ぼく}はサラリーマンだ。', meaning: { vi: 'Tôi là người làm công ăn lương.' } }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi thân mật thì không thêm か, chỉ lên giọng ở cuối câu. Với danh từ và tính từ な thì bỏ luôn だ ({暇|ひま}？).\nTrả lời bằng うん (ừ) hoặc ううん (không) kèm thể thường. Với danh từ và tính từ な, nói だ trơn nghe cứng, nên thường bỏ だ hoặc thêm よ (うん、{暇|ひま}だよ).\nĐộng từ thể ない lên giọng ở cuối câu thường là lời rủ cùng làm ({食|た}べない？: ăn không?). Khi nói lịch sự thì dùng ～ませんか. Chỉ việc nào hai người có thể cùng làm thì câu mới là lời rủ. Còn わからない？ (không hiểu à?), いない？ (không có ở đó à?) hay tính từ như {寒|さむ}くない？ (không lạnh à?) thì chỉ là câu hỏi.\nKhi hỏi về điều mình vừa thấy hay vừa nghe, hoặc muốn người kia giải thích, thêm の sau thể thường và lên giọng ở cuối câu ({国|くに}へ {帰|かえ}るの？, どうするの？). Với danh từ và tính từ な thì thêm な trước の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). Đây là cách nói thân mật của ～んですか, bài 26 sẽ học kỹ.\nNhờ thân mật thì bỏ ください, chỉ dùng thể て: ちょっと {手|て}{伝|つだ}って (giúp tớ một chút).'
        },

        examples: [
          {
            ja: '{今|こん}{晩|ばん}、{暇|ひま}？',
            meaning: { vi: 'Tối nay rảnh không?' },

            dialogueGroup: 'qa-20-1-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'うん、{暇|ひま}だよ。',
            meaning: { vi: 'Ừ, rảnh.' },

            dialogueGroup: 'qa-20-1-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'その{本|ほん}、おもしろい？',
            meaning: { vi: 'Cuốn sách đó hay không?' },

            dialogueGroup: 'qa-20-1-2',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'ううん、あまりおもしろくない。',
            meaning: { vi: 'Không, không hay lắm.' },
            dialogueGroup: 'qa-20-1-2',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        { ja: 'お{茶|ちゃ}{飲|の}む？', meaning: { vi: 'Uống trà không? (nói thân mật)' } },
        {
          ja: '{近|ちか}くにコンビニある？',
          meaning: { vi: 'Gần đây có cửa hàng tiện lợi không? (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: 'この{間|あいだ}、{田|た}{中|なか}さん',
          answer: 'に',
          after: '{電|でん}{話|わ}した？',
          distractors: ['を', 'が', 'で'],
          meaning: { vi: 'Hôm nọ cậu có gọi điện cho anh Tanaka không? (nói thân mật)' }
        },
        {
          before: '{昼|ひる}ごはん、どこ',
          answer: 'で',
          after: '{食|た}べる？',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Bữa trưa ăn ở đâu? (nói thân mật)' }
        },
        {
          before: '{銀|ぎん}{行|こう}、{何|なん}{時|じ}',
          answer: 'まで',
          after: '？',
          distractors: ['から', 'に', 'を'],
          meaning: { vi: 'Ngân hàng mở đến mấy giờ? (nói thân mật)' }
        }
      ],
      title: { vi: 'Lược trợ từ' },
      explanation: {
        vi: 'Khi nói thân mật, các trợ từ は、が、を、へ thường được bỏ nếu nghĩa vẫn rõ. Các trợ từ で、に、から、まで、と thì giữ lại, vì bỏ đi câu sẽ không rõ nghĩa. Trong các câu ví dụ, trợ từ bị gạch đỏ là trợ từ được bỏ, trợ từ màu xanh lá là trợ từ phải giữ.'
      },
      examples: [
        {
          ja: 'お{茶|ちゃ}{飲|の}む？',
          display: 'お{茶|ちゃ}〔を〕{飲|の}む？',
          meaning: { vi: 'Uống trà không?' }
        },
        {
          ja: 'どっち{行|い}く？',
          display: 'どっち〔へ〕{行|い}く？',
          meaning: { vi: 'Đi phía nào?' }
        },
        {
          ja: 'あした{京|きょう}{都|と}{行|い}かない？',
          display: 'あした{京|きょう}{都|と}〔へ〕{行|い}かない？',
          meaning: { vi: 'Mai đi Kyoto không?' }
        },
        {
          ja: '{近|ちか}くにコンビニある？',
          display: '{近|ちか}く《に》コンビニ〔が〕ある？',
          meaning: { vi: 'Gần đây có cửa hàng tiện lợi không?' }
        },
        {
          ja: 'このりんご、おいしいね。',
          display: 'このりんご〔は〕、おいしいね。',
          meaning: { vi: 'Táo này ngon nhỉ.' }
        },
        {
          ja: 'この{間|あいだ}、{田|た}{中|なか}さんに{電|でん}{話|わ}した？',
          display: 'この{間|あいだ}、{田|た}{中|なか}さん《に》{電|でん}{話|わ}した？',
          meaning: { vi: 'Hôm nọ cậu có gọi điện cho anh Tanaka không?' }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          ja: 'この{部|へ}{屋|や}は{狭|せま}いけど、{明|あか}るい。',
          meaning: { vi: 'Phòng này chật nhưng sáng sủa. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: 'ちょっと{辛|から}い',
          answer: 'けど',
          after: '、おいしい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: { vi: 'Hơi cay nhưng ngon. (nói thân mật)' }
        },
        {
          before: '{忙|いそが}しい',
          answer: 'けど',
          after: '、{楽|たの}しい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: { vi: 'Bận nhưng vui. (nói thân mật)' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'だけど',
          after: '、{仕|し}{事|ごと}がある。',
          distractors: ['けど', 'なけど', 'から'],
          meaning: { vi: 'Chủ nhật nhưng tôi vẫn có việc phải làm. (nói thân mật)' }
        }
      ],
      title: { vi: 'Nhưng, khi nói thân mật (けど)' },
      explanation: {
        vi: 'けど nối hai ý trái nhau, giống が trong ～ですが khi nói lịch sự (bài 8). Đặt sau thể thường.\n- Động từ, tính từ い: thêm けど ({高|たか}いけど).\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).\nけど còn dùng để nói trước một điều rồi mới rủ, hỏi hay nhờ. Lúc đó không dịch là "nhưng", giống が trong すみませんが (bài 14).\nから (vì, bài 9) khi nói thân mật cũng đặt sau thể thường như vậy: {忙|いそが}しいから, {暇|ひま}だから.'
      },

      examples: [
        { ja: 'ちょっと{辛|から}いけど、おいしい。', meaning: { vi: 'Hơi cay nhưng ngon.' } },
        { ja: '{忙|いそが}しいけど、{楽|たの}しい。', meaning: { vi: 'Bận nhưng vui.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び}だけど、{仕|し}{事|ごと}がある。',
          meaning: { vi: 'Chủ nhật nhưng tôi vẫn có việc phải làm.' }
        },
        {
          ja: '{映|えい}{画|が}のチケットあるけど、いっしょに{行|い}かない？',
          display: '{映|えい}{画|が}のチケット〔が〕あるけど、いっしょに{行|い}かない？',
          meaning: { vi: 'Tớ có vé xem phim, đi cùng không?' }
        }
      ]
    },
    {
      pattern: 'V-て(い)る',
      flashcardSentences: [
        {
          ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
          meaning: { vi: 'Cậu có từ điển không? (nói thân mật)' }
        },
        {
          ja: 'うん、{持|も}ってる。',
          meaning: { vi: 'Ừ, có. (trả lời câu "Cậu có từ điển không?", nói thân mật)' }
        },
        {
          ja: 'ううん、{持|も}ってない。',
          meaning: { vi: 'Không, tớ không có. (trả lời câu "Cậu có từ điển không?", nói thân mật)' }
        },
        {
          ja: '{今|いま}、{何|なに}してる？',
          meaning: { vi: 'Giờ cậu đang làm gì đấy? (nói thân mật)' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
            meaning: { vi: 'Cậu có từ điển không?' },

            dialogueGroup: 'jisho',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'ううん、{持|も}ってない。',
            meaning: { vi: 'Không, tớ không có.' },

            dialogueGroup: 'jisho',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: '{今|いま}、{何|なに}してる？',
            meaning: { vi: 'Giờ cậu đang làm gì đấy?' },

            dialogueGroup: 'now',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'テレビ{見|み}てる。',
            meaning: { vi: 'Tớ đang xem tivi.' },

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
          meaning: { vi: 'Trời đang mưa. (nói thân mật)' }
        },
        {
          before: '「{辞|じ}{書|しょ}、{持|も}ってる？」「ううん、',
          answer: '{持|も}ってない',
          after: '。」',
          distractors: ['{持|も}ってる', '{持|も}ちてない', '{持|も}ってないる'],
          meaning: { vi: 'Cậu có từ điển không? - Không, tớ không có. (nói thân mật)' }
        },
        {
          before: '「{今|いま}、{何|なに}してる？」「テレビ',
          answer: '{見|み}てる',
          after: '。」',
          distractors: ['{見|み}る', '{見|み}ってる', '{見|み}てない'],
          meaning: { vi: 'Giờ cậu đang làm gì đấy? - Tớ đang xem tivi. (nói thân mật)' }
        }
      ],
      title: { vi: 'Lược い trong V-ている' },
      explanation: {
        vi: 'V-ている là thể thường của V-て います. Khi nói thân mật, い thường được lược: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた.'
      },

      examples: [
        { ja: '{雨|あめ}、{降|ふ}ってる。', meaning: { vi: 'Trời đang mưa.' } },
        {
          ja: 'ミラーさんは{東|とう}{京|きょう}に{住|す}んでる。',
          meaning: { vi: 'Anh Miller sống ở Tokyo.' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Cách xưng hô' },
      intro: {
        vi: 'Trong gia đình, mọi người gọi nhau theo cách xưng hô của người nhỏ tuổi nhất, nên bố mẹ cũng gọi con lớn là "anh", "chị". Trước mặt con, vợ chồng gọi nhau là "mẹ", "bố", nhưng ngày nay gọi bằng tên ngày càng phổ biến. Ở công ty và cửa hàng, người ta gọi nhau theo chức danh hoặc vai trò.'
      },
      includeInQuiz: false,
      items: [
        {
          word: 'お{兄|にい}ちゃん',
          partOfSpeech: 'noun',
          meaning: { vi: 'anh (cả nhà, kể cả bố mẹ, gọi con trai lớn như vậy)' }
        },
        {
          word: 'お{姉|ねえ}ちゃん',
          partOfSpeech: 'noun',
          meaning: { vi: 'chị (cả nhà, kể cả bố mẹ, gọi con gái lớn như vậy)' }
        },
        {
          word: 'お{母|かあ}さん',
          partOfSpeech: 'noun',
          meaning: { vi: 'mẹ (chồng gọi vợ như vậy trước mặt con)' }
        },
        {
          word: 'ママ',
          partOfSpeech: 'noun',
          meaning: { vi: 'mẹ, mama (chồng gọi vợ như vậy trước mặt con)' }
        },
        {
          word: 'お{父|とう}さん',
          partOfSpeech: 'noun',
          meaning: { vi: 'bố (vợ gọi chồng như vậy trước mặt con)' }
        },
        {
          word: 'パパ',
          partOfSpeech: 'noun',
          meaning: { vi: 'bố, papa (vợ gọi chồng như vậy trước mặt con)' }
        },
        {
          word: '{部|ぶ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trưởng phòng (cấp dưới gọi cấp trên bằng chức danh)' }
        },
        {
          word: 'お{客|きゃく}{様|さま}',
          partOfSpeech: 'noun',
          meaning: { vi: 'quý khách (nhân viên bán hàng gọi khách)' }
        },
        {
          word: '{先|せん}{生|せい}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bác sĩ (bệnh nhân gọi bác sĩ như vậy)' }
        }
      ]
    }
  ]
};
