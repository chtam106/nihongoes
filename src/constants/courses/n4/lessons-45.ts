import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 45 (〜場合は, 〜のに). */
export const n4Lesson45: Lesson = {
  id: 'lesson-45',
  number: 45,
  title: {
    en: 'Even though I studied, I forgot',
    vi: 'Học rồi mà vẫn quên'
  },
  focus: {
    en: 'Give instructions for a situation with 〜場合は and express contrast between expectation and result with 〜のに.',
    vi: 'Hướng dẫn trong tình huống với 〜場合は và nêu sự tương phản giữa kỳ vọng và kết quả với 〜のに.'
  },
  vocab: [
    {
      word: '{信|しん}じます',
      partOfSpeech: 'verb',
      meaning: { en: 'to believe', vi: 'tin, tin tưởng' }
    },
    {
      word: 'キャンセルします',
      partOfSpeech: 'verb',
      meaning: { en: 'to cancel', vi: 'hủy bỏ' }
    },
    {
      word: '{知|し}らせます',
      partOfSpeech: 'verb',
      meaning: { en: 'to notify, to inform', vi: 'thông báo' }
    },
    {
      word: '{保|ほ}{証|しょう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'warranty card', vi: 'phiếu bảo hành' }
    },
    {
      word: '{領|りょう}{収|しゅう}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'receipt', vi: 'hóa đơn, biên lai' }
    },
    {
      word: 'キャンプ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'camp, camping', vi: 'camp - cắm trại' }
    },
    {
      word: '{中|ちゅう}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'cancellation', vi: 'hủy bỏ' }
    },
    {
      word: '{点|てん}',
      partOfSpeech: 'noun',
      meaning: { en: 'point, score', vi: 'điểm, điểm số' }
    },
    {
      word: '{梅|うめ}',
      partOfSpeech: 'noun',
      meaning: { en: 'plum, plum blossom', vi: 'hoa mơ, mơ' }
    },
    {
      word: '110{番|ばん}',
      partOfSpeech: 'noun',
      meaning: { en: '110 (police emergency number)', vi: '110 (số báo cảnh sát khẩn cấp)' }
    },
    {
      word: '119{番|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        en: '119 (fire and ambulance emergency number)',
        vi: '119 (số báo cháy và cấp cứu khẩn cấp)'
      }
    },
    {
      word: '{急|きゅう}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'suddenly', vi: 'đột nhiên' }
    },
    {
      word: '{無|む}{理|り}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'unreasonably, by force', vi: 'cố, gắng (làm không hợp lý)' }
    },
    {
      word: '{楽|たの}しみに しています',
      partOfSpeech: 'expression',
      meaning: { en: 'I am looking forward to it', vi: 'tôi rất mong chờ' }
    },
    {
      word: '{係|かかり}{員|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'staff member, person in charge', vi: 'người phụ trách' }
    },
    {
      word: 'コース',
      partOfSpeech: 'noun',
      meaning: { en: 'course (marathon route)', vi: 'course - đường chạy ma-ra-tông' }
    },
    {
      word: 'スタート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'start', vi: 'start - xuất phát' }
    },
    {
      word: '{一|いち}{位|い}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'first place', vi: 'hạng nhất' }
    },
    {
      word: '{優|ゆう}{勝|しょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to win (a championship)', vi: 'chiến thắng, vô địch' }
    },
    {
      word: '{悩|なや}み',
      partOfSpeech: 'noun',
      meaning: { en: 'worry, trouble', vi: 'điều bận tâm, điều khổ tâm' }
    },
    {
      word: '{目|め}{覚|ざ}まし[{時|ど}{計|けい}]',
      partOfSpeech: 'noun',
      meaning: { en: 'alarm clock', vi: 'đồng hồ báo thức' }
    },
    {
      word: '{目|め}が {覚|さ}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to wake up', vi: 'tỉnh giấc, thức giấc' }
    },
    {
      word: '{大|だい}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'university student', vi: 'sinh viên đại học' }
    },
    {
      word: '{回|かい}{答|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'answer, reply (～します: to answer)', vi: 'câu trả lời (～します: trả lời)' }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to ring, to sound [目覚ましが～: an alarm]', vi: 'reng, kêu [báo thức ~]' }
    },
    {
      word: 'セットします',
      partOfSpeech: 'verb',
      meaning: { en: 'to set (an alarm, timer)', vi: 'đặt (giờ báo thức)' }
    },
    {
      word: 'それでも',
      partOfSpeech: 'conjunction',
      meaning: { en: 'nevertheless, even so', vi: 'kể cả như thế, mặc dù vậy' }
    }
  ],
  phrases: [
    {
      word: '{以|い}{上|じょう}です。',
      partOfSpeech: 'expression',
      meaning: { en: 'That is all.', vi: 'Xin hết.' }
    },
    {
      word: '{楽|たの}しみに しています。',
      partOfSpeech: 'expression',
      meaning: { en: 'I am looking forward to it.', vi: 'Tôi rất mong chờ.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson45-marathon',
      title: { en: 'I practiced a lot, but...', vi: 'Tôi đã luyện tập nhiều, thế mà...' },
      speakers: [
        { id: 'staff', name: '係員', gender: 'female' },
        { id: 'p1', name: '参加者１', gender: 'male' },
        { id: 'p2', name: '参加者２', gender: 'female' },
        { id: 'suzuki', name: '鈴木', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: '{皆|みな}さん、{今日|きょう}の マラソンは {健|けん}{康|こう}の ための {大|たい}{会|かい}です。{無|む}{理|り}に {走|はし}らないで ください。{体|たい}{調|ちょう}が {悪|わる}い {場|ば}{合|あい}は {係|かかり}{員|いん}に {知|し}らせて ください。',
          meaning: {
            en: "Everyone, today's marathon is for health. Please do not push too hard. If you feel unwell, please notify a staff member.",
            vi: 'Mọi người, ma-ra-tông hôm nay vì sức khỏe. Đừng cố quá sức. Nếu thấy người khó chịu thì hãy nói với người phụ trách nhé.'
          }
        },
        {
          speakerId: 'p1',
          ja: 'すみません。コースを {間|ま}{違|ちが}えた {場|ば}{合|あい}は どう しますか。',
          meaning: {
            en: 'Excuse me. What should I do if I take the wrong course?',
            vi: 'Xin lỗi, trường hợp nhầm đường chạy thì phải làm thế nào?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {間|ま}{違|ちが}えた {所|ところ}へ {戻|もど}って、また {走|はし}って ください。',
          meaning: {
            en: 'In that case, please go back to where you went wrong and continue running.',
            vi: 'Trường hợp đó thì hãy quay lại chỗ nhầm và tiếp tục chạy.'
          }
        },
        {
          speakerId: 'p2',
          ja: '{途|と}{中|ちゅう}で やめたい {場|ば}{合|あい}は どう しますか。',
          meaning: {
            en: 'What if I want to quit halfway?',
            vi: 'Nếu muốn bỏ cuộc giữa chừng thì sao?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'その {場|ば}{合|あい}は {近|ちか}くの {係|かかり}{員|いん}に {名|な}{前|まえ}を {言|い}って {帰|かえ}って ください。それでは スタートです。',
          meaning: {
            en: 'In that case, please tell your name to a nearby staff member and go home. Now, start.',
            vi: 'Trường hợp đó thì hãy nói tên với người phụ trách gần nhất rồi về. Bây giờ xuất phát.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: 'ミラーさん、マラソンは どう でしたか。',
          meaning: {
            en: 'Mr. Miller, how was the marathon?',
            vi: 'Anh Miller, ma-ra-tông thế nào?'
          }
        },
        {
          speakerId: 'miller',
          ja: '2{位|い} でした。',
          meaning: { en: 'I came in second.', vi: 'Tôi xếp thứ 2.' }
        },
        {
          speakerId: 'suzuki',
          ja: '2{位|い}ですか。すごいですね。',
          meaning: { en: 'Second place? That is amazing.', vi: 'Thứ 2 ấy à? Anh giỏi quá nhỉ.' }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。たくさん {練|れん}{習|しゅう}した のに、1{位|い}に なれませんでした。',
          meaning: {
            en: 'No. I practiced a lot, yet I could not come in first.',
            vi: 'Không đâu. Tôi đã luyện tập nhiều, thế mà không thể về nhất.'
          }
        },
        {
          speakerId: 'suzuki',
          ja: '{来|らい}{年|ねん} また あります よ。',
          meaning: { en: 'There will be another one next year.', vi: 'Sang năm lại có nữa mà.' }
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
            en: "If you're going to be late, please let me know. (formal, like a notice)",
            vi: 'Nếu đến muộn thì hãy liên lạc với tôi. (nói trang trọng, như trong thông báo)'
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
            en: 'If it breaks down, please call this number.',
            vi: 'Trong trường hợp bị hỏng, hãy gọi vào số này.'
          }
        },
        {
          before: '{火|か}{事|じ}や {地|じ}{震|しん}',
          answer: 'の',
          after: ' {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            en: 'In case of fire or earthquake, do not use the elevator.',
            vi: 'Trong trường hợp hỏa hoạn hay động đất, xin đừng dùng thang máy.'
          }
        },
        {
          before: '{電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}',
          answer: 'は',
          after: '、{会|かい}{社|しゃ}に います。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            en: "If the trains aren't running, I'll stay at the office.",
            vi: 'Trong trường hợp tàu điện không chạy, tôi sẽ ở lại công ty.'
          }
        }
      ],
      highlights: ['場合', 'は'],
      title: { en: 'In case ~ (〜場合は)', vi: 'Trong trường hợp ~ (〜場合は)' },
      explanation: {
        en: 'Plain form + {場|ば}{合|あい}(は): in the case of ~, used for instructions or advice. A noun takes の, a な-adjective keeps な. は is often omitted.',
        vi: 'Thể thường + {場|ば}{合|あい}(は): trong trường hợp ~, dùng để hướng dẫn hoặc khuyên. Danh từ thêm の, tính từ な giữ な. は thường được lược bỏ.'
      },

      examples: [
        {
          ja: '{地|じ}{震|しん}で {電|でん}{車|しゃ}が {動|うご}かない {場|ば}{合|あい}は、{無|む}{理|り}に {帰|かえ}らないで {会|かい}{社|しゃ}に います。',
          meaning: {
            en: 'If the trains are not running because of an earthquake, stay at the company instead of forcing your way home.',
            vi: 'Trường hợp tàu điện không hoạt động do động đất thì đừng cố về nhà mà hãy ở lại công ty.'
          }
        },
        {
          ja: 'この パソコンは {保|ほ}{証|しょう}{書|しょ}が あります。{故|こ}{障|しょう}した {場|ば}{合|あい}は この {番|ばん}{号|ごう}に {電|でん}{話|わ}して ください。',
          meaning: {
            en: 'This computer has a warranty. If it breaks down, please call this number.',
            vi: 'Máy vi tính này có phiếu bảo hành. Trường hợp hỏng thì hãy gọi số này.'
          }
        },
        {
          ja: '{火|か}{事|じ}や {地|じ}{震|しん}の {場|ば}{合|あい}は エレベーターを {使|つか}わないで ください。',
          meaning: {
            en: 'In case of fire or earthquake, do not use the elevator.',
            vi: 'Trường hợp hỏa hoạn hoặc động đất thì tuyệt đối không dùng thang máy.'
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
            en: "Even though it's Sunday, I have to go to work.",
            vi: 'Chủ nhật vậy mà tôi vẫn phải đi làm.'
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
            en: "We had an appointment, but he didn't come.",
            vi: 'Đã hẹn rồi vậy mà anh ấy không đến.'
          }
        },
        {
          before: 'よく {練|れん}{習|しゅう}',
          answer: 'した',
          after: ' のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          distractors: ['して', 'する', 'しないで'],
          meaning: {
            en: 'I practiced a lot, but I forgot partway through.',
            vi: 'Đã luyện tập kỹ vậy mà giữa chừng tôi lại quên.'
          }
        },
        {
          before: '{冬|ふゆ}',
          answer: 'な',
          after: 'のに、{桜|さくら}が {咲|さ}いていますね。',
          distractors: ['だ', 'の', 'で'],
          meaning: {
            en: "It's winter, but the cherry blossoms are out.",
            vi: 'Đang mùa đông vậy mà hoa anh đào lại nở nhỉ.'
          }
        }
      ],
      highlights: ['の', 'に'],
      title: { en: 'Although ~ (〜のに)', vi: 'Mặc dù ~ (〜のに)' },
      explanation: {
        en: "A のに、B: A is true, but B is the opposite of what A would lead you to expect, and the speaker feels disappointed, annoyed or surprised. Use the plain form before のに; a noun or な-adjective takes な ({休|やす}みなのに, {暇|ひま}なのに). Unlike が / けど, which only contrast, のに always carries the speaker's feeling, so B cannot be a request or a wish.",
        vi: 'A のに、B: A là thật, nhưng B lại trái với điều A khiến người ta chờ đợi, và người nói thấy tiếc, bực hoặc bất ngờ. Trước のに dùng thể thường, danh từ và tính từ な thì thêm な ({休|やす}みなのに, {暇|ひま}なのに). Khác với が / けど chỉ nêu tương phản, のに luôn mang cảm xúc của người nói, nên vế B không thể là lời nhờ hay mong muốn.'
      },

      examples: [
        {
          ja: '{約|やく}{束|そく}した のに、{来|き}ませんでした。',
          meaning: {
            en: 'I had made a promise, yet she did not come.',
            vi: 'Tôi đã hẹn với cô ấy, thế mà cô ấy không đến.'
          }
        },
        {
          ja: 'よく {練|れん}{習|しゅう}した のに、{途|と}{中|ちゅう}で {忘|わす}れました。',
          meaning: {
            en: 'I practiced well, yet I forgot halfway through.',
            vi: 'Tôi đã luyện tập kỹ, thế mà đến giữa chừng lại quên mất.'
          }
        },
        {
          ja: '{冬|ふゆ}なのに、{桜|さくら}が {咲|さ}いていますね。',
          meaning: {
            en: 'It is winter, yet the cherry trees are blooming.',
            vi: 'Mùa đông vậy mà hoa anh đào nở nhỉ.'
          },

          dialogueGroup: 'qa-11-45'
        },
        {
          ja: 'あれは {桜|さくら}じゃ なくて、{梅|うめ}ですよ。',
          meaning: {
            en: 'Those are not cherry blossoms, they are plum blossoms.',
            vi: 'Đó không phải hoa anh đào đâu, là hoa mơ đấy.'
          },

          dialogueGroup: 'qa-11-45'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson45-alarm',
      title: { en: 'Tanaka and the alarm clock', vi: 'Anh Tanaka và chiếc đồng hồ báo thức' },
      titleJa: '{田|た}{中|なか}さんの {目|め}{覚|ざ}まし{時|ど}{計|けい}',

      lines: [
        {
          ja: '{大|だい}{学|がく}{生|せい}の {田|た}{中|なか}さんは {朝|あさ} {起|お}きるのが {苦|にが}{手|て}です。',
          meaning: {
            en: 'Tanaka, a university student, is bad at getting up in the morning.',
            vi: 'Anh Tanaka, sinh viên đại học, rất khó dậy vào buổi sáng.'
          }
        },
        {
          ja: '{目|め}{覚|ざ}まし{時|ど}{計|けい}を 6{時|じ}に セットした のに、{気|き}が つかないで {寝|ね}て しまいます。',
          meaning: {
            en: 'Even though he sets the alarm for six, he sleeps right through it.',
            vi: 'Dù đã cài báo thức lúc 6 giờ, anh vẫn ngủ quên mà không hay biết.'
          }
        },
        {
          ja: 'きのうも {授|じゅ}{業|ぎょう}に {遅|おく}れて しまいました。',
          meaning: {
            en: 'Yesterday he was late for class again.',
            vi: 'Hôm qua anh lại đến lớp muộn.'
          }
        },
        {
          ja: '{友|とも}{達|だち}に {相|そう}{談|だん}すると、「{起|お}きられない {場|ば}{合|あい}は、{時|と}{計|けい}を ベッドから {遠|とお}い {所|ところ}に {置|お}いたら？」と {言|い}われました。',
          meaning: {
            en: 'When he asked a friend for advice, the friend said, "If you cannot get up, why not put the clock far from your bed?"',
            vi: 'Khi anh hỏi ý kiến bạn, người bạn nói: "Nếu không dậy được thì sao không để đồng hồ xa giường?"'
          }
        },
        {
          ja: 'それから、{田|た}{中|なか}さんは {毎|まい}{朝|あさ} {遅|おく}れないで {学|がっ}{校|こう}へ {行|い}けるように なりました。',
          meaning: {
            en: 'After that, Tanaka was able to get to school on time every morning.',
            vi: 'Từ đó anh Tanaka sáng nào cũng đến trường đúng giờ.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is Tanaka bad at?', vi: 'Anh Tanaka kém việc gì?' },
          ja: '{田|た}{中|なか}さんは {何|なに}が {苦|にが}{手|て}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Getting up in the morning', vi: 'Dậy buổi sáng' },
              ja: '{朝|あさ} {起|お}きる こと'
            },
            {
              id: 'b',
              label: { en: 'Cooking', vi: 'Nấu ăn' },
              ja: '{料|りょう}{理|り}を {作|つく}る こと'
            },
            {
              id: 'c',
              label: { en: 'Memorizing kanji', vi: 'Nhớ chữ Hán' },
              ja: '{漢|かん}{字|じ}を {覚|おぼ}える こと'
            },
            {
              id: 'd',
              label: { en: 'Exercising', vi: 'Tập thể dục' },
              ja: '{運|うん}{動|どう}する こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did the friend suggest?', vi: 'Người bạn đã gợi ý gì?' },
          ja: '{友|とも}{達|だち}は {何|なん}と {言|い}いましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Put the clock far from the bed', vi: 'Để đồng hồ xa giường' },
              ja: '{時|と}{計|けい}を ベッドから {遠|とお}い {所|ところ}に {置|お}く'
            },
            {
              id: 'b',
              label: { en: 'Go to bed earlier', vi: 'Đi ngủ sớm hơn' },
              ja: 'もっと {早|はや}く {寝|ね}る'
            },
            {
              id: 'c',
              label: { en: 'Buy a new clock', vi: 'Mua đồng hồ mới' },
              ja: '{新|あたら}しい {時|と}{計|けい}を {買|か}う'
            },
            {
              id: 'd',
              label: { en: 'Skip class', vi: 'Nghỉ học' },
              ja: '{授|じゅ}{業|ぎょう}を {休|やす}む'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Hospital departments', vi: 'Các khoa bệnh viện' },
      introTerm: {
        ja: '{病|びょう}{院|いん}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{内|ない}{科|か}',

          meaning: { en: 'internal medicine', vi: 'khoa nội' }
        },
        {
          ja: '{外|げ}{科|か}',

          meaning: { en: 'surgery', vi: 'khoa ngoại' }
        },
        {
          ja: '{小|しょう}{児|に}{科|か}',

          meaning: { en: 'pediatrics', vi: 'khoa nhi' }
        },
        {
          ja: '{眼|がん}{科|か}',

          meaning: { en: 'ophthalmology', vi: 'khoa mắt' }
        },
        {
          ja: '{耳|じ}{鼻|び}{咽|いん}{喉|こう}{科|か}',

          meaning: { en: 'ENT', vi: 'khoa tai mũi họng' }
        },
        {
          ja: '{皮|ひ}{膚|ふ}{科|か}',

          meaning: { en: 'dermatology', vi: 'khoa da liễu' }
        },
        {
          ja: '{整|せい}{形|けい}{外|げ}{科|か}',

          meaning: { en: 'orthopedics', vi: 'khoa chấn thương chỉnh hình' }
        },
        {
          ja: '{産|さん}{婦|ふ}{人|じん}{科|か}',

          meaning: { en: 'obstetrics and gynecology', vi: 'khoa sản' }
        },
        {
          ja: '{歯|し}{科|か}',

          meaning: { en: 'dentistry', vi: 'khoa nha' }
        },
        {
          ja: '{受|うけ}{付|つけ}',

          meaning: { en: 'reception', vi: 'lễ tân' }
        },
        {
          ja: '{薬|やっ}{局|きょく}',

          meaning: { en: 'pharmacy', vi: 'quầy thuốc' }
        }
      ]
    }
  ]
};
