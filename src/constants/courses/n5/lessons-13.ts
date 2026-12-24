import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 13 (欲しい, 〜たい, purpose に, どこか/何か). */
export const n5Lesson13: Lesson = {
  id: 'lesson-13',
  number: 13,
  title: { vi: 'Tôi muốn đi Nhật Bản' },
  focus: {
    vi: 'Nói muốn có gì với 欲しい và muốn làm gì với 〜たい, và nói đi đâu để làm gì bằng 〜に 行きます.'
  },
  vocab: [
    {
      word: '{遊|あそ}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'chơi, đi chơi (chơi thể thao thì dùng します: サッカーを します)' }
    },
    {
      word: '{泳|およ}ぎます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bơi' }
    },
    {
      word: '{迎|むか}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đón (友達を～: đón bạn bè)' }
    },
    {
      word: '{疲|つか}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'mệt (đang mệt thì nói つかれました)' }
    },
    {
      word: '{結|けっ}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'kết hôn, lập gia đình, cưới' }
    },
    {
      word: '{買|か}い{物|もの}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'mua sắm, mua hàng' }
    },
    {
      word: '{食|しょく}{事|じ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'ăn cơm, dùng bữa' }
    },
    {
      word: '{散|さん}{歩|ぽ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi dạo (公園を～: dạo ở công viên)' }
    },
    {
      word: '{大|たい}{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'vất vả, khó khăn, khổ' }
    },
    {
      word: '{欲|ほ}しい',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'muốn có' }
    },
    {
      word: '{広|ひろ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'rộng' }
    },
    {
      word: '{狭|せま}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'chật, hẹp' }
    },
    {
      word: 'プール',
      partOfSpeech: 'noun',
      meaning: { vi: 'pool - bể bơi' }
    },
    {
      word: '{川|かわ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sông' }
    },
    {
      word: '{美|び}{術|じゅつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mỹ thuật' }
    },
    {
      word: '{釣|つ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'câu cá (～を します: đi câu)' }
    },
    {
      word: 'スキー',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'ski - trượt tuyết (～を します: đi trượt)' }
    },
    {
      word: '{週|しゅう}{末|まつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cuối tuần' }
    },
    {
      word: 'お{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'Tết Dương lịch, năm mới (お正月に: vào dịp Tết)' }
    },
    {
      word: '{冬|ふゆ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: { vi: 'kỳ nghỉ đông' }
    },
    {
      word: '{夏|なつ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: { vi: 'kỳ nghỉ hè' }
    },
    {
      word: '～ごろ',
      partOfSpeech: 'suffix',
      meaning: { vi: 'khoảng (một mốc thời gian, 3時ごろ: khoảng 3 giờ)' }
    },
    {
      word: '{何|なに}か',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'một thứ gì đó (không nói rõ là gì)' }
    },
    {
      word: 'どこか',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'một nơi nào đó (không nói rõ là đâu)' }
    },
    {
      word: '{定|てい}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'suất ăn (cơm, món chính, canh)' }
    },
    {
      word: '{牛|ぎゅう}どん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bát cơm phủ thịt bò' }
    },
    {
      word: '{別|べつ}{々|べつ}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'riêng ra, tính riêng từng người' }
    }
  ],
  phrases: [
    {
      word: 'のどが {渇|かわ}きます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        vi: 'Khát nước. (のど: cổ họng. Đang khát thì nói のどが かわきました, vì cổ họng đã khô rồi)'
      }
    },
    {
      word: 'おなかが すきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        vi: 'Đói bụng. (おなか: bụng. Đang đói thì nói おなかが すきました, vì bụng đã rỗng rồi)'
      }
    },
    {
      word: 'そう しましょう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Vâng, làm vậy đi. (đồng ý với lời đề nghị)' }
    },
    {
      word: 'ええと',
      partOfSpeech: 'interjection',
      meaning: { vi: 'À, ừm... (khi đang nghĩ)' }
    },
    {
      word: 'ご{注|ちゅう}{文|もん}は？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị dùng món gì ạ? (注文: việc gọi món)' }
    },
    {
      word: '{少|しょう}{々|しょう} お{待|ま}ちください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin vui lòng đợi một chút. (rất lịch sự, nhân viên nói với khách, học thuộc cả câu)'
      }
    },
    {
      word: '～で ございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Là ~ ạ. (nghĩa giống です, nhân viên dùng thay です để rất lịch sự với khách: 1,680円です → 1,680円で ございます)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson13-lunch',
      title: { vi: 'Ăn trưa ở Tsuru-ya' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'もう 12{時|じ}ですね。{昼|ひる}ごはんを {食|た}べに {行|い}きませんか。',
          meaning: { vi: 'Đã 12 giờ rồi đấy. Anh có đi ăn trưa không?' }
        },
        {
          speakerId: 'miller',
          ja: '{行|い}きましょう。',
          meaning: { vi: 'Đi thôi.' }
        },
        {
          speakerId: 'yamada',
          ja: 'どこへ {行|い}きますか。',
          meaning: { vi: 'Chúng ta đi đâu?' }
        },
        {
          speakerId: 'miller',
          ja: 'ええと……。きょうは {日|に}{本|ほん}{料|りょう}{理|り}が {食|た}べたいです。',
          meaning: { vi: 'À... Hôm nay tôi muốn ăn món Nhật.' }
        },
        {
          speakerId: 'yamada',
          ja: 'じゃ、つるや へ {行|い}きましょう。',
          meaning: { vi: 'Thế thì chúng ta đến nhà hàng Tsuru-ya đi.' }
        },
        {
          speakerId: 'staff',
          ja: 'ご{注|ちゅう}{文|もん}は？',
          meaning: { vi: 'Các anh dùng gì ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{天|てん}ぷら{定|てい}{食|しょく}。',
          meaning: { vi: 'Cho tôi suất tempura.' }
        },
        {
          speakerId: 'yamada',
          ja: '{牛|ぎゅう}どん。',
          meaning: { vi: 'Cho tôi bát cơm thịt bò.' }
        },
        {
          speakerId: 'staff',
          ja: '{天|てん}ぷら{定|てい}{食|しょく}と {牛|ぎゅう}どんですね。{少|しょう}{々|しょう} お{待|ま}ちください。',
          meaning: { vi: 'Một suất tempura và một bát cơm thịt bò ạ. Xin vui lòng đợi một chút.' }
        },
        {
          speakerId: 'staff',
          ja: '1,680{円|えん}で ございます。',
          meaning: { vi: 'Hết 1.680 yen ạ.' }
        },
        {
          speakerId: 'miller',
          ja: 'すみません、{別|べつ}{々|べつ}に お{願|ねが}いします。',
          meaning: { vi: 'Xin lỗi, nhờ chị tính riêng ra cho ạ.' }
        },
        {
          speakerId: 'staff',
          ja: 'はい。{天|てん}ぷら{定|てい}{食|しょく}は 980{円|えん}、{牛|ぎゅう}どんは 700{円|えん}です。',
          meaning: { vi: 'Vâng. Suất tempura 980 yen, cơm thịt bò 700 yen.' }
        }
      ]
    },
    {
      id: 'conv-lesson13-weekend',
      title: { vi: 'Kế hoạch cuối tuần' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{週|しゅう}{末|まつ} {何|なに}を しますか。',
          meaning: { vi: 'Cuối tuần anh sẽ làm gì?' }
        },
        {
          speakerId: 'tom',
          ja: '{子|こ}どもと {神|こう}{戸|べ}へ {船|ふね}を {見|み}に {行|い}きます。',
          meaning: { vi: 'Tôi đi Kobe với con để ngắm thuyền.' }
        },
        {
          speakerId: 'yuki',
          ja: 'いいですね。{私|わたし}も どこか {行|い}きたいです。',
          meaning: { vi: 'Hay quá. Tôi cũng muốn đi đâu đó.' }
        },
        {
          speakerId: 'tom',
          ja: '{一|いっ}{緒|しょ}に {行|い}きませんか。',
          meaning: { vi: 'Đi cùng không?' }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、そう しましょう。',
          meaning: { vi: 'Ừ, vậy đi.' }
        }
      ]
    },
    {
      id: 'conv-lesson13-thirsty',
      title: { vi: 'Sau cuộc họp dài' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'きょうは {何|なに}も したくないです。つかれました。',
          meaning: { vi: 'Hôm nay chẳng muốn làm gì cả. Mệt rồi.' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{会|かい}{議|ぎ}は {大|たい}{変|へん}でしたね。',
          meaning: { vi: 'Ừ nhỉ. Cuộc họp vất vả quá nhỉ.' }
        },
        {
          speakerId: 'lin',
          ja: 'のどが かわきました。{何|なに}か {飲|の}みたいです。',
          meaning: { vi: 'Khát rồi. Muốn uống thứ gì đó.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{喫|きっ}{茶|さ}{店|てん}へ {行|い}きましょう。',
          meaning: { vi: 'Vậy ra quán cà phê đi.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {新|あたら}しい パソコンが {欲|ほ}しいです。',
          meaning: { vi: 'Tôi muốn có một chiếc máy tính mới.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}は {友|とも}{達|だち}',
          answer: 'が',
          after: ' {欲|ほ}しいです。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Tôi muốn có bạn bè.' }
        },
        {
          before: '{今|いま} {何|なに}が いちばん ',
          answer: '{欲|ほ}しい',
          after: 'ですか。',
          distractors: ['{欲|ほ}しく', '{欲|ほ}しかった', '{欲|ほ}しくない'],
          meaning: { vi: 'Bây giờ bạn muốn có gì nhất?' }
        },
        {
          before: '「{子|こ}どもが {欲|ほ}しいですか。」「いいえ、',
          answer: '{欲|ほ}しくないです',
          after: '。」',
          distractors: ['{欲|ほ}しいです', '{欲|ほ}しいじゃ ありません', '{欲|ほ}しくなかったです'],
          meaning: { vi: 'Bạn có muốn có con không? - Không, tôi không muốn.' }
        }
      ],
      highlights: ['が', '欲しい'],
      title: { vi: 'Muốn có (欲しい)' },
      explanation: {
        vi: 'Muốn có vật gì thì dùng N が {欲|ほ}しい, còn muốn làm gì thì dùng V-たい (điểm 2). {欲|ほ}しい chia như tính từ い: không muốn có là {欲|ほ}しくないです. Thường dùng cho bản thân hoặc để hỏi người đối diện, không dùng để nói mong muốn của người thứ ba.'
      },

      examples: [
        {
          ja: '{私|わたし}は {友|とも}{達|だち}が {欲|ほ}しいです。',
          meaning: { vi: 'Tôi muốn có bạn bè.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{今|いま} {何|なに}が いちばん {欲|ほ}しいですか。',
            meaning: { vi: 'Bây giờ anh/chị muốn cái gì nhất?' },

            dialogueGroup: 'qa-13-1-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{新|あたら}しい パソコンが {欲|ほ}しいです。',
            meaning: { vi: 'Tôi muốn có máy tính mới.' },

            dialogueGroup: 'qa-13-1-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{子|こ}どもが {欲|ほ}しいですか。',
            meaning: { vi: 'Anh/chị muốn có con không?' },

            dialogueGroup: 'qa-13-1-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: 'いいえ、{欲|ほ}しくないです。',
            meaning: { vi: 'Không, tôi không muốn.' },

            dialogueGroup: 'qa-13-1-2',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-stem + たい',
      flashcardSentences: [
        {
          ja: '{冷|つめ}たい ビールを {飲|の}みたいです。',
          meaning: { vi: 'Tôi muốn uống bia lạnh.' }
        },
        {
          ja: 'きょうは どこへも {行|い}きたくないです。',
          meaning: { vi: 'Hôm nay tôi không muốn đi đâu cả.' }
        }
      ],
      clozes: [
        {
          before: '{沖|おき}{縄|なわ}へ ',
          answer: '{行|い}きたい',
          after: 'です。',
          distractors: ['{行|い}きたくない', '{行|い}きます', '{行|い}くたい'],
          meaning: { vi: 'Tôi muốn đi Okinawa.' }
        },
        {
          before: 'つかれましたから、{何|なに}も ',
          answer: 'したくない',
          after: 'です。',
          distractors: ['したい', 'したかった', 'しないたい'],
          meaning: { vi: 'Vì mệt nên tôi không muốn làm gì cả.' }
        },
        {
          before: '{神|こう}{戸|べ}で {何|なに}を ',
          answer: '{買|か}いたい',
          after: 'ですか。',
          distractors: ['{買|か}うたい', '{買|か}いたくない', '{買|か}いました'],
          meaning: { vi: 'Bạn muốn mua gì ở Kobe?' }
        }
      ],
      highlights: ['たい'],
      title: { vi: 'Muốn làm (〜たい)' },
      explanation: {
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い: {食|た}べたいです (muốn ăn) → {食|た}べたくないです (không muốn ăn). Dùng cho bản thân hoặc hỏi người đối diện.\nKhi mời thì không hỏi 〜たいですか hay {欲|ほ}しいですか, mà nói 〜ませんか (bài 6) hoặc いかがですか (bài 8): コーヒーを {飲|の}みませんか.'
      },

      examples: [
        { ja: '{沖|おき}{縄|なわ}へ {行|い}きたいです。', meaning: { vi: 'Tôi muốn đi Okinawa.' } },
        { ja: 'てんぷらを {食|た}べたいです。', meaning: { vi: 'Tôi muốn ăn tempura.' } },
        {
          ja: 'つかれましたから、{何|なに}も したくないです。',
          meaning: { vi: 'Mệt nên tôi không muốn làm gì cả.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{神|こう}{戸|べ}で {何|なに}を {買|か}いたいですか。',
            meaning: { vi: 'Anh/chị muốn mua gì ở Kobe?' },

            dialogueGroup: 'qa-13-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{靴|くつ}を {買|か}いたいです。',
            meaning: { vi: 'Tôi muốn mua giày.' },

            dialogueGroup: 'qa-13-2-1',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',
      flashcardSentences: [
        {
          ja: 'デパートへ {靴|くつ}を {買|か}いに {行|い}きます。',
          meaning: {
            vi: 'Tôi đi cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)'
          }
        },
        {
          ja: '{公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きます。',
          meaning: { vi: 'Tôi đi công viên để đi dạo.' }
        }
      ],

      clozes: [
        {
          before: '{神|こう}{戸|べ}へ {買|か}い{物|もの}',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          before: '{日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}',
          answer: 'に',
          after: ' {来|き}ました。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Tôi đến Nhật Bản để học mỹ thuật.' }
        },
        {
          before: 'デパートへ {靴|くつ}を {買|か}い',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Tôi đi cửa hàng bách hóa để mua giày.' }
        }
      ],
      highlights: ['へ', 'に', '行きます', '来ます', '帰ります'],
      title: { vi: 'Đi để làm gì (〜に)' },
      explanation: {
        vi: 'Đặt mục đích + に trước {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Động từ: bỏ ます, thêm に ({見|み}ます → {見|み}に).\n- Danh từ: thêm に (スキーに). Với danh từ 〜します ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), bỏ します.\nHỏi mục đích: {何|なに}を しに {行|い}きますか (đi để làm gì?).'
      },

      examples: [
        {
          ja: '{神|こう}{戸|べ}へ {買|か}い{物|もの}に {行|い}きます。',
          meaning: { vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          ja: '{川|かわ}へ {泳|およ}ぎに {行|い}きます。',
          meaning: { vi: 'Tôi đi ra sông để bơi.' }
        },
        {
          ja: '{日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}に {来|き}ました。',
          meaning: { vi: 'Tôi đến Nhật để học mỹ thuật.' }
        },
        {
          ja: 'あした {京|きょう}{都|と}の お{祭|まつ}りに {行|い}きます。',
          meaning: { vi: 'Ngày mai tôi đi Kyoto xem lễ hội.' }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: { vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.' }
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',
      flashcardSentences: [
        { ja: '{何|なに}か {食|た}べたいです。', meaning: { vi: 'Tôi muốn ăn gì đó.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び} どこか {行|い}きましたか。',
          meaning: { vi: 'Chủ nhật bạn có đi đâu không?' }
        },
        {
          ja: 'はい、デパートへ {行|い}きました。',
          meaning: {
            vi: 'Có, tôi đã đi cửa hàng bách hóa. (trả lời câu "Chủ nhật bạn có đi đâu không?")'
          }
        }
      ],

      clozes: [
        {
          before: 'のどが かわきましたから、',
          answer: '{何|なに}か',
          after: ' {飲|の}みたいです。',
          distractors: ['{何|なに}', '{何|なに}も', 'どこか'],
          meaning: { vi: 'Vì khát nên tôi muốn uống thứ gì đó.' }
        },
        {
          before: '{冬|ふゆ}{休|やす}みは ',
          answer: 'どこか',
          after: ' {行|い}きましたか。',
          distractors: ['どこ', 'どこも', '{何|なに}か'],
          meaning: { vi: 'Kỳ nghỉ đông bạn có đi đâu không?' }
        },
        {
          before: '「{何|なに}か {食|た}べますか。」「いいえ、',
          answer: '{何|なに}も',
          after: ' {食|た}べたくないです。」',
          distractors: ['{何|なに}か', '{何|なに}', 'どこも'],
          meaning: { vi: 'Bạn có ăn thứ gì đó không? - Không, tôi không muốn ăn gì cả.' }
        }
      ],
      highlights: ['どこか', '何か'],
      title: { vi: 'Nơi nào đó / thứ gì đó' },
      explanation: {
        vi: 'どこか nghĩa là một nơi nào đó, {何|なに}か nghĩa là một thứ gì đó, khi không nói rõ là đâu, là gì. Trợ từ へ và を thường được lược bỏ sau chúng.\nどこか {行|い}きましたか hỏi "có đi đâu không", trả lời はい hoặc いいえ. Còn どこへ {行|い}きましたか hỏi "đã đi đâu", phải trả lời tên nơi chốn.'
      },

      examples: [
        {
          ja: 'のどが かわきましたから、{何|なに}か {飲|の}みたいです。',
          meaning: { vi: 'Khát nên tôi muốn uống thứ gì đó.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{冬|ふゆ}{休|やす}みは どこか {行|い}きましたか。',
            meaning: { vi: 'Nghỉ đông anh/chị có đi đâu không?' },

            dialogueGroup: 'qa-13-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい。{北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
            meaning: { vi: 'Có. Tôi đã đi Hokkaido trượt tuyết.' },

            dialogueGroup: 'qa-13-4-1',
            speaker: { name: 'アレックス', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'ご～',
      flashcardSentences: [
        {
          ja: 'ご{家|か}{族|ぞく}は {何|なん}{人|にん}ですか。',
          meaning: { vi: 'Gia đình bạn có mấy người? (hỏi lịch sự)' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{注|ちゅう}{文|もん}は？',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Anh/chị dùng món gì ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Gia đình anh/chị có khỏe không ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{主|しゅ}{人|じん}は どこですか。',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Chồng chị đang ở đâu ạ?' }
        }
      ],
      highlights: ['ご'],
      title: { vi: 'Tiền tố lịch sự (ご～)' },
      explanation: {
        vi: 'Gắn ご trước một số từ để nói lịch sự về người nghe hoặc những gì của họ: ご{注|ちゅう}{文|もん} (món anh/chị gọi), ご{家|か}{族|ぞく} (gia đình anh/chị). Có từ lại dùng お: お{国|くに}, お{仕|し}{事|ごと}. Từ nào đi với ご hay お thì học theo từng từ, và không dùng khi nói về tên, gia đình, công việc của chính mình. Những từ luôn có sẵn お hay ご như お{茶|ちゃ}, お{金|かね}, ごはん thì ai cũng dùng được.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'ご{注|ちゅう}{文|もん}は？',
            meaning: { vi: 'Anh/Chị dùng món gì ạ?' },

            dialogueGroup: 'qa-13-5-1',
            speaker: { name: '店員', gender: 'female' }
          },
          {
            ja: '{牛|ぎゅう}どんを お{願|ねが}いします。',
            meaning: { vi: 'Cho tôi bát cơm phủ thịt bò.' },

            dialogueGroup: 'qa-13-5-1',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson13-japan',
      title: { vi: 'Cuối tuần' },
      titleJa: '{週|しゅう}{末|まつ}',
      lines: [
        {
          ja: '{私|わたし}は {日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}に {来|き}ました。',
          meaning: { vi: 'Tôi đến Nhật để học mỹ thuật.' }
        },
        {
          ja: '{週|しゅう}{末|まつ}は {美|び}{術|じゅつ}{館|かん}へ {行|い}きたいです。',
          meaning: { vi: 'Cuối tuần tôi muốn đi bảo tàng mỹ thuật.' }
        },
        {
          ja: '{新|あたら}しい {絵|え}の {本|ほん}も {欲|ほ}しいです。',
          meaning: { vi: 'Tôi cũng muốn có một quyển sách mới về hội họa.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người viết đến Nhật để học gì?' },
          ja: '{何|なん}の {勉|べん}{強|きょう}に {来|き}ましたか。',
          choices: [
            { id: 'a', label: { vi: 'Mỹ thuật' }, ja: '{美|び}{術|じゅつ}' },
            { id: 'b', label: { vi: 'Tiếng Nhật' }, ja: '{日|に}{本|ほん}{語|ご}' },
            { id: 'c', label: { vi: 'Tiếng Anh' }, ja: '{英|えい}{語|ご}' },
            {
              id: 'd',
              label: { vi: 'Món ăn Nhật' },
              ja: '{日|に}{本|ほん}{料|りょう}{理|り}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Cuối tuần người viết muốn đi đâu?' },
          ja: '{週|しゅう}{末|まつ}は どこへ {行|い}きたいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Bảo tàng mỹ thuật' },
              ja: '{美|び}{術|じゅつ}{館|かん}'
            },
            {
              id: 'b',
              label: { vi: 'Cửa hàng bách hóa' },
              ja: 'デパート'
            },
            { id: 'c', label: { vi: 'Bể bơi' }, ja: 'プール' },
            { id: 'd', label: { vi: 'Sông' }, ja: '{川|かわ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Người viết muốn có gì?' },
          ja: '{何|なに}が {欲|ほ}しいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Sách hội họa mới' },
              ja: '{新|あたら}しい {絵|え}の {本|ほん}'
            },
            {
              id: 'b',
              label: { vi: 'Xe ô tô mới' },
              ja: '{新|あたら}しい {車|くるま}'
            },
            {
              id: 'c',
              label: { vi: 'Máy tính mới' },
              ja: '{新|あたら}しい パソコン'
            },
            {
              id: 'd',
              label: { vi: 'Máy ảnh mới' },
              ja: '{新|あたら}しい カメラ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-winter',
      title: { vi: 'Nghỉ đông' },
      titleJa: '{冬|ふゆ}{休|やす}み',
      lines: [
        {
          ja: '{冬|ふゆ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: { vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.' }
        },
        {
          ja: 'とても {楽|たの}しかったです。そして、{食|た}べ{物|もの}も おいしかったです。',
          meaning: { vi: 'Rất vui, đồ ăn cũng ngon.' }
        },
        {
          ja: '{夏|なつ}{休|やす}みは {沖|おき}{縄|なわ}へ {泳|およ}ぎに {行|い}きたいです。',
          meaning: { vi: 'Nghỉ hè tôi muốn đi Okinawa để bơi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Nghỉ đông người viết đã đi đâu?' },
          ja: '{冬|ふゆ}{休|やす}みに どこへ {行|い}きましたか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            { id: 'b', label: { vi: 'Okinawa' }, ja: '{沖|おき}{縄|なわ}' },
            { id: 'c', label: { vi: 'Kobe' }, ja: '{神|こう}{戸|べ}' },
            { id: 'd', label: { vi: 'Kyoto' }, ja: '{京|きょう}{都|と}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người viết đã đi Hokkaido để làm gì?' },
          ja: '{北|ほっ}{海|かい}{道|どう}へ {何|なに}を しに {行|い}きましたか。',
          choices: [
            { id: 'a', label: { vi: 'Trượt tuyết' }, ja: 'スキー' },
            { id: 'b', label: { vi: 'Mua sắm' }, ja: '{買|か}い{物|もの}' },
            { id: 'c', label: { vi: 'Câu cá' }, ja: '{釣|つ}り' },
            {
              id: 'd',
              label: { vi: 'Ngắm hoa anh đào' },
              ja: 'お{花|はな}{見|み}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Nghỉ hè người viết muốn đi đâu?' },
          ja: '{夏|なつ}{休|やす}みは どこへ {行|い}きたいですか。',
          choices: [
            { id: 'a', label: { vi: 'Okinawa' }, ja: '{沖|おき}{縄|なわ}' },
            {
              id: 'b',
              label: { vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            { id: 'c', label: { vi: 'Tokyo' }, ja: '{東|とう}{京|きょう}' },
            { id: 'd', label: { vi: 'Osaka' }, ja: '{大|おお}{阪|さか}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-park',
      title: { vi: 'Công viên' },
      titleJa: '{公|こう}{園|えん}',
      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{家|か}{族|ぞく}と {公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きました。',
          meaning: { vi: 'Chủ nhật tôi đã cùng gia đình đi dạo ở công viên.' }
        },
        {
          ja: '{公|こう}{園|えん}は とても {広|ひろ}かったです。そして、きれいでした。',
          meaning: { vi: 'Công viên rất rộng và đẹp.' }
        },
        {
          ja: '{子|こ}どもは プールで {遊|あそ}びました。',
          meaning: { vi: 'Bọn trẻ đã chơi ở bể bơi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Họ đã đi công viên khi nào?' },
          ja: 'いつ {公|こう}{園|えん}へ {行|い}きましたか。',
          choices: [
            { id: 'a', label: { vi: 'Chủ nhật' }, ja: '{日|にち}{曜|よう}{日|び}' },
            { id: 'b', label: { vi: 'Thứ hai' }, ja: '{月|げつ}{曜|よう}{日|び}' },
            { id: 'c', label: { vi: 'Thứ bảy' }, ja: '{土|ど}{曜|よう}{日|び}' },
            {
              id: 'd',
              label: { vi: 'Tết Dương lịch' },
              ja: 'お{正|しょう}{月|がつ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Công viên thế nào?' },
          ja: '{公|こう}{園|えん}は どうでしたか。',
          choices: [
            { id: 'a', label: { vi: 'Rộng' }, ja: '{広|ひろ}かったです' },
            { id: 'b', label: { vi: 'Chật' }, ja: '{狭|せま}かったです' },
            {
              id: 'c',
              label: { vi: 'Không đẹp' },
              ja: 'きれいじゃ ありませんでした'
            },
            { id: 'd', label: { vi: 'Lạnh' }, ja: '{寒|さむ}かったです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Bọn trẻ chơi ở đâu?' },
          ja: '{子|こ}どもは どこで {遊|あそ}びましたか。',
          choices: [
            { id: 'a', label: { vi: 'Bể bơi' }, ja: 'プール' },
            { id: 'b', label: { vi: 'Sông' }, ja: '{川|かわ}' },
            { id: 'c', label: { vi: 'Ở nhà' }, ja: 'うち' },
            { id: 'd', label: { vi: 'Ở trường' }, ja: '{学|がっ}{校|こう}' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Trong khu phố' },
      includeInQuiz: false,
      intro: { vi: 'Cơ quan công cộng và cửa hàng thường gặp trong khu phố.' },
      items: [
        {
          word: '{博|はく}{物|ぶつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bảo tàng' }
        },
        {
          word: '{美|び}{術|じゅつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bảo tàng mỹ thuật' }
        },
        {
          word: '{図|と}{書|しょ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thư viện' }
        },
        {
          word: '{映|えい}{画|が}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'rạp chiếu phim' }
        },
        {
          word: '{公|こう}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'công viên' }
        },
        {
          word: '{遊|ゆう}{園|えん}{地|ち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'công viên giải trí' }
        },
        {
          word: 'お{寺|てら}',
          partOfSpeech: 'noun',
          meaning: { vi: 'chùa' }
        },
        {
          word: '{神|じん}{社|じゃ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'đền thờ đạo Thần' }
        },
        {
          word: '{大|だい}{学|がく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường đại học' }
        },
        {
          word: '{警|けい}{察|さつ}{署|しょ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'đồn cảnh sát' }
        },
        {
          word: '{交|こう}{番|ばん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bốt cảnh sát' }
        },
        {
          word: 'コンビニ',
          partOfSpeech: 'noun',
          meaning: { vi: 'convenience store - cửa hàng tiện lợi' }
        },
        {
          word: 'スーパー',
          partOfSpeech: 'noun',
          meaning: { vi: 'supermarket - siêu thị' }
        },
        {
          word: 'デパート',
          partOfSpeech: 'noun',
          meaning: { vi: 'department store - cửa hàng bách hóa' }
        },
        {
          word: '{喫|きっ}{茶|さ}{店|てん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'quán giải khát' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'つるや',
          partOfSpeech: 'noun',
          meaning: { vi: 'Nhà hàng Tsuru-ya (giả định)' }
        }
      ]
    }
  ]
};
