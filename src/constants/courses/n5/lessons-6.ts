import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 6 (objects with を, place with で, invitations). */
export const n5Lesson6: Lesson = {
  id: 'lesson-6',
  number: 6,
  title: { vi: 'Cùng đi với tôi nhé?' },
  focus: { vi: 'Dùng を cho tân ngữ, で cho địa điểm, và mời bằng ませんか / ましょう.' },
  vocab: [
    {
      word: '{食|た}べます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ăn' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'uống' }
    },
    {
      word: '{吸|す}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'hút (thuốc lá)' }
    },
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhìn, xem' }
    },
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nghe' }
    },
    {
      word: '{読|よ}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đọc' }
    },
    {
      word: '{書|か}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'viết, vẽ' }
    },
    {
      word: '{買|か}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'mua' }
    },
    {
      word: '{撮|と}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'chụp (ảnh)' }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm, chơi (thể thao)' }
    },
    {
      word: '{会|あ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'gặp (ai đó)' }
    },
    {
      word: 'ごはん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bữa ăn, cơm' }
    },
    {
      word: '{朝|あさ}ごはん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bữa sáng, cơm sáng' }
    },
    {
      word: '{昼|ひる}ごはん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bữa trưa, cơm trưa' }
    },
    {
      word: '{晩|ばん}ごはん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bữa tối, cơm tối' }
    },
    {
      word: 'パン',
      partOfSpeech: 'noun',
      meaning: { vi: 'bánh mì' }
    },
    {
      word: '{卵|たまご}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trứng' }
    },
    {
      word: '{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thịt' }
    },
    {
      word: '{魚|さかな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cá' }
    },
    {
      word: '{野|や}{菜|さい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'rau' }
    },
    {
      word: '{果|くだ}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hoa quả, trái cây' }
    },
    {
      word: '{水|みず}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước (để uống, dùng)' }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trà, trà xanh' }
    },
    {
      word: '{紅|こう}{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trà đen' }
    },
    {
      word: '{牛|ぎゅう}{乳|にゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sữa bò (để uống)' }
    },
    {
      word: 'ミルク',
      partOfSpeech: 'noun',
      meaning: { vi: 'milk - sữa (nói chung, cả sữa cho vào cà phê)' }
    },
    {
      word: 'ジュース',
      partOfSpeech: 'noun',
      meaning: { vi: 'juice - nước hoa quả' }
    },
    {
      word: 'ビール',
      partOfSpeech: 'noun',
      meaning: { vi: 'bia' }
    },
    {
      word: 'お{酒|さけ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'rượu, rượu gạo Nhật Bản' }
    },
    {
      word: 'たばこ',
      partOfSpeech: 'noun',
      meaning: { vi: 'thuốc lá' }
    },
    {
      word: '{手|て}{紙|がみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lá thư' }
    },
    {
      word: 'レポート',
      partOfSpeech: 'noun',
      meaning: { vi: 'report - báo cáo' }
    },
    {
      word: '{写|しゃ}{真|しん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ảnh chụp' }
    },
    {
      word: 'ビデオ',
      partOfSpeech: 'noun',
      meaning: { vi: 'video, băng video' }
    },
    {
      word: '{店|みせ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cửa hàng, tiệm, quán' }
    },
    {
      word: '{庭|にわ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vườn' }
    },
    {
      word: '{宿|しゅく}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bài tập về nhà' }
    },
    {
      word: 'テニス',
      partOfSpeech: 'noun',
      meaning: { vi: 'tennis - quần vợt, ten-nít' }
    },
    {
      word: 'サッカー',
      partOfSpeech: 'noun',
      meaning: { vi: 'soccer - bóng đá' }
    },
    {
      word: 'お{花|はな}{見|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi ngắm hoa anh đào' }
    },
    {
      word: '{何|なに}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái gì, gì' }
    },
    {
      word: 'いっしょに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'cùng, cùng nhau' }
    },
    {
      word: 'ちょっと',
      partOfSpeech: 'adverb',
      meaning: { vi: 'một chút, một lát (hay dùng khi nói chuyện)' }
    },
    {
      word: 'いつも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'luôn luôn, lúc nào cũng' }
    },
    {
      word: '{時|とき}{々|どき}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thỉnh thoảng' }
    },
    {
      word: 'それから',
      partOfSpeech: 'conjunction',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'sau đó, rồi (làm việc kế tiếp)' }
    },
    {
      word: 'ええ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'vâng, được (thân mật hơn はい)' }
    }
  ],
  phrases: [
    {
      word: 'いいですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Được đấy nhỉ. / Hay quá nhỉ. (tán thành lời rủ, hoặc khen điều vừa nghe)' }
    },
    {
      word: 'わかりました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi hiểu rồi. / Vâng ạ.' }
    },
    {
      word: '{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Có chuyện gì thế ạ? (đáp lại khi được gọi)' }
    },
    {
      word: 'じゃ、またあした。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Thế thì hẹn gặp lại ngày mai.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson6-soccer',
      title: { vi: 'Mời chơi bóng đá' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、あしたは{何|なに}をしますか？',
          meaning: { vi: 'Tom, ngày mai bạn làm gì?' }
        },
        {
          speakerId: 'tom',
          ja: '{何|なに}もしません。',
          meaning: { vi: 'Tôi không làm gì cả.' }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、いっしょにサッカーをしませんか？',
          meaning: { vi: 'Thế thì cùng chơi bóng đá với tôi không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいですね。どこでしますか？',
          meaning: { vi: 'Hay quá nhỉ. Chơi ở đâu?' }
        },
        {
          speakerId: 'yuki',
          ja: '{学|がっ}{校|こう}でします。{2|に}{時|じ}に{会|あ}いましょう。',
          meaning: { vi: 'Ở trường. 2 giờ gặp nhau nhé.' }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。じゃ、またあした。',
          meaning: { vi: 'Tôi hiểu rồi. Thế thì hẹn gặp lại ngày mai.' }
        }
      ]
    },
    {
      id: 'conv-lesson6-at-the-shop',
      title: { vi: 'Ở cửa hàng' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'この{店|みせ}で{何|なに}を{買|か}いますか？',
          meaning: { vi: 'Bạn mua gì ở cửa hàng này?' }
        },
        {
          speakerId: 'ken',
          ja: '{卵|たまご}と{野|や}{菜|さい}を{買|か}います。それからパンを{買|か}います。',
          meaning: { vi: 'Tôi mua trứng và rau. Sau đó mua bánh mì.' }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}はお{茶|ちゃ}を{買|か}います。',
          meaning: { vi: 'Tôi mua trà.' }
        },
        {
          speakerId: 'ken',
          ja: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか？',
          meaning: { vi: 'Cùng ăn cơm trưa với tôi không?' }
        },
        {
          speakerId: 'lin',
          ja: 'ええ、{食|た}べましょう。',
          meaning: { vi: 'Vâng, cùng ăn nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson6-weekend-report',
      title: { vi: 'Kể về chủ nhật' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしましたか？',
          meaning: { vi: 'Chủ nhật bạn đã làm gì?' }
        },
        {
          speakerId: 'alex',
          ja: '{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。',
          meaning: { vi: 'Tôi đã chụp ảnh ở Kyoto.' }
        },
        {
          speakerId: 'mai',
          ja: '{写|しゃ}{真|しん}ですか。いいですね。',
          meaning: { vi: 'Ảnh à? Hay quá nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: '{時|とき}{々|どき}、{京|きょう}{都|と}へ{行|い}きます。',
          meaning: { vi: 'Thỉnh thoảng tôi đi Kyoto.' }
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
          meaning: { vi: 'Sáng nào tôi cũng ăn bánh mì.' }
        }
      ],
      clozes: [
        {
          before: 'ジュース',
          answer: 'を',
          after: '{飲|の}みます。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi uống nước hoa quả.' }
        },
        {
          before: '{手|て}{紙|がみ}',
          answer: 'を',
          after: '{書|か}きます。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi viết thư.' }
        },
        {
          before: '{写|しゃ}{真|しん}',
          answer: 'を',
          after: '{撮|と}ります。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi chụp ảnh.' }
        }
      ],
      title: { vi: 'Tân ngữ với を' },
      explanation: {
        vi: 'を chỉ tân ngữ trực tiếp của ngoại động từ - đối tượng mà hành động tác động tới. Ngược với tiếng Việt, tân ngữ + を đứng trước, động từ đứng cuối câu. Viết là を nhưng đọc là "o", và chữ を chỉ dùng cho trợ từ này. Riêng {会|あ}います đi với に, không đi với を: {友|とも}{達|だち}に {会|あ}います (tôi gặp bạn bè). に chỉ người mình gặp. Khi {書|か}きます nghĩa là "vẽ" thì viết bằng hiragana: かきます.'
      },
      examples: [
        { ja: 'ジュースを{飲|の}みます。', meaning: { vi: 'Tôi uống nước hoa quả.' } },
        { ja: '{本|ほん}を{読|よ}みます。', meaning: { vi: 'Tôi đọc sách.' } },
        { ja: '{手|て}{紙|がみ}を{書|か}きます。', meaning: { vi: 'Tôi viết thư.' } }
      ]
    },
    {
      pattern: 'N を します',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}テニスをします。',
          meaning: { vi: 'Chủ nhật tôi chơi quần vợt.' }
        }
      ],
      clozes: [
        {
          before: 'サッカー',
          answer: 'を',
          after: 'します。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi chơi bóng đá.' }
        },
        {
          before: '{毎|まい}{晩|ばん}、{宿|しゅく}{題|だい}を',
          answer: 'します',
          after: '。',
          distractors: ['しません', 'しました', 'しませんでした'],
          meaning: { vi: 'Tối nào tôi cũng làm bài tập về nhà.' }
        },
        {
          before: 'きのうテニスを',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しません', 'しませんでした'],
          meaning: { vi: 'Hôm qua tôi chơi quần vợt.' }
        }
      ],
      title: { vi: 'Làm một hoạt động (します)' },
      explanation: {
        vi: 'します đi với rất nhiều danh từ làm tân ngữ: môn thể thao và game, các buổi tụ họp và sự kiện, cùng những việc thường ngày, như {電|でん}{話|わ}を します (gọi điện thoại). N を します nghĩa là làm việc mà danh từ đó chỉ.'
      },
      examples: [
        { ja: 'サッカーをします。', meaning: { vi: 'Tôi chơi bóng đá.' } },
        { ja: '{会|かい}{議|ぎ}をします。', meaning: { vi: 'Chúng tôi họp.' } },
        { ja: '{宿|しゅく}{題|だい}をします。', meaning: { vi: 'Tôi làm bài tập về nhà.' } },
        { ja: 'お{花|はな}{見|み}をします。', meaning: { vi: 'Chúng tôi đi ngắm hoa anh đào.' } }
      ]
    },
    {
      pattern: '{何|なに} を しますか',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしますか？',
          meaning: { vi: 'Chủ nhật bạn làm gì?' }
        },
        {
          ja: 'ビデオを{見|み}ます。',
          meaning: { vi: 'Tôi xem video. (trả lời câu "Chủ nhật bạn làm gì?")' }
        },
        {
          ja: '{何|なに}もしません。',
          meaning: { vi: 'Tôi không làm gì cả. (trả lời câu "Chủ nhật bạn làm gì?")' }
        }
      ],

      clozes: [
        {
          before: 'きのう',
          answer: '{何|なに}',
          after: 'をしましたか？',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: { vi: 'Hôm qua bạn làm gì?' }
        },
        {
          before: '{月|げつ}{曜|よう}{日|び}、{何|なに}を',
          answer: 'しますか？',
          after: '',
          distractors: ['しましたか？', 'します。', 'しませんか？'],
          meaning: { vi: 'Thứ hai bạn sẽ làm gì?' }
        },
        {
          before: '「きのう{何|なに}をしましたか？」「{何|なに}',
          answer: 'も',
          after: 'しませんでした。」',
          distractors: ['を', 'は', 'が'],
          meaning: { vi: 'Hôm qua bạn làm gì? - Tôi không làm gì cả.' }
        }
      ],
      title: { vi: 'Hỏi ai đó làm gì' },
      explanation: {
        vi: 'Dùng {何|なに}を để hỏi ai đó làm hành động gì. Thời của câu nằm ở します: しますか cho tương lai hoặc thói quen, しましたか cho quá khứ.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng cách nêu hành động, giữ đúng thời của câu hỏi. Muốn phủ định toàn bộ thì dùng {何|なに}も + động từ phủ định.'
        },

        examples: [
          {
            ja: 'きのう{何|なに}をしましたか？',
            meaning: { vi: 'Hôm qua bạn làm gì?' },

            dialogueGroup: 'qa-6-3-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'サッカーをしました。',
            meaning: { vi: 'Tôi đã chơi bóng đá.' },
            dialogueGroup: 'qa-6-3-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？',
            meaning: { vi: 'Thứ hai bạn làm gì?' },

            dialogueGroup: 'qa-6-3-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{何|なに}もしません。',
            meaning: { vi: 'Tôi không làm gì cả.' },

            dialogueGroup: 'qa-6-3-2',
            speaker: { name: 'マイ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'なん / なに',
      flashcardSentences: [
        { ja: '{何|なに}を{飲|の}みますか？', meaning: { vi: 'Bạn uống gì?' } },
        {
          ja: 'コーヒーを{飲|の}みます。',
          meaning: { vi: 'Tôi uống cà phê. (trả lời câu "Bạn uống gì?")' }
        }
      ],
      clozes: [
        {
          before: 'それは',
          answer: 'なん',
          after: 'ですか？',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { vi: 'Đó là cái gì?' }
        },
        {
          before: '',
          answer: 'なに',
          after: 'を{食|た}べますか？',
          distractors: ['なん', 'だれ', 'どこ'],
          meaning: { vi: 'Bạn ăn gì?' }
        },
        {
          before: '',
          answer: 'なん',
          after: 'の{本|ほん}ですか？',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { vi: 'Đó là sách về gì?' }
        }
      ],
      title: { vi: 'Khi nào đọc なん, khi nào なに' },
      explanation: {
        vi: 'なん và なに là cùng một từ. Đọc なん khi đứng trước です, で, の, と và trước đơn vị đếm ({何|なん}{時|じ}, {何|なん}{番|ばん}). Đọc なに khi đứng trước を và も. Hỏi bằng phương tiện hay công cụ gì thì dùng なんで, cũng có thể nói なにで để khỏi nhầm với なんで nghĩa là "tại sao".'
      },
      examples: [
        { ja: 'それは{何|なん}ですか？', meaning: { vi: 'Đó là cái gì?' } },
        { ja: '{何|なん}の{本|ほん}ですか？', meaning: { vi: 'Sách gì vậy?' } },
        {
          ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？',
          meaning: { vi: 'Bạn đi Tokyo bằng gì?' }
        },
        { ja: '{何|なに}を{買|か}いますか？', meaning: { vi: 'Bạn mua gì?' } }
      ]
    },
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          ja: 'デパートで{靴|くつ}を{買|か}います。',
          meaning: { vi: 'Tôi mua giày ở cửa hàng bách hóa.' }
        },
        {
          ja: '{駅|えき}で{買|か}いました。',
          meaning: { vi: 'Tôi đã mua ở nhà ga. (trả lời câu "Bạn đã mua cái cặp này ở đâu?")' }
        },
        {
          ja: 'このかばんをどこで{買|か}いましたか？',
          meaning: { vi: 'Bạn đã mua cái cặp này ở đâu?' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}',
          answer: 'で',
          after: '{新|しん}{聞|ぶん}を{買|か}います。',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Tôi mua báo ở nhà ga.' }
        },
        {
          before: '{庭|にわ}',
          answer: 'で',
          after: '{写|しゃ}{真|しん}を{撮|と}ります。',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Tôi chụp ảnh ở ngoài vườn.' }
        },
        {
          before: 'どこ',
          answer: 'で',
          after: '{写|しゃ}{真|しん}を{撮|と}りましたか？',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Bạn đã chụp ảnh ở đâu?' }
        }
      ],
      title: { vi: 'Nơi diễn ra hành động (で)' },
      explanation: {
        vi: 'で sau danh từ chỉ địa điểm cho biết hành động diễn ra ở đâu. Đây là cách dùng khác với bài 5, nơi で chỉ phương tiện di chuyển.'
      },
      examples: [
        {
          ja: '{駅|えき}で{新|しん}{聞|ぶん}を{買|か}います。',
          meaning: { vi: 'Tôi mua báo ở ga.' }
        },
        {
          ja: '{庭|にわ}で{写|しゃ}{真|しん}を{撮|と}ります。',
          meaning: { vi: 'Tôi chụp ảnh ở vườn.' }
        },
        {
          ja: '{学|がっ}{校|こう}で{昼|ひる}ごはんを{食|た}べます。',
          meaning: { vi: 'Tôi ăn cơm trưa ở trường.' }
        },
        { ja: '{家|うち}でビデオを{見|み}ます。', meaning: { vi: 'Tôi xem video ở nhà.' } }
      ],
      answers: {
        explanation: { vi: 'Hỏi nơi diễn ra hành động bằng どこで. Trả lời bằng địa điểm + で.' },
        examples: [
          {
            ja: 'どこで{昼|ひる}ごはんを{食|た}べますか？',
            meaning: { vi: 'Bạn ăn trưa ở đâu?' },
            dialogueGroup: 'where-do',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{会|かい}{社|しゃ}で{食|た}べます。',
            meaning: { vi: 'Tôi ăn ở công ty.' },
            dialogueGroup: 'where-do',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V ませんか',
      flashcardSentences: [
        {
          ja: 'いっしょにお{茶|ちゃ}を{飲|の}みませんか？',
          meaning: { vi: 'Bạn có muốn cùng uống trà không?' }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: { vi: 'Ừ, hay đấy. (trả lời câu "Bạn có muốn cùng uống trà không?")' }
        },
        {
          ja: 'すみません、{今日|きょう}はちょっと……。',
          meaning: {
            vi: 'Xin lỗi, hôm nay thì hơi khó... (trả lời câu "Bạn có muốn cùng uống trà không?")'
          }
        }
      ],
      clozes: [
        {
          before: 'いっしょにテニスを',
          answer: 'しませんか？',
          after: '',
          distractors: ['しません。', 'しましたか？', 'しませんでしたか？'],
          meaning: { vi: 'Bạn có muốn cùng chơi quần vợt không? (lời mời)' }
        },
        {
          before: 'いっしょに{昼|ひる}ごはんを{食|た}べ',
          answer: 'ませんか？',
          after: '',
          distractors: ['ません。', 'ましたか？', 'ませんでしたか？'],
          meaning: { vi: 'Bạn có muốn cùng ăn trưa không? (lời mời)' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}、いっしょに{京|きょう}{都|と}へ{行|い}き',
          answer: 'ませんか？',
          after: '',
          distractors: ['ません。', 'ましたか？', 'ます。'],
          meaning: { vi: 'Chủ nhật bạn có muốn cùng đi Kyoto không? (lời mời)' }
        }
      ],
      title: { vi: 'Mời bằng ませんか' },
      explanation: {
        vi: 'Câu hỏi phủ định với ませんか dùng để mời hoặc đề nghị người nghe làm việc gì. Dạng phủ định để người nghe tự quyết định, nên nghe lịch sự.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời bằng ええ kèm いいですね hoặc dạng ましょう. Muốn từ chối nhẹ nhàng thì bỏ lửng すみません、ちょっと…… thay vì từ chối thẳng. ちょっと vốn nghĩa là "một chút", nói lửng như vậy là ngụ ý không tiện.'
        },
        examples: [
          {
            ja: 'いっしょにテニスをしませんか？',
            meaning: { vi: 'Cùng chơi quần vợt với tôi không?' },
            dialogueGroup: 'qa-6-6-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'ええ、しましょう。',
            meaning: { vi: 'Vâng, chơi nhé.' },
            dialogueGroup: 'qa-6-6-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか？',
            meaning: { vi: 'Cùng ăn cơm trưa với tôi không?' },

            dialogueGroup: 'qa-6-6-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'すみません、ちょっと……。',
            meaning: { vi: 'Xin lỗi, tôi hơi...' },
            dialogueGroup: 'qa-6-6-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'V ましょう',
      flashcardSentences: [
        { ja: '{駅|えき}で{会|あ}いましょう。', meaning: { vi: 'Mình gặp nhau ở nhà ga nhé.' } }
      ],
      clozes: [
        {
          before: 'ちょっと{休|やす}み',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: { vi: 'Chúng ta nghỉ một chút đi. (rủ, đề xuất)' }
        },
        {
          before: '{10|じゅう}{時|じ}に{駅|えき}で{会|あ}い',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ました', 'ませんでした'],
          meaning: { vi: 'Mình gặp nhau ở ga lúc 10 giờ nhé. (rủ, đề xuất)' }
        },
        {
          before: '「いっしょにテニスをしませんか？」「ええ、',
          answer: 'しましょう',
          after: '。」',
          distractors: ['します', 'しません', 'しました'],
          meaning: {
            vi: 'Bạn có muốn cùng chơi quần vợt không? - Ừ, chơi thôi. (nhận lời và rủ lại)'
          }
        }
      ],
      title: { vi: 'Đề xuất bằng ましょう' },
      explanation: {
        vi: 'ましょう chủ động rủ cùng làm việc gì, và cũng dùng để nhận lời mời. ませんか để người nghe tự quyết định, còn ましょう dùng khi nghĩ người nghe cũng đồng ý, hoặc để chốt việc cùng làm.'
      },
      examples: [
        { ja: 'ちょっと{休|やす}みましょう。', meaning: { vi: 'Chúng ta nghỉ một chút nhé.' } },
        {
          ja: 'いっしょにごはんを{食|た}べましょう。',
          meaning: { vi: 'Chúng ta cùng ăn cơm nhé.' }
        },
        {
          ja: '{10|じゅう}{時|じ}に{駅|えき}で{会|あ}いましょう。',
          meaning: { vi: '10 giờ gặp nhau ở ga nhé.' }
        }
      ]
    },
    {
      pattern: 'N ですか',
      flashcardSentences: [
        { ja: 'ハワイですか。いいですね。', meaning: { vi: 'Hawaii à? Hay quá nhỉ.' } }
      ],
      clozes: [
        {
          before:
            '「{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。」「{京|きょう}{都|と}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Chủ nhật tôi đã đi Kyoto. - Kyoto à? Hay quá nhỉ.' }
        },
        {
          before: '「あしたお{花|はな}{見|み}をします。」「お{花|はな}{見|み}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Ngày mai tôi đi ngắm hoa anh đào. - Ngắm hoa à? Hay quá nhỉ.' }
        },
        {
          before: '「きのう、{友|とも}{達|だち}とテニスをしました。」「テニス',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Hôm qua tôi chơi quần vợt với bạn bè. - Quần vợt à? Hay quá nhỉ.' }
        }
      ],
      title: { vi: 'Nhắc lại thông tin mới với か' },
      explanation: {
        vi: 'か ở cuối câu còn cho thấy người nói vừa tiếp nhận điều mình chưa biết. Bạn nhắc lại thông tin mới rồi thêm か, cùng ý với そうですか ở bài 2. Đọc xuống giọng như そうですか, đây không phải câu hỏi chờ trả lời.'
      },
      examples: [
        {
          ja: '{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。',
          meaning: { vi: 'Chủ nhật tôi đã đi Kyoto.' },
          dialogueGroup: 'echo-kyoto',
          speaker: { name: 'マリア', gender: 'female' }
        },
        {
          ja: '{京|きょう}{都|と}ですか。いいですね。',
          meaning: { vi: 'Kyoto à? Hay quá nhỉ.' },
          dialogueGroup: 'echo-kyoto',
          speaker: { name: '山田', gender: 'male' }
        }
      ]
    }
  ]
};
