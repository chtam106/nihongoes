import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 13 (欲しい, 〜たい, purpose に, どこか/何か). */
export const n5Lesson13: Lesson = {
  id: 'lesson-13',
  number: 13,
  title: {
    en: 'I want to go to Japan',
    vi: 'Tôi muốn đi Nhật Bản'
  },
  focus: {
    en: 'Say what you want with 欲しい and 〜たい, and explain where you go with 〜に 行きます for a purpose.',
    vi: 'Nói muốn có gì với 欲しい và muốn làm gì với 〜たい, và nói đi đâu để làm gì bằng 〜に 行きます.'
  },
  vocab: [
    {
      word: '{遊|あそ}びます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to play, have fun, hang out (for sports use します: サッカーを します)',
        vi: 'chơi, đi chơi (chơi thể thao thì dùng します: サッカーを します)'
      }
    },
    {
      word: '{泳|およ}ぎます',
      partOfSpeech: 'verb',
      meaning: { en: 'to swim', vi: 'bơi' }
    },
    {
      word: '{迎|むか}えます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to pick up, to meet (友達を～: meet a friend)',
        vi: 'đón (友達を～: đón bạn bè)'
      }
    },
    {
      word: '{疲|つか}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'to get tired (state: つかれました)',
        vi: 'mệt (đang mệt thì nói つかれました)'
      }
    },
    {
      word: '{結|けっ}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to get married', vi: 'kết hôn, lập gia đình, cưới' }
    },
    {
      word: '{買|か}い{物|もの}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to shop', vi: 'mua sắm, mua hàng' }
    },
    {
      word: '{食|しょく}{事|じ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to have a meal', vi: 'ăn cơm, dùng bữa' }
    },
    {
      word: '{散|さん}{歩|ぽ}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take a walk (公園を～: walk in the park)',
        vi: 'đi dạo (公園を～: dạo ở công viên)'
      }
    },
    {
      word: '{大|たい}{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'tough, hard', vi: 'vất vả, khó khăn, khổ' }
    },
    {
      word: '{欲|ほ}しい',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to want (a thing)', vi: 'muốn có' }
    },
    {
      word: '{広|ひろ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'spacious, wide', vi: 'rộng' }
    },
    {
      word: '{狭|せま}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'narrow, cramped', vi: 'chật, hẹp' }
    },
    {
      word: 'プール',
      partOfSpeech: 'noun',
      meaning: { en: 'swimming pool', vi: 'pool - bể bơi' }
    },
    {
      word: '{川|かわ}',
      partOfSpeech: 'noun',
      meaning: { en: 'river', vi: 'sông' }
    },
    {
      word: '{美|び}{術|じゅつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'fine arts', vi: 'mỹ thuật' }
    },
    {
      word: '{釣|つ}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'fishing (～を します: go fishing)', vi: 'câu cá (～を します: đi câu)' }
    },
    {
      word: 'スキー',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'skiing (～を します: go skiing)',
        vi: 'ski - trượt tuyết (～を します: đi trượt)'
      }
    },
    {
      word: '{週|しゅう}{末|まつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'weekend', vi: 'cuối tuần' }
    },
    {
      word: 'お{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'New Year (お正月に: at New Year)',
        vi: 'Tết Dương lịch, năm mới (お正月に: vào dịp Tết)'
      }
    },
    {
      word: '{冬|ふゆ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: { en: 'winter break', vi: 'kỳ nghỉ đông' }
    },
    {
      word: '{夏|なつ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: { en: 'summer break', vi: 'kỳ nghỉ hè' }
    },
    {
      word: '～ごろ',
      partOfSpeech: 'suffix',
      meaning: {
        en: 'around (a specific time point)',
        vi: 'khoảng (một mốc thời gian, 3時ごろ: khoảng 3 giờ)'
      }
    },
    {
      word: '{何|なに}か',
      partOfSpeech: 'pronoun',
      meaning: { en: 'something', vi: 'một thứ gì đó (không nói rõ là gì)' }
    },
    {
      word: 'どこか',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'somewhere', vi: 'một nơi nào đó (không nói rõ là đâu)' }
    },
    {
      word: '{定|てい}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { en: 'set meal', vi: 'suất ăn (cơm, món chính, canh)' }
    },
    {
      word: '{牛|ぎゅう}どん',
      partOfSpeech: 'noun',
      meaning: { en: 'beef bowl', vi: 'bát cơm phủ thịt bò' }
    },
    {
      word: '{別|べつ}{々|べつ}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'separately', vi: 'riêng ra, tính riêng từng người' }
    }
  ],
  phrases: [
    {
      word: 'のどが {渇|かわ}きます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'I get thirsty. (のど: throat. Thirsty right now: のどが かわきました, the throat has already become dry)',
        vi: 'Khát nước. (のど: cổ họng. Đang khát thì nói のどが かわきました, vì cổ họng đã khô rồi)'
      }
    },
    {
      word: 'おなかが すきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'I get hungry. (おなか: stomach. Hungry right now: おなかが すきました, the stomach has already become empty)',
        vi: 'Đói bụng. (おなか: bụng. Đang đói thì nói おなかが すきました, vì bụng đã rỗng rồi)'
      }
    },
    {
      word: 'そう しましょう。',
      partOfSpeech: 'expression',
      meaning: { en: 'Let\u0027s do that.', vi: 'Vâng, làm vậy đi. (đồng ý với lời đề nghị)' }
    },
    {
      word: 'ええと',
      partOfSpeech: 'interjection',
      meaning: { en: 'Um..., let me see... (while thinking)', vi: 'À, ừm... (khi đang nghĩ)' }
    },
    {
      word: 'ご{注|ちゅう}{文|もん}は？',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Your order? (注文: an order for food)',
        vi: 'Anh/Chị dùng món gì ạ? (注文: việc gọi món)'
      }
    },
    {
      word: '{少|しょう}{々|しょう} お{待|ま}ちください。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Please wait a moment. (very polite, staff to customers; learn it as a set phrase)',
        vi: 'Xin vui lòng đợi một chút. (rất lịch sự, nhân viên nói với khách, học thuộc cả câu)'
      }
    },
    {
      word: '～で ございます。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Same meaning as です; staff use it in place of です to be very polite to customers. (1,680円です → 1,680円で ございます)',
        vi: 'Là ~ ạ. (nghĩa giống です, nhân viên dùng thay です để rất lịch sự với khách: 1,680円です → 1,680円で ございます)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson13-lunch',
      title: { en: 'Lunch at Tsuru-ya', vi: 'Ăn trưa ở Tsuru-ya' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'もう 12{時|じ}ですね。{昼|ひる}ごはんを {食|た}べに {行|い}きませんか。',
          meaning: {
            en: 'It is already 12. Shall we go for lunch?',
            vi: 'Đã 12 giờ rồi đấy. Anh có đi ăn trưa không?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{行|い}きましょう。',
          meaning: { en: 'Let\u0027s go.', vi: 'Đi thôi.' }
        },
        {
          speakerId: 'yamada',
          ja: 'どこへ {行|い}きますか。',
          meaning: { en: 'Where shall we go?', vi: 'Chúng ta đi đâu?' }
        },
        {
          speakerId: 'miller',
          ja: 'ええと……。きょうは {日|に}{本|ほん}{料|りょう}{理|り}が {食|た}べたいです。',
          meaning: {
            en: 'Um... Today I want to eat Japanese food.',
            vi: 'À... Hôm nay tôi muốn ăn món Nhật.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'じゃ、つるや へ {行|い}きましょう。',
          meaning: {
            en: 'Then let\u0027s go to Tsuru-ya.',
            vi: 'Thế thì chúng ta đến nhà hàng Tsuru-ya đi.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'ご{注|ちゅう}{文|もん}は？',
          meaning: { en: 'Your order?', vi: 'Các anh dùng gì ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{天|てん}ぷら{定|てい}{食|しょく}。',
          meaning: { en: 'Tempura set meal.', vi: 'Cho tôi suất tempura.' }
        },
        {
          speakerId: 'yamada',
          ja: '{牛|ぎゅう}どん。',
          meaning: { en: 'Beef bowl.', vi: 'Cho tôi bát cơm thịt bò.' }
        },
        {
          speakerId: 'staff',
          ja: '{天|てん}ぷら{定|てい}{食|しょく}と {牛|ぎゅう}どんですね。{少|しょう}{々|しょう} お{待|ま}ちください。',
          meaning: {
            en: 'One tempura set and one beef bowl. Please wait a moment.',
            vi: 'Một suất tempura và một bát cơm thịt bò ạ. Xin vui lòng đợi một chút.'
          }
        },
        {
          speakerId: 'staff',
          ja: '1,680{円|えん}で ございます。',
          meaning: { en: 'That is 1,680 yen.', vi: 'Hết 1.680 yen ạ.' }
        },
        {
          speakerId: 'miller',
          ja: 'すみません、{別|べつ}{々|べつ}に お{願|ねが}いします。',
          meaning: {
            en: 'Excuse me, please bill us separately.',
            vi: 'Xin lỗi, nhờ chị tính riêng ra cho ạ.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'はい。{天|てん}ぷら{定|てい}{食|しょく}は 980{円|えん}、{牛|ぎゅう}どんは 700{円|えん}です。',
          meaning: {
            en: 'Certainly. The tempura set is 980 yen; the beef bowl is 700 yen.',
            vi: 'Vâng. Suất tempura 980 yen, cơm thịt bò 700 yen.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson13-weekend',
      title: { en: 'Weekend plans', vi: 'Kế hoạch cuối tuần' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{週|しゅう}{末|まつ} {何|なに}を しますか。',
          meaning: { en: 'What will you do this weekend?', vi: 'Cuối tuần anh sẽ làm gì?' }
        },
        {
          speakerId: 'tom',
          ja: '{子|こ}どもと {神|こう}{戸|べ}へ {船|ふね}を {見|み}に {行|い}きます。',
          meaning: {
            en: 'I am going to Kobe with my child to look at boats.',
            vi: 'Tôi đi Kobe với con để ngắm thuyền.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいですね。{私|わたし}も どこか {行|い}きたいです。',
          meaning: {
            en: 'That sounds nice. I want to go somewhere too.',
            vi: 'Hay quá. Tôi cũng muốn đi đâu đó.'
          }
        },
        {
          speakerId: 'tom',
          ja: '{一|いっ}{緒|しょ}に {行|い}きませんか。',
          meaning: { en: 'Shall we go together?', vi: 'Đi cùng không?' }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、そう しましょう。',
          meaning: { en: 'Yes, let\u0027s do that.', vi: 'Ừ, vậy đi.' }
        }
      ]
    },
    {
      id: 'conv-lesson13-thirsty',
      title: { en: 'After a long meeting', vi: 'Sau cuộc họp dài' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'きょうは {何|なに}も したくないです。つかれました。',
          meaning: {
            en: 'I do not want to do anything today. I am tired.',
            vi: 'Hôm nay chẳng muốn làm gì cả. Mệt rồi.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{会|かい}{議|ぎ}は {大|たい}{変|へん}でしたね。',
          meaning: {
            en: 'I agree. The meeting was tough, was it not?',
            vi: 'Ừ nhỉ. Cuộc họp vất vả quá nhỉ.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'のどが かわきました。{何|なに}か {飲|の}みたいです。',
          meaning: {
            en: 'I am thirsty. I want to drink something.',
            vi: 'Khát rồi. Muốn uống thứ gì đó.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{喫|きっ}{茶|さ}{店|てん}へ {行|い}きましょう。',
          meaning: { en: 'Then let\u0027s go to a cafe.', vi: 'Vậy ra quán cà phê đi.' }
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
          meaning: { en: 'I want a new computer.', vi: 'Tôi muốn có một chiếc máy tính mới.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}は {友|とも}{達|だち}',
          answer: 'が',
          after: ' {欲|ほ}しいです。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'I want friends.', vi: 'Tôi muốn có bạn bè.' }
        },
        {
          before: '{今|いま} {何|なに}が いちばん ',
          answer: '{欲|ほ}しい',
          after: 'ですか。',
          distractors: ['{欲|ほ}しく', '{欲|ほ}しかった', '{欲|ほ}しくない'],
          meaning: { en: 'What do you want most now?', vi: 'Bây giờ bạn muốn có gì nhất?' }
        },
        {
          before: '「{子|こ}どもが {欲|ほ}しいですか。」「いいえ、',
          answer: '{欲|ほ}しくないです',
          after: '。」',
          distractors: ['{欲|ほ}しいです', '{欲|ほ}しいじゃ ありません', '{欲|ほ}しくなかったです'],
          meaning: {
            en: "Do you want children? - No, I don't.",
            vi: 'Bạn có muốn có con không? - Không, tôi không muốn.'
          }
        }
      ],
      highlights: ['が', '欲しい'],
      title: { en: 'Want a thing (欲しい)', vi: 'Muốn có (欲しい)' },
      explanation: {
        en: "To want a thing, use N が {欲|ほ}しい; to want to do something, use V-たい (point 2). {欲|ほ}しい conjugates like an i-adjective: {欲|ほ}しくないです (do not want). Usually for your own wants or asking the listener - not a third person's desire.",
        vi: 'Muốn có vật gì thì dùng N が {欲|ほ}しい, còn muốn làm gì thì dùng V-たい (điểm 2). {欲|ほ}しい chia như tính từ い: không muốn có là {欲|ほ}しくないです. Thường dùng cho bản thân hoặc để hỏi người đối diện, không dùng để nói mong muốn của người thứ ba.'
      },

      examples: [
        {
          ja: '{私|わたし}は {友|とも}{達|だち}が {欲|ほ}しいです。',
          meaning: { en: 'I want friends.', vi: 'Tôi muốn có bạn bè.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{今|いま} {何|なに}が いちばん {欲|ほ}しいですか。',
            meaning: {
              en: 'What do you want most right now?',
              vi: 'Bây giờ anh/chị muốn cái gì nhất?'
            },

            dialogueGroup: 'qa-13-1-1'
          },
          {
            ja: '{新|あたら}しい パソコンが {欲|ほ}しいです。',
            meaning: { en: 'I want a new computer.', vi: 'Tôi muốn có máy tính mới.' },

            dialogueGroup: 'qa-13-1-1'
          },
          {
            ja: '{子|こ}どもが {欲|ほ}しいですか。',
            meaning: { en: 'Do you want children?', vi: 'Anh/chị muốn có con không?' },

            dialogueGroup: 'qa-13-1-2'
          },
          {
            ja: 'いいえ、{欲|ほ}しくないです。',
            meaning: { en: 'No, I do not want to.', vi: 'Không, tôi không muốn.' },

            dialogueGroup: 'qa-13-1-2'
          }
        ]
      }
    },
    {
      pattern: 'V-stem + たい',
      flashcardSentences: [
        {
          ja: '{冷|つめ}たい ビールを {飲|の}みたいです。',
          meaning: { en: 'I want to drink a cold beer.', vi: 'Tôi muốn uống bia lạnh.' }
        },
        {
          ja: 'きょうは どこへも {行|い}きたくないです。',
          meaning: {
            en: "I don't want to go anywhere today.",
            vi: 'Hôm nay tôi không muốn đi đâu cả.'
          }
        }
      ],
      clozes: [
        {
          before: '{沖|おき}{縄|なわ}へ ',
          answer: '{行|い}きたい',
          after: 'です。',
          distractors: ['{行|い}きたくない', '{行|い}きます', '{行|い}くたい'],
          meaning: { en: 'I want to go to Okinawa.', vi: 'Tôi muốn đi Okinawa.' }
        },
        {
          before: 'つかれましたから、{何|なに}も ',
          answer: 'したくない',
          after: 'です。',
          distractors: ['したい', 'したかった', 'しないたい'],
          meaning: {
            en: "I'm tired, so I don't want to do anything.",
            vi: 'Vì mệt nên tôi không muốn làm gì cả.'
          }
        },
        {
          before: '{神|こう}{戸|べ}で {何|なに}を ',
          answer: '{買|か}いたい',
          after: 'ですか。',
          distractors: ['{買|か}うたい', '{買|か}いたくない', '{買|か}いました'],
          meaning: { en: 'What do you want to buy in Kobe?', vi: 'Bạn muốn mua gì ở Kobe?' }
        }
      ],
      highlights: ['たい'],
      title: { en: 'Want to do (〜たい)', vi: 'Muốn làm (〜たい)' },
      explanation: {
        en: 'Drop ます and add たい to say you want to do something. The object can take を or が. Conjugates like an i-adjective: {食|た}べたいです (want to eat) → {食|た}べたくないです (do not want to eat). For your own wants or asking the listener.\nTo offer or invite, do not ask 〜たいですか or {欲|ほ}しいですか; say 〜ませんか (lesson 6) or いかがですか (lesson 8): コーヒーを {飲|の}みませんか.',
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い: {食|た}べたいです (muốn ăn) → {食|た}べたくないです (không muốn ăn). Dùng cho bản thân hoặc hỏi người đối diện.\nKhi mời thì không hỏi 〜たいですか hay {欲|ほ}しいですか, mà nói 〜ませんか (bài 6) hoặc いかがですか (bài 8): コーヒーを {飲|の}みませんか.'
      },

      examples: [
        {
          ja: '{沖|おき}{縄|なわ}へ {行|い}きたいです。',
          meaning: { en: 'I want to go to Okinawa.', vi: 'Tôi muốn đi Okinawa.' }
        },
        {
          ja: 'てんぷらを {食|た}べたいです。',
          meaning: { en: 'I want to eat tempura.', vi: 'Tôi muốn ăn tempura.' }
        },
        {
          ja: 'つかれましたから、{何|なに}も したくないです。',
          meaning: {
            en: 'I am tired, so I do not want to do anything.',
            vi: 'Mệt nên tôi không muốn làm gì cả.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{神|こう}{戸|べ}で {何|なに}を {買|か}いたいですか。',
            meaning: { en: 'What do you want to buy in Kobe?', vi: 'Anh/chị muốn mua gì ở Kobe?' },

            dialogueGroup: 'qa-13-2-1'
          },
          {
            ja: '{靴|くつ}を {買|か}いたいです。',
            meaning: { en: 'I want to buy shoes.', vi: 'Tôi muốn mua giày.' },

            dialogueGroup: 'qa-13-2-1'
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
            en: "I'm going to the department store to buy shoes. (everyday way to give the purpose of going)",
            vi: 'Tôi đi cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)'
          }
        },
        {
          ja: '{公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きます。',
          meaning: { en: 'I go to the park for a walk.', vi: 'Tôi đi công viên để đi dạo.' }
        }
      ],

      clozes: [
        {
          before: '{神|こう}{戸|べ}へ {買|か}い{物|もの}',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: { en: 'I am going to Kobe to shop.', vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          before: '{日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}',
          answer: 'に',
          after: ' {来|き}ました。',
          distractors: ['で', 'を', 'へ'],
          meaning: { en: 'I came to Japan to study art.', vi: 'Tôi đến Nhật Bản để học mỹ thuật.' }
        },
        {
          before: 'デパートへ {靴|くつ}を {買|か}い',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: {
            en: 'I am going to the department store to buy shoes.',
            vi: 'Tôi đi cửa hàng bách hóa để mua giày.'
          }
        }
      ],
      highlights: ['へ', 'に', '行きます', '来ます', '帰ります'],
      title: { en: 'Go for a purpose (〜に)', vi: 'Đi để làm gì (〜に)' },
      explanation: {
        en: 'Put the purpose + に before {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Verb: drop ます, add に ({見|み}ます → {見|み}に).\n- Noun: add に (スキーに). With 〜します nouns ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), drop します.\nTo ask the purpose: {何|なに}を しに {行|い}きますか (what are you going to do there?).',
        vi: 'Đặt mục đích + に trước {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Động từ: bỏ ます, thêm に ({見|み}ます → {見|み}に).\n- Danh từ: thêm に (スキーに). Với danh từ 〜します ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), bỏ します.\nHỏi mục đích: {何|なに}を しに {行|い}きますか (đi để làm gì?).'
      },

      examples: [
        {
          ja: '{神|こう}{戸|べ}へ {買|か}い{物|もの}に {行|い}きます。',
          meaning: { en: 'I go to Kobe to shop.', vi: 'Tôi đi Kobe để mua sắm.' }
        },
        {
          ja: '{川|かわ}へ {泳|およ}ぎに {行|い}きます。',
          meaning: { en: 'I go to the river to swim.', vi: 'Tôi đi ra sông để bơi.' }
        },
        {
          ja: '{日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}に {来|き}ました。',
          meaning: {
            en: 'I came to Japan to study art.',
            vi: 'Tôi đến Nhật để học mỹ thuật.'
          }
        },
        {
          ja: 'あした {京|きょう}{都|と}の お{祭|まつ}りに {行|い}きます。',
          meaning: {
            en: 'Tomorrow I am going to Kyoto for the festival.',
            vi: 'Ngày mai tôi đi Kyoto xem lễ hội.'
          }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: {
            en: 'During winter break I went to Hokkaido to ski.',
            vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.'
          }
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',
      flashcardSentences: [
        {
          ja: '{何|なに}か {食|た}べたいです。',
          meaning: { en: 'I want to eat something.', vi: 'Tôi muốn ăn gì đó.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び} どこか {行|い}きましたか。',
          meaning: {
            en: 'Did you go anywhere on Sunday?',
            vi: 'Chủ nhật bạn có đi đâu không?'
          }
        },
        {
          ja: 'はい、デパートへ {行|い}きました。',
          meaning: {
            en: 'Yes, I went to a department store. (answer to "Did you go anywhere on Sunday?")',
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
          meaning: {
            en: "I'm thirsty, so I want to drink something.",
            vi: 'Vì khát nên tôi muốn uống thứ gì đó.'
          }
        },
        {
          before: '{冬|ふゆ}{休|やす}みは ',
          answer: 'どこか',
          after: ' {行|い}きましたか。',
          distractors: ['どこ', 'どこも', '{何|なに}か'],
          meaning: {
            en: 'Did you go anywhere during the winter holidays?',
            vi: 'Kỳ nghỉ đông bạn có đi đâu không?'
          }
        },
        {
          before: '「{何|なに}か {食|た}べますか。」「いいえ、',
          answer: '{何|なに}も',
          after: ' {食|た}べたくないです。」',
          distractors: ['{何|なに}か', '{何|なに}', 'どこも'],
          meaning: {
            en: "Will you eat something? - No, I don't want to eat anything.",
            vi: 'Bạn có ăn thứ gì đó không? - Không, tôi không muốn ăn gì cả.'
          }
        }
      ],
      highlights: ['どこか', '何か'],
      title: { en: 'Somewhere / something (どこか / 何か)', vi: 'Nơi nào đó / thứ gì đó' },
      explanation: {
        en: 'どこか means somewhere; {何|なに}か means something. Particles へ and を are often dropped after them.\nどこか {行|い}きましたか asks whether you went anywhere, so answer はい or いいえ. どこへ {行|い}きましたか asks where you went, so answer with a place.',
        vi: 'どこか nghĩa là một nơi nào đó, {何|なに}か nghĩa là một thứ gì đó, khi không nói rõ là đâu, là gì. Trợ từ へ và を thường được lược bỏ sau chúng.\nどこか {行|い}きましたか hỏi "có đi đâu không", trả lời はい hoặc いいえ. Còn どこへ {行|い}きましたか hỏi "đã đi đâu", phải trả lời tên nơi chốn.'
      },

      examples: [
        {
          ja: 'のどが かわきましたから、{何|なに}か {飲|の}みたいです。',
          meaning: {
            en: 'I am thirsty, so I want to drink something.',
            vi: 'Khát nên tôi muốn uống thứ gì đó.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{冬|ふゆ}{休|やす}みは どこか {行|い}きましたか。',
            meaning: {
              en: 'Did you go anywhere during winter break?',
              vi: 'Nghỉ đông anh/chị có đi đâu không?'
            },

            dialogueGroup: 'qa-13-4-1'
          },
          {
            ja: 'はい。{北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
            meaning: {
              en: 'Yes. I went skiing in Hokkaido.',
              vi: 'Có. Tôi đã đi Hokkaido trượt tuyết.'
            },

            dialogueGroup: 'qa-13-4-1'
          }
        ]
      }
    },
    {
      pattern: 'ご～',
      flashcardSentences: [
        {
          ja: 'ご{家|か}{族|ぞく}は {何|なん}{人|にん}ですか。',
          meaning: {
            en: 'How many people are in your family? (polite question)',
            vi: 'Gia đình bạn có mấy người? (hỏi lịch sự)'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{注|ちゅう}{文|もん}は？',
          distractors: ['お', 'の', 'も'],
          meaning: { en: 'What would you like to order?', vi: 'Anh/chị dùng món gì ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
          distractors: ['お', 'の', 'も'],
          meaning: { en: 'How is your family?', vi: 'Gia đình anh/chị có khỏe không ạ?' }
        },
        {
          before: '',
          answer: 'ご',
          after: '{主|しゅ}{人|じん}は どこですか。',
          distractors: ['お', 'の', 'も'],
          meaning: { en: 'Where is your husband?', vi: 'Chồng chị đang ở đâu ạ?' }
        }
      ],
      highlights: ['ご'],
      title: { en: 'Polite prefix (ご～)', vi: 'Tiền tố lịch sự (ご～)' },
      explanation: {
        en: 'Attach ご before certain words to speak politely about the listener or what belongs to them: ご{注|ちゅう}{文|もん} (your order), ご{家|か}{族|ぞく} (your family). Other words take お: お{国|くに}, お{仕|し}{事|ごと}. Learn each word with its prefix, and do not use them for your own name, family or work. Words that always carry お or ご, like お{茶|ちゃ}, お{金|かね} and ごはん, are fine for anyone.',
        vi: 'Gắn ご trước một số từ để nói lịch sự về người nghe hoặc những gì của họ: ご{注|ちゅう}{文|もん} (món anh/chị gọi), ご{家|か}{族|ぞく} (gia đình anh/chị). Có từ lại dùng お: お{国|くに}, お{仕|し}{事|ごと}. Từ nào đi với ご hay お thì học theo từng từ, và không dùng khi nói về tên, gia đình, công việc của chính mình. Những từ luôn có sẵn お hay ご như お{茶|ちゃ}, お{金|かね}, ごはん thì ai cũng dùng được.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'ご{注|ちゅう}{文|もん}は？',
            meaning: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' },

            dialogueGroup: 'qa-13-5-1'
          },
          {
            ja: '{牛|ぎゅう}どんを お{願|ねが}いします。',
            meaning: { en: 'A beef bowl, please.', vi: 'Cho tôi bát cơm phủ thịt bò.' },

            dialogueGroup: 'qa-13-5-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson13-japan',
      title: { en: 'Weekend', vi: 'Cuối tuần' },
      titleJa: '{週|しゅう}{末|まつ}',
      lines: [
        {
          ja: '{私|わたし}は {日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}に {来|き}ました。',
          meaning: { en: 'I came to Japan to study art.', vi: 'Tôi đến Nhật để học mỹ thuật.' }
        },
        {
          ja: '{週|しゅう}{末|まつ}は {美|び}{術|じゅつ}{館|かん}へ {行|い}きたいです。',
          meaning: {
            en: 'This weekend I want to go to an art museum.',
            vi: 'Cuối tuần tôi muốn đi bảo tàng mỹ thuật.'
          }
        },
        {
          ja: '{新|あたら}しい {絵|え}の {本|ほん}も {欲|ほ}しいです。',
          meaning: {
            en: 'I also want a new art book.',
            vi: 'Tôi cũng muốn có một quyển sách mới về hội họa.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What did the writer come to study?',
            vi: 'Người viết đến Nhật để học gì?'
          },
          ja: '{何|なん}の {勉|べん}{強|きょう}に {来|き}ましたか。',
          choices: [
            { id: 'a', label: { en: 'Art', vi: 'Mỹ thuật' }, ja: '{美|び}{術|じゅつ}' },
            { id: 'b', label: { en: 'Japanese', vi: 'Tiếng Nhật' }, ja: '{日|に}{本|ほん}{語|ご}' },
            { id: 'c', label: { en: 'English', vi: 'Tiếng Anh' }, ja: '{英|えい}{語|ご}' },
            {
              id: 'd',
              label: { en: 'Japanese cooking', vi: 'Món ăn Nhật' },
              ja: '{日|に}{本|ほん}{料|りょう}{理|り}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Where does the writer want to go this weekend?',
            vi: 'Cuối tuần người viết muốn đi đâu?'
          },
          ja: '{週|しゅう}{末|まつ}は どこへ {行|い}きたいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'An art museum', vi: 'Bảo tàng mỹ thuật' },
              ja: '{美|び}{術|じゅつ}{館|かん}'
            },
            {
              id: 'b',
              label: { en: 'A department store', vi: 'Cửa hàng bách hóa' },
              ja: 'デパート'
            },
            { id: 'c', label: { en: 'A pool', vi: 'Bể bơi' }, ja: 'プール' },
            { id: 'd', label: { en: 'A river', vi: 'Sông' }, ja: '{川|かわ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What does the writer want?', vi: 'Người viết muốn có gì?' },
          ja: '{何|なに}が {欲|ほ}しいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'A new art book', vi: 'Sách hội họa mới' },
              ja: '{新|あたら}しい {絵|え}の {本|ほん}'
            },
            {
              id: 'b',
              label: { en: 'A new car', vi: 'Xe ô tô mới' },
              ja: '{新|あたら}しい {車|くるま}'
            },
            {
              id: 'c',
              label: { en: 'A new computer', vi: 'Máy tính mới' },
              ja: '{新|あたら}しい パソコン'
            },
            {
              id: 'd',
              label: { en: 'A new camera', vi: 'Máy ảnh mới' },
              ja: '{新|あたら}しい カメラ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-winter',
      title: { en: 'Winter break', vi: 'Nghỉ đông' },
      titleJa: '{冬|ふゆ}{休|やす}み',
      lines: [
        {
          ja: '{冬|ふゆ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: {
            en: 'During winter break I went to Hokkaido to ski.',
            vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.'
          }
        },
        {
          ja: 'とても {楽|たの}しかったです。そして、{食|た}べ{物|もの}も おいしかったです。',
          meaning: {
            en: 'It was a lot of fun, and the food was good too.',
            vi: 'Rất vui, đồ ăn cũng ngon.'
          }
        },
        {
          ja: '{夏|なつ}{休|やす}みは {沖|おき}{縄|なわ}へ {泳|およ}ぎに {行|い}きたいです。',
          meaning: {
            en: 'In the summer break I want to go to Okinawa to swim.',
            vi: 'Nghỉ hè tôi muốn đi Okinawa để bơi.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Where did the writer go during winter break?',
            vi: 'Nghỉ đông người viết đã đi đâu?'
          },
          ja: '{冬|ふゆ}{休|やす}みに どこへ {行|い}きましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            { id: 'b', label: { en: 'Okinawa', vi: 'Okinawa' }, ja: '{沖|おき}{縄|なわ}' },
            { id: 'c', label: { en: 'Kobe', vi: 'Kobe' }, ja: '{神|こう}{戸|べ}' },
            { id: 'd', label: { en: 'Kyoto', vi: 'Kyoto' }, ja: '{京|きょう}{都|と}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What did the writer go to Hokkaido to do?',
            vi: 'Người viết đã đi Hokkaido để làm gì?'
          },
          ja: '{北|ほっ}{海|かい}{道|どう}へ {何|なに}を しに {行|い}きましたか。',
          choices: [
            { id: 'a', label: { en: 'Skiing', vi: 'Trượt tuyết' }, ja: 'スキー' },
            { id: 'b', label: { en: 'Shopping', vi: 'Mua sắm' }, ja: '{買|か}い{物|もの}' },
            { id: 'c', label: { en: 'Fishing', vi: 'Câu cá' }, ja: '{釣|つ}り' },
            {
              id: 'd',
              label: { en: 'Cherry blossom viewing', vi: 'Ngắm hoa anh đào' },
              ja: 'お{花|はな}{見|み}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'Where does the writer want to go in the summer break?',
            vi: 'Nghỉ hè người viết muốn đi đâu?'
          },
          ja: '{夏|なつ}{休|やす}みは どこへ {行|い}きたいですか。',
          choices: [
            { id: 'a', label: { en: 'Okinawa', vi: 'Okinawa' }, ja: '{沖|おき}{縄|なわ}' },
            {
              id: 'b',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            { id: 'c', label: { en: 'Tokyo', vi: 'Tokyo' }, ja: '{東|とう}{京|きょう}' },
            { id: 'd', label: { en: 'Osaka', vi: 'Osaka' }, ja: '{大|おお}{阪|さか}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-park',
      title: { en: 'The park', vi: 'Công viên' },
      titleJa: '{公|こう}{園|えん}',
      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{家|か}{族|ぞく}と {公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きました。',
          meaning: {
            en: 'On Sunday I went to the park for a walk with my family.',
            vi: 'Chủ nhật tôi đã cùng gia đình đi dạo ở công viên.'
          }
        },
        {
          ja: '{公|こう}{園|えん}は とても {広|ひろ}かったです。そして、きれいでした。',
          meaning: {
            en: 'The park was very spacious, and it was beautiful.',
            vi: 'Công viên rất rộng và đẹp.'
          }
        },
        {
          ja: '{子|こ}どもは プールで {遊|あそ}びました。',
          meaning: { en: 'The children played in the pool.', vi: 'Bọn trẻ đã chơi ở bể bơi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When did they go to the park?', vi: 'Họ đã đi công viên khi nào?' },
          ja: 'いつ {公|こう}{園|えん}へ {行|い}きましたか。',
          choices: [
            { id: 'a', label: { en: 'Sunday', vi: 'Chủ nhật' }, ja: '{日|にち}{曜|よう}{日|び}' },
            { id: 'b', label: { en: 'Monday', vi: 'Thứ hai' }, ja: '{月|げつ}{曜|よう}{日|び}' },
            { id: 'c', label: { en: 'Saturday', vi: 'Thứ bảy' }, ja: '{土|ど}{曜|よう}{日|び}' },
            {
              id: 'd',
              label: { en: 'New Year', vi: 'Tết Dương lịch' },
              ja: 'お{正|しょう}{月|がつ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How was the park?', vi: 'Công viên thế nào?' },
          ja: '{公|こう}{園|えん}は どうでしたか。',
          choices: [
            { id: 'a', label: { en: 'It was spacious', vi: 'Rộng' }, ja: '{広|ひろ}かったです' },
            { id: 'b', label: { en: 'It was cramped', vi: 'Chật' }, ja: '{狭|せま}かったです' },
            {
              id: 'c',
              label: { en: 'It was not beautiful', vi: 'Không đẹp' },
              ja: 'きれいじゃ ありませんでした'
            },
            { id: 'd', label: { en: 'It was cold', vi: 'Lạnh' }, ja: '{寒|さむ}かったです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where did the children play?', vi: 'Bọn trẻ chơi ở đâu?' },
          ja: '{子|こ}どもは どこで {遊|あそ}びましたか。',
          choices: [
            { id: 'a', label: { en: 'In the pool', vi: 'Bể bơi' }, ja: 'プール' },
            { id: 'b', label: { en: 'At the river', vi: 'Sông' }, ja: '{川|かわ}' },
            { id: 'c', label: { en: 'At home', vi: 'Ở nhà' }, ja: 'うち' },
            { id: 'd', label: { en: 'At school', vi: 'Ở trường' }, ja: '{学|がっ}{校|こう}' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'In town', vi: 'Trong khu phố' },
      includeInQuiz: false,
      intro: {
        en: 'Public buildings and shops you might visit or ask about.',
        vi: 'Cơ quan công cộng và cửa hàng thường gặp trong khu phố.'
      },
      items: [
        {
          word: '{博|はく}{物|ぶつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'museum', vi: 'bảo tàng' }
        },
        {
          word: '{美|び}{術|じゅつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'art museum', vi: 'bảo tàng mỹ thuật' }
        },
        {
          word: '{図|と}{書|しょ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'library', vi: 'thư viện' }
        },
        {
          word: '{映|えい}{画|が}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'movie theater', vi: 'rạp chiếu phim' }
        },
        {
          word: '{公|こう}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { en: 'park', vi: 'công viên' }
        },
        {
          word: '{遊|ゆう}{園|えん}{地|ち}',
          partOfSpeech: 'noun',
          meaning: { en: 'amusement park', vi: 'công viên giải trí' }
        },
        {
          word: 'お{寺|てら}',
          partOfSpeech: 'noun',
          meaning: { en: 'Buddhist temple', vi: 'chùa' }
        },
        {
          word: '{神|じん}{社|じゃ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Shinto shrine', vi: 'đền thờ đạo Thần' }
        },
        {
          word: '{大|だい}{学|がく}',
          partOfSpeech: 'noun',
          meaning: { en: 'university', vi: 'trường đại học' }
        },
        {
          word: '{警|けい}{察|さつ}{署|しょ}',
          partOfSpeech: 'noun',
          meaning: { en: 'police station', vi: 'đồn cảnh sát' }
        },
        {
          word: '{交|こう}{番|ばん}',
          partOfSpeech: 'noun',
          meaning: { en: 'police box', vi: 'bốt cảnh sát' }
        },
        {
          word: 'コンビニ',
          partOfSpeech: 'noun',
          meaning: { en: 'convenience store', vi: 'convenience store - cửa hàng tiện lợi' }
        },
        {
          word: 'スーパー',
          partOfSpeech: 'noun',
          meaning: { en: 'supermarket', vi: 'supermarket - siêu thị' }
        },
        {
          word: 'デパート',
          partOfSpeech: 'noun',
          meaning: { en: 'department store', vi: 'department store - cửa hàng bách hóa' }
        },
        {
          word: '{喫|きっ}{茶|さ}{店|てん}',
          partOfSpeech: 'noun',
          meaning: { en: 'coffee shop, cafe', vi: 'quán giải khát' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'つるや',
          partOfSpeech: 'noun',
          meaning: { en: 'Tsuru-ya (fictional restaurant)', vi: 'Nhà hàng Tsuru-ya (giả định)' }
        }
      ]
    }
  ]
};
