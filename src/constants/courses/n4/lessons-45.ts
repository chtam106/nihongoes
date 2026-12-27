import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 45 (〜場合は, 〜のに). */
export const n4Lesson45: Lesson<Bilingual> = {
  id: 'lesson-45',
  number: 45,
  title: {
    vi: 'Học rồi mà vẫn quên',
    en: 'Even though I studied, I forgot'
  },
  focus: {
    vi: 'Hướng dẫn trong tình huống với 〜場合は và nêu sự tương phản giữa kỳ vọng và kết quả với 〜のに.',
    en: 'Give instructions for a certain situation with 〜場合は, and show the contrast between what you expected and what happened with 〜のに.'
  },
  vocab: [
    {
      word: '{信|しん}じます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tin, tin tưởng',
        en: 'to believe, to trust'
      }
    },
    {
      word: 'キャンセルします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hủy bỏ',
        en: 'to cancel'
      }
    },
    {
      word: '{知|し}らせます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thông báo',
        en: 'to inform, to notify'
      }
    },
    {
      word: '{保|ほ}{証|しょう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phiếu bảo hành',
        en: 'warranty card'
      }
    },
    {
      word: '{領|りょう}{収|しゅう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hóa đơn, biên lai',
        en: 'receipt'
      }
    },
    {
      word: 'キャンプ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'camp - cắm trại',
        en: 'camping'
      }
    },
    {
      word: '{中|ちゅう}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'hủy bỏ',
        en: 'cancellation (of an event)'
      }
    },
    {
      word: '{点|てん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điểm, điểm số',
        en: 'point, score'
      }
    },
    {
      word: '{梅|うめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hoa mơ, mơ',
        en: 'plum blossom, Japanese plum'
      }
    },
    {
      word: '{１１０|ひゃくとお}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: '110 (số báo cảnh sát khẩn cấp)',
        en: '110 (emergency number for the police)'
      }
    },
    {
      word: '{１１９|ひゃくじゅうきゅう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: '119 (số báo cháy và cấp cứu khẩn cấp)',
        en: '119 (emergency number for fires and ambulances)'
      }
    },
    {
      word: '{急|きゅう}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đột nhiên',
        en: 'suddenly'
      }
    },
    {
      word: '{無|む}{理|り}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cố, gắng (làm không hợp lý)',
        en: 'by forcing oneself (beyond what is reasonable)'
      }
    },
    {
      word: '{楽|たの}しみに しています',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'tôi rất mong chờ',
        en: "I'm looking forward to it"
      }
    },
    {
      word: '{係|かかり}{員|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người phụ trách',
        en: 'staff member, person in charge'
      }
    },
    {
      word: 'コース',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'course - đường chạy marathon',
        en: 'course (marathon route)'
      }
    },
    {
      word: 'スタート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'start - xuất phát',
        en: 'start (of a race)'
      }
    },
    {
      word: '{一|いち}{位|い}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'hạng nhất',
        en: 'first place'
      }
    },
    {
      word: '{優|ゆう}{勝|しょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chiến thắng, vô địch',
        en: 'to win, to become the champion'
      }
    },
    {
      word: '{悩|なや}み',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điều bận tâm, điều khổ tâm',
        en: 'worry, trouble'
      }
    },
    {
      word: '{目|め}{覚|ざ}まし[{時|ど}{計|けい}]',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồng hồ báo thức',
        en: 'alarm clock'
      }
    },
    {
      word: '{目|め}が {覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tỉnh giấc, thức giấc',
        en: 'to wake up'
      }
    },
    {
      word: '{大|だい}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sinh viên đại học',
        en: 'university student'
      }
    },
    {
      word: '{回|かい}{答|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu trả lời (～します: trả lời)',
        en: 'answer, reply (～します: to answer)'
      }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'reng, kêu [báo thức ~]',
        en: 'to ring, to go off [an alarm ~]'
      }
    },
    {
      word: 'セットします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đặt (giờ báo thức)',
        en: 'to set (an alarm)'
      }
    },
    {
      word: 'それでも',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'kể cả như thế, mặc dù vậy',
        en: 'even so, nevertheless'
      }
    },
    {
      word: '{薬|やっ}{局|きょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hiệu thuốc, quầy thuốc',
        en: 'pharmacy'
      }
    }
  ],
  phrases: [
    {
      word: '{以|い}{上|じょう}です。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin hết.',
        en: "That's all."
      }
    },
    {
      word: '{楽|たの}しみに しています。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi rất mong chờ.',
        en: "I'm looking forward to it."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson45-marathon',
      title: {
        vi: 'Tôi đã luyện tập nhiều, thế mà...',
        en: 'Even though I practiced a lot...'
      },
      speakers: [
        {
          id: 'staff',
          name: '係員',
          gender: 'female'
        },
        {
          id: 'p1',
          name: '参加者１',
          gender: 'male'
        },
        {
          id: 'p2',
          name: '参加者２',
          gender: 'female'
        },
        {
          id: 'suzuki',
          name: '鈴木',
          gender: 'male'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: '{皆|みな}さん、{今日|きょう}の マラソンは {健|けん}{康|こう}の ための {大|たい}{会|かい}です。{無|む}{理|り}に {走|はし}らないで ください。{体|たい}{調|ちょう}が {悪|わる}い {場|ば}{合|あい}は {係|かかり}{員|いん}に {知|し}らせて ください。',
          meaning: {
            vi: 'Mọi người, marathon hôm nay vì sức khỏe. Đừng cố quá sức. Nếu thấy người khó chịu thì hãy nói với người phụ trách nhé.',
            en: "Everyone, today's marathon is an event for your health. Please don't push yourselves too hard. If you feel unwell, please tell a staff member."
          }
        },
        {
          speakerId: 'p1',
          ja: 'すみません。コースを {間|ま}{違|ちが}えた {場|ば}{合|あい}は どう しますか。',
          meaning: {
            vi: 'Xin lỗi, trường hợp nhầm đường chạy thì phải làm thế nào?',
            en: 'Excuse me. What should we do if we go the wrong way?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {間|ま}{違|ちが}えた {所|ところ}へ {戻|もど}って、また {走|はし}って ください。',
          meaning: {
            vi: 'Trường hợp đó thì hãy quay lại chỗ nhầm và tiếp tục chạy.',
            en: 'In that case, please go back to where you went wrong and start running again.'
          }
        },
        {
          speakerId: 'p2',
          ja: '{途|と}{中|ちゅう}で やめたい {場|ば}{合|あい}は どう しますか。',
          meaning: {
            vi: 'Nếu muốn bỏ cuộc giữa chừng thì sao?',
            en: 'What should we do if we want to quit partway?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {近|ちか}くの {係|かかり}{員|いん}に {名|な}{前|まえ}を {言|い}って {帰|かえ}って ください。それでは スタートです。',
          meaning: {
            vi: 'Trường hợp đó thì hãy nói tên với người phụ trách gần nhất rồi về. Bây giờ xuất phát.',
            en: "In that case, please give your name to a nearby staff member and go home. All right, it's time to start."
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ミラーさん、マラソンは どう でしたか。',
          meaning: {
            vi: 'Anh Miller, marathon thế nào?',
            en: 'Mr. Miller, how was the marathon?'
          }
        },
        {
          speakerId: 'miller',
          ja: '２{位|い} でした。',
          meaning: {
            vi: 'Tôi xếp thứ 2.',
            en: 'I came in second.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '２{位|い}ですか。すごいですね。',
          meaning: {
            vi: 'Thứ 2 ấy à? Anh giỏi quá nhỉ.',
            en: "Second? That's amazing."
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。たくさん {練|れん}{習|しゅう}した のに、１{位|い}に なれませんでした。',
          meaning: {
            vi: 'Không đâu. Tôi đã luyện tập nhiều, thế mà không thể về nhất.',
            en: "Not really. Even though I practiced a lot, I couldn't come in first."
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{来|らい}{年|ねん} また あります よ。',
          meaning: {
            vi: 'Sang năm lại có nữa mà.',
            en: "There's always next year."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / V-た / Adj {普|ふ}{通|つう}{形|けい} {場|ば}{合|あい}は',
      flashcardSentences: [
        {
          ja: '{遅|おく}れる {場|ば}{合|あい}は、{連|れん}{絡|らく}して ください。',
          meaning: {
            vi: 'Nếu đến muộn thì hãy liên lạc với tôi. (nói trang trọng, như trong thông báo)',
            en: 'If you are going to be late, please contact me. (formal, as in a notice)'
          }
        }
      ],

      clozes: [
        {
          before: '{故|こ}{障|しょう}',
          answer: 'した',
          after: ' {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          distractors: ['する', 'して', 'しない'],
          meaning: {
            vi: 'Trong trường hợp bị hỏng, hãy gọi vào số này.',
            en: 'If it breaks down, please call this number.'
          }
        },
        {
          before: '{火|か}{事|じ}や {地|じ}{震|しん}',
          answer: 'の',
          after: ' {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Trong trường hợp hỏa hoạn hay động đất, xin đừng dùng thang máy.',
            en: "In case of a fire or an earthquake, please don't use the elevator."
          }
        },
        {
          before: '{電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}',
          answer: 'は',
          after: '、{会|かい}{社|しゃ}に います。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Trong trường hợp tàu điện không chạy, tôi sẽ ở lại công ty.',
            en: "If the trains aren't running, I'll stay at the office."
          }
        }
      ],
      title: {
        vi: 'Trong trường hợp ~ (〜場合は)',
        en: 'In case ~, if ~ (〜場合は)'
      },
      explanation: {
        vi: 'Thể thường + {場|ば}{合|あい}(は): trong trường hợp ~, dùng để hướng dẫn hoặc khuyên. Danh từ thêm の, tính từ な giữ な. は thường được lược bỏ.',
        en: 'Plain form + {場|ば}{合|あい}(は) means "in case ~" or "if ~". It is used for instructions or advice. A noun takes の, and a な-adjective keeps な. は is often left out.'
      },

      examples: [
        {
          ja: '{地|じ}{震|しん}で {電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}は、{無|む}{理|り}に {帰|かえ}らないで {会|かい}{社|しゃ}に います。',
          meaning: {
            vi: 'Trường hợp tàu điện không hoạt động do động đất thì đừng cố về nhà mà hãy ở lại công ty.',
            en: "If the trains aren't running because of an earthquake, I'll stay at the office instead of forcing myself to go home."
          }
        },
        {
          ja: 'この パソコンは {保|ほ}{証|しょう}{書|しょ}が あります。{故|こ}{障|しょう}した {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          meaning: {
            vi: 'Máy vi tính này có phiếu bảo hành. Trường hợp hỏng thì hãy gọi số này.',
            en: 'This computer has a warranty card. If it breaks down, please call this number.'
          }
        },
        {
          ja: '{火|か}{事|じ}や {地|じ}{震|しん}の {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          meaning: {
            vi: 'Trường hợp hỏa hoạn hoặc động đất thì tuyệt đối không dùng thang máy.',
            en: 'In case of a fire or an earthquake, do not use the elevator.'
          }
        }
      ]
    },
    {
      pattern: 'V-た / Adj {普|ふ}{通|つう}{形|けい} のに',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}なのに、{会|かい}{社|しゃ}へ {行|い}かなければ なりません。',
          meaning: {
            vi: 'Chủ nhật vậy mà tôi vẫn phải đi làm.',
            en: "Even though it's Sunday, I have to go to work."
          }
        }
      ],

      clozes: [
        {
          before: '{約|やく}{束|そく}した ',
          answer: 'のに',
          after: '、{来|き}ませんでした。',
          distractors: ['ので', 'から', 'ために'],
          meaning: {
            vi: 'Đã hẹn rồi vậy mà anh ấy không đến.',
            en: "Even though we had plans, he didn't come."
          }
        },
        {
          before: 'よく {練|れん}{習|しゅう}',
          answer: 'した',
          after: ' のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          distractors: ['して', 'する', 'しないで'],
          meaning: {
            vi: 'Đã luyện tập kỹ vậy mà giữa chừng tôi lại quên.',
            en: 'Even though I practiced a lot, I forgot partway through.'
          }
        },
        {
          before: '{冬|ふゆ}',
          answer: 'な',
          after: 'のに、{桜|さくら}が {咲|さ}いていますね。',
          distractors: ['だ', 'の', 'で'],
          meaning: {
            vi: 'Đang mùa đông vậy mà hoa anh đào lại nở nhỉ.',
            en: "The cherry blossoms are out even though it's winter!"
          }
        }
      ],
      title: {
        vi: 'Mặc dù ~ (〜のに)',
        en: 'Even though ~ (〜のに)'
      },
      explanation: {
        vi: 'A のに、B: A là thật, nhưng B lại trái với điều A khiến người ta chờ đợi, và người nói thấy tiếc, bực hoặc bất ngờ. Trước のに dùng thể thường, danh từ và tính từ な thì thêm な ({休|やす}みなのに, {暇|ひま}なのに). Khác với が / けど chỉ nêu tương phản, のに luôn mang cảm xúc của người nói, nên vế B không thể là lời nhờ hay mong muốn.',
        en: "A のに、B: A is true, but B is the opposite of what A would lead you to expect, and the speaker feels disappointed, annoyed or surprised. Use the plain form before のに. A noun or a な-adjective takes な ({休|やす}みなのに, {暇|ひま}なのに). が / けど only show a contrast, but のに always carries the speaker's feelings, so B cannot be a request or a wish."
      },

      examples: [
        {
          ja: '{約|やく}{束|そく}した のに、{来|き}ませんでした。',
          meaning: {
            vi: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.',
            en: "Even though I had plans with her, she didn't come."
          }
        },
        {
          ja: 'よく {練|れん}{習|しゅう}した のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          meaning: {
            vi: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.',
            en: 'Even though I practiced hard, I forgot it halfway through.'
          }
        },
        {
          ja: '{冬|ふゆ}なのに、{桜|さくら}が {咲|さ}いていますね。',
          meaning: {
            vi: 'Mùa đông vậy mà hoa anh đào nở nhỉ.',
            en: "Even though it's winter, the cherry trees are in bloom."
          },

          dialogueGroup: 'qa-11-45',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        },
        {
          ja: 'あれは {桜|さくら}じゃ なくて、{梅|うめ}ですよ。',
          meaning: {
            vi: 'Đó không phải hoa anh đào đâu, là hoa mơ đấy.',
            en: "Those aren't cherry blossoms. They're plum blossoms."
          },

          dialogueGroup: 'qa-11-45',
          speaker: {
            name: '林',
            gender: 'female'
          }
        }
      ]
    }
  ]
};
