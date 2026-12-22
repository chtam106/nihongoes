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
        en: 'to play games or sports, have fun',
        vi: 'chơi trò chơi, chơi thể thao, đi chơi'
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
      meaning: { en: 'to pick up, to meet (someone arriving)', vi: 'đón (người)' }
    },
    {
      word: '{疲|つか}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'to get tired (state: つかれました)',
        vi: 'mệt (trạng thái: つかれました)'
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
      meaning: { en: 'New Year', vi: 'Tết Dương lịch, năm mới' }
    },
    {
      word: '～ごろ',
      partOfSpeech: 'suffix',
      meaning: {
        en: 'around (a specific time point)',
        vi: 'khoảng (một mốc thời gian cụ thể)'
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
    }
  ],
  phrases: [
    {
      word: 'のどが {渇|かわ}きます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'I get thirsty. (state: のどが かわきました)',
        vi: 'Khát. (trạng thái: のどが かわきました)'
      }
    },
    {
      word: 'おなかが すきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: {
        en: 'I get hungry. (state: おなかが すきました)',
        vi: 'Đói. (trạng thái: おなかが すきました)'
      }
    },
    {
      word: 'そう しましょう。',
      partOfSpeech: 'expression',
      meaning: { en: 'Let\u0027s do that.', vi: 'Nhất trí. / Hãy làm vậy đi.' }
    },
    {
      word: 'ご{注|ちゅう}{文|もん}は？',
      partOfSpeech: 'expression',
      meaning: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' }
    },
    {
      word: '{定|てい}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { en: 'set meal', vi: 'cơm suất' }
    },
    {
      word: '{牛|ぎゅう}どん',
      partOfSpeech: 'noun',
      meaning: { en: 'beef bowl', vi: 'cơm thịt bò (gyudon)' }
    },
    {
      word: '{少|しょう}{々|しょう} お{待|ま}ちください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please wait a moment.', vi: 'Xin vui lòng đợi một chút.' }
    },
    {
      word: '～で ございます。',
      partOfSpeech: 'expression',
      meaning: { en: 'Polite form of です.', vi: 'Cách nói lịch sự của です.' }
    },
    {
      word: '{別|べつ}{々|べつ}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'separately', vi: 'riêng, riêng ra' }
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
          ja: 'もう 12{時|じ}ですね。ランチに {行|い}きませんか。',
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
          meaning: { en: 'Tempura set meal.', vi: 'Tôi ăn cơm suất tempura.' }
        },
        {
          speakerId: 'yamada',
          ja: '{牛|ぎゅう}どん。',
          meaning: { en: 'Beef bowl.', vi: 'Tôi ăn cơm thịt bò.' }
        },
        {
          speakerId: 'staff',
          ja: '{天|てん}ぷら{定|てい}{食|しょく}と {牛|ぎゅう}どんですね。{少|しょう}{々|しょう} お{待|ま}ちください。',
          meaning: {
            en: 'One tempura set and one beef bowl. Please wait a moment.',
            vi: 'Hai anh dùng cơm suất tempura và cơm thịt bò nhỉ? Xin vui lòng đợi một chút.'
          }
        },
        {
          speakerId: 'staff',
          ja: '1,680{円|えん}です。',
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
            vi: 'Vâng. Cơm suất tempura 980 yen, cơm thịt bò 700 yen.'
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
            vi: 'Tôi đi đến Kobe với con để ngắm thuyền.'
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
          meaning: { en: 'Yes, let\u0027s do that.', vi: 'Ừ, nhất trí.' }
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
        en: "Use が with {欲|ほ}しい to say you want something. It conjugates like an i-adjective. Usually for your own wants or asking the listener - not a third person's desire.",
        vi: 'Dùng が với {欲|ほ}しい để nói muốn có gì. Chia như tính từ い. Thường dùng cho bản thân hoặc để hỏi người đối diện, không dùng để nói mong muốn của người thứ ba.'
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
          meaning: { en: 'I want to go to Okinawa.', vi: 'Tôi muốn đi đến Okinawa.' }
        },
        {
          before: 'おなかが {痛|いた}いですから、{何|なに}も ',
          answer: '{食|た}べたくない',
          after: 'です。',
          distractors: ['{食|た}べたい', '{食|た}べたかった', '{食|た}べないたい'],
          meaning: {
            en: "I have a stomachache, so I don't want to eat anything.",
            vi: 'Vì đau bụng nên tôi không muốn ăn gì cả.'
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
        en: 'Drop ます and add たい to say you want to do something. The object can take を or が. Conjugates like an i-adjective ({食|た}べたくない). For your own wants or asking the listener.',
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い ({食|た}べたくない). Dùng cho bản thân hoặc hỏi người đối thoại.'
      },

      examples: [
        {
          ja: '{沖|おき}{縄|なわ}へ {行|い}きたいです。',
          meaning: { en: 'I want to go to Okinawa.', vi: 'Tôi muốn đi đến Okinawa.' }
        },
        {
          ja: 'てんぷらを {食|た}べたいです。',
          meaning: { en: 'I want to eat tempura.', vi: 'Tôi muốn ăn tempura.' }
        },
        {
          ja: 'おなかが {痛|いた}いですから、{何|なに}も {食|た}べたくないです。',
          meaning: {
            en: 'My stomach hurts, so I do not want to eat anything.',
            vi: 'Đau bụng nên tôi không muốn ăn gì.'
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
            vi: 'Tôi đi đến cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)'
          }
        },
        {
          ja: '{公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きます。',
          meaning: { en: 'I go to the park for a walk.', vi: 'Tôi đi đến công viên để đi dạo.' }
        }
      ],

      clozes: [
        {
          before: '{神|こう}{戸|べ}へ {買|か}い{物|もの}',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'へ'],
          meaning: { en: 'I am going to Kobe to shop.', vi: 'Tôi đi đến Kobe để mua sắm.' }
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
            vi: 'Tôi đi đến cửa hàng bách hóa để mua giày.'
          }
        }
      ],
      highlights: ['へ', 'に', '行きます', '来ます', '帰ります'],
      title: { en: 'Go for a purpose (〜に)', vi: 'Đi để làm gì (〜に)' },
      explanation: {
        en: 'Use verb stem + に or a noun + に before {行|い}きます/{来|き}ます/{帰|かえ}ります to state your purpose. With 〜します nouns ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), drop します.',
        vi: 'Dùng gốc động từ + に hoặc danh từ + に trước {行|い}きます/{来|き}ます/{帰|かえ}ります để nói mục đích. Với danh từ 〜します ({買|か}い{物|もの}, {食|しょく}{事|じ}, {散|さん}{歩|ぽ}), bỏ します.'
      },

      examples: [
        {
          ja: '{神|こう}{戸|べ}へ {買|か}い{物|もの}に {行|い}きます。',
          meaning: { en: 'I go to Kobe to shop.', vi: 'Tôi đi đến Kobe để mua sắm.' }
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
            vi: 'Ngày mai tôi đi đến Kyoto xem lễ hội.'
          }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: {
            en: 'During winter break I went to Hokkaido to ski.',
            vi: 'Nghỉ đông tôi đi đến Hokkaido trượt tuyết.'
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
          meaning: { en: 'Did you go anywhere on Sunday?', vi: 'Chủ nhật bạn có đi đâu không?' }
        },
        {
          ja: 'はい、デパートへ {行|い}きました。',
          meaning: {
            en: 'Yes, I went to a department store. (answer to "Did you go anywhere on Sunday?")',
            vi: 'Có, tôi đã đi đến cửa hàng bách hóa. (trả lời câu "Chủ nhật bạn có đi đâu không?")'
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
        en: 'どこか means somewhere; {何|なに}か means something. Particles へ and を are often dropped after them.',
        vi: 'どこか nghĩa là một nơi nào đó, {何|なに}か nghĩa là một thứ gì đó, khi không nói rõ là đâu, là gì. Trợ từ へ và を thường được lược bỏ sau chúng.'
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
              vi: 'Có. Tôi đi đến Hokkaido trượt tuyết.'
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
          ja: 'ご{住|じゅう}{所|しょ}は どちらですか。',
          meaning: {
            en: 'What is your address? (polite question)',
            vi: 'Địa chỉ của bạn ở đâu? (hỏi lịch sự)'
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
        en: 'Attach ご before certain words in polite service settings (ご{注|ちゅう}{文|もん}, ご{連|れん}{絡|らく}). It shows respect toward the listener or their belongings.',
        vi: 'Gắn ご trước một số từ trong tình huống phục vụ lịch sự (ご{注|ちゅう}{文|もん}, ご{連|れん}{絡|らく}). Thể hiện kính trọng đối với người nghe hoặc đồ của họ.'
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
            ja: '{少|しょう}{々|しょう} お{待|ま}ちください。',
            meaning: { en: 'Please wait a moment.', vi: 'Xin vui lòng đợi một chút.' },

            dialogueGroup: 'qa-13-5-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson13-japan',
      title: { en: 'Why I came to Japan', vi: 'Vì sao đến Nhật' },
      titleJa: '{日|に}{本|ほん}へ {来|き}た {理|り}{由|ゆう}',

      lines: [
        {
          ja: 'トムさんは {日|に}{本|ほん}へ {美|び}{術|じゅつ}の {勉|べん}{強|きょう}に {来|き}ました。',
          meaning: {
            en: 'Tom came to Japan to study art.',
            vi: 'Tom đến Nhật để học mỹ thuật.'
          }
        },
        {
          ja: '{週|しゅう}{末|まつ}は {美|び}{術|じゅつ}{館|かん}へ {行|い}きたいです。',
          meaning: {
            en: 'On weekends he wants to go to art museums.',
            vi: 'Cuối tuần anh ấy muốn đi bảo tàng mỹ thuật.'
          }
        },
        {
          ja: '{新|あたら}しい {絵|え}の {本|ほん}も {欲|ほ}しいです。',
          meaning: {
            en: 'He also wants a new book about painting.',
            vi: 'Anh ấy cũng muốn có sách vẽ mới.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Why did Tom come to Japan?', vi: 'Tom đến Nhật để làm gì?' },
          ja: 'トムさんは {何|なん}の {勉|べん}{強|きょう}に {来|き}ましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'To study art', vi: 'Học mỹ thuật' },
              ja: '{美|び}{術|じゅつ}'
            },
            { id: 'b', label: { en: 'To ski', vi: 'Trượt tuyết' }, ja: 'スキー' },
            {
              id: 'c',
              label: { en: 'To shop', vi: 'Mua sắm' },
              ja: '{買|か}い{物|もの}'
            },
            {
              id: 'd',
              label: { en: 'To swim', vi: 'Bơi' },
              ja: '{泳|およ}ぎ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Where does he want to go on weekends?',
            vi: 'Cuối tuần anh ấy muốn đi đâu?'
          },
          ja: '{週|しゅう}{末|まつ}は どこへ {行|い}きたいですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Art museums', vi: 'Bảo tàng mỹ thuật' },
              ja: '{美|び}{術|じゅつ}{館|かん}'
            },
            {
              id: 'b',
              label: { en: 'The airport', vi: 'Sân bay' },
              ja: '{空|くう}{港|こう}'
            },
            { id: 'c', label: { en: 'A pool', vi: 'Bể bơi' }, ja: 'プール' },
            {
              id: 'd',
              label: { en: 'A river', vi: 'Sông' },
              ja: '{川|かわ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What else does he want?', vi: 'Anh ấy còn muốn gì?' },
          ja: 'ほかに {何|なに}が {欲|ほ}しいですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A new art book', vi: 'Sách vẽ mới' },
              ja: '{新|あたら}しい {絵|え}の {本|ほん}'
            },
            {
              id: 'b',
              label: { en: 'A car', vi: 'Xe ô tô' },
              ja: '{車|くるま}'
            },
            {
              id: 'c',
              label: { en: 'Beef bowl', vi: 'Cơm thịt bò' },
              ja: '{牛|ぎゅう}{丼|どん}'
            },
            {
              id: 'd',
              label: { en: 'Ski equipment', vi: 'Đồ trượt tuyết' },
              ja: 'スキーの {道|どう}{具|ぐ}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-winter',
      title: { en: 'Winter break trip', vi: 'Chuyến đi nghỉ đông' },
      titleJa: '{冬|ふゆ}{休|やす}みの {旅|りょ}{行|こう}',

      lines: [
        {
          ja: 'マイさんは {冬|ふゆ}{休|やす}みに どこか {行|い}きましたか。',
          meaning: {
            en: 'Did Mai go anywhere during winter break?',
            vi: 'Mai có đi đâu trong nghỉ đông không?'
          }
        },
        {
          ja: 'はい。{北|ほっ}{海|かい}{道|どう}へ スキーに {行|い}きました。',
          meaning: {
            en: 'Yes. She went to Hokkaido to ski.',
            vi: 'Có. Cô ấy đi đến Hokkaido trượt tuyết.'
          }
        },
        {
          ja: 'とても {楽|たの}しかったです。{来|らい}{年|ねん}も {行|い}きたいです。',
          meaning: {
            en: 'It was very fun. She wants to go again next year too.',
            vi: 'Rất vui. Năm sau cô ấy cũng muốn đi.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Did Mai travel during winter break?',
            vi: 'Mai có đi chơi nghỉ đông không?'
          },
          ja: '{冬|ふゆ}{休|やす}みに どこか {行|い}きましたか。',

          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            },
            { id: 'd', label: { en: 'She stayed home', vi: 'Ở nhà' }, ja: 'うちに いました' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where did she go?', vi: 'Cô ấy đi đâu?' },
          ja: 'どこへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            {
              id: 'b',
              label: { en: 'Okinawa', vi: 'Okinawa' },
              ja: '{沖|おき}{縄|なわ}'
            },
            {
              id: 'c',
              label: { en: 'Kobe', vi: 'Kobe' },
              ja: '{神|こう}{戸|べ}'
            },
            {
              id: 'd',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What did she do there?', vi: 'Cô ấy làm gì ở đó?' },
          ja: 'そこで {何|なに}を しましたか。',

          choices: [
            { id: 'a', label: { en: 'Skiing', vi: 'Trượt tuyết' }, ja: 'スキー' },
            {
              id: 'b',
              label: { en: 'Swimming', vi: 'Bơi' },
              ja: '{泳|およ}ぎ'
            },
            {
              id: 'c',
              label: { en: 'Fishing', vi: 'Câu cá' },
              ja: '{釣|つ}り'
            },
            {
              id: 'd',
              label: { en: 'Shopping only', vi: 'Chỉ mua sắm' },
              ja: '{買|か}い{物|もの}だけ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-park',
      title: { en: 'A walk in the park', vi: 'Dạo công viên' },
      titleJa: '{公|こう}{園|えん}を {歩|ある}く',

      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{家|か}{族|ぞく}と {公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きました。',
          meaning: {
            en: 'On Sunday I went to the park with my family for a walk.',
            vi: 'Chủ nhật tôi đi đến công viên với gia đình để dạo.'
          }
        },
        {
          ja: '{公|こう}{園|えん}は {広|ひろ}くて、きれいでした。',
          meaning: {
            en: 'The park was spacious and beautiful.',
            vi: 'Công viên rộng và đẹp.'
          }
        },
        {
          ja: '{子|こ}どもは プールの {近|ちか}くで {遊|あそ}びました。',
          meaning: { en: 'The children played near the pool.', vi: 'Bọn trẻ chơi gần hồ bơi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When did they go to the park?', vi: 'Họ đi đến công viên khi nào?' },
          ja: 'いつ {公|こう}{園|えん}へ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Sunday', vi: 'Chủ nhật' },
              ja: '{日|にち}{曜|よう}{日|び}'
            },
            {
              id: 'b',
              label: { en: 'Monday', vi: 'Thứ hai' },
              ja: '{月|げつ}{曜|よう}{日|び}'
            },
            {
              id: 'c',
              label: { en: 'New Year', vi: 'Tết' },
              ja: 'お{正|しょう}{月|がつ}'
            },
            {
              id: 'd',
              label: { en: 'Weekend evening only', vi: 'Chỉ tối cuối tuần' },
              ja: '{週|しゅう}{末|まつ}の {夜|よる}だけ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How was the park?', vi: 'Công viên thế nào?' },
          ja: '{公|こう}{園|えん}は どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Spacious and beautiful', vi: 'Rộng và đẹp' },
              ja: '{広|ひろ}くて、きれいでした'
            },
            {
              id: 'b',
              label: { en: 'Narrow and dirty', vi: 'Chật và bẩn' },
              ja: '{狭|せま}くて、きたなかったです'
            },
            {
              id: 'c',
              label: { en: 'Empty', vi: 'Vắng' },
              ja: '{人|ひと}が いませんでした'
            },
            {
              id: 'd',
              label: { en: 'Closed', vi: 'Đóng cửa' },
              ja: '{閉|し}まって いました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What did the children do?', vi: 'Bọn trẻ đã làm gì?' },
          ja: '{子|こ}どもは {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Play near the pool', vi: 'Chơi gần bể bơi' },
              ja: 'プールの {近|ちか}くで {遊|あそ}ぶ'
            },
            {
              id: 'b',
              label: { en: 'Go skiing', vi: 'Trượt tuyết' },
              ja: 'スキーに {行|い}く'
            },
            {
              id: 'c',
              label: { en: 'Eat beef bowl', vi: 'Ăn cơm thịt bò' },
              ja: '{牛|ぎゅう}{丼|どん}を {食|た}べる'
            },
            {
              id: 'd',
              label: { en: 'Study art', vi: 'Học mỹ thuật' },
              ja: '{美|び}{術|じゅつ}を {勉|べん}{強|きょう}する'
            }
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
        },
        {
          word: 'アキックス',
          partOfSpeech: 'noun',
          meaning: { en: 'Akix (fictional company)', vi: 'Công ty Akix (giả định)' }
        },
        {
          word: 'おはようテレビ',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Ohayou TV (fictional TV program)',
            vi: 'Chương trình Ohayou TV (giả định)'
          }
        }
      ]
    }
  ]
};
