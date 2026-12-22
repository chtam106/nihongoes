import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 6 (objects with を, place with で, invitations). */
export const n5Lesson6: Lesson = {
  id: 'lesson-6',
  number: 6,
  title: {
    en: "Won't you go with me?",
    vi: 'Cùng đi với tôi nhé?'
  },
  focus: {
    en: 'Mark what you act on with を, say where with で, and invite with ませんか / ましょう.',
    vi: 'Dùng を cho tân ngữ, で cho địa điểm, và mời bằng ませんか / ましょう.'
  },
  vocab: [
    {
      word: '{食|た}べます',
      partOfSpeech: 'verb',
      meaning: { en: 'to eat', vi: 'ăn' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to drink', vi: 'uống' }
    },
    {
      word: '{吸|す}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to smoke (a cigarette)', vi: 'hút (thuốc lá)' }
    },
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to look at, to watch', vi: 'nhìn, xem' }
    },
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to listen, to hear', vi: 'nghe' }
    },
    {
      word: '{読|よ}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to read', vi: 'đọc' }
    },
    {
      word: '{書|か}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to write, to draw', vi: 'viết, vẽ' }
    },
    {
      word: '{買|か}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to buy', vi: 'mua' }
    },
    {
      word: '{撮|と}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to take (a photo)', vi: 'chụp (ảnh)' }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: { en: 'to do, to play (a sport)', vi: 'làm, chơi (thể thao)' }
    },
    {
      word: '{会|あ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to meet (a friend)', vi: 'gặp (bạn)' }
    },
    {
      word: 'ごはん',
      partOfSpeech: 'noun',
      meaning: { en: 'meal, cooked rice', vi: 'bữa ăn, cơm' }
    },
    {
      word: '{朝|あさ}ごはん',
      partOfSpeech: 'noun',
      meaning: { en: 'breakfast', vi: 'bữa sáng, cơm sáng' }
    },
    {
      word: '{昼|ひる}ごはん',
      partOfSpeech: 'noun',
      meaning: { en: 'lunch', vi: 'bữa trưa, cơm trưa' }
    },
    {
      word: '{晩|ばん}ごはん',
      partOfSpeech: 'noun',
      meaning: { en: 'dinner', vi: 'bữa tối, cơm tối' }
    },
    {
      word: 'パン',
      partOfSpeech: 'noun',
      meaning: { en: 'bread', vi: 'bánh mì' }
    },
    {
      word: '{卵|たまご}',
      partOfSpeech: 'noun',
      meaning: { en: 'egg', vi: 'trứng' }
    },
    {
      word: '{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { en: 'meat', vi: 'thịt' }
    },
    {
      word: '{魚|さかな}',
      partOfSpeech: 'noun',
      meaning: { en: 'fish', vi: 'cá' }
    },
    {
      word: '{野|や}{菜|さい}',
      partOfSpeech: 'noun',
      meaning: { en: 'vegetable', vi: 'rau' }
    },
    {
      word: '{果|くだ}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'fruit', vi: 'hoa quả, trái cây' }
    },
    {
      word: '{水|みず}',
      partOfSpeech: 'noun',
      meaning: { en: 'water', vi: 'nước (để uống, dùng)' }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'tea, green tea', vi: 'trà, trà xanh' }
    },
    {
      word: '{紅|こう}{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'black tea', vi: 'trà đen' }
    },
    {
      word: '{牛|ぎゅう}{乳|にゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'milk', vi: 'sữa bò, sữa' }
    },
    {
      word: 'ミルク',
      partOfSpeech: 'noun',
      meaning: { en: 'milk', vi: 'milk - sữa' }
    },
    {
      word: 'ジュース',
      partOfSpeech: 'noun',
      meaning: { en: 'juice', vi: 'juice - nước hoa quả' }
    },
    {
      word: 'ビール',
      partOfSpeech: 'noun',
      meaning: { en: 'beer', vi: 'bia' }
    },
    {
      word: 'お{酒|さけ}',
      partOfSpeech: 'noun',
      meaning: { en: 'alcohol, sake', vi: 'rượu, rượu gạo Nhật Bản' }
    },
    {
      word: 'たばこ',
      partOfSpeech: 'noun',
      meaning: { en: 'cigarette, tobacco', vi: 'thuốc lá' }
    },
    {
      word: '{手|て}{紙|がみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'letter', vi: 'lá thư' }
    },
    {
      word: 'レポート',
      partOfSpeech: 'noun',
      meaning: { en: 'report', vi: 'report - báo cáo' }
    },
    {
      word: '{写|しゃ}{真|しん}',
      partOfSpeech: 'noun',
      meaning: { en: 'photograph', vi: 'ảnh chụp' }
    },
    {
      word: 'ビデオ',
      partOfSpeech: 'noun',
      meaning: { en: 'video, video player', vi: 'băng video, đầu video' }
    },
    {
      word: '{店|みせ}',
      partOfSpeech: 'noun',
      meaning: { en: 'shop, store', vi: 'cửa hàng, tiệm' }
    },
    {
      word: '{庭|にわ}',
      partOfSpeech: 'noun',
      meaning: { en: 'garden', vi: 'vườn' }
    },
    {
      word: '{宿|しゅく}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { en: 'homework', vi: 'bài tập về nhà' }
    },
    {
      word: 'テニス',
      partOfSpeech: 'noun',
      meaning: { en: 'tennis', vi: 'tennis - quần vợt, ten-nít' }
    },
    {
      word: 'サッカー',
      partOfSpeech: 'noun',
      meaning: { en: 'soccer, football', vi: 'soccer - bóng đá' }
    },
    {
      word: 'お{花|はな}{見|み}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'cherry-blossom viewing', vi: 'ngắm hoa anh đào' }
    },
    {
      word: '{何|なに}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'what', vi: 'cái gì, gì' }
    },
    {
      word: 'いっしょに',
      partOfSpeech: 'adverb',
      meaning: { en: 'together', vi: 'cùng, cùng nhau' }
    },
    {
      word: 'ちょっと',
      partOfSpeech: 'adverb',
      meaning: { en: 'a little, a moment', vi: 'một chút' }
    },
    {
      word: 'いつも',
      partOfSpeech: 'adverb',
      meaning: { en: 'always, usually', vi: 'luôn luôn, lúc nào cũng' }
    },
    {
      word: '{時|とき}{々|どき}',
      partOfSpeech: 'adverb',
      meaning: { en: 'sometimes', vi: 'thỉnh thoảng' }
    },
    {
      word: 'それから',
      partOfSpeech: 'conjunction',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: {
        en: 'after that, and then (the next action)',
        vi: 'sau đó, rồi (làm việc kế tiếp)'
      }
    },
    {
      word: 'ええ',
      partOfSpeech: 'interjection',
      meaning: { en: 'yes (informal はい)', vi: 'vâng, được (thân mật hơn はい)' }
    }
  ],
  phrases: [
    {
      word: 'いいですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Sounds good. / That would be nice.',
        vi: 'Được đấy nhỉ. / Hay quá.'
      }
    },
    {
      word: 'わかりました。',
      partOfSpeech: 'expression',
      meaning: { en: 'I understand. / All right.', vi: 'Tôi hiểu rồi. / Vâng ạ.' }
    },
    {
      word: '{何|なん}ですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Yes? / What is it? (answering someone who called you)',
        vi: 'Có gì đấy ạ? / Cái gì vậy? (đáp lại khi được gọi)'
      }
    },
    {
      word: 'じゃ、また あした。',
      partOfSpeech: 'expression',
      meaning: { en: 'See you tomorrow, then.', vi: 'Thế thì hẹn gặp lại ngày mai.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson6-hanami',
      title: { en: 'Inviting to hanami', vi: 'Mời đi ngắm hoa' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、あしたは {何|なに}を しますか。',
          meaning: {
            en: 'Tom, what are you doing tomorrow?',
            vi: 'Tom, ngày mai bạn làm gì?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{何|なに}も しません。',
          meaning: { en: 'Nothing at all.', vi: 'Tôi không làm gì cả.' }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、いっしょに お{花|はな}{見|み}を しませんか。',
          meaning: {
            en: 'Then, would you like to go cherry-blossom viewing with me?',
            vi: 'Thế thì cùng đi ngắm hoa anh đào với tôi không?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいですね。どこで しますか。',
          meaning: { en: 'Sounds good. Where shall we go?', vi: 'Hay quá nhỉ. Đi ở đâu?' }
        },
        {
          speakerId: 'yuki',
          ja: '{大|おお}{阪|さか}{城|じょう}で します。10{時|じ}に {駅|えき}で {会|あ}いましょう。',
          meaning: {
            en: 'At Osaka Castle. Let us meet at the station at 10.',
            vi: 'Ở Osaka Castle. 10 giờ gặp nhau ở ga nhé.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。じゃ、また あした。',
          meaning: {
            en: 'Got it. See you tomorrow, then.',
            vi: 'Tôi hiểu rồi. Thế thì hẹn gặp lại ngày mai.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson6-at-the-shop',
      title: { en: 'At the shop', vi: 'Ở cửa hàng' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'この {店|みせ}で {何|なに}を {買|か}いますか。',
          meaning: {
            en: 'What are you going to buy at this shop?',
            vi: 'Bạn mua gì ở cửa hàng này?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{卵|たまご}と {野|や}{菜|さい}を {買|か}います。それから パンも {買|か}います。',
          meaning: {
            en: 'Eggs and vegetables. After that, bread too.',
            vi: 'Tôi mua trứng và rau. Sau đó mua cả bánh mì.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}は お{茶|ちゃ}を {買|か}います。',
          meaning: { en: 'I will buy tea.', vi: 'Tôi mua trà.' }
        },
        {
          speakerId: 'ken',
          ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。',
          meaning: {
            en: 'Would you like to have lunch together?',
            vi: 'Cùng ăn cơm trưa với tôi không?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ええ、{食|た}べましょう。',
          meaning: { en: 'Yes, let us eat.', vi: 'Vâng, cùng ăn nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson6-weekend-report',
      title: { en: 'Talking about Sunday', vi: 'Kể về chủ nhật' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: '{日|にち}{曜|よう}{日|び} {何|なに}を しましたか。',
          meaning: { en: 'What did you do on Sunday?', vi: 'Chủ nhật bạn đã làm gì?' }
        },
        {
          speakerId: 'alex',
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}りました。',
          meaning: { en: 'I took photos in the garden.', vi: 'Tôi đã chụp ảnh ở vườn.' }
        },
        {
          speakerId: 'mai',
          ja: '{写|しゃ}{真|しん}ですか。いいですね。',
          meaning: { en: 'Photos? How nice.', vi: 'Ảnh à? Hay quá nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: '{時|とき}{々|どき} {庭|にわ}で {撮|と}ります。',
          meaning: {
            en: 'I sometimes take photos in the garden.',
            vi: 'Thỉnh thoảng tôi chụp ảnh ở vườn.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N を V',
      flashcardSentences: [
        {
          ja: '{毎|まい}{朝|あさ} パンを {食|た}べます。',
          meaning: { en: 'I eat bread every morning.', vi: 'Sáng nào tôi cũng ăn bánh mì.' }
        }
      ],
      clozes: [
        {
          before: 'ジュース',
          answer: 'を',
          after: ' {飲|の}みます。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'I drink juice.', vi: 'Tôi uống nước hoa quả.' }
        },
        {
          before: '{手|て}{紙|がみ}',
          answer: 'を',
          after: ' {書|か}きます。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'I write a letter.', vi: 'Tôi viết thư.' }
        },
        {
          before: '{写|しゃ}{真|しん}',
          answer: 'を',
          after: ' {撮|と}ります。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'I take photos.', vi: 'Tôi chụp ảnh.' }
        }
      ],
      highlights: ['を'],
      title: { en: 'Object with を', vi: 'Tân ngữ với を' },
      explanation: {
        en: 'を marks the direct object of a transitive verb - the thing the action affects. It is written を but pronounced "o", and the character を is used only for this particle.',
        vi: 'を chỉ tân ngữ trực tiếp của ngoại động từ - đối tượng mà hành động tác động tới. Viết là を nhưng đọc là "o", và chữ を chỉ dùng cho trợ từ này.'
      },
      examples: [
        {
          ja: 'ジュースを {飲|の}みます。',
          meaning: { en: 'I drink juice.', vi: 'Tôi uống nước hoa quả.' }
        },
        {
          ja: 'ごはんを {食|た}べます。',
          meaning: { en: 'I eat a meal.', vi: 'Tôi ăn cơm.' }
        },
        {
          ja: '{本|ほん}を {読|よ}みます。',
          meaning: { en: 'I read a book.', vi: 'Tôi đọc sách.' }
        },
        {
          ja: '{手|て}{紙|がみ}を {書|か}きます。',
          meaning: { en: 'I write a letter.', vi: 'Tôi viết thư.' }
        },
        {
          ja: '{写|しゃ}{真|しん}を {撮|と}ります。',
          meaning: { en: 'I take a photo.', vi: 'Tôi chụp ảnh.' }
        }
      ]
    },
    {
      pattern: 'N を します',
      flashcardSentences: [
        {
          ja: '{週|しゅう}{末|まつ} テニスを します。',
          meaning: { en: 'I play tennis on weekends.', vi: 'Cuối tuần tôi chơi quần vợt.' }
        }
      ],
      clozes: [
        {
          before: 'サッカー',
          answer: 'を',
          after: ' します。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'I play soccer.', vi: 'Tôi chơi bóng đá.' }
        },
        {
          before: '{毎|まい}{晩|ばん} {宿|しゅく}{題|だい}を ',
          answer: 'します',
          after: '。',
          distractors: ['しません', 'しました', 'しませんでした'],
          meaning: {
            en: 'I do my homework every evening.',
            vi: 'Tối nào tôi cũng làm bài tập về nhà.'
          }
        },
        {
          before: 'きのう テニスを ',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しません', 'しませんでした'],
          meaning: { en: 'I played tennis yesterday.', vi: 'Hôm qua tôi đã chơi tennis.' }
        }
      ],
      highlights: ['を', 'します'],
      title: { en: 'Doing an activity (します)', vi: 'Làm một hoạt động (します)' },
      explanation: {
        en: 'します takes a wide range of nouns as its object: sports and games, gatherings and events, and everyday tasks. The sentence then means carrying out whatever the noun names.',
        vi: 'します đi với rất nhiều danh từ làm tân ngữ: môn thể thao và game, các buổi tụ họp và sự kiện, cùng những việc thường ngày. N を します nghĩa là làm việc mà danh từ đó chỉ.'
      },
      examples: [
        {
          ja: 'サッカーを します。',
          meaning: { en: 'I play soccer.', vi: 'Tôi chơi bóng đá.' }
        },
        {
          ja: 'テニスを します。',
          meaning: { en: 'I play tennis.', vi: 'Tôi chơi quần vợt.' }
        },
        {
          ja: '{宿|しゅく}{題|だい}を します。',
          meaning: { en: 'I do my homework.', vi: 'Tôi làm bài tập về nhà.' }
        },
        {
          ja: 'お{花|はな}{見|み}を します。',
          meaning: {
            en: 'We go cherry-blossom viewing.',
            vi: 'Chúng tôi đi ngắm hoa anh đào.'
          }
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',
      flashcardSentences: [
        {
          ja: '{週|しゅう}{末|まつ} {何|なに}を しますか。',
          meaning: { en: 'What will you do on the weekend?', vi: 'Cuối tuần bạn làm gì?' }
        },
        {
          ja: 'サッカーを します。',
          meaning: {
            en: 'I play soccer. (answer to "What do you do on weekends?")',
            vi: 'Tôi chơi bóng đá. (trả lời câu "Cuối tuần bạn làm gì?")'
          }
        },
        {
          ja: '{何|なに}も しません。',
          meaning: {
            en: 'I don\'t do anything. (answer to "What do you do on weekends?")',
            vi: 'Tôi không làm gì cả. (trả lời câu "Cuối tuần bạn làm gì?")'
          }
        }
      ],

      clozes: [
        {
          before: 'きのう ',
          answer: '{何|なに}',
          after: 'を しましたか。',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: { en: 'What did you do yesterday?', vi: 'Hôm qua bạn đã làm gì?' }
        },
        {
          before: '{月|げつ}{曜|よう}{日|び} {何|なに}を ',
          answer: 'しますか',
          after: '。',
          distractors: ['しましたか', 'します', 'しませんか'],
          meaning: { en: 'What will you do on Monday?', vi: 'Thứ hai bạn sẽ làm gì?' }
        },
        {
          before: '「きのう {何|なに}を しましたか。」「{何|なに}',
          answer: 'も',
          after: ' しませんでした。」',
          distractors: ['を', 'は', 'が'],
          meaning: {
            en: 'What did you do yesterday? - I did not do anything.',
            vi: 'Hôm qua bạn đã làm gì? - Tôi đã không làm gì cả.'
          }
        }
      ],
      highlights: ['何', 'を', ['します', 'しました'], 'か'],
      title: { en: 'Asking what someone does', vi: 'Hỏi ai đó làm gì' },
      explanation: {
        en: 'Use {何|なに}を to ask what action someone performs. The tense sits on します: しますか for the future or habit, しましたか for the past.',
        vi: 'Dùng {何|なに}を để hỏi ai đó làm hành động gì. Thời của câu nằm ở します: しますか cho tương lai hoặc thói quen, しましたか cho quá khứ.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer by naming the action, matching the tense of the question. To deny everything, use {何|なに}も + a negative verb.',
          vi: 'Trả lời bằng cách nêu hành động, giữ đúng thời của câu hỏi. Muốn phủ định toàn bộ thì dùng {何|なに}も + động từ phủ định.'
        },

        examples: [
          {
            ja: 'きのう {何|なに}を しましたか。',
            meaning: { en: 'What did you do yesterday?', vi: 'Hôm qua bạn đã làm gì?' },

            dialogueGroup: 'qa-6-3-1'
          },
          {
            ja: 'サッカーを しました。',
            meaning: { en: 'I played soccer.', vi: 'Tôi đã chơi bóng đá.' },
            dialogueGroup: 'qa-6-3-1'
          },
          {
            ja: '{月|げつ}{曜|よう}{日|び} {何|なに}を しますか。',
            meaning: { en: 'What will you do on Monday?', vi: 'Thứ hai bạn làm gì?' },

            dialogueGroup: 'qa-6-3-2'
          },
          {
            ja: '{何|なに}も しません。',
            meaning: { en: 'I do not do anything.', vi: 'Tôi không làm gì cả.' },

            dialogueGroup: 'qa-6-3-2'
          }
        ],
        highlights: ['を', 'も', ['しました', 'しません']]
      }
    },
    {
      pattern: 'なん / なに',
      flashcardSentences: [
        {
          ja: '{何|なに}を {飲|の}みますか。',
          meaning: { en: 'What will you drink?', vi: 'Bạn uống gì?' }
        },
        {
          ja: 'コーヒーを {飲|の}みます。',
          meaning: {
            en: 'I\'ll have coffee. (answer to "What will you drink?")',
            vi: 'Tôi uống cà phê. (trả lời câu "Bạn uống gì?")'
          }
        }
      ],
      clozes: [
        {
          before: 'それは ',
          answer: 'なん',
          after: 'ですか。',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { en: 'What is that?', vi: 'Đó là cái gì?' }
        },
        {
          before: '',
          answer: 'なに',
          after: 'を {食|た}べますか。',
          distractors: ['なん', 'だれ', 'どこ'],
          meaning: { en: 'What will you eat?', vi: 'Bạn ăn gì?' }
        },
        {
          before: '',
          answer: 'なん',
          after: 'の {本|ほん}ですか。',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { en: 'What is the book about?', vi: 'Đó là sách về gì?' }
        }
      ],
      highlights: ['何', 'です', 'か', 'の', 'で', 'を'],
      title: { en: 'When to read なん and なに', vi: 'Khi nào đọc なん, khi nào なに' },
      explanation: {
        en: 'なん and なに are the same word. Read it なん before a word starting with a た / だ / な sound, and before a counter. Read it なに elsewhere. なんで asks the means of transport; use なにで when you need to rule out the "why" reading.',
        vi: 'なん và なに là cùng một từ. Đọc なん khi đứng trước từ bắt đầu bằng âm hàng た / だ / な và khi đứng trước lượng từ. Các trường hợp khác đọc なに. なんで hỏi phương tiện. Khi cần loại bỏ nghĩa "tại sao" thì dùng なにで.'
      },
      examples: [
        {
          ja: 'それは {何|なん}ですか。',
          meaning: { en: 'What is that?', vi: 'Đó là cái gì?' }
        },
        {
          ja: '{何|なん}の {本|ほん}ですか。',
          meaning: { en: 'What kind of book is it?', vi: 'Đó là sách gì?' }
        },
        {
          ja: '{何|なん}で {東|とう}{京|きょう}へ {行|い}きますか。',
          meaning: { en: 'How do you go to Tokyo?', vi: 'Bạn đi đến Tokyo bằng gì?' }
        },
        {
          ja: '{何|なに}を {買|か}いますか。',
          meaning: { en: 'What will you buy?', vi: 'Bạn mua gì?' }
        },
        {
          ja: '{何|なに}を {食|た}べますか。',
          meaning: { en: 'What will you eat?', vi: 'Bạn ăn gì?' }
        }
      ]
    },
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          ja: 'デパートで {靴|くつ}を {買|か}います。',
          meaning: {
            en: 'I buy shoes at the department store.',
            vi: 'Tôi mua giày ở cửa hàng bách hóa.'
          }
        },
        {
          ja: '{駅|えき}で {買|か}いました。',
          meaning: {
            en: 'I bought it at the station. (answer to "Where did you buy this?")',
            vi: 'Tôi mua ở nhà ga. (trả lời câu "Bạn mua cái này ở đâu?")'
          }
        },
        {
          ja: 'これは どこで {買|か}いましたか。',
          meaning: { en: 'Where did you buy this?', vi: 'Bạn mua cái này ở đâu?' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}',
          answer: 'で',
          after: ' {新|しん}{聞|ぶん}を {買|か}います。',
          distractors: ['に', 'を', 'へ'],
          meaning: { en: 'I buy a newspaper at the station.', vi: 'Tôi mua báo ở nhà ga.' }
        },
        {
          before: '{庭|にわ}',
          answer: 'で',
          after: ' {写|しゃ}{真|しん}を {撮|と}ります。',
          distractors: ['に', 'を', 'へ'],
          meaning: { en: 'I take photos in the garden.', vi: 'Tôi chụp ảnh ở ngoài vườn.' }
        },
        {
          before: 'どこ',
          answer: 'で',
          after: ' {写|しゃ}{真|しん}を {撮|と}りましたか。',
          distractors: ['に', 'を', 'へ'],
          meaning: { en: 'Where did you take the photos?', vi: 'Bạn đã chụp ảnh ở đâu?' }
        }
      ],
      highlights: ['で'],
      title: { en: 'Place of the action (で)', vi: 'Nơi diễn ra hành động (で)' },
      explanation: {
        en: 'で after a place noun marks where the action happens. This is a different use from lesson 5, where で marked the means of transport.',
        vi: 'で sau danh từ chỉ địa điểm cho biết hành động diễn ra ở đâu. Đây là cách dùng khác với bài 5, nơi で chỉ phương tiện di chuyển.'
      },
      examples: [
        {
          ja: '{駅|えき}で {新|しん}{聞|ぶん}を {買|か}います。',
          meaning: {
            en: 'I buy a newspaper at the station.',
            vi: 'Tôi mua báo ở ga.'
          }
        },
        {
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}ります。',
          meaning: { en: 'I take photos in the garden.', vi: 'Tôi chụp ảnh ở vườn.' }
        },
        {
          ja: '{学|がっ}{校|こう}で {昼|ひる}ごはんを {食|た}べます。',
          meaning: { en: 'I eat lunch at school.', vi: 'Tôi ăn cơm trưa ở trường.' }
        },
        {
          ja: 'うちで ビデオを {見|み}ます。',
          meaning: { en: 'I watch videos at home.', vi: 'Tôi xem video ở nhà.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask the place of an action with どこで. Answer with the place + で.',
          vi: 'Hỏi nơi diễn ra hành động bằng どこで. Trả lời bằng địa điểm + で.'
        },
        highlights: ['どこ', 'で', 'か'],
        examples: [
          {
            ja: 'どこで {写|しゃ}{真|しん}を {撮|と}りましたか。',
            meaning: { en: 'Where did you take the photos?', vi: 'Bạn đã chụp ảnh ở đâu?' },
            dialogueGroup: 'where-do'
          },
          {
            ja: '{庭|にわ}で {撮|と}りました。',
            meaning: { en: 'In the garden.', vi: 'Tôi chụp ở vườn.' },
            dialogueGroup: 'where-do'
          }
        ]
      }
    },
    {
      pattern: 'V ませんか',
      flashcardSentences: [
        {
          ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。',
          meaning: {
            en: 'Would you like to have lunch together?',
            vi: 'Bạn có muốn cùng ăn trưa không?'
          }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: {
            en: 'Sure, sounds good. (answer to "Would you like to have lunch together?")',
            vi: 'Ừ, hay đấy. (trả lời câu "Bạn có muốn cùng ăn trưa không?")'
          }
        },
        {
          ja: 'すみません、きょうは ちょっと……。',
          meaning: {
            en: 'Sorry, today is a bit... (answer to "Would you like to have lunch together?")',
            vi: 'Xin lỗi, hôm nay thì hơi khó... (trả lời câu "Bạn có muốn cùng ăn trưa không?")'
          }
        }
      ],
      clozes: [
        {
          before: 'いっしょに テニスを ',
          answer: 'しませんか',
          after: '。',
          distractors: ['しません', 'しましたか', 'しませんでしたか'],
          meaning: {
            en: 'Would you like to play tennis together? (an invitation)',
            vi: 'Bạn có muốn cùng chơi tennis không? (lời mời)'
          }
        },
        {
          before: 'いっしょに {昼|ひる}ごはんを {食|た}べ',
          answer: 'ませんか',
          after: '。',
          distractors: ['ません', 'ましたか', 'ませんでしたか'],
          meaning: {
            en: 'Would you like to have lunch together? (an invitation)',
            vi: 'Bạn có muốn cùng ăn trưa không? (lời mời)'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び} いっしょに {京|きょう}{都|と}へ {行|い}き',
          answer: 'ませんか',
          after: '。',
          distractors: ['ません', 'ましたか', 'ます'],
          meaning: {
            en: 'Would you like to go to Kyoto together on Sunday? (an invitation)',
            vi: 'Chủ nhật bạn có muốn cùng đi đến Kyoto không? (lời mời)'
          }
        }
      ],
      highlights: ['ません', 'か'],
      title: { en: 'Inviting with ませんか', vi: 'Mời bằng ませんか' },
      explanation: {
        en: 'A negative question with ませんか invites the listener or suggests doing something. It sounds considerate because the negative form leaves the decision to them.',
        vi: 'Câu hỏi phủ định với ませんか dùng để mời hoặc đề nghị người nghe làm việc gì. Dạng phủ định để người nghe tự quyết định, nên nghe lịch sự.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Accept with ええ plus いいですね or the ましょう form. To decline gently, trail off with すみません、ちょっと... instead of saying no outright.',
          vi: 'Nhận lời bằng ええ kèm いいですね hoặc dạng ましょう. Muốn từ chối nhẹ nhàng thì bỏ lửng すみません、ちょっと... thay vì nói không thẳng.'
        },
        examples: [
          {
            ja: 'いっしょに テニスを しませんか。',
            meaning: { en: 'Shall we play tennis together?', vi: 'Cùng chơi quần vợt nhé?' },
            dialogueGroup: 'qa-6-6-1'
          },
          {
            ja: 'ええ、しましょう。',
            meaning: { en: 'Yes, let us do that.', vi: 'Vâng, chơi nhé.' },
            dialogueGroup: 'qa-6-6-1'
          },
          {
            ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。',
            meaning: { en: 'Would you like to have lunch together?', vi: 'Cùng ăn cơm trưa nhé?' },

            dialogueGroup: 'qa-6-6-2'
          },
          {
            ja: 'すみません、ちょっと…',
            meaning: { en: 'Sorry, I am afraid I cannot.', vi: 'Xin lỗi, tôi hơi...' },
            dialogueGroup: 'qa-6-6-2'
          }
        ],
        highlights: ['ええ', 'ましょう', 'ちょっと']
      }
    },
    {
      pattern: 'V ましょう',
      flashcardSentences: [
        {
          ja: '{駅|えき}で {会|あ}いましょう。',
          meaning: { en: "Let's meet at the station.", vi: 'Mình gặp nhau ở nhà ga nhé.' }
        }
      ],
      clozes: [
        {
          before: 'ちょっと {休|やす}み',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: {
            en: "Let's take a short break. (a suggestion)",
            vi: 'Chúng ta nghỉ một chút đi. (rủ, đề xuất)'
          }
        },
        {
          before: '10{時|じ}に {駅|えき}で {会|あ}い',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ました', 'ませんでした'],
          meaning: {
            en: "Let's meet at the station at 10. (a suggestion)",
            vi: 'Mình gặp nhau ở ga lúc 10 giờ nhé. (rủ, đề xuất)'
          }
        },
        {
          before: '「いっしょに テニスを しませんか。」「ええ、',
          answer: 'しましょう',
          after: '。」',
          distractors: ['します', 'しません', 'しました'],
          meaning: {
            en: "Would you like to play tennis together? - Sure, let's. (accepting)",
            vi: 'Bạn có muốn cùng chơi tennis không? - Ừ, chơi thôi. (nhận lời và rủ lại)'
          }
        }
      ],
      highlights: ['ましょう'],
      title: { en: 'Proposing with ましょう', vi: 'Đề xuất bằng ましょう' },
      explanation: {
        en: "ましょう actively proposes doing something together, and is also how you accept an invitation. Compared with ませんか it pushes the plan more, so ませんか shows more respect for the listener's wishes.",
        vi: 'ましょう chủ động rủ cùng làm việc gì, và cũng dùng để nhận lời mời. ませんか để người nghe tự quyết định, còn ましょう đẩy kế hoạch đi tới.'
      },
      examples: [
        {
          ja: 'ちょっと {休|やす}みましょう。',
          meaning: { en: 'Let us take a short break.', vi: 'Chúng ta nghỉ một chút nhé.' }
        },
        {
          ja: 'いっしょに ごはんを {食|た}べましょう。',
          meaning: { en: 'Let us eat together.', vi: 'Chúng ta cùng ăn cơm nhé.' }
        },
        {
          ja: '10{時|じ}に {駅|えき}で {会|あ}いましょう。',
          meaning: {
            en: 'Let us meet at the station at 10.',
            vi: '10 giờ gặp nhau ở ga nhé.'
          }
        }
      ]
    },
    {
      pattern: 'N ですか',
      flashcardSentences: [
        {
          ja: 'ハワイですか。いいですね。',
          meaning: { en: 'Hawaii? That sounds nice.', vi: 'Hawaii à? Hay quá nhỉ.' }
        }
      ],
      clozes: [
        {
          before:
            '「{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。」「{京|きょう}{都|と}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: 'I went to Kyoto on Sunday. - Kyoto? How nice.',
            vi: 'Chủ nhật tôi đã đi đến Kyoto. - Kyoto à? Hay quá nhỉ.'
          }
        },
        {
          before: '「あした お{花|はな}{見|み}を します。」「お{花|はな}{見|み}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: "I'm going cherry-blossom viewing tomorrow. - Cherry-blossom viewing? How nice.",
            vi: 'Ngày mai tôi đi ngắm hoa anh đào. - Ngắm hoa à? Hay quá nhỉ.'
          }
        },
        {
          before: '「きのう {友|とも}{達|だち}と テニスを しました。」「テニス',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: 'I played tennis with friends yesterday. - Tennis? How nice.',
            vi: 'Hôm qua tôi đã chơi tennis với bạn bè. - Tennis à? Hay quá nhỉ.'
          }
        }
      ],
      highlights: ['です', 'か'],
      title: { en: 'Echoing news with か', vi: 'Nhắc lại thông tin mới với か' },
      explanation: {
        en: 'Sentence-final か also shows that you have just taken in something you did not know. You repeat the new information and add か, the same idea as そうですか in lesson 2.',
        vi: 'か ở cuối câu còn cho thấy người nói vừa tiếp nhận điều mình chưa biết. Bạn nhắc lại thông tin mới rồi thêm か, cùng ý với そうですか ở bài 2.'
      },
      examples: [
        {
          ja: '{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。',
          meaning: { en: 'I went to Kyoto on Sunday.', vi: 'Chủ nhật tôi đã đi đến Kyoto.' },
          dialogueGroup: 'echo-kyoto'
        },
        {
          ja: '{京|きょう}{都|と}ですか。いいですね。',
          meaning: { en: 'Kyoto? How nice.', vi: 'Kyoto à? Hay quá nhỉ.' },
          dialogueGroup: 'echo-kyoto'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson6-meals',
      title: { en: 'My meals', vi: 'Bữa ăn của tôi' },
      titleJa: '{私|わたし}の {食|しょく}{事|じ}',

      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{日|にち} {朝|あさ}ごはんを {食|た}べます。',
          meaning: { en: 'I eat breakfast every day.', vi: 'Hằng ngày tôi ăn bữa sáng.' }
        },
        {
          ja: 'パンと {卵|たまご}を {食|た}べます。それから {牛|ぎゅう}{乳|にゅう}を {飲|の}みます。',
          meaning: {
            en: 'I eat bread and eggs. After that I drink milk.',
            vi: 'Tôi ăn bánh mì và trứng. Sau đó tôi uống sữa.'
          }
        },
        {
          ja: '{昼|ひる}ごはんは {会|かい}{社|しゃ}で {食|た}べます。',
          meaning: { en: 'I eat lunch at the office.', vi: 'Bữa trưa tôi ăn ở công ty.' }
        },
        {
          ja: '{晩|ばん}ごはんは うちで {食|た}べます。いつも {魚|さかな}を {食|た}べます。',
          meaning: {
            en: 'I eat dinner at home. I always eat fish.',
            vi: 'Bữa tối tôi ăn ở nhà. Tôi luôn ăn cá.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker drink at breakfast?',
            vi: 'Bữa sáng người nói uống gì?'
          },
          ja: '{朝|あさ}ごはんに {何|なに}を {飲|の}みますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Milk', vi: 'Sữa' },
              ja: '{牛|ぎゅう}{乳|にゅう}'
            },
            {
              id: 'b',
              label: { en: 'Black tea', vi: 'Trà đen' },
              ja: '{紅|こう}{茶|ちゃ}'
            },
            { id: 'c', label: { en: 'Juice', vi: 'Nước hoa quả' }, ja: 'ジュース' },
            {
              id: 'd',
              label: { en: 'Water', vi: 'Nước' },
              ja: '{水|みず}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where does the speaker eat lunch?', vi: 'Người nói ăn trưa ở đâu?' },
          ja: '{昼|ひる}ごはんは どこで {食|た}べますか。',

          choices: [
            { id: 'a', label: { en: 'At home', vi: 'Ở nhà' }, ja: 'うちで' },
            {
              id: 'b',
              label: { en: 'At the office', vi: 'Ở công ty' },
              ja: '{会|かい}{社|しゃ}で'
            },
            {
              id: 'c',
              label: { en: 'At a shop', vi: 'Ở cửa hàng' },
              ja: '{店|みせ}で'
            },
            {
              id: 'd',
              label: { en: 'At school', vi: 'Ở trường' },
              ja: '{学|がっ}{校|こう}で'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: {
            en: 'What does the speaker always eat for dinner?',
            vi: 'Bữa tối luôn ăn gì?'
          },
          ja: '{晩|ばん}ごはんは いつも {何|なに}を {食|た}べますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Meat', vi: 'Thịt' },
              ja: '{肉|にく}'
            },
            { id: 'b', label: { en: 'Bread', vi: 'Bánh mì' }, ja: 'パン' },
            {
              id: 'c',
              label: { en: 'Fish', vi: 'Cá' },
              ja: '{魚|さかな}'
            },
            {
              id: 'd',
              label: { en: 'Vegetables', vi: 'Rau' },
              ja: '{野|や}{菜|さい}'
            }
          ],
          correctId: 'c'
        }
      ]
    },
    {
      id: 'reading-lesson6-saturday',
      title: { en: 'Saturday', vi: 'Thứ bảy' },
      titleJa: '{土|ど}{曜|よう}{日|び}',

      lines: [
        {
          ja: '{土|ど}{曜|よう}{日|び} {友|とも}{達|だち}と テニスを しました。',
          meaning: {
            en: 'On Saturday I played tennis with a friend.',
            vi: 'Thứ bảy tôi đã chơi quần vợt với bạn bè.'
          }
        },
        {
          ja: 'それから {店|みせ}で ジュースを {買|か}いました。',
          meaning: {
            en: 'After that we bought juice at a shop.',
            vi: 'Sau đó chúng tôi mua nước hoa quả ở cửa hàng.'
          }
        },
        {
          ja: 'うちで ビデオを {見|み}ました。',
          meaning: { en: 'I watched a video at home.', vi: 'Tôi đã xem video ở nhà.' }
        },
        {
          ja: 'きのうは {何|なに}も しませんでした。',
          meaning: {
            en: 'Yesterday I did not do anything.',
            vi: 'Hôm qua tôi không làm gì cả.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Who did the speaker play tennis with?',
            vi: 'Người nói chơi quần vợt với ai?'
          },
          ja: 'だれと テニスを しましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'A friend', vi: 'Một người bạn' },
              ja: '{友|とも}{達|だち}と'
            },
            {
              id: 'b',
              label: { en: 'Family', vi: 'Gia đình' },
              ja: '{家|か}{族|ぞく}と'
            },
            {
              id: 'c',
              label: { en: 'Alone', vi: 'Một mình' },
              ja: '{一|ひと}{人|り}で'
            },
            {
              id: 'd',
              label: { en: 'A teacher', vi: 'Giáo viên' },
              ja: '{先|せん}{生|せい}と'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did they buy at the shop?', vi: 'Họ mua gì ở cửa hàng?' },
          ja: '{店|みせ}で {何|なに}を {買|か}いましたか。',

          choices: [
            { id: 'a', label: { en: 'Bread', vi: 'Bánh mì' }, ja: 'パン' },
            { id: 'b', label: { en: 'Juice', vi: 'Nước hoa quả' }, ja: 'ジュース' },
            {
              id: 'c',
              label: { en: 'A newspaper', vi: 'Báo' },
              ja: '{新|しん}{聞|ぶん}'
            },
            {
              id: 'd',
              label: { en: 'Eggs', vi: 'Trứng' },
              ja: '{卵|たまご}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { en: 'What did the speaker do yesterday?', vi: 'Hôm qua người nói làm gì?' },
          ja: 'きのう {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Played tennis', vi: 'Chơi quần vợt' },
              ja: 'テニスを しました'
            },
            {
              id: 'b',
              label: { en: 'Watched a video', vi: 'Xem video' },
              ja: 'ビデオを {見|み}ました'
            },
            {
              id: 'c',
              label: { en: 'Nothing', vi: 'Không làm gì cả' },
              ja: '{何|なに}も しませんでした'
            },
            {
              id: 'd',
              label: { en: 'Went shopping', vi: 'Đi mua sắm' },
              ja: '{買|か}い{物|もの}を しました'
            }
          ],
          correctId: 'c'
        }
      ]
    },
    {
      id: 'reading-lesson6-invitation',
      title: { en: 'An invitation', vi: 'Một lời mời' },
      titleJa: 'さそい',
      lines: [
        {
          ja: 'あした いっしょに お{花|はな}{見|み}を しませんか。',
          meaning: {
            en: 'Would you like to go cherry-blossom viewing tomorrow?',
            vi: 'Ngày mai cùng đi ngắm hoa anh đào nhé?'
          }
        },
        {
          ja: '9{時|じ}に {駅|えき}で {会|あ}いましょう。',
          meaning: {
            en: 'Let us meet at the station at 9.',
            vi: '9 giờ gặp nhau ở ga nhé.'
          }
        },
        {
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}りましょう。',
          meaning: {
            en: 'Let us take photos in the garden.',
            vi: 'Chúng ta chụp ảnh ở vườn nhé.'
          }
        },
        {
          ja: '{昼|ひる}ごはんは {店|みせ}で {食|た}べませんか。',
          meaning: {
            en: 'Shall we have lunch at a shop?',
            vi: 'Bữa trưa ăn ở cửa hàng nhé?'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where will they meet?', vi: 'Họ gặp nhau ở đâu?' },
          ja: 'どこで {会|あ}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'At the station', vi: 'Ở nhà ga' },
              ja: '{駅|えき}で'
            },
            {
              id: 'b',
              label: { en: 'In the garden', vi: 'Ở vườn' },
              ja: '{庭|にわ}で'
            },
            {
              id: 'c',
              label: { en: 'At a shop', vi: 'Ở cửa hàng' },
              ja: '{店|みせ}で'
            },
            { id: 'd', label: { en: 'At home', vi: 'Ở nhà' }, ja: 'うちで' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What time will they meet?', vi: 'Họ gặp nhau lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に {会|あ}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: "7 o'clock", vi: '7 giờ' },
              ja: '7{時|じ}'
            },
            {
              id: 'b',
              label: { en: "9 o'clock", vi: '9 giờ' },
              ja: '9{時|じ}'
            },
            {
              id: 'c',
              label: { en: "10 o'clock", vi: '10 giờ' },
              ja: '10{時|じ}'
            },
            {
              id: 'd',
              label: { en: "12 o'clock", vi: '12 giờ' },
              ja: '12{時|じ}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { en: 'What do they plan to do in the garden?', vi: 'Ở vườn họ định làm gì?' },
          ja: '{庭|にわ}で {何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Eat lunch', vi: 'Ăn trưa' },
              ja: '{昼|ひる}ごはんを {食|た}べます'
            },
            {
              id: 'b',
              label: { en: 'Take photos', vi: 'Chụp ảnh' },
              ja: '{写|しゃ}{真|しん}を {撮|と}ります'
            },
            { id: 'c', label: { en: 'Play tennis', vi: 'Chơi quần vợt' }, ja: 'テニスを します' },
            {
              id: 'd',
              label: { en: 'Read a book', vi: 'Đọc sách' },
              ja: '{本|ほん}を {読|よ}みます'
            }
          ],
          correctId: 'b'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Vegetables', vi: 'Rau củ' },
      items: [
        {
          word: 'きゅうり',
          partOfSpeech: 'noun',
          meaning: { en: 'cucumber', vi: 'dưa chuột' }
        },
        {
          word: 'トマト',
          partOfSpeech: 'noun',
          meaning: { en: 'tomato', vi: 'tomato - cà chua' }
        },
        {
          word: 'なす',
          partOfSpeech: 'noun',
          meaning: { en: 'eggplant', vi: 'cà tím' }
        },
        {
          word: '{豆|まめ}',
          partOfSpeech: 'noun',
          meaning: { en: 'beans', vi: 'hạt đậu' }
        },
        {
          word: 'キャベツ',
          partOfSpeech: 'noun',
          meaning: { en: 'cabbage', vi: 'cabbage - bắp cải' }
        },
        {
          word: 'ねぎ',
          partOfSpeech: 'noun',
          meaning: { en: 'green onion', vi: 'hành lá' }
        },
        {
          word: 'はくさい',
          partOfSpeech: 'noun',
          meaning: { en: 'Chinese cabbage', vi: 'cải thảo' }
        },
        {
          word: 'ほうれんそう',
          partOfSpeech: 'noun',
          meaning: { en: 'spinach', vi: 'rau bina, cải bó xôi' }
        },
        {
          word: 'レタス',
          partOfSpeech: 'noun',
          meaning: { en: 'lettuce', vi: 'lettuce - rau diếp' }
        },
        {
          word: 'じゃがいも',
          partOfSpeech: 'noun',
          meaning: { en: 'potato', vi: 'khoai tây' }
        },
        {
          word: 'だいこん',
          partOfSpeech: 'noun',
          meaning: { en: 'daikon radish', vi: 'củ cải' }
        },
        {
          word: 'たまねぎ',
          partOfSpeech: 'noun',
          meaning: { en: 'onion', vi: 'củ hành' }
        },
        {
          word: 'にんじん',
          partOfSpeech: 'noun',
          meaning: { en: 'carrot', vi: 'cà rốt' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Fruit', vi: 'Hoa quả' },
      items: [
        {
          word: 'いちご',
          partOfSpeech: 'noun',
          meaning: { en: 'strawberry', vi: 'dâu tây' }
        },
        {
          word: 'もも',
          partOfSpeech: 'noun',
          meaning: { en: 'peach', vi: 'quả đào' }
        },
        {
          word: 'すいか',
          partOfSpeech: 'noun',
          meaning: { en: 'watermelon', vi: 'dưa hấu' }
        },
        {
          word: 'ぶどう',
          partOfSpeech: 'noun',
          meaning: { en: 'grapes', vi: 'quả nho' }
        },
        {
          word: 'なし',
          partOfSpeech: 'noun',
          meaning: { en: 'pear', vi: 'quả lê' }
        },
        {
          word: 'かき',
          partOfSpeech: 'noun',
          meaning: { en: 'persimmon', vi: 'quả hồng' }
        },
        {
          word: 'みかん',
          partOfSpeech: 'noun',
          meaning: { en: 'mandarin orange', vi: 'quả quýt' }
        },
        {
          word: 'りんご',
          partOfSpeech: 'noun',
          meaning: { en: 'apple', vi: 'quả táo' }
        },
        {
          word: 'バナナ',
          partOfSpeech: 'noun',
          meaning: { en: 'banana', vi: 'banana - chuối' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Meat', vi: 'Thịt' },
      items: [
        {
          word: '{牛|ぎゅう}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { en: 'beef', vi: 'thịt bò' }
        },
        {
          word: '{鶏|とり}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { en: 'chicken', vi: 'thịt gà' }
        },
        {
          word: '{豚|ぶた}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { en: 'pork', vi: 'thịt lợn' }
        },
        {
          word: 'ソーセージ',
          partOfSpeech: 'noun',
          meaning: { en: 'sausage', vi: 'sausage - xúc xích' }
        },
        {
          word: 'ハム',
          partOfSpeech: 'noun',
          meaning: { en: 'ham', vi: 'ham - giăm bông' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Fish and seafood', vi: 'Cá và hải sản' },
      items: [
        {
          word: 'あじ',
          partOfSpeech: 'noun',
          meaning: { en: 'horse mackerel', vi: 'cá sòng' }
        },
        {
          word: 'いわし',
          partOfSpeech: 'noun',
          meaning: { en: 'sardine', vi: 'cá trích' }
        },
        {
          word: 'さば',
          partOfSpeech: 'noun',
          meaning: { en: 'mackerel', vi: 'cá thu' }
        },
        {
          word: 'さんま',
          partOfSpeech: 'noun',
          meaning: { en: 'saury', vi: 'cá thu đao' }
        },
        {
          word: 'さけ',
          partOfSpeech: 'noun',
          meaning: { en: 'salmon', vi: 'cá hồi' }
        },
        {
          word: 'まぐろ',
          partOfSpeech: 'noun',
          meaning: { en: 'tuna', vi: 'cá ngừ' }
        },
        {
          word: 'たい',
          partOfSpeech: 'noun',
          meaning: { en: 'sea bream', vi: 'cá tráp' }
        },
        {
          word: 'たら',
          partOfSpeech: 'noun',
          meaning: { en: 'cod', vi: 'cá tuyết' }
        },
        {
          word: 'えび',
          partOfSpeech: 'noun',
          meaning: { en: 'shrimp, prawn', vi: 'tôm' }
        },
        {
          word: 'かに',
          partOfSpeech: 'noun',
          meaning: { en: 'crab', vi: 'cua' }
        },
        {
          word: 'いか',
          partOfSpeech: 'noun',
          meaning: { en: 'squid', vi: 'con mực' }
        },
        {
          word: 'たこ',
          partOfSpeech: 'noun',
          meaning: { en: 'octopus', vi: 'bạch tuộc' }
        },
        {
          word: '{貝|かい}',
          partOfSpeech: 'noun',
          meaning: { en: 'shellfish', vi: 'sò, ngao' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Rice', vi: 'Gạo' },
      intro: {
        en: 'こめ is uncooked rice; ごはん is rice once it is cooked and served.',
        vi: 'こめ là gạo chưa nấu, còn ごはん là cơm đã nấu chín.'
      },
      items: [
        {
          word: '{米|こめ}',
          partOfSpeech: 'noun',
          meaning: { en: 'rice (uncooked)', vi: 'gạo' }
        }
      ],
      notes: [
        {
          en: 'Japan imports over half of its food. Self-sufficiency in 2010 was 59% for grains, 81% for vegetables, 38% for fruit, 56% for meat, and 60% for seafood - but rice alone reached 100%.',
          vi: 'Nhật Bản nhập khẩu hơn một nửa lượng thực phẩm. Tỷ lệ tự cấp năm 2010 là 59% với ngũ cốc, 81% với rau củ, 38% với trái cây, 56% với thịt và 60% với hải sản - riêng gạo đạt 100%.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      intro: {
        en: 'A country plus the fictional shop names the textbook uses in its examples.',
        vi: 'Một quốc gia cùng các tên cửa hàng giả định mà giáo trình dùng trong ví dụ.'
      },
      items: [
        {
          word: 'メキシコ',
          partOfSpeech: 'noun',
          meaning: { en: 'Mexico', vi: 'Mexico' }
        },
        {
          word: '{大|おお}{阪|さか}デパート',
          partOfSpeech: 'noun',
          meaning: { en: 'Osaka Department Store', vi: 'Bách hóa Osaka' }
        },
        {
          word: 'つるや',
          partOfSpeech: 'noun',
          meaning: { en: 'Tsuruya (a restaurant)', vi: 'Tsuruya (một nhà hàng)' }
        },
        {
          word: 'フランス{屋|や}',
          partOfSpeech: 'noun',
          meaning: { en: 'Furansuya (a supermarket)', vi: 'Furansuya (một siêu thị)' }
        },
        {
          word: '{毎|まい}{日|にち}{屋|や}',
          partOfSpeech: 'noun',
          meaning: { en: 'Mainichiya (a supermarket)', vi: 'Mainichiya (một siêu thị)' }
        }
      ]
    }
  ]
};
