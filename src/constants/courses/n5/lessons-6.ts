import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 6 (objects with を, place with で, invitations). */
export const n5Lesson6: Lesson<Bilingual> = {
  id: 'lesson-6',
  number: 6,
  title: {
    vi: 'Đi cùng tôi nhé?',
    en: 'Would you like to come with me?'
  },
  focus: {
    vi: 'Dùng を cho tân ngữ, で cho địa điểm, và mời bằng ませんか / ましょう.',
    en: 'Use を for the object of a verb and で for the place, and invite people with ませんか / ましょう.'
  },
  vocab: [
    {
      word: '{食|た}べます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ăn',
        en: 'to eat'
      }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'uống',
        en: 'to drink'
      }
    },
    {
      word: '{吸|す}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hút (thuốc lá)',
        en: 'to smoke (cigarettes)'
      }
    },
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhìn, xem',
        en: 'to look at, see, watch'
      }
    },
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghe',
        en: 'to listen, hear'
      }
    },
    {
      word: '{読|よ}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đọc',
        en: 'to read'
      }
    },
    {
      word: '{書|か}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'viết, vẽ',
        en: 'to write, draw'
      }
    },
    {
      word: '{買|か}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mua',
        en: 'to buy'
      }
    },
    {
      word: '{撮|と}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chụp (ảnh)',
        en: 'to take (a photo)'
      }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm, chơi (thể thao, ...)',
        en: 'to do, play (a sport, ...)'
      }
    },
    {
      word: '{会|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gặp (ai đó)',
        en: 'to meet (someone)'
      }
    },
    {
      word: 'ごはん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bữa ăn, cơm',
        en: 'meal, cooked rice'
      }
    },
    {
      word: '{朝|あさ}ごはん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bữa sáng, cơm sáng',
        en: 'breakfast'
      }
    },
    {
      word: '{昼|ひる}ごはん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bữa trưa, cơm trưa',
        en: 'lunch'
      }
    },
    {
      word: '{晩|ばん}ごはん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bữa tối, cơm tối',
        en: 'dinner, evening meal'
      }
    },
    {
      word: 'パン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bánh mì',
        en: 'bread'
      }
    },
    {
      word: '{卵|たまご}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trứng',
        en: 'egg'
      }
    },
    {
      word: '{肉|にく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thịt',
        en: 'meat'
      }
    },
    {
      word: '{魚|さかな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cá',
        en: 'fish'
      }
    },
    {
      word: '{野|や}{菜|さい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rau',
        en: 'vegetables'
      }
    },
    {
      word: '{果物|くだもの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hoa quả, trái cây',
        en: 'fruit'
      }
    },
    {
      word: '{水|みず}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước (để uống, dùng)',
        en: 'water'
      }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trà, trà xanh',
        en: 'tea, green tea'
      }
    },
    {
      word: '{紅|こう}{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trà đen',
        en: 'black tea'
      }
    },
    {
      word: '{牛|ぎゅう}{乳|にゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sữa bò (để uống)',
        en: "cow's milk (for drinking)"
      }
    },
    {
      word: 'ミルク',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'milk - sữa (nói chung, cả sữa cho vào cà phê)',
        en: 'milk (in general, including milk for coffee)'
      }
    },
    {
      word: 'ジュース',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'juice - nước hoa quả',
        en: 'juice'
      }
    },
    {
      word: 'ビール',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bia',
        en: 'beer'
      }
    },
    {
      word: 'お{酒|さけ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rượu, rượu gạo Nhật Bản',
        en: 'alcohol, sake (Japanese rice wine)'
      }
    },
    {
      word: 'たばこ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thuốc lá',
        en: 'cigarette, tobacco'
      }
    },
    {
      word: '{手|て}{紙|がみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lá thư',
        en: 'letter (mail)'
      }
    },
    {
      word: 'レポート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'report - báo cáo',
        en: 'report'
      }
    },
    {
      word: '{写|しゃ}{真|しん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ảnh chụp',
        en: 'photograph'
      }
    },
    {
      word: 'ビデオ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'video, băng video',
        en: 'video, videotape'
      }
    },
    {
      word: '{店|みせ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cửa hàng, tiệm, quán',
        en: 'shop, store, small restaurant'
      }
    },
    {
      word: '{庭|にわ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vườn',
        en: 'garden, yard'
      }
    },
    {
      word: '{宿|しゅく}{題|だい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bài tập về nhà',
        en: 'homework'
      }
    },
    {
      word: 'テニス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tennis - quần vợt',
        en: 'tennis'
      }
    },
    {
      word: 'サッカー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'soccer - bóng đá',
        en: 'soccer'
      }
    },
    {
      word: 'お{花|はな}{見|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi ngắm hoa anh đào',
        en: 'cherry blossom viewing'
      }
    },
    {
      word: '{何|なに}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái gì, gì (cách đọc khi đứng trước を, も, ...)',
        en: 'what (the reading used before を, も, ...)'
      }
    },
    {
      word: 'いっしょに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'cùng, cùng nhau',
        en: 'together'
      }
    },
    {
      word: 'ちょっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'một chút, một lát (hay dùng khi nói chuyện)',
        en: 'a little, a moment (common in conversation)'
      }
    },
    {
      word: 'いつも',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'luôn luôn, lúc nào cũng',
        en: 'always, all the time'
      }
    },
    {
      word: '{時|とき}{々|どき}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thỉnh thoảng',
        en: 'sometimes'
      }
    },
    {
      word: 'それから',
      partOfSpeech: 'conjunction',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'sau đó, rồi (làm việc kế tiếp)',
        en: 'after that, and then (for the next action)'
      }
    },
    {
      word: 'ええ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'vâng, ừ (thân mật hơn はい)',
        en: 'yes, yeah (less formal than はい)'
      }
    }
  ],
  phrases: [
    {
      word: 'いいですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Hay đấy. / Hay quá nhỉ. (tán thành lời rủ, hoặc khen điều vừa nghe)',
        en: 'Sounds good. / How nice. (when you like an invitation or something you have just heard)'
      }
    },
    {
      word: 'わかりました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi hiểu rồi. / Vâng ạ.',
        en: 'I understand. / All right.'
      }
    },
    {
      word: '{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Có chuyện gì thế ạ? (đáp lại khi được gọi)',
        en: 'What is it? (when someone calls you)'
      }
    },
    {
      word: 'じゃ、またあした。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Thế thì hẹn mai gặp lại nhé.',
        en: 'See you tomorrow, then.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson6-soccer',
      title: {
        vi: 'Mời chơi bóng đá',
        en: 'An invitation to play soccer'
      },
      summary: {
        vi: 'Yuki rủ Tom ngày mai cùng chơi bóng đá.',
        en: 'Yuki invites Tom to play soccer together tomorrow.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん。',
          meaning: {
            vi: 'Tom ơi.',
            en: 'Tom?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'はい、{何|なん}ですか？',
          meaning: {
            vi: 'Ơi, có chuyện gì thế?',
            en: 'Yes, what is it?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'あしたは{何|なに}をしますか？',
          meaning: {
            vi: 'Ngày mai bạn làm gì?',
            en: 'What are you doing tomorrow?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{何|なに}もしません。',
          meaning: {
            vi: 'Tôi không làm gì cả.',
            en: "I'm not doing anything."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、いっしょにサッカーをしませんか？',
          meaning: {
            vi: 'Thế thì bạn có muốn cùng chơi bóng đá không?',
            en: 'Then would you like to play soccer together?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいですね。どこでしますか？',
          meaning: {
            vi: 'Hay đấy. Chơi ở đâu?',
            en: 'Sounds good. Where are we playing?'
          }
        },
        {
          speakerId: 'yuki',
          ja: '{学|がっ}{校|こう}でします。{２|に}{時|じ}に{会|あ}いましょう。',
          meaning: {
            vi: 'Ở trường. 2 giờ gặp nhau nhé.',
            en: "At school. Let's meet at 2."
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。じゃ、またあした。',
          meaning: {
            vi: 'Được rồi. Thế thì hẹn mai gặp lại nhé.',
            en: 'All right. See you tomorrow, then.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson6-at-the-shop',
      title: {
        vi: 'Ở cửa hàng',
        en: 'At the shop'
      },
      summary: {
        vi: 'Lin và Ken nói về những thứ định mua, rồi bàn chuyện ăn trưa.',
        en: 'Lin and Ken talk about what they are buying, then about lunch.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'この{店|みせ}で{何|なに}を{買|か}いますか？',
          meaning: {
            vi: 'Bạn mua gì ở cửa hàng này?',
            en: 'What are you going to buy at this shop?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{卵|たまご}と{野|や}{菜|さい}を{買|か}います。それからパンを{買|か}います。',
          meaning: {
            vi: 'Tôi mua trứng và rau. Sau đó mua bánh mì.',
            en: "I'm going to buy eggs and vegetables. After that, I'll buy bread."
          }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}はお{茶|ちゃ}を{買|か}います。',
          meaning: {
            vi: 'Tôi thì mua trà.',
            en: "I'm going to buy tea."
          }
        },
        {
          speakerId: 'ken',
          ja: '{１２|じゅうに}{時|じ}ですね。いっしょに{昼|ひる}ごはんを{食|た}べませんか？',
          meaning: {
            vi: '12 giờ rồi nhỉ. Bạn có muốn cùng ăn trưa không?',
            en: "It's twelve o'clock, isn't it? Would you like to have lunch together?"
          }
        },
        {
          speakerId: 'lin',
          ja: 'ええ、{食|た}べましょう。',
          meaning: {
            vi: 'Ừ, mình ăn nhé.',
            en: "Yes, let's."
          }
        }
      ]
    },
    {
      id: 'conv-lesson6-weekend-report',
      title: {
        vi: 'Kể về chủ nhật',
        en: 'Talking about Sunday'
      },
      summary: {
        vi: 'Mai hỏi anh Alex đã làm gì hôm chủ nhật.',
        en: 'Mai asks Alex what he did on Sunday.'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしましたか？',
          meaning: {
            vi: 'Hôm chủ nhật anh làm gì?',
            en: 'What did you do on Sunday?'
          }
        },
        {
          speakerId: 'alex',
          ja: '{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。',
          meaning: {
            vi: 'Tôi đã chụp ảnh ở Kyoto.',
            en: 'I took photos in Kyoto.'
          }
        },
        {
          speakerId: 'mai',
          ja: '{写|しゃ}{真|しん}ですか。いいですね。',
          meaning: {
            vi: 'Chụp ảnh à. Hay quá nhỉ.',
            en: 'Photos? How nice.'
          }
        },
        {
          speakerId: 'alex',
          ja: '{時|とき}{々|どき}、{京|きょう}{都|と}へ{行|い}きます。',
          meaning: {
            vi: 'Thỉnh thoảng tôi đi Kyoto.',
            en: 'I sometimes go to Kyoto.'
          }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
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
          ja: '{毎|まい}{朝|あさ}パンを{食|た}べます。',
          meaning: {
            vi: 'Sáng nào tôi cũng ăn bánh mì.',
            en: 'I eat bread every morning.'
          }
        }
      ],
      clozes: [
        {
          before: 'ジュース',
          answer: 'を',
          after: '{飲|の}みます。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Tôi uống nước hoa quả.',
            en: 'I drink juice.'
          }
        },
        {
          before: '{手|て}{紙|がみ}',
          answer: 'を',
          after: '{書|か}きます。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Tôi viết thư.',
            en: 'I write letters.'
          }
        },
        {
          before: '{友|とも}{達|だち}',
          answer: 'に',
          after: '{会|あ}います。',
          distractors: ['を', 'で', 'へ'],
          meaning: {
            vi: 'Tôi gặp một người bạn.',
            en: "I'm meeting a friend."
          }
        }
      ],
      title: {
        vi: 'Tân ngữ với を',
        en: 'The object with を'
      },
      explanation: {
        vi: 'Dùng để chỉ thứ mà hành động nhắm tới, như ăn gì, đọc gì, mua gì. Thứ chịu tác động của hành động đứng trước, có を ngay sau. Động từ đứng cuối câu, ngược với tiếng Việt. を không dịch ra tiếng Việt.\nCách ghép: danh từ + を + động từ.\nLưu ý:\n- を đọc là "o". Chữ を chỉ dùng để viết từ này.\n- {会|あ}います (gặp) không đi với を mà đi với に chỉ người mình gặp: {友|とも}{達|だち}に {会|あ}います.\n- かきます nghĩa "vẽ" có chữ Hán riêng ({描|か}きます), khác {書|か}きます (viết). Ở trình độ sơ cấp, từ này thường viết bằng hiragana: かきます.',
        en: 'Use this to mark what the action is aimed at: what you eat, read, buy. The thing the action is done to comes first, with を right after it. The verb ends the sentence, unlike English ("read a book"). を has no English word of its own.\nPattern: noun + を + verb.\nNote:\n- を is read "o". The character を is used only to write this word.\n- {会|あ}います (to meet) does not take を. It takes に, which marks the person you meet: {友|とも}{達|だち}に {会|あ}います.\n- かきます meaning "to draw" has its own kanji ({描|か}きます), different from {書|か}きます (to write). At beginner level it is usually written in hiragana: かきます.'
      },
      examples: [
        {
          ja: 'ジュースを{飲|の}みます。',
          meaning: {
            vi: 'Tôi uống nước hoa quả.',
            en: 'I drink juice.'
          }
        },
        {
          ja: '{本|ほん}を{読|よ}みます。',
          meaning: {
            vi: 'Tôi đọc sách.',
            en: 'I read books.'
          }
        },
        {
          ja: '{手|て}{紙|がみ}を{書|か}きます。',
          meaning: {
            vi: 'Tôi viết thư.',
            en: 'I write letters.'
          }
        }
      ]
    },
    {
      pattern: 'N を します',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}テニスをします。',
          meaning: {
            vi: 'Chủ nhật tôi chơi quần vợt.',
            en: 'I play tennis on Sunday.'
          }
        }
      ],
      clozes: [
        {
          before: 'サッカー',
          answer: 'を',
          after: 'します。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Tôi chơi bóng đá.',
            en: 'I play soccer.'
          }
        },
        {
          before: '{毎|まい}{晩|ばん}、{宿|しゅく}{題|だい}を',
          answer: 'します',
          after: '。',
          distractors: ['しません', 'しました', 'しませんでした'],
          meaning: {
            vi: 'Tối nào tôi cũng làm bài tập về nhà.',
            en: 'I do my homework every night.'
          }
        },
        {
          before: 'きのうテニスを',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しません', 'しませんでした'],
          meaning: {
            vi: 'Hôm qua tôi chơi quần vợt.',
            en: 'I played tennis yesterday.'
          }
        }
      ],
      title: {
        vi: 'Làm một hoạt động (します)',
        en: 'Doing an activity (します)'
      },
      explanation: {
        vi: 'します đi với rất nhiều danh từ làm tân ngữ: môn thể thao và trò chơi, các buổi tụ họp và sự kiện, cùng những việc thường ngày, như {電|でん}{話|わ}を します (gọi điện thoại). N を します nghĩa là làm việc mà danh từ đó chỉ.',
        en: 'します takes many kinds of nouns as its object: sports and games, gatherings and events, and everyday tasks, such as {電|でん}{話|わ}を します (to make a phone call). N を します means doing whatever the noun names.'
      },
      examples: [
        {
          ja: 'サッカーをします。',
          meaning: {
            vi: 'Tôi chơi bóng đá.',
            en: 'I play soccer.'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}をします。',
          meaning: {
            vi: 'Chúng tôi họp.',
            en: 'We have a meeting.'
          }
        },
        {
          ja: '{宿|しゅく}{題|だい}をします。',
          meaning: {
            vi: 'Tôi làm bài tập về nhà.',
            en: 'I do my homework.'
          }
        },
        {
          ja: 'お{花|はな}{見|み}をします。',
          meaning: {
            vi: 'Tôi đi ngắm hoa anh đào.',
            en: 'I go cherry blossom viewing.'
          }
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしますか？',
          meaning: {
            vi: 'Chủ nhật anh/chị làm gì?',
            en: 'What will you do on Sunday?'
          }
        },
        {
          ja: 'ビデオを{見|み}ます。',
          meaning: {
            vi: 'Tôi xem video. (trả lời câu "Chủ nhật anh/chị làm gì?")',
            en: 'I\'ll watch a video. (answer to "What will you do on Sunday?")'
          }
        },
        {
          ja: '{何|なに}もしません。',
          meaning: {
            vi: 'Tôi không làm gì cả. (trả lời câu "Chủ nhật anh/chị làm gì?")',
            en: 'I won\'t do anything. (answer to "What will you do on Sunday?")'
          }
        }
      ],

      clozes: [
        {
          before: 'きのう',
          answer: '{何|なに}',
          after: 'をしましたか？',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: {
            vi: 'Hôm qua anh/chị làm gì?',
            en: 'What did you do yesterday?'
          }
        },
        {
          before: 'あした{何|なに}を',
          answer: 'しますか？',
          after: '',
          distractors: ['しましたか？', 'します。', 'しませんか？'],
          meaning: {
            vi: 'Ngày mai anh/chị làm gì?',
            en: 'What are you doing tomorrow?'
          }
        },
        {
          before: '「きのう{何|なに}をしましたか？」「{何|なに}',
          answer: 'も',
          after: 'しませんでした。」',
          distractors: ['を', 'は', 'が'],
          meaning: {
            vi: 'Hôm qua anh/chị làm gì? - Tôi không làm gì cả.',
            en: "What did you do yesterday? - I didn't do anything."
          }
        }
      ],
      explanation: {
        vi: 'Dùng {何|なに}を để hỏi ai đó làm gì. Đuôi động từ cho biết lúc nào: しますか hỏi việc sẽ làm hoặc thường làm, しましたか hỏi việc đã làm.',
        en: 'Use {何|なに}を to ask what someone does. The verb ending tells you when: しますか asks about something someone will do or usually does, しましたか about something they did.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng cách nêu hành động, giữ đuôi của câu hỏi: しますか → 〜ます, しましたか → 〜ました. Muốn nói không làm gì cả thì dùng {何|なに}も + động từ phủ định.',
          en: 'Answer by saying the action, keeping the ending of the question: しますか → 〜ます, しましたか → 〜ました. To say you do nothing at all, use {何|なに}も + a negative verb.'
        },

        examples: [
          {
            ja: 'きのう{何|なに}をしましたか？',
            meaning: {
              vi: 'Hôm qua bạn làm gì?',
              en: 'What did you do yesterday?'
            },

            dialogueGroup: 'qa-6-3-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'サッカーをしました。',
            meaning: {
              vi: 'Tôi đã chơi bóng đá.',
              en: 'I played soccer.'
            },
            dialogueGroup: 'qa-6-3-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？',
            meaning: {
              vi: 'Thứ hai bạn làm gì?',
              en: 'What will you do on Monday?'
            },

            dialogueGroup: 'qa-6-3-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{何|なに}もしません。',
            meaning: {
              vi: 'Tôi không làm gì cả.',
              en: "I'm not doing anything."
            },

            dialogueGroup: 'qa-6-3-2',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'なん / なに',
      flashcardSentences: [
        {
          ja: 'それは{何|なん}の{本|ほん}ですか？',
          meaning: {
            vi: 'Đó là sách gì?',
            en: 'What kind of book is that?'
          }
        },
        {
          ja: '{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
          meaning: {
            vi: 'Sách tiếng Nhật. (trả lời câu "Đó là sách gì?")',
            en: 'It\'s a Japanese language book. (answer to "What kind of book is that?")'
          }
        },
        {
          ja: '{何|なに}を{飲|の}みますか？',
          meaning: {
            vi: 'Anh/Chị uống gì?',
            en: 'What will you drink?'
          }
        },
        {
          ja: 'コーヒーを{飲|の}みます。',
          meaning: {
            vi: 'Tôi uống cà phê. (trả lời câu "Anh/Chị uống gì?")',
            en: 'I\'ll have coffee. (answer to "What will you drink?")'
          }
        }
      ],
      clozes: [
        {
          before: 'それは',
          answer: 'なん',
          after: 'ですか？',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: {
            vi: 'Cái đó là gì?',
            en: 'What is that?'
          }
        },
        {
          before: '',
          answer: 'なに',
          after: 'を{食|た}べますか？',
          distractors: ['なん', 'だれ', 'どこ'],
          meaning: {
            vi: 'Anh/Chị ăn gì?',
            en: 'What will you eat?'
          }
        },
        {
          before: '',
          answer: 'なん',
          after: 'の{本|ほん}ですか？',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: {
            vi: 'Sách gì vậy?',
            en: 'What kind of book is it?'
          }
        }
      ],
      title: {
        vi: 'Khi nào đọc なん, khi nào なに',
        en: 'When to read なん and when なに'
      },
      explanation: {
        vi: 'なん và なに là cùng một từ, nghĩa là "gì". Cách đọc đổi theo từ đứng ngay sau.\n- Đọc なん khi đứng trước です, で, の, と, và trước từ chỉ đơn vị đếm (từ đi sau con số): {何|なん}{時|じ} (mấy giờ), {何|なん}{番|ばん} (số mấy).\n- Các trường hợp khác thường đọc なに, như khi đứng trước を và も.\nLưu ý: muốn hỏi "bằng gì" (phương tiện, công cụ) thì nói なんで, đúng như quy tắc trên. Nhưng なんで còn có nghĩa là "tại sao", nên cũng có thể nói なにで để người nghe khỏi nhầm.',
        en: 'なん and なに are the same word, meaning "what". The reading depends on the word right after it.\n- Read なん before です, で, の, と, and before counters (words that come after a number): {何|なん}{時|じ} (what time), {何|なん}{番|ばん} (what number).\n- Elsewhere it is usually なに, for example before を and も.\nNote: to ask "by what" (transport, a tool), say なんで, as the rule above says. But なんで also means "why", so you can also say なにで to avoid confusion.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'それは{何|なん}の{本|ほん}ですか？',
            meaning: {
              vi: 'Đó là sách gì?',
              en: 'What kind of book is that?'
            },
            dialogueGroup: 'qa-6-4-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{日|に}{本|ほん}{語|ご}の{本|ほん}です。',
            meaning: {
              vi: 'Sách tiếng Nhật.',
              en: "It's a Japanese language book."
            },
            dialogueGroup: 'qa-6-4-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{何|なに}を{買|か}いますか？',
            meaning: {
              vi: 'Bạn mua gì?',
              en: 'What will you buy?'
            },
            dialogueGroup: 'qa-6-4-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: '{果物|くだもの}を{買|か}います。',
            meaning: {
              vi: 'Tôi mua hoa quả.',
              en: "I'll buy some fruit."
            },
            dialogueGroup: 'qa-6-4-2',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          ja: 'デパートで{靴|くつ}を{買|か}います。',
          meaning: {
            vi: 'Tôi mua giày ở cửa hàng bách hóa.',
            en: 'I buy shoes at the department store.'
          }
        },
        {
          ja: '{駅|えき}で{買|か}いました。',
          meaning: {
            vi: 'Tôi mua ở nhà ga. (trả lời câu "Anh/Chị mua cái cặp này ở đâu?")',
            en: 'I bought it at the station. (answer to "Where did you buy this bag?")'
          }
        },
        {
          ja: 'このかばんをどこで{買|か}いましたか？',
          meaning: {
            vi: 'Anh/Chị mua cái cặp này ở đâu?',
            en: 'Where did you buy this bag?'
          }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}',
          answer: 'で',
          after: '{新|しん}{聞|ぶん}を{買|か}います。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Tôi mua báo ở ga.',
            en: 'I buy a newspaper at the station.'
          }
        },
        {
          before: '{庭|にわ}',
          answer: 'で',
          after: '{写|しゃ}{真|しん}を{撮|と}ります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Tôi chụp ảnh ở ngoài vườn.',
            en: 'I take photos in the garden.'
          }
        },
        {
          before: 'どこ',
          answer: 'で',
          after: '{写|しゃ}{真|しん}を{撮|と}りましたか？',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Anh/Chị đã chụp ảnh ở đâu?',
            en: 'Where did you take photos?'
          }
        }
      ],
      title: {
        vi: 'Nơi diễn ra hành động (で)',
        en: 'Where an action takes place (で)'
      },
      explanation: {
        vi: 'で sau danh từ chỉ địa điểm cho biết hành động diễn ra ở đâu. Cách dùng này khác với [で](n5-5: N で {行|い}きます / {来|き}ます / {帰|かえ}ります) chỉ phương tiện đi lại.',
        en: 'で after a place noun shows where an action takes place. This is a different use from [で](n5-5: N で {行|い}きます / {来|き}ます / {帰|かえ}ります), which marks the means of transport.'
      },
      examples: [
        {
          ja: '{駅|えき}で{新|しん}{聞|ぶん}を{買|か}います。',
          meaning: {
            vi: 'Tôi mua báo ở ga.',
            en: 'I buy a newspaper at the station.'
          }
        },
        {
          ja: '{庭|にわ}で{写|しゃ}{真|しん}を{撮|と}ります。',
          meaning: {
            vi: 'Tôi chụp ảnh ở ngoài vườn.',
            en: 'I take photos in the garden.'
          }
        },
        {
          ja: '{学|がっ}{校|こう}で{昼|ひる}ごはんを{食|た}べます。',
          meaning: {
            vi: 'Tôi ăn cơm trưa ở trường.',
            en: 'I eat lunch at school.'
          }
        },
        {
          ja: '{家|うち}でビデオを{見|み}ます。',
          meaning: {
            vi: 'Tôi xem video ở nhà.',
            en: 'I watch videos at home.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi nơi diễn ra hành động bằng どこで. Trả lời bằng địa điểm + で.',
          en: 'Ask where an action takes place with どこで. Answer with a place + で.'
        },
        examples: [
          {
            ja: 'どこで{昼|ひる}ごはんを{食|た}べますか？',
            meaning: {
              vi: 'Anh ăn trưa ở đâu?',
              en: 'Where do you eat lunch?'
            },
            dialogueGroup: 'where-do',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{会|かい}{社|しゃ}で{食|た}べます。',
            meaning: {
              vi: 'Tôi ăn ở công ty.',
              en: 'I eat at work.'
            },
            dialogueGroup: 'where-do',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V ませんか',
      flashcardSentences: [
        {
          ja: 'いっしょにお{茶|ちゃ}を{飲|の}みませんか？',
          meaning: {
            vi: 'Anh/Chị có muốn cùng uống trà không?',
            en: 'Would you like to have some tea together?'
          }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: {
            vi: 'Vâng, hay đấy. (trả lời câu "Anh/Chị có muốn cùng uống trà không?")',
            en: 'Sure, sounds good. (answer to "Would you like to have some tea together?")'
          }
        },
        {
          ja: 'すみません、{今日|きょう}はちょっと……。',
          meaning: {
            vi: 'Xin lỗi, hôm nay thì hơi khó... (trả lời câu "Anh/Chị có muốn cùng uống trà không?")',
            en: 'Sorry, today is a little... (answer to "Would you like to have some tea together?")'
          }
        }
      ],
      clozes: [
        {
          before: 'いっしょにテニスを',
          answer: 'しませんか？',
          after: '',
          distractors: ['しません。', 'しましたか？', 'しませんでしたか？'],
          meaning: {
            vi: 'Anh/Chị có muốn cùng chơi quần vợt không? (lời mời)',
            en: 'Would you like to play tennis together? (an invitation)'
          }
        },
        {
          before: 'いっしょに{昼|ひる}ごはんを{食|た}べ',
          answer: 'ませんか？',
          after: '',
          distractors: ['ません。', 'ましたか？', 'ませんでしたか？'],
          meaning: {
            vi: 'Anh/Chị có muốn cùng ăn trưa không? (lời mời)',
            en: 'Would you like to have lunch together? (an invitation)'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}、いっしょに{京|きょう}{都|と}へ{行|い}き',
          answer: 'ませんか？',
          after: '',
          distractors: ['ません。', 'ましたか？', 'ます。'],
          meaning: {
            vi: 'Chủ nhật anh/chị có muốn cùng đi Kyoto không? (lời mời)',
            en: 'Would you like to go to Kyoto together on Sunday? (an invitation)'
          }
        }
      ],
      title: {
        vi: 'Mời bằng ませんか',
        en: 'Inviting with ませんか'
      },
      explanation: {
        vi: 'Dùng để mời hoặc rủ người nghe cùng làm việc gì với mình. Hỏi bằng dạng phủ định là để người nghe tự quyết định, nên nghe lịch sự.\nCách ghép: đổi ます thành ませんか (します → しませんか).',
        en: 'Use this to invite the listener to do something with you. Asking in the negative leaves the decision to the listener, so it sounds polite. In English this is "Would you like to...?" or "Why don\'t we...?".\nPattern: change ます to ませんか (します → しませんか).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời thì nói ええ、いいですね (ừ, hay đấy), hoặc ええ rồi đổi ます thành [ましょう](n5-6: V ましょう) (cùng ... nhé): ええ、しましょう.\nTừ chối thì nói lửng すみません、ちょっと…… (xin lỗi, hơi khó...), không từ chối thẳng. ちょっと vốn nghĩa là "một chút", nói lửng như vậy là ngụ ý không tiện.',
          en: 'To accept, say ええ、いいですね (sure, sounds good), or ええ and change ます to [ましょう](n5-6: V ましょう) (let\'s ...): ええ、しましょう.\nTo decline, trail off with すみません、ちょっと…… (sorry, it\'s a bit...) instead of saying no directly. ちょっと itself means "a little", and trailing off like this hints that it is not convenient.'
        },
        examples: [
          {
            ja: 'いっしょにテニスをしませんか？',
            meaning: {
              vi: 'Bạn có muốn cùng chơi quần vợt không?',
              en: 'Would you like to play tennis together?'
            },
            dialogueGroup: 'qa-6-6-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、しましょう。',
            meaning: {
              vi: 'Ừ, mình chơi nhé.',
              en: "Yes, let's."
            },
            dialogueGroup: 'qa-6-6-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか？',
            meaning: {
              vi: 'Chị có muốn cùng ăn trưa không?',
              en: 'Would you like to have lunch together?'
            },

            dialogueGroup: 'qa-6-6-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'すみません、ちょっと……。',
            meaning: {
              vi: 'Xin lỗi, chắc là hơi khó...',
              en: "Sorry, it's a little..."
            },
            dialogueGroup: 'qa-6-6-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V ましょう',
      flashcardSentences: [
        {
          ja: '{駅|えき}で{会|あ}いましょう。',
          meaning: {
            vi: 'Mình gặp nhau ở nhà ga nhé.',
            en: "Let's meet at the station."
          }
        }
      ],
      clozes: [
        {
          before: 'ちょっと{休|やす}み',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: {
            vi: 'Chúng ta nghỉ một chút nhé. (rủ, đề xuất)',
            en: "Let's take a short break. (a suggestion)"
          }
        },
        {
          before: '{１０|じゅう}{時|じ}に{駅|えき}で{会|あ}い',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ました', 'ませんでした'],
          meaning: {
            vi: '10 giờ gặp nhau ở ga nhé. (rủ, đề xuất)',
            en: "Let's meet at the station at 10. (a suggestion)"
          }
        },
        {
          before: '「いっしょにテニスをしませんか？」「ええ、',
          answer: 'しましょう',
          after: '。」',
          distractors: ['します', 'しません', 'しました'],
          meaning: {
            vi: 'Anh/Chị có muốn cùng chơi quần vợt không? - Vâng, mình chơi nhé. (nhận lời mời)',
            en: "Would you like to play tennis together? - Yes, let's. (accepting the invitation)"
          }
        }
      ],
      title: {
        vi: 'Đề xuất bằng ましょう',
        en: 'Suggesting with ましょう'
      },
      explanation: {
        vi: 'ましょう chủ động rủ cùng làm việc gì, và cũng dùng để nhận lời mời. [ませんか](n5-6: V ませんか) để người nghe tự quyết định, còn ましょう dùng khi nghĩ người nghe cũng đồng ý, hoặc để chốt việc cùng làm.',
        en: 'ましょう means "let\'s": it actively suggests doing something together, and it is also used to accept an invitation. [ませんか](n5-6: V ませんか) leaves the decision to the listener, while ましょう is for when you think the listener will agree, or to settle a plan you are making together.'
      },
      examples: [
        {
          ja: 'ちょっと{休|やす}みましょう。',
          meaning: {
            vi: 'Chúng ta nghỉ một chút nhé.',
            en: "Let's take a short break."
          }
        },
        {
          ja: 'いっしょにごはんを{食|た}べましょう。',
          meaning: {
            vi: 'Chúng ta cùng ăn cơm nhé.',
            en: "Let's eat together."
          }
        },
        {
          ja: '{１０|じゅう}{時|じ}に{駅|えき}で{会|あ}いましょう。',
          meaning: {
            vi: '10 giờ gặp nhau ở ga nhé.',
            en: "Let's meet at the station at 10."
          }
        }
      ]
    },
    {
      pattern: 'N ですか',
      flashcardSentences: [
        {
          ja: 'ハワイですか。いいですね。',
          meaning: {
            vi: 'Hawaii à. Hay quá nhỉ.',
            en: 'Hawaii? How nice.'
          }
        }
      ],
      clozes: [
        {
          before:
            '「{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。」「{京|きょう}{都|と}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Chủ nhật tôi đã đi Kyoto. - Kyoto à. Hay quá nhỉ.',
            en: 'I went to Kyoto on Sunday. - Kyoto? How nice.'
          }
        },
        {
          before: '「あしたお{花|はな}{見|み}をします。」「お{花|はな}{見|み}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Ngày mai tôi đi ngắm hoa anh đào. - Ngắm hoa à. Hay quá nhỉ.',
            en: "I'm going cherry blossom viewing tomorrow. - Cherry blossom viewing? How nice."
          }
        },
        {
          before: '「きのう、{友|とも}{達|だち}とテニスをしました。」「テニス',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Hôm qua tôi chơi quần vợt với bạn bè. - Quần vợt à. Hay quá nhỉ.',
            en: 'I played tennis with friends yesterday. - Tennis? How nice.'
          }
        }
      ],
      title: {
        vi: 'Nhắc lại thông tin mới với か',
        en: 'Repeating new information with か'
      },
      explanation: {
        vi: 'Dùng khi vừa nghe một điều mình chưa biết: nhắc lại danh từ vừa nghe rồi thêm ですか, giống "... à".\nか ở đây không dùng để hỏi. Nó cho thấy người nói vừa nghe được điều mới, cùng ý với [そうですか](n5-2: そうですか) (vậy à).\nLưu ý: câu hỏi thật 〜ですか đọc lên giọng và chờ người kia trả lời. Câu nhắc lại này đọc xuống giọng như そうですか và không chờ trả lời.',
        en: 'Use this when you have just heard something you did not know: repeat the noun you heard and add ですか, the way English echoes a word ("Kyoto?").\nThe か here does not ask anything. It shows that you have just taken in something new, the same idea as [そうですか](n5-2: そうですか) (I see).\nNote: a real question 〜ですか goes up at the end and waits for an answer. This echo goes down like そうですか and does not wait for an answer.'
      },
      examples: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。',
          meaning: {
            vi: 'Chủ nhật tôi đã đi Kyoto.',
            en: 'I went to Kyoto on Sunday.'
          },
          dialogueGroup: 'echo-kyoto',
          speaker: {
            name: 'マリア',
            gender: 'female'
          }
        },
        {
          ja: '{京|きょう}{都|と}ですか。いいですね。',
          meaning: {
            vi: 'Kyoto à. Hay quá nhỉ.',
            en: 'Kyoto? How nice.'
          },
          dialogueGroup: 'echo-kyoto',
          speaker: {
            name: '山田',
            gender: 'male'
          }
        }
      ]
    }
  ]
};
