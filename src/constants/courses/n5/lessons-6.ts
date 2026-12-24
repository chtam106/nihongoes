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
      meaning: { vi: 'một chút' }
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
      meaning: { vi: 'Được đấy nhỉ. / Hay quá.' }
    },
    {
      word: 'わかりました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi hiểu rồi. / Vâng ạ.' }
    },
    {
      word: '{何|なん}ですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Có gì đấy ạ? / Cái gì vậy? (đáp lại khi được gọi)' }
    },
    {
      word: 'じゃ、また あした。',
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
          ja: 'トムさん、あしたは {何|なに}を しますか。',
          meaning: { vi: 'Tom, ngày mai bạn làm gì?' }
        },
        {
          speakerId: 'tom',
          ja: '{何|なに}も しません。',
          meaning: { vi: 'Tôi không làm gì cả.' }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、いっしょに サッカーを しませんか。',
          meaning: { vi: 'Thế thì cùng chơi bóng đá với tôi không?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいですね。どこで しますか。',
          meaning: { vi: 'Hay quá nhỉ. Chơi ở đâu?' }
        },
        {
          speakerId: 'yuki',
          ja: '{学|がっ}{校|こう}で します。2{時|じ}に {会|あ}いましょう。',
          meaning: { vi: 'Ở trường. 2 giờ gặp nhau nhé.' }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。じゃ、また あした。',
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
          ja: 'この {店|みせ}で {何|なに}を {買|か}いますか。',
          meaning: { vi: 'Bạn mua gì ở cửa hàng này?' }
        },
        {
          speakerId: 'ken',
          ja: '{卵|たまご}と {野|や}{菜|さい}を {買|か}います。それから パンを {買|か}います。',
          meaning: { vi: 'Tôi mua trứng và rau. Sau đó mua bánh mì.' }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}は お{茶|ちゃ}を {買|か}います。',
          meaning: { vi: 'Tôi mua trà.' }
        },
        {
          speakerId: 'ken',
          ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。',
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
          ja: '{日|にち}{曜|よう}{日|び} {何|なに}を しましたか。',
          meaning: { vi: 'Chủ nhật bạn đã làm gì?' }
        },
        {
          speakerId: 'alex',
          ja: '{京|きょう}{都|と}で {写|しゃ}{真|しん}を {撮|と}りました。',
          meaning: { vi: 'Tôi đã chụp ảnh ở Kyoto.' }
        },
        {
          speakerId: 'mai',
          ja: '{写|しゃ}{真|しん}ですか。いいですね。',
          meaning: { vi: 'Ảnh à? Hay quá nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: '{時|とき}{々|どき} {京|きょう}{都|と}へ {行|い}きます。',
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
          ja: '{毎|まい}{朝|あさ} パンを {食|た}べます。',
          meaning: { vi: 'Sáng nào tôi cũng ăn bánh mì.' }
        }
      ],
      clozes: [
        {
          before: 'ジュース',
          answer: 'を',
          after: ' {飲|の}みます。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi uống nước hoa quả.' }
        },
        {
          before: '{手|て}{紙|がみ}',
          answer: 'を',
          after: ' {書|か}きます。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi viết thư.' }
        },
        {
          before: '{写|しゃ}{真|しん}',
          answer: 'を',
          after: ' {撮|と}ります。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi chụp ảnh.' }
        }
      ],
      highlights: ['を'],
      title: { vi: 'Tân ngữ với を' },
      explanation: {
        vi: 'を chỉ tân ngữ trực tiếp của ngoại động từ - đối tượng mà hành động tác động tới. Ngược với tiếng Việt, tân ngữ + を đứng trước, động từ đứng cuối câu. Viết là を nhưng đọc là "o", và chữ を chỉ dùng cho trợ từ này. Riêng {会|あ}います đi với に, không đi với を: {友|とも}{達|だち}に {会|あ}います (tôi gặp bạn bè). Khi {書|か}きます nghĩa là "vẽ" thì viết bằng hiragana: かきます.'
      },
      examples: [
        { ja: 'ジュースを {飲|の}みます。', meaning: { vi: 'Tôi uống nước hoa quả.' } },
        { ja: '{本|ほん}を {読|よ}みます。', meaning: { vi: 'Tôi đọc sách.' } },
        { ja: '{手|て}{紙|がみ}を {書|か}きます。', meaning: { vi: 'Tôi viết thư.' } }
      ]
    },
    {
      pattern: 'N を します',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び} テニスを します。',
          meaning: { vi: 'Chủ nhật tôi chơi quần vợt.' }
        }
      ],
      clozes: [
        {
          before: 'サッカー',
          answer: 'を',
          after: ' します。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Tôi chơi bóng đá.' }
        },
        {
          before: '{毎|まい}{晩|ばん} {宿|しゅく}{題|だい}を ',
          answer: 'します',
          after: '。',
          distractors: ['しません', 'しました', 'しませんでした'],
          meaning: { vi: 'Tối nào tôi cũng làm bài tập về nhà.' }
        },
        {
          before: 'きのう テニスを ',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しません', 'しませんでした'],
          meaning: { vi: 'Hôm qua tôi đã chơi tennis.' }
        }
      ],
      highlights: ['を', 'します'],
      title: { vi: 'Làm một hoạt động (します)' },
      explanation: {
        vi: 'します đi với rất nhiều danh từ làm tân ngữ: môn thể thao và game, các buổi tụ họp và sự kiện, cùng những việc thường ngày, như {電|でん}{話|わ}を します (gọi điện thoại). N を します nghĩa là làm việc mà danh từ đó chỉ.'
      },
      examples: [
        { ja: 'サッカーを します。', meaning: { vi: 'Tôi chơi bóng đá.' } },
        { ja: '{会|かい}{議|ぎ}を します。', meaning: { vi: 'Chúng tôi họp.' } },
        { ja: '{宿|しゅく}{題|だい}を します。', meaning: { vi: 'Tôi làm bài tập về nhà.' } },
        { ja: 'お{花|はな}{見|み}を します。', meaning: { vi: 'Chúng tôi đi ngắm hoa anh đào.' } }
      ]
    },
    {
      pattern: '{何|なに} を しますか',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び} {何|なに}を しますか。',
          meaning: { vi: 'Chủ nhật bạn làm gì?' }
        },
        {
          ja: 'ビデオを {見|み}ます。',
          meaning: { vi: 'Tôi xem video. (trả lời câu "Chủ nhật bạn làm gì?")' }
        },
        {
          ja: '{何|なに}も しません。',
          meaning: { vi: 'Tôi không làm gì cả. (trả lời câu "Chủ nhật bạn làm gì?")' }
        }
      ],

      clozes: [
        {
          before: 'きのう ',
          answer: '{何|なに}',
          after: 'を しましたか。',
          distractors: ['だれ', 'どこ', 'いつ'],
          meaning: { vi: 'Hôm qua bạn đã làm gì?' }
        },
        {
          before: '{月|げつ}{曜|よう}{日|び} {何|なに}を ',
          answer: 'しますか',
          after: '。',
          distractors: ['しましたか', 'します', 'しませんか'],
          meaning: { vi: 'Thứ hai bạn sẽ làm gì?' }
        },
        {
          before: '「きのう {何|なに}を しましたか。」「{何|なに}',
          answer: 'も',
          after: ' しませんでした。」',
          distractors: ['を', 'は', 'が'],
          meaning: { vi: 'Hôm qua bạn đã làm gì? - Tôi đã không làm gì cả.' }
        }
      ],
      highlights: ['何', 'を', ['します', 'しました'], 'か'],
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
            ja: 'きのう {何|なに}を しましたか。',
            meaning: { vi: 'Hôm qua bạn đã làm gì?' },

            dialogueGroup: 'qa-6-3-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'サッカーを しました。',
            meaning: { vi: 'Tôi đã chơi bóng đá.' },
            dialogueGroup: 'qa-6-3-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{月|げつ}{曜|よう}{日|び} {何|なに}を しますか。',
            meaning: { vi: 'Thứ hai bạn làm gì?' },

            dialogueGroup: 'qa-6-3-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{何|なに}も しません。',
            meaning: { vi: 'Tôi không làm gì cả.' },

            dialogueGroup: 'qa-6-3-2',
            speaker: { name: 'マイ', gender: 'female' }
          }
        ],
        highlights: ['を', 'も', ['しました', 'しません']]
      }
    },
    {
      pattern: 'なん / なに',
      flashcardSentences: [
        { ja: '{何|なに}を {飲|の}みますか。', meaning: { vi: 'Bạn uống gì?' } },
        {
          ja: 'コーヒーを {飲|の}みます。',
          meaning: { vi: 'Tôi uống cà phê. (trả lời câu "Bạn uống gì?")' }
        }
      ],
      clozes: [
        {
          before: 'それは ',
          answer: 'なん',
          after: 'ですか。',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { vi: 'Đó là cái gì?' }
        },
        {
          before: '',
          answer: 'なに',
          after: 'を {食|た}べますか。',
          distractors: ['なん', 'だれ', 'どこ'],
          meaning: { vi: 'Bạn ăn gì?' }
        },
        {
          before: '',
          answer: 'なん',
          after: 'の {本|ほん}ですか。',
          distractors: ['なに', 'だれ', 'どこ'],
          meaning: { vi: 'Đó là sách về gì?' }
        }
      ],
      highlights: ['何', 'です', 'か', 'の', 'で', 'を'],
      title: { vi: 'Khi nào đọc なん, khi nào なに' },
      explanation: {
        vi: 'なん và なに là cùng một từ. Đọc なん khi đứng trước です, で, の, と và trước đơn vị đếm ({何|なん}{時|じ}, {何|なん}{番|ばん}). Đọc なに khi đứng trước が, を và も. なんで hỏi phương tiện. なんで còn có nghĩa "tại sao", nên khi chỉ muốn hỏi "bằng gì", người Nhật cũng nói なにで (trường hợp ngoại lệ).'
      },
      examples: [
        { ja: 'それは {何|なん}ですか。', meaning: { vi: 'Đó là cái gì?' } },
        { ja: '{何|なん}の {本|ほん}ですか。', meaning: { vi: 'Sách gì vậy?' } },
        {
          ja: '{何|なん}で {東|とう}{京|きょう}へ {行|い}きますか。',
          meaning: { vi: 'Bạn đi đến Tokyo bằng gì?' }
        },
        { ja: '{何|なに}を {買|か}いますか。', meaning: { vi: 'Bạn mua gì?' } }
      ]
    },
    {
      pattern: 'N で V',
      flashcardSentences: [
        {
          ja: 'デパートで {靴|くつ}を {買|か}います。',
          meaning: { vi: 'Tôi mua giày ở cửa hàng bách hóa.' }
        },
        {
          ja: '{駅|えき}で {買|か}いました。',
          meaning: { vi: 'Tôi đã mua ở nhà ga. (trả lời câu "Bạn đã mua cái cặp này ở đâu?")' }
        },
        {
          ja: 'この かばんを どこで {買|か}いましたか。',
          meaning: { vi: 'Bạn đã mua cái cặp này ở đâu?' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}',
          answer: 'で',
          after: ' {新|しん}{聞|ぶん}を {買|か}います。',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Tôi mua báo ở nhà ga.' }
        },
        {
          before: '{庭|にわ}',
          answer: 'で',
          after: ' {写|しゃ}{真|しん}を {撮|と}ります。',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Tôi chụp ảnh ở ngoài vườn.' }
        },
        {
          before: 'どこ',
          answer: 'で',
          after: ' {写|しゃ}{真|しん}を {撮|と}りましたか。',
          distractors: ['に', 'を', 'へ'],
          meaning: { vi: 'Bạn đã chụp ảnh ở đâu?' }
        }
      ],
      highlights: ['で'],
      title: { vi: 'Nơi diễn ra hành động (で)' },
      explanation: {
        vi: 'で sau danh từ chỉ địa điểm cho biết hành động diễn ra ở đâu. Đây là cách dùng khác với bài 5, nơi で chỉ phương tiện di chuyển.'
      },
      examples: [
        {
          ja: '{駅|えき}で {新|しん}{聞|ぶん}を {買|か}います。',
          meaning: { vi: 'Tôi mua báo ở ga.' }
        },
        {
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}ります。',
          meaning: { vi: 'Tôi chụp ảnh ở vườn.' }
        },
        {
          ja: '{学|がっ}{校|こう}で {昼|ひる}ごはんを {食|た}べます。',
          meaning: { vi: 'Tôi ăn cơm trưa ở trường.' }
        },
        { ja: 'うちで ビデオを {見|み}ます。', meaning: { vi: 'Tôi xem video ở nhà.' } }
      ],
      answers: {
        explanation: { vi: 'Hỏi nơi diễn ra hành động bằng どこで. Trả lời bằng địa điểm + で.' },
        highlights: ['どこ', 'で', 'か'],
        examples: [
          {
            ja: 'どこで {昼|ひる}ごはんを {食|た}べますか。',
            meaning: { vi: 'Bạn ăn trưa ở đâu?' },
            dialogueGroup: 'where-do',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{会|かい}{社|しゃ}で {食|た}べます。',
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
          ja: 'いっしょに お{茶|ちゃ}を {飲|の}みませんか。',
          meaning: { vi: 'Bạn có muốn cùng uống trà không?' }
        },
        {
          ja: 'ええ、いいですね。',
          meaning: { vi: 'Ừ, hay đấy. (trả lời câu "Bạn có muốn cùng uống trà không?")' }
        },
        {
          ja: 'すみません、きょうは ちょっと……。',
          meaning: {
            vi: 'Xin lỗi, hôm nay thì hơi khó... (trả lời câu "Bạn có muốn cùng uống trà không?")'
          }
        }
      ],
      clozes: [
        {
          before: 'いっしょに テニスを ',
          answer: 'しませんか',
          after: '。',
          distractors: ['しません', 'しましたか', 'しませんでしたか'],
          meaning: { vi: 'Bạn có muốn cùng chơi tennis không? (lời mời)' }
        },
        {
          before: 'いっしょに {昼|ひる}ごはんを {食|た}べ',
          answer: 'ませんか',
          after: '。',
          distractors: ['ません', 'ましたか', 'ませんでしたか'],
          meaning: { vi: 'Bạn có muốn cùng ăn trưa không? (lời mời)' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び} いっしょに {京|きょう}{都|と}へ {行|い}き',
          answer: 'ませんか',
          after: '。',
          distractors: ['ません', 'ましたか', 'ます'],
          meaning: { vi: 'Chủ nhật bạn có muốn cùng đi đến Kyoto không? (lời mời)' }
        }
      ],
      highlights: ['ません', 'か'],
      title: { vi: 'Mời bằng ませんか' },
      explanation: {
        vi: 'Câu hỏi phủ định với ませんか dùng để mời hoặc đề nghị người nghe làm việc gì. Dạng phủ định để người nghe tự quyết định, nên nghe lịch sự.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời bằng ええ kèm いいですね hoặc dạng ましょう. Muốn từ chối nhẹ nhàng thì bỏ lửng すみません、ちょっと... thay vì từ chối thẳng. ちょっと vốn nghĩa là "một chút", nói lửng như vậy là ngụ ý không tiện.'
        },
        examples: [
          {
            ja: 'いっしょに テニスを しませんか。',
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
            ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。',
            meaning: { vi: 'Cùng ăn cơm trưa với tôi không?' },

            dialogueGroup: 'qa-6-6-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'すみません、ちょっと…',
            meaning: { vi: 'Xin lỗi, tôi hơi...' },
            dialogueGroup: 'qa-6-6-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ],
        highlights: ['ええ', 'ましょう', 'ちょっと']
      }
    },
    {
      pattern: 'V ましょう',
      flashcardSentences: [
        { ja: '{駅|えき}で {会|あ}いましょう。', meaning: { vi: 'Mình gặp nhau ở nhà ga nhé.' } }
      ],
      clozes: [
        {
          before: 'ちょっと {休|やす}み',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: { vi: 'Chúng ta nghỉ một chút đi. (rủ, đề xuất)' }
        },
        {
          before: '10{時|じ}に {駅|えき}で {会|あ}い',
          answer: 'ましょう',
          after: '。',
          distractors: ['ます', 'ました', 'ませんでした'],
          meaning: { vi: 'Mình gặp nhau ở ga lúc 10 giờ nhé. (rủ, đề xuất)' }
        },
        {
          before: '「いっしょに テニスを しませんか。」「ええ、',
          answer: 'しましょう',
          after: '。」',
          distractors: ['します', 'しません', 'しました'],
          meaning: {
            vi: 'Bạn có muốn cùng chơi tennis không? - Ừ, chơi thôi. (nhận lời và rủ lại)'
          }
        }
      ],
      highlights: ['ましょう'],
      title: { vi: 'Đề xuất bằng ましょう' },
      explanation: {
        vi: 'ましょう chủ động rủ cùng làm việc gì, và cũng dùng để nhận lời mời. ませんか để người nghe tự quyết định, còn ましょう dùng khi nghĩ người nghe cũng đồng ý, hoặc để chốt việc cùng làm.'
      },
      examples: [
        { ja: 'ちょっと {休|やす}みましょう。', meaning: { vi: 'Chúng ta nghỉ một chút nhé.' } },
        {
          ja: 'いっしょに ごはんを {食|た}べましょう。',
          meaning: { vi: 'Chúng ta cùng ăn cơm nhé.' }
        },
        {
          ja: '10{時|じ}に {駅|えき}で {会|あ}いましょう。',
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
            '「{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。」「{京|きょう}{都|と}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Chủ nhật tôi đã đi đến Kyoto. - Kyoto à? Hay quá nhỉ.' }
        },
        {
          before: '「あした お{花|はな}{見|み}を します。」「お{花|はな}{見|み}',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Ngày mai tôi đi ngắm hoa anh đào. - Ngắm hoa à? Hay quá nhỉ.' }
        },
        {
          before: '「きのう {友|とも}{達|だち}と テニスを しました。」「テニス',
          answer: 'ですか',
          after: '。いいですね。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Hôm qua tôi đã chơi tennis với bạn bè. - Tennis à? Hay quá nhỉ.' }
        }
      ],
      highlights: ['です', 'か'],
      title: { vi: 'Nhắc lại thông tin mới với か' },
      explanation: {
        vi: 'か ở cuối câu còn cho thấy người nói vừa tiếp nhận điều mình chưa biết. Bạn nhắc lại thông tin mới rồi thêm か, cùng ý với そうですか ở bài 2.'
      },
      examples: [
        {
          ja: '{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。',
          meaning: { vi: 'Chủ nhật tôi đã đi đến Kyoto.' },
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
  ],
  reading: [
    {
      id: 'reading-lesson6-meals',
      title: { vi: 'Bữa ăn của tôi' },
      titleJa: '{私|わたし}の ごはん',

      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{日|にち} {朝|あさ}ごはんを {食|た}べます。',
          meaning: { vi: 'Hằng ngày tôi ăn bữa sáng.' }
        },
        {
          ja: 'パンと {卵|たまご}を {食|た}べます。それから {牛|ぎゅう}{乳|にゅう}を {飲|の}みます。',
          meaning: { vi: 'Tôi ăn bánh mì và trứng. Sau đó tôi uống sữa.' }
        },
        {
          ja: '{会|かい}{社|しゃ}で {昼|ひる}ごはんを {食|た}べます。',
          meaning: { vi: 'Tôi ăn bữa trưa ở công ty.' }
        },
        {
          ja: 'うちで {晩|ばん}ごはんを {食|た}べます。{晩|ばん}は いつも {魚|さかな}を {食|た}べます。',
          meaning: { vi: 'Tôi ăn bữa tối ở nhà. Buổi tối tôi luôn ăn cá.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Buổi sáng người nói uống gì?' },
          ja: '{朝|あさ} {何|なに}を {飲|の}みますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Sữa' },
              ja: '{牛|ぎゅう}{乳|にゅう}'
            },
            {
              id: 'b',
              label: { vi: 'Trà đen' },
              ja: '{紅|こう}{茶|ちゃ}'
            },
            { id: 'c', label: { vi: 'Nước hoa quả' }, ja: 'ジュース' },
            {
              id: 'd',
              label: { vi: 'Nước' },
              ja: '{水|みず}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người nói ăn trưa ở đâu?' },
          ja: 'どこで {昼|ひる}ごはんを {食|た}べますか。',

          choices: [
            { id: 'a', label: { vi: 'Ở nhà' }, ja: 'うちで' },
            {
              id: 'b',
              label: { vi: 'Ở công ty' },
              ja: '{会|かい}{社|しゃ}で'
            },
            {
              id: 'c',
              label: { vi: 'Ở quán' },
              ja: '{店|みせ}で'
            },
            {
              id: 'd',
              label: { vi: 'Ở trường' },
              ja: '{学|がっ}{校|こう}で'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { vi: 'Buổi tối người nói luôn ăn gì?' },
          ja: '{晩|ばん}は いつも {何|なに}を {食|た}べますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Thịt' },
              ja: '{肉|にく}'
            },
            { id: 'b', label: { vi: 'Bánh mì' }, ja: 'パン' },
            {
              id: 'c',
              label: { vi: 'Cá' },
              ja: '{魚|さかな}'
            },
            {
              id: 'd',
              label: { vi: 'Rau' },
              ja: '{野|や}{菜|さい}'
            }
          ],
          correctId: 'c'
        }
      ]
    },
    {
      id: 'reading-lesson6-saturday',
      title: { vi: 'Thứ bảy' },
      titleJa: '{土|ど}{曜|よう}{日|び}',

      lines: [
        {
          ja: '{土|ど}{曜|よう}{日|び} {友|とも}{達|だち}と テニスを しました。',
          meaning: { vi: 'Thứ bảy tôi đã chơi quần vợt với bạn bè.' }
        },
        {
          ja: 'それから {店|みせ}で ジュースを {買|か}いました。',
          meaning: { vi: 'Sau đó tôi mua nước hoa quả ở cửa hàng.' }
        },
        { ja: 'うちで ビデオを {見|み}ました。', meaning: { vi: 'Tôi đã xem video ở nhà.' } },
        {
          ja: 'きのうは {何|なに}も しませんでした。',
          meaning: { vi: 'Hôm qua tôi không làm gì cả.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người nói chơi quần vợt với ai?' },
          ja: 'だれと テニスを しましたか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Bạn bè' },
              ja: '{友|とも}{達|だち}と'
            },
            {
              id: 'b',
              label: { vi: 'Gia đình' },
              ja: '{家|か}{族|ぞく}と'
            },
            {
              id: 'c',
              label: { vi: 'Một mình' },
              ja: '{一|ひと}{人|り}で'
            },
            {
              id: 'd',
              label: { vi: 'Giáo viên' },
              ja: '{先|せん}{生|せい}と'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người nói mua gì ở cửa hàng?' },
          ja: '{店|みせ}で {何|なに}を {買|か}いましたか。',

          choices: [
            { id: 'a', label: { vi: 'Bánh mì' }, ja: 'パン' },
            { id: 'b', label: { vi: 'Nước hoa quả' }, ja: 'ジュース' },
            {
              id: 'c',
              label: { vi: 'Báo' },
              ja: '{新|しん}{聞|ぶん}'
            },
            {
              id: 'd',
              label: { vi: 'Trứng' },
              ja: '{卵|たまご}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { vi: 'Hôm qua người nói làm gì?' },
          ja: 'きのう {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Chơi quần vợt' },
              ja: 'テニスを しました'
            },
            {
              id: 'b',
              label: { vi: 'Xem video' },
              ja: 'ビデオを {見|み}ました'
            },
            {
              id: 'c',
              label: { vi: 'Không làm gì cả' },
              ja: '{何|なに}も しませんでした'
            },
            {
              id: 'd',
              label: { vi: 'Chơi bóng đá' },
              ja: 'サッカーを しました'
            }
          ],
          correctId: 'c'
        }
      ]
    },
    {
      id: 'reading-lesson6-invitation',
      title: { vi: 'Một lời mời' },
      titleJa: 'お{花|はな}{見|み}',
      lines: [
        {
          ja: 'あした いっしょに お{花|はな}{見|み}を しませんか。',
          meaning: { vi: 'Ngày mai cùng đi ngắm hoa anh đào với tôi không?' }
        },
        {
          ja: '9{時|じ}に {駅|えき}で {会|あ}いましょう。',
          meaning: { vi: '9 giờ gặp nhau ở ga nhé.' }
        },
        {
          ja: '{大|おお}{阪|さか}{城|じょう}で {写|しゃ}{真|しん}を {撮|と}りましょう。',
          meaning: { vi: 'Chúng ta chụp ảnh ở lâu đài Osaka nhé.' }
        },
        {
          ja: '{店|みせ}で {昼|ひる}ごはんを {食|た}べませんか。',
          meaning: { vi: 'Cùng ăn trưa ở quán không?' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Họ gặp nhau ở đâu?' },
          ja: 'どこで {会|あ}いますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Ở nhà ga' },
              ja: '{駅|えき}で'
            },
            {
              id: 'b',
              label: { vi: 'Ở lâu đài Osaka' },
              ja: '{大|おお}{阪|さか}{城|じょう}で'
            },
            {
              id: 'c',
              label: { vi: 'Ở quán' },
              ja: '{店|みせ}で'
            },
            { id: 'd', label: { vi: 'Ở nhà' }, ja: 'うちで' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Họ gặp nhau lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に {会|あ}いますか。',

          choices: [
            {
              id: 'a',
              label: { vi: '7 giờ' },
              ja: '7{時|じ}'
            },
            {
              id: 'b',
              label: { vi: '9 giờ' },
              ja: '9{時|じ}'
            },
            {
              id: 'c',
              label: { vi: '10 giờ' },
              ja: '10{時|じ}'
            },
            {
              id: 'd',
              label: { vi: '12 giờ' },
              ja: '12{時|じ}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { vi: 'Ở lâu đài Osaka họ định làm gì?' },
          ja: '{大|おお}{阪|さか}{城|じょう}で {何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Ăn trưa' },
              ja: '{昼|ひる}ごはんを {食|た}べます'
            },
            {
              id: 'b',
              label: { vi: 'Chụp ảnh' },
              ja: '{写|しゃ}{真|しん}を {撮|と}ります'
            },
            { id: 'c', label: { vi: 'Chơi quần vợt' }, ja: 'テニスを します' },
            {
              id: 'd',
              label: { vi: 'Đọc sách' },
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
      title: { vi: 'Rau củ' },
      items: [
        {
          word: 'きゅうり',
          partOfSpeech: 'noun',
          meaning: { vi: 'dưa chuột' }
        },
        {
          word: 'トマト',
          partOfSpeech: 'noun',
          meaning: { vi: 'tomato - cà chua' }
        },
        {
          word: 'なす',
          partOfSpeech: 'noun',
          meaning: { vi: 'cà tím' }
        },
        {
          word: '{豆|まめ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'hạt đậu' }
        },
        {
          word: 'キャベツ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cabbage - bắp cải' }
        },
        {
          word: 'ねぎ',
          partOfSpeech: 'noun',
          meaning: { vi: 'hành lá' }
        },
        {
          word: 'はくさい',
          partOfSpeech: 'noun',
          meaning: { vi: 'cải thảo' }
        },
        {
          word: 'ほうれんそう',
          partOfSpeech: 'noun',
          meaning: { vi: 'rau bina, cải bó xôi' }
        },
        {
          word: 'レタス',
          partOfSpeech: 'noun',
          meaning: { vi: 'lettuce - rau diếp' }
        },
        {
          word: 'じゃがいも',
          partOfSpeech: 'noun',
          meaning: { vi: 'khoai tây' }
        },
        {
          word: 'だいこん',
          partOfSpeech: 'noun',
          meaning: { vi: 'củ cải' }
        },
        {
          word: 'たまねぎ',
          partOfSpeech: 'noun',
          meaning: { vi: 'hành tây' }
        },
        {
          word: 'にんじん',
          partOfSpeech: 'noun',
          meaning: { vi: 'cà rốt' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Hoa quả' },
      items: [
        {
          word: 'いちご',
          partOfSpeech: 'noun',
          meaning: { vi: 'dâu tây' }
        },
        {
          word: 'もも',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả đào' }
        },
        {
          word: 'すいか',
          partOfSpeech: 'noun',
          meaning: { vi: 'dưa hấu' }
        },
        {
          word: 'ぶどう',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả nho' }
        },
        {
          word: 'なし',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả lê' }
        },
        {
          word: 'かき',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả hồng' }
        },
        {
          word: 'みかん',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả quýt' }
        },
        {
          word: 'りんご',
          partOfSpeech: 'noun',
          meaning: { vi: 'quả táo' }
        },
        {
          word: 'バナナ',
          partOfSpeech: 'noun',
          meaning: { vi: 'banana - chuối' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Thịt' },
      items: [
        {
          word: '{牛|ぎゅう}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thịt bò' }
        },
        {
          word: '{鶏|とり}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thịt gà' }
        },
        {
          word: '{豚|ぶた}{肉|にく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thịt lợn' }
        },
        {
          word: 'ソーセージ',
          partOfSpeech: 'noun',
          meaning: { vi: 'sausage - xúc xích' }
        },
        {
          word: 'ハム',
          partOfSpeech: 'noun',
          meaning: { vi: 'ham - giăm bông' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Cá và hải sản' },
      items: [
        {
          word: 'あじ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá sòng' }
        },
        {
          word: 'いわし',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá mòi' }
        },
        {
          word: 'さば',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá thu' }
        },
        {
          word: 'さんま',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá thu đao' }
        },
        {
          word: 'さけ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá hồi' }
        },
        {
          word: 'まぐろ',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá ngừ' }
        },
        {
          word: 'たい',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá tráp' }
        },
        {
          word: 'たら',
          partOfSpeech: 'noun',
          meaning: { vi: 'cá tuyết' }
        },
        {
          word: 'えび',
          partOfSpeech: 'noun',
          meaning: { vi: 'tôm' }
        },
        {
          word: 'かに',
          partOfSpeech: 'noun',
          meaning: { vi: 'cua' }
        },
        {
          word: 'いか',
          partOfSpeech: 'noun',
          meaning: { vi: 'con mực' }
        },
        {
          word: 'たこ',
          partOfSpeech: 'noun',
          meaning: { vi: 'bạch tuộc' }
        },
        {
          word: '{貝|かい}',
          partOfSpeech: 'noun',
          meaning: { vi: 'sò, ngao' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Gạo' },
      intro: { vi: 'こめ là gạo chưa nấu, còn ごはん là cơm đã nấu chín.' },
      items: [
        {
          word: '{米|こめ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'gạo' }
        }
      ],
      notes: [
        {
          vi: 'Tính theo calo, Nhật Bản chỉ tự cấp khoảng 39% lượng thực phẩm (năm 2010). Tính theo khối lượng, tỷ lệ tự cấp là 59% với ngũ cốc dùng làm lương thực, 81% với rau củ, 38% với trái cây, 56% với thịt và 60% với hải sản - riêng gạo đạt 100%.'
        }
      ]
    }
  ]
};
