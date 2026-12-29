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
        vi: 'hủy (chỗ đã đặt, vé, cuộc hẹn, ...)',
        en: 'to cancel (a reservation, a ticket, an appointment, ...)'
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
      meaning: {
        vi: 'việc hủy, không tổ chức nữa (trận đấu, buổi hòa nhạc, ...)',
        en: 'cancellation, calling off (a match, a concert, ...)'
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
        vi: 'cây mơ, hoa mơ, quả mơ',
        en: 'Japanese plum (the tree, its blossoms or its fruit)'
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
      word: '{無|む}{理|り}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cố, ép (làm dù quá sức hoặc không nên)',
        en: 'by forcing oneself (beyond what is reasonable)'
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
        vi: 'start - xuất phát (cuộc đua, cuộc thi chạy, ...)',
        en: 'start (of a race)'
      }
    },
    {
      word: '～{位|い}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hạng ~, thứ ~ (trong cuộc thi)',
        en: '~ place (first, second, ... in a competition)'
      }
    },
    {
      word: '{優|ゆう}{勝|しょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vô địch, giành giải nhất',
        en: 'to win first place, to become the champion'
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
        vi: 'câu trả lời (cho khảo sát, thư hỏi ý kiến, ...) (～します: trả lời)',
        en: 'response (to a survey, a letter asking for advice, ...) (～します: to respond)'
      }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kêu, reo [目覚まし時計が～: đồng hồ báo thức reo]',
        en: 'to ring, to go off [目覚まし時計が～: an alarm clock goes off]'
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
      word: '{楽|たの}しみにしています。',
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
      summary: {
        vi: 'Anh Miller hỏi người phụ trách trước giờ chạy marathon, chạy xong thì gặp anh Suzuki.',
        en: 'Mr. Miller asks the staff a question before a marathon, then talks with Mr. Suzuki after the race.'
      },
      speakers: [
        {
          id: 'staff',
          name: '係員',
          gender: 'female'
        },
        {
          id: 'participant',
          name: '参加者',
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
          ja: '{皆|みな}さん、{今日|きょう}のマラソンは{健|けん}{康|こう}のための{大|たい}{会|かい}です。{無|む}{理|り}に{走|はし}らないでください。{気|き}{分|ぶん}が{悪|わる}い{場|ば}{合|あい}は、{係|かかり}{員|いん}に{知|し}らせてください。',
          meaning: {
            vi: 'Thưa các bạn, cuộc thi marathon hôm nay là để rèn luyện sức khỏe. Xin đừng cố chạy quá sức. Ai thấy khó chịu trong người thì hãy báo cho người phụ trách nhé.',
            en: "Everyone, today's marathon is an event for your health. Please don't push yourselves too hard. If you feel unwell, please tell a staff member."
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。コースを{間|ま}{違|ちが}えた{場|ば}{合|あい}は、どうしたらいいですか？',
          meaning: {
            vi: 'Xin lỗi, trường hợp nhầm đường chạy thì phải làm thế nào?',
            en: 'Excuse me. What should we do if we go the wrong way?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その{場|ば}{合|あい}は、{間|ま}{違|ちが}えた{所|ところ}へ{戻|もど}って、また{走|はし}ってください。',
          meaning: {
            vi: 'Trường hợp đó thì hãy quay lại chỗ nhầm và tiếp tục chạy.',
            en: 'In that case, please go back to where you went wrong and start running again.'
          }
        },
        {
          speakerId: 'participant',
          ja: '{途|と}{中|ちゅう}でやめたい{場|ば}{合|あい}は、どうしたらいいですか？',
          meaning: {
            vi: 'Nếu muốn bỏ cuộc giữa chừng thì sao?',
            en: 'What should we do if we want to quit partway?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その{場|ば}{合|あい}は、{近|ちか}くの{係|かかり}{員|いん}に{名|な}{前|まえ}を{言|い}って、{帰|かえ}ってください。では、スタートです。',
          meaning: {
            vi: 'Trường hợp đó thì hãy nói tên với người phụ trách gần nhất rồi về. Bây giờ xuất phát.',
            en: "In that case, please give your name to a nearby staff member and go home. All right, it's time to start."
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ミラーさん、お{疲|つか}れさまでした。マラソンはどうでしたか？',
          meaning: {
            vi: 'Anh Miller vất vả rồi. Cuộc thi marathon thế nào?',
            en: 'Nice job, Mr. Miller. How was the marathon?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{２|に}{位|い}でした。',
          meaning: {
            vi: 'Tôi xếp thứ 2.',
            en: 'I came in second.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{２|に}{位|い}ですか。すごいですね。',
          meaning: {
            vi: 'Thứ 2 ấy à? Anh giỏi quá nhỉ.',
            en: "Second? That's amazing."
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。たくさん{練|れん}{習|しゅう}したのに、{１|いち}{位|い}になれませんでした。',
          meaning: {
            vi: 'Không đâu. Tôi đã luyện tập nhiều, thế mà không thể về nhất.',
            en: "Not really. Even though I practiced a lot, I couldn't come in first."
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{来|らい}{年|ねん}またありますよ。',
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
      pattern: 'Plain form ＋ {場|ば}{合|あい}は',
      flashcardSentences: [
        {
          ja: '{遅|おく}れる{場|ば}{合|あい}は、{連|れん}{絡|らく}してください。',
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
          after: '{場|ば}{合|あい}は、この{番|ばん}{号|ごう}に{電|でん}{話|わ}してください。',
          distractors: ['したら', 'して', 'します'],
          meaning: {
            vi: 'Trong trường hợp bị hỏng, hãy gọi vào số này.',
            en: 'If it breaks down, please call this number.'
          }
        },
        {
          before: '{火|か}{事|じ}や{地|じ}{震|しん}',
          answer: 'の',
          after: '{場|ば}{合|あい}は、エレベーターを{使|つか}わないでください。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Trong trường hợp hỏa hoạn hay động đất, xin đừng dùng thang máy.',
            en: "In case of a fire or an earthquake, please don't use the elevator."
          }
        },
        {
          before: '{電|でん}{車|しゃ}が{動|うご}かない{場|ば}{合|あい}',
          answer: 'は',
          after: '、{会|かい}{社|しゃ}にいます。',
          distractors: ['を', 'が', 'で'],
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
        vi: 'A {場|ば}{合|あい}は、B: nếu rơi vào tình huống A thì B. B là cách xử lý, hoặc điều sẽ xảy ra.\n{場|ば}{合|あい} là danh từ nên cách ghép giống とき (bài 23):\n- Động từ: thể thường ({遅|おく}れる {場|ば}{合|あい}, {動|うご}かない {場|ば}{合|あい}, {故|こ}{障|しょう}した {場|ば}{合|あい}).\n- Tính từ い: giữ nguyên ({悪|わる}い {場|ば}{合|あい}).\n- Tính từ な: giữ な ({必|ひつ}{要|よう}な {場|ば}{合|あい}).\n- Danh từ: thêm の ({火|か}{事|じ}の {場|ば}{合|あい}).\nKhác với たら (bài 25), cũng là "nếu":\n- 〜{場|ば}{合|あい}は trang trọng hơn, hay gặp trong hướng dẫn và thông báo.\n- 〜{場|ば}{合|あい}は chỉ dùng cho việc có thể xảy ra. Việc chắc chắn sẽ đến thì dùng たら. Ví dụ: {１０|じゅう}{時|じ}に なったら、{出|で}かけましょう.',
        en: 'A {場|ば}{合|あい}は、B: if situation A comes up, then B. B is what to do about it, or what will happen.\n{場|ば}{合|あい} is a noun, so it attaches in the same way as とき (Lesson 23):\n- Verbs: plain form ({遅|おく}れる {場|ば}{合|あい}, {動|うご}かない {場|ば}{合|あい}, {故|こ}{障|しょう}した {場|ば}{合|あい}).\n- い-adjectives: no change ({悪|わる}い {場|ば}{合|あい}).\n- な-adjectives: keep な ({必|ひつ}{要|よう}な {場|ば}{合|あい}).\n- Nouns: add の ({火|か}{事|じ}の {場|ば}{合|あい}).\nHow it differs from たら (Lesson 25), which also means "if":\n- 〜{場|ば}{合|あい}は is more formal and is common in instructions and notices.\n- 〜{場|ば}{合|あい}は is only for something that may happen. For something that is sure to come, use たら. For example: {１０|じゅう}{時|じ}に なったら、{出|で}かけましょう.'
      },

      examples: [
        {
          ja: '{時|じ}{間|かん}に{遅|おく}れた{場|ば}{合|あい}は、{会|かい}{場|じょう}に{入|はい}れません。',
          meaning: {
            vi: 'Nếu đến muộn thì sẽ không vào hội trường được.',
            en: 'If you are late, you will not be able to enter the hall.'
          }
        },
        {
          ja: '{地|じ}{震|しん}で{電|でん}{車|しゃ}が{動|うご}かない{場|ば}{合|あい}は、{無|む}{理|り}に{帰|かえ}らないで、{会|かい}{社|しゃ}に{泊|と}まってください。',
          meaning: {
            vi: 'Nếu tàu điện không chạy vì động đất thì đừng cố về nhà mà hãy ngủ lại công ty.',
            en: "If the trains aren't running because of an earthquake, don't force yourself to go home. Please spend the night at the office."
          }
        },
        {
          ja: 'このパソコンは{保|ほ}{証|しょう}{書|しょ}があります。{故|こ}{障|しょう}した{場|ば}{合|あい}は、この{番|ばん}{号|ごう}に{電|でん}{話|わ}してください。',
          meaning: {
            vi: 'Máy vi tính này có phiếu bảo hành. Trường hợp hỏng thì hãy gọi số này.',
            en: 'This computer has a warranty card. If it breaks down, please call this number.'
          }
        },
        {
          ja: '{火|か}{事|じ}や{地|じ}{震|しん}の{場|ば}{合|あい}は、{絶|ぜっ}{対|たい}にエレベーターを{使|つか}わないでください。',
          meaning: {
            vi: 'Khi có hỏa hoạn hoặc động đất, tuyệt đối không dùng thang máy.',
            en: 'In case of a fire or an earthquake, never use the elevator.'
          }
        },
        {
          ja: '{領|りょう}{収|しゅう}{書|しょ}が{必|ひつ}{要|よう}な{場|ば}{合|あい}は、{言|い}ってください。',
          meaning: {
            vi: 'Anh/Chị cần hóa đơn thì cứ nói nhé.',
            en: 'If you need a receipt, please let me know.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'パソコンの{調|ちょう}{子|し}が{悪|わる}い{場|ば}{合|あい}は、どうしたらいいですか？',
            meaning: {
              vi: 'Nếu máy tính bị trục trặc thì phải làm thế nào ạ?',
              en: 'What should I do if the computer has a problem?'
            },
            dialogueGroup: 'qa-45-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'その{場|ば}{合|あい}は、この{番|ばん}{号|ごう}に{連|れん}{絡|らく}してください。',
            meaning: {
              vi: 'Trường hợp đó thì anh hãy liên lạc theo số này.',
              en: 'In that case, please contact us at this number.'
            },
            dialogueGroup: 'qa-45-1-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ のに',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}なのに、{会|かい}{社|しゃ}へ{行|い}かなければなりません。',
          meaning: {
            vi: 'Chủ nhật vậy mà tôi vẫn phải đi làm.',
            en: "Even though it's Sunday, I have to go to work."
          }
        }
      ],

      clozes: [
        {
          before: '{約|やく}{束|そく}をした',
          answer: 'のに',
          after: '、{彼|かの}{女|じょ}は{来|き}ませんでした。',
          distractors: ['なのに', 'だから', 'のでも'],
          meaning: {
            vi: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.',
            en: "Even though I had plans with her, she didn't come."
          }
        },
        {
          before: 'よく{練|れん}{習|しゅう}',
          answer: 'した',
          after: 'のに、{途|と}{中|ちゅう}で{忘|わす}れました。',
          distractors: ['して', 'しよう', 'しないで'],
          meaning: {
            vi: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.',
            en: 'Even though I practiced a lot, I forgot partway through.'
          }
        },
        {
          before: '{冬|ふゆ}',
          answer: 'な',
          after: 'のに、{桜|さくら}が{咲|さ}いていますね。',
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
        vi: 'A のに、B: A là thật, nhưng B lại trái với điều A khiến người ta chờ đợi. のに thường mang cảm xúc của người nói: tiếc, bực hoặc bất ngờ.\n- Động từ: thể thường ({約|やく}{束|そく}を した のに).\n- Tính từ い: thể thường ({高|たか}い のに, おいしくない のに).\n- Tính từ な: giữ な ({暇|ひま}な のに).\n- Danh từ: thêm な ({休|やす}みな のに), không thêm の.\nChỉ だ mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ない のに, {休|やす}みだった のに).\nVế B không thể là lời nhờ, lời rủ, ý định hay mong muốn. Muốn nói những ý đó thì dùng が hoặc けど. Ví dụ: {雨|あめ}ですが、{出|で}かけましょう (trời mưa nhưng mình cứ đi nhé).\nKhi vế B đã rõ thì câu có thể dừng ở のに. Ví dụ: もう {１０|じゅう}{月|がつ}なのに (đã tháng 10 rồi mà).\nKhác với các mẫu dễ nhầm:\n- が / けど: chỉ nêu hai ý trái nhau, không có cảm xúc như のに.\n- ても (bài 25): dùng được cho việc mới giả sử, còn のに chỉ nói việc có thật. Ví dụ: あした {雨|あめ}が {降|ふ}っても、サッカーを します (mai dù có mưa tôi vẫn đá bóng). Câu này không dùng {降|ふ}るのに.\n- のに ở bài 42 ({花|はな}を {切|き}るのに {使|つか}います): là mẫu khác, chỉ mục đích.',
        en: "A のに、B: A is true, but B is the opposite of what A would lead you to expect. のに usually carries the speaker's feelings: disappointed, annoyed or surprised.\n- Verbs: plain form ({約|やく}{束|そく}を した のに).\n- い-adjectives: plain form ({高|たか}い のに, おいしくない のに).\n- な-adjectives: keep な ({暇|ひま}な のに).\n- Nouns: add な ({休|やす}みな のに), not の.\nOnly だ changes to な. The negative and the past stay as they are ({休|やす}みじゃ ない のに, {休|やす}みだった のに).\nB cannot be a request, an invitation, an intention or a wish. For those, use が or けど. For example: {雨|あめ}ですが、{出|で}かけましょう (it is raining, but let's go out).\nWhen B is already clear, the sentence can stop at のに. For example: もう {１０|じゅう}{月|がつ}なのに (it is already October, and yet...).\nHow it differs from patterns that are easy to mix up:\n- が / けど: only show a contrast, without the feeling of のに.\n- ても (Lesson 25): can be about something you only imagine, while のに is only about facts. For example: あした {雨|あめ}が {降|ふ}っても、サッカーを します (even if it rains tomorrow, I will play soccer). {降|ふ}るのに cannot be used here.\n- のに in Lesson 42 ({花|はな}を {切|き}るのに {使|つか}います): a different pattern that shows a purpose."
      },

      examples: [
        {
          ja: '{約|やく}{束|そく}をしたのに、{彼|かの}{女|じょ}は{来|き}ませんでした。',
          meaning: {
            vi: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.',
            en: "Even though I had plans with her, she didn't come."
          }
        },
        {
          ja: 'よく{練|れん}{習|しゅう}したのに、{途|と}{中|ちゅう}で{忘|わす}れました。',
          meaning: {
            vi: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.',
            en: 'Even though I practiced a lot, I forgot partway through.'
          }
        },
        {
          ja: 'このレストランはおいしくないのに、{値|ね}{段|だん}が{高|たか}いです。',
          meaning: {
            vi: 'Nhà hàng này không ngon mà giá lại đắt.',
            en: "This restaurant isn't good, and yet it's expensive."
          }
        },
        {
          ja: '{夫|おっと}は{料|りょう}{理|り}が{上手|じょうず}なのに、あまり{作|つく}ってくれません。',
          meaning: {
            vi: 'Chồng tôi nấu ăn giỏi thế mà ít khi nấu cho tôi.',
            en: "Even though my husband is good at cooking, he doesn't cook for me very often."
          }
        },
        {
          ja: '{冬|ふゆ}なのに、{桜|さくら}が{咲|さ}いていますね。',
          meaning: {
            vi: 'Đang mùa đông vậy mà hoa anh đào lại nở nhỉ.',
            en: "The cherry blossoms are out even though it's winter!"
          },

          dialogueGroup: 'qa-11-45',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        },
        {
          ja: 'えっ、あれは{桜|さくら}じゃありません。{梅|うめ}ですよ。',
          meaning: {
            vi: 'Ơ, đó không phải hoa anh đào đâu. Là hoa mơ đấy.',
            en: "Oh, those aren't cherry blossoms. They're plum blossoms."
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
