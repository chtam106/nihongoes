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
      meaning: { vi: 'mệt (đang mệt thì nói 疲れました)' }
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
      meaning: { vi: 'việc câu cá (～を します: câu cá)' }
    },
    {
      word: 'スキー',
      partOfSpeech: 'noun',
      meaning: { vi: 'ski - môn trượt tuyết (～を します: trượt tuyết)' }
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
      meaning: { vi: 'khoảng ~ (mốc thời gian: khoảng 3 giờ, khoảng tháng 5)' }
    },
    {
      word: '{何|なに}か',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'một thứ gì đó (không nói rõ là gì)' }
    },
    {
      word: 'どこか',
      partOfSpeech: 'pronoun',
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
      word: 'のどが{渇|かわ}きます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        vi: 'Khát nước. (のど: cổ họng. Đang khát thì nói のどが 渇きました, vì cổ họng đã khô rồi)'
      }
    },
    {
      word: 'おなかがすきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        vi: 'Đói bụng. (おなか: bụng. Đang đói thì nói おなかが すきました, vì bụng đã rỗng rồi)'
      }
    },
    {
      word: 'そうしましょう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Vâng, làm vậy đi. (đồng ý với lời đề nghị)' }
    },
    {
      word: 'ええと',
      partOfSpeech: 'interjection',
      meaning: { vi: 'À, ừm... (nói lấp chỗ trống khi đang nghĩ)' }
    },
    {
      word: 'ご{注|ちゅう}{文|もん}は？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị dùng món gì ạ? (注文: việc gọi món)' }
    },
    {
      word: '{少|しょう}{々|しょう}お{待|ま}ちください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin vui lòng đợi một chút. (rất lịch sự, nhân viên nói với khách, học thuộc cả câu)'
      }
    },
    {
      word: '～でございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Là ~ ạ. (nghĩa giống です, nhân viên dùng thay です để rất lịch sự với khách: 1,680円です → 1,680円で ございます)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson13-lunch',
      title: { vi: 'Đi ăn trưa' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'おなかがすきましたね。{昼|ひる}ごはんを{食|た}べに{行|い}きませんか？',
          meaning: { vi: 'Đói bụng rồi nhỉ. Anh đi ăn trưa với tôi không?' }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、{行|い}きましょう。{何|なに}が{食|た}べたいですか？',
          meaning: { vi: 'Vâng, đi thôi. Anh muốn ăn gì?' }
        },
        {
          speakerId: 'ken',
          ja: 'ええと……。きょうは{牛|ぎゅう}どんが{食|た}べたいです。トムさんは？',
          meaning: { vi: 'Ừm... Hôm nay tôi muốn ăn cơm thịt bò. Còn anh Tom?' }
        },
        {
          speakerId: 'tom',
          ja: '{私|わたし}はすき{焼|や}きが{食|た}べたいです。',
          meaning: { vi: 'Tôi muốn ăn sukiyaki.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{駅|えき}の{近|ちか}くのレストランへ{行|い}きましょう。',
          meaning: { vi: 'Vậy mình đến nhà hàng gần ga đi.' }
        },
        {
          speakerId: 'staff',
          ja: 'ご{注|ちゅう}{文|もん}は？',
          meaning: { vi: 'Các anh dùng món gì ạ?' }
        },
        {
          speakerId: 'tom',
          ja: 'すき{焼|や}き{定|てい}{食|しょく}をお{願|ねが}いします。',
          meaning: { vi: 'Cho tôi một suất sukiyaki.' }
        },
        {
          speakerId: 'ken',
          ja: '{私|わたし}は{牛|ぎゅう}どんをお{願|ねが}いします。',
          meaning: { vi: 'Còn tôi, cho tôi một bát cơm thịt bò.' }
        },
        {
          speakerId: 'staff',
          ja: 'はい。{少|しょう}{々|しょう}お{待|ま}ちください。',
          meaning: { vi: 'Vâng. Xin vui lòng đợi một chút.' }
        },
        {
          speakerId: 'staff',
          ja: '{1,950|せんきゅうひゃくごじゅう}{円|えん}でございます。',
          meaning: { vi: 'Hết 1.950 yen ạ.' }
        },
        {
          speakerId: 'ken',
          ja: 'すみません、{別|べつ}{々|べつ}にお{願|ねが}いします。',
          meaning: { vi: 'Xin lỗi, nhờ chị tính riêng ra cho ạ.' }
        },
        {
          speakerId: 'staff',
          ja: 'はい。すき{焼|や}き{定|てい}{食|しょく}は{1,200|せんにひゃく}{円|えん}、{牛|ぎゅう}どんは{750|ななひゃくごじゅう}{円|えん}です。',
          meaning: { vi: 'Vâng. Suất sukiyaki 1.200 yen, cơm thịt bò 750 yen.' }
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
          ja: 'トムさん、{週|しゅう}{末|まつ}は{何|なに}をしますか？',
          meaning: { vi: 'Anh Tom, cuối tuần anh sẽ làm gì?' }
        },
        {
          speakerId: 'tom',
          ja: '{友|とも}{達|だち}と{川|かわ}へ{釣|つ}りに{行|い}きます。',
          meaning: { vi: 'Tôi ra sông câu cá với bạn bè.' }
        },
        {
          speakerId: 'yuki',
          ja: 'いいですね。{私|わたし}もどこか{行|い}きたいです。',
          meaning: { vi: 'Hay quá. Tôi cũng muốn đi đâu đó.' }
        },
        {
          speakerId: 'tom',
          ja: 'いっしょに{行|い}きませんか？',
          meaning: { vi: 'Chị đi cùng không?' }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、そうしましょう。',
          meaning: { vi: 'Vâng, vậy đi.' }
        }
      ]
    },
    {
      id: 'conv-lesson13-birthday-present',
      title: { vi: 'Quà sinh nhật' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: '{来|らい}{週|しゅう}はリンさんの{誕|たん}{生|じょう}{日|び}ですね。{何|なに}が{欲|ほ}しいですか？',
          meaning: { vi: 'Tuần sau là sinh nhật chị Lin nhỉ. Chị muốn có gì?' }
        },
        {
          speakerId: 'lin',
          ja: 'ええと……。{新|あたら}しい{靴|くつ}が{欲|ほ}しいです。',
          meaning: { vi: 'Ừm... Tôi muốn có một đôi giày mới.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{週|しゅう}{末|まつ}デパートへ{買|か}いに{行|い}きませんか？',
          meaning: { vi: 'Vậy cuối tuần mình đi cửa hàng bách hóa mua nhé?' }
        },
        {
          speakerId: 'lin',
          ja: 'いいですね。{行|い}きましょう。',
          meaning: { vi: 'Hay quá. Đi thôi.' }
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
          ja: 'きょうは{何|なに}もしたくないです。{疲|つか}れました。',
          meaning: { vi: 'Hôm nay chẳng muốn làm gì cả. Mệt rồi.' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{会|かい}{議|ぎ}は{大|たい}{変|へん}でしたね。',
          meaning: { vi: 'Ừ. Cuộc họp vất vả thật.' }
        },
        {
          speakerId: 'lin',
          ja: 'のどが{渇|かわ}きました。{何|なに}か{飲|の}みたいです。',
          meaning: { vi: 'Khát rồi. Muốn uống thứ gì đó.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{喫|きっ}{茶|さ}{店|てん}へ{行|い}きましょう。',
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
          ja: '{私|わたし}は{新|あたら}しいパソコンが{欲|ほ}しいです。',
          meaning: { vi: 'Tôi muốn có một chiếc máy tính mới.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}は{友|とも}{達|だち}',
          answer: 'が',
          after: '{欲|ほ}しいです。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Tôi muốn có bạn bè.' }
        },
        {
          before: '{今|いま}、{何|なに}がいちばん',
          answer: '{欲|ほ}しい',
          after: 'ですか？',
          distractors: ['{欲|ほ}しく', '{欲|ほ}しかった', '{欲|ほ}しくない'],
          meaning: { vi: 'Bây giờ anh/chị muốn có gì nhất?' }
        },
        {
          before: '「{子|こ}どもが{欲|ほ}しいですか？」「いいえ、',
          answer: '{欲|ほ}しくないです',
          after: '。」',
          distractors: ['{欲|ほ}しいです', '{欲|ほ}しいじゃありません', '{欲|ほ}しくなかったです'],
          meaning: { vi: 'Anh/Chị có muốn có con không? - Không, tôi không muốn.' }
        }
      ],
      title: { vi: 'Muốn có (欲しい)' },
      explanation: {
        vi: 'Muốn có vật gì hay có ai (bạn bè, con cái) thì dùng N が {欲|ほ}しい, trợ từ là が, không dùng を, còn muốn làm gì thì dùng V-たい (điểm 2). {欲|ほ}しい chia như tính từ い: không muốn có là {欲|ほ}しくないです. Thường dùng cho bản thân hoặc để hỏi người đối diện, không dùng để nói mong muốn của người thứ ba.'
      },

      examples: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}が{欲|ほ}しいです。',
          meaning: { vi: 'Tôi muốn có bạn bè.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời: はい、{欲|ほ}しいです (có) hoặc いいえ、{欲|ほ}しくないです (không).'
        },
        examples: [
          {
            ja: '{今|いま}、{何|なに}がいちばん{欲|ほ}しいですか？',
            meaning: { vi: 'Bây giờ anh/chị muốn có gì nhất?' },

            dialogueGroup: 'qa-13-1-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{新|あたら}しいパソコンが{欲|ほ}しいです。',
            meaning: { vi: 'Tôi muốn có một chiếc máy tính mới.' },

            dialogueGroup: 'qa-13-1-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{子|こ}どもが{欲|ほ}しいですか？',
            meaning: { vi: 'Anh/Chị có muốn có con không?' },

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
          ja: '{冷|つめ}たいビールを{飲|の}みたいです。',
          meaning: { vi: 'Tôi muốn uống bia lạnh.' }
        },
        {
          ja: 'きょうはどこへも{行|い}きたくないです。',
          meaning: { vi: 'Hôm nay tôi không muốn đi đâu cả.' }
        }
      ],
      clozes: [
        {
          before: '{沖|おき}{縄|なわ}へ',
          answer: '{行|い}きたい',
          after: 'です。',
          distractors: ['{行|い}きたくない', '{行|い}きます', '{行|い}くたい'],
          meaning: { vi: 'Tôi muốn đi Okinawa.' }
        },
        {
          before: '{疲|つか}れましたから、{何|なに}も',
          answer: 'したくない',
          after: 'です。',
          distractors: ['したい', 'したかった', 'しないたい'],
          meaning: { vi: 'Mệt nên tôi không muốn làm gì cả.' }
        },
        {
          before: '{神|こう}{戸|べ}で{何|なに}を',
          answer: '{買|か}いたい',
          after: 'ですか？',
          distractors: ['{買|か}うたい', '{買|か}いたくない', '{買|か}いました'],
          meaning: { vi: 'Anh/Chị muốn mua gì ở Kobe?' }
        }
      ],
      title: { vi: 'Muốn làm (〜たい)' },
      explanation: {
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い: {食|た}べたいです (muốn ăn) → {食|た}べたくないです (không muốn ăn). Dùng cho bản thân hoặc hỏi người đối diện.\nKhi mời thì không hỏi 〜たいですか hay {欲|ほ}しいですか, mà nói 〜ませんか (bài 6) hoặc いかがですか (bài 8): コーヒーを {飲|の}みませんか.'
      },

      examples: [
        { ja: '{沖|おき}{縄|なわ}へ{行|い}きたいです。', meaning: { vi: 'Tôi muốn đi Okinawa.' } },
        { ja: 'てんぷらを{食|た}べたいです。', meaning: { vi: 'Tôi muốn ăn tempura.' } },
        {
          ja: '{疲|つか}れましたから、{何|なに}もしたくないです。',
          meaning: { vi: 'Mệt nên tôi không muốn làm gì cả.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Câu hỏi có hay không thì nhắc lại động từ: はい、{行|い}きたいです (có) hoặc いいえ、{行|い}きたくないです (không).'
        },
        examples: [
          {
            ja: '{神|こう}{戸|べ}で{何|なに}を{買|か}いたいですか？',
            meaning: { vi: 'Anh/Chị muốn mua gì ở Kobe?' },

            dialogueGroup: 'qa-13-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{靴|くつ}を{買|か}いたいです。',
            meaning: { vi: 'Tôi muốn mua một đôi giày.' },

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
          ja: 'デパートへ{靴|くつ}を{買|か}いに{行|い}きます。',
          meaning: {
            vi: 'Tôi đi cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)'
          }
        },
        {
          ja: '{公|こう}{園|えん}へ{散|さん}{歩|ぽ}に{行|い}きます。',
          meaning: { vi: 'Tôi ra công viên đi dạo.' }
        }
      ],

      clozes: [
        {
          before: '{神|こう}{戸|べ}へ{買|か}い{物|もの}',
          answer: 'に',
          after: '{行|い}きます。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          before: '{日|に}{本|ほん}へ{美|び}{術|じゅつ}の{勉|べん}{強|きょう}',
          answer: 'に',
          after: '{来|き}ました。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Tôi đến Nhật để học mỹ thuật.' }
        },
        {
          before: 'デパートへ{靴|くつ}を{買|か}い',
          answer: 'に',
          after: '{行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Tôi đi cửa hàng bách hóa để mua giày.' }
        }
      ],
      title: { vi: 'Đi để làm gì (〜に)' },
      explanation: {
        vi: 'Đặt mục đích + に trước {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Động từ: bỏ ます, thêm に ({見|み}ます → {見|み}に).\n- Danh từ: thêm に (スキーに). Với danh từ 〜します ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), bỏ します.\n- Danh từ chỉ sự kiện (お{祭|まつ}り, コンサート): thêm に nghĩa là đi xem, đi nghe sự kiện đó.\nHỏi mục đích: {何|なに}を しに {行|い}きますか (đi để làm gì?).'
      },

      examples: [
        {
          ja: '{神|こう}{戸|べ}へ{買|か}い{物|もの}に{行|い}きます。',
          meaning: { vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          ja: '{川|かわ}へ{泳|およ}ぎに{行|い}きます。',
          meaning: { vi: 'Tôi ra sông bơi.' }
        },
        {
          ja: '{日|に}{本|ほん}へ{美|び}{術|じゅつ}の{勉|べん}{強|きょう}に{来|き}ました。',
          meaning: { vi: 'Tôi đến Nhật để học mỹ thuật.' }
        },
        {
          ja: 'あした{京|きょう}{都|と}のお{祭|まつ}りに{行|い}きます。',
          meaning: { vi: 'Ngày mai tôi đi Kyoto xem lễ hội.' }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みに{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きました。',
          meaning: { vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{日|に}{本|ほん}へ{何|なに}をしに{来|き}ましたか？',
            meaning: { vi: 'Anh/Chị đến Nhật để làm gì?' },
            dialogueGroup: 'qa-13-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{美|び}{術|じゅつ}の{勉|べん}{強|きょう}に{来|き}ました。',
            meaning: { vi: 'Tôi đến để học mỹ thuật.' },
            dialogueGroup: 'qa-13-3-1',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どこか / {何|なに}か',
      flashcardSentences: [
        { ja: '{何|なに}か{食|た}べたいです。', meaning: { vi: 'Tôi muốn ăn gì đó.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこか{行|い}きましたか？',
          meaning: { vi: 'Chủ nhật bạn có đi đâu không?' }
        },
        {
          ja: 'はい、デパートへ{行|い}きました。',
          meaning: {
            vi: 'Có, tôi đã đi cửa hàng bách hóa. (trả lời câu "Chủ nhật bạn có đi đâu không?")'
          }
        }
      ],

      clozes: [
        {
          before: 'のどが{渇|かわ}きましたから、',
          answer: '{何|なに}か',
          after: '{飲|の}みたいです。',
          distractors: ['{何|なに}', '{何|なに}も', 'どこか'],
          meaning: { vi: 'Khát nên tôi muốn uống thứ gì đó.' }
        },
        {
          before: '{冬|ふゆ}{休|やす}みは',
          answer: 'どこか',
          after: '{行|い}きましたか？',
          distractors: ['どこ', 'どこも', '{何|なに}か'],
          meaning: { vi: 'Nghỉ đông anh/chị có đi đâu không?' }
        },
        {
          before: '「{何|なに}か{食|た}べますか？」「いいえ、',
          answer: '{何|なに}も',
          after: '{食|た}べたくないです。」',
          distractors: ['{何|なに}か', '{何|なに}', 'どこも'],
          meaning: { vi: 'Bạn có ăn gì không? - Không, tôi không muốn ăn gì cả.' }
        }
      ],
      title: { vi: 'Nơi nào đó / thứ gì đó' },
      explanation: {
        vi: 'どこか nghĩa là một nơi nào đó, {何|なに}か nghĩa là một thứ gì đó, khi không nói rõ là đâu, là gì. Trợ từ へ và を thường được lược bỏ sau chúng.\nどこか {行|い}きましたか hỏi "có đi đâu không", trả lời はい、{北|ほっ}{海|かい}{道|どう}へ {行|い}きました (có) hoặc いいえ、どこへも {行|い}きませんでした (không, không đi đâu cả). Còn どこへ {行|い}きましたか hỏi "đã đi đâu", phải trả lời tên nơi chốn.'
      },

      examples: [
        {
          ja: 'のどが{渇|かわ}きましたから、{何|なに}か{飲|の}みたいです。',
          meaning: { vi: 'Khát nên tôi muốn uống thứ gì đó.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{冬|ふゆ}{休|やす}みはどこか{行|い}きましたか？',
            meaning: { vi: 'Nghỉ đông anh/chị có đi đâu không?' },

            dialogueGroup: 'qa-13-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい。{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きました。',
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
          ja: 'ご{家|か}{族|ぞく}は{何|なん}{人|にん}ですか？',
          meaning: { vi: 'Gia đình anh/chị có mấy người ạ?' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{注|ちゅう}{文|もん}は？',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Anh/Chị dùng món gì ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Gia đình anh/chị có khỏe không ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{主|しゅ}{人|じん}はどこですか？',
          distractors: ['お', 'の', 'も'],
          meaning: { vi: 'Chồng chị đang ở đâu ạ?' }
        }
      ],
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
            ja: '{牛|ぎゅう}どんをお{願|ねが}いします。',
            meaning: { vi: 'Cho tôi một bát cơm phủ thịt bò.' },

            dialogueGroup: 'qa-13-5-1',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    }
  ]
};
