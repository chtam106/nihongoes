import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 17 (ない形, obligations, health). */
export const n5Lesson17: Lesson = {
  id: 'lesson-17',
  number: 17,
  title: { vi: 'Bạn phải uống thuốc' },
  focus: {
    vi: 'Mô tả triệu chứng, dùng thể ない cho phủ định và bắt buộc, và nêu hạn với 〜までに.'
  },
  vocab: [
    {
      word: '{覚|おぼ}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ghi nhớ, học thuộc (漢字を～: học thuộc chữ Hán)' }
    },
    {
      word: '{忘|わす}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'quên (名前を～: quên tên)' }
    },
    {
      word: '{無|な}くします',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm mất (鍵を～: làm mất chìa khóa)' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nộp (レポートを～: nộp báo cáo); cùng một từ với "lấy ra, đưa ra"' }
    },
    {
      word: '{払|はら}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'trả (tiền), thanh toán (お金を～: trả tiền)' }
    },
    {
      word: '{返|かえ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'trả lại (本を～: trả sách)' }
    },
    {
      word: '{出|で}かけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ra ngoài, đi khỏi nhà' }
    },
    {
      word: '{脱|ぬ}ぎます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cởi (quần áo, giày) (靴を～: cởi giày)' }
    },
    {
      word: '{持|も}って{行|い}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mang đi, mang theo (đến nơi khác)' }
    },
    {
      word: '{持|も}って{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mang đến (chỗ người nói)' }
    },
    {
      word: '{心|しん}{配|ぱい}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'lo lắng' }
    },
    {
      word: '{残|ざん}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm thêm giờ' }
    },
    {
      word: '{出|しゅっ}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi công tác' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'uống (thuốc) (薬を～: uống thuốc)' }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'vào (bồn tắm) (お風呂に～: tắm bồn)' }
    },
    {
      word: '{大|たい}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'quan trọng' }
    },
    {
      word: '{大|だい}{丈|じょう}{夫|ぶ} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ổn, không sao' }
    },
    {
      word: '{危|あぶ}ない',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nguy hiểm' }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vấn đề, câu hỏi' }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: { vi: 'câu trả lời' }
    },
    {
      word: '{禁|きん}{煙|えん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cấm hút thuốc' }
    },
    {
      word: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thẻ bảo hiểm y tế' }
    },
    {
      word: '{風|か}{邪|ぜ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bệnh cảm' }
    },
    {
      word: '{熱|ねつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cơn sốt (熱が あります: bị sốt)' }
    },
    {
      word: '{病|びょう}{気|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bệnh, việc bị ốm' }
    },
    {
      word: '{薬|くすり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thuốc (chữa bệnh)' }
    },
    {
      word: 'お{風|ふ}{呂|ろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bồn tắm, việc tắm bồn' }
    },
    {
      word: '{上|うわ}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'áo khoác, áo ngoài' }
    },
    {
      word: '{下|した}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ lót' }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bác sĩ (cách gọi khi đi khám)' }
    },
    {
      word: '2、3{日|にち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hai, ba ngày' }
    },
    {
      word: '2、3～',
      partOfSpeech: 'determiner',
      meaning: { vi: 'hai, ba ~' }
    },
    {
      word: '～までに',
      partOfSpeech: 'particle',
      meaning: { vi: 'chậm nhất là ~ (hạn chót)' }
    },
    {
      word: 'ですから',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'vì vậy, cho nên (đứng đầu câu)' }
    },
    {
      word: 'でも',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'nhưng (đứng đầu câu)' }
    },
    {
      word: 'のど',
      partOfSpeech: 'noun',
      meaning: { vi: 'họng' }
    }
  ],
  phrases: [
    {
      word: 'どうしましたか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị bị sao ạ? (hỏi khi thấy người kia không ổn)' }
    },
    {
      word: '～が {痛|いた}いです。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Đau ~. (のどが 痛いです: đau họng, 痛い là tính từ い)' }
    },
    {
      word: 'お{大|だい}{事|じ}に。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Giữ gìn sức khỏe nhé. (nói với người đang ốm)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson17-doctor',
      title: { vi: 'Ở phòng khám' },
      speakers: [
        { id: 'nurse', name: '看護師', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'doctor', name: '先生', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'nurse',
          ja: 'どうしましたか。',
          meaning: { vi: 'Anh bị sao ạ?' }
        },
        {
          speakerId: 'miller',
          ja: 'のどが {痛|いた}いです。{熱|ねつ}も あります。',
          meaning: { vi: 'Tôi đau họng. Tôi cũng bị sốt.' }
        },
        {
          speakerId: 'nurse',
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {見|み}せて ください。',
          meaning: { vi: 'Anh cho tôi xem thẻ bảo hiểm y tế.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、どうぞ。',
          meaning: { vi: 'Vâng, đây ạ.' }
        },
        {
          speakerId: 'doctor',
          ja: '{風|か}{邪|ぜ}ですね。{薬|くすり}を {飲|の}んで、2、3{日|にち} {休|やす}んで ください。',
          meaning: { vi: 'Anh bị cảm. Anh uống thuốc và nghỉ hai, ba ngày nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'お{風|ふ}{呂|ろ}に {入|はい}っても いいですか。',
          meaning: { vi: 'Tôi tắm bồn được không?' }
        },
        {
          speakerId: 'doctor',
          ja: 'いいえ、{今日|きょう}は {入|はい}らないで ください。お{大|だい}{事|じ}に。',
          meaning: { vi: 'Không, hôm nay đừng tắm bồn. Giữ gìn sức khỏe nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson17-office',
      title: { vi: 'Quy định ở công ty' },
      speakers: [
        { id: 'boss', name: '課長', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'boss',
          ja: 'レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}さなければ なりません。',
          meaning: { vi: 'Báo cáo phải nộp chậm nhất là thứ Sáu.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、わかりました。',
          meaning: { vi: 'Vâng, tôi hiểu rồi.' }
        },
        {
          speakerId: 'boss',
          ja: 'ここは {禁|きん}{煙|えん}です。たばこを {吸|す}わないで ください。',
          meaning: { vi: 'Ở đây cấm hút thuốc. Anh đừng hút thuốc.' }
        },
        {
          speakerId: 'boss',
          ja: 'きょうは {残|ざん}{業|ぎょう}しなくても いいです。{早|はや}く {帰|かえ}って ください。',
          meaning: { vi: 'Hôm nay anh không cần làm thêm giờ. Anh về sớm nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson17-worry',
      title: { vi: 'Đừng lo' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは {病|びょう}{気|き}です。{私|わたし}は とても {心|しん}{配|ぱい}して います。',
          meaning: { vi: 'Anh Miller bị ốm. Tôi lo lắm.' }
        },
        {
          speakerId: 'yamada',
          ja: '{心|しん}{配|ぱい}しないで ください。2、3{日|にち} {休|やす}みますから、{大|だい}{丈|じょう}{夫|ぶ}ですよ。',
          meaning: { vi: 'Đừng lo. Anh ấy nghỉ hai, ba ngày nên sẽ ổn thôi.' }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。じゃ、{私|わたし}は {薬|くすり}を {持|も}って {行|い}きます。',
          meaning: { vi: 'Vậy à. Thế tôi mang thuốc sang cho anh ấy.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ない',
      flashcardSentences: [
        {
          ja: 'きょうは お{酒|さけ}を {飲|の}まない。',
          meaning: { vi: 'Hôm nay tôi không uống rượu. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{今日|きょう}は {会|かい}{社|しゃ}へ ',
          answer: '{行|い}かない',
          after: '。',
          distractors: ['{行|い}きない', '{行|い}わない', '{行|い}くない'],
          meaning: { vi: 'Hôm nay tôi không đi làm. (nói thân mật)' }
        },
        {
          before: '{朝|あさ}ごはんを ',
          answer: '{食|た}べない',
          after: '。',
          distractors: ['{食|た}べらない', '{食|た}べかない', '{食|た}べるない'],
          meaning: { vi: 'Tôi không ăn sáng. (nói thân mật)' }
        },
        {
          before: '{今|こん}{晩|ばん} {宿|しゅく}{題|だい}を ',
          answer: 'しない',
          after: '。',
          distractors: ['さない', 'すない', 'しらない'],
          meaning: { vi: 'Tối nay tôi không làm bài tập. (nói thân mật)' }
        }
      ],
      highlights: ['ない'],
      title: { vi: 'Thể phủ định (V-ない形)' },
      explanation: {
        vi: 'Thể ない là cách nói phủ định thân mật, dùng với bạn bè, người nhà. Khi nói lịch sự vẫn dùng ～ません. Thể ない còn là nền để ghép các mẫu ないでください, なければなりません, なくてもいいです trong bài này.'
      },
      link: {
        href: `${routes.practice.verbs.nai}#guide`,
        label: { vi: 'Xem cách đổi từ thể ます sang thể ない' }
      },
      examples: [
        {
          ja: '{今日|きょう}は {会|かい}{社|しゃ}へ {行|い}かない。',
          meaning: { vi: 'Hôm nay tôi không đi làm. (nói thân mật)' }
        },
        {
          ja: '{朝|あさ}ごはんを {食|た}べない。',
          meaning: { vi: 'Tôi không ăn sáng. (nói thân mật)' }
        },
        {
          ja: '{田|た}{中|なか}さんは パーティーに {来|こ}ない。',
          meaning: { vi: 'Anh Tanaka không đến bữa tiệc. (nói thân mật)' }
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      flashcardSentences: [
        { ja: '{心|しん}{配|ぱい}しないで ください。', meaning: { vi: 'Bạn đừng lo.' } }
      ],
      clozes: [
        {
          before: 'ここで たばこを ',
          answer: '{吸|す}わないで',
          after: ' ください。',
          distractors: ['{吸|す}いないで', '{吸|す}あないで', '{吸|す}わなくて'],
          meaning: { vi: 'Xin đừng hút thuốc ở đây.' }
        },
        {
          before: '{心|しん}{配|ぱい}',
          answer: 'しないで',
          after: ' ください。',
          distractors: ['しなくて', 'さないで', 'しないて'],
          meaning: { vi: 'Xin đừng lo lắng.' }
        },
        {
          before: '{今日|きょう}は お{風|ふ}{呂|ろ}に ',
          answer: '{入|はい}らないで',
          after: ' ください。',
          distractors: ['{入|はい}りないで', '{入|はい}らなくて', '{入|はい}れないで'],
          meaning: { vi: 'Hôm nay anh/chị đừng tắm bồn.' }
        }
      ],
      highlights: ['ない', 'で', 'ください'],
      title: { vi: 'Xin đừng ~ (V-ないでください)' },
      explanation: {
        vi: 'Lấy thể ない rồi thêm で ください để lịch sự nhờ ai đó đừng làm gì. Đây là dạng phủ định của V-て ください.'
      },
      examples: [
        {
          ja: 'ここで たばこを {吸|す}わないで ください。',
          meaning: { vi: 'Xin đừng hút thuốc ở đây.' }
        },
        { ja: '{心|しん}{配|ぱい}しないで ください。', meaning: { vi: 'Xin đừng lo.' } },
        {
          ja: '{今日|きょう}は お{風|ふ}{呂|ろ}に {入|はい}らないで ください。',
          meaning: { vi: 'Hôm nay anh/chị đừng tắm bồn.' }
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち} {薬|くすり}を {飲|の}まなければ なりません。',
          meaning: { vi: 'Tôi phải uống thuốc mỗi ngày. (nghĩa vụ, nói trang trọng)' }
        }
      ],
      clozes: [
        {
          before: 'レポートは {金|きん}{曜|よう}{日|び}までに ',
          answer: '{出|だ}さなければ',
          after: ' なりません。',
          distractors: ['{出|だ}しなければ', '{出|だ}さないで', '{出|だ}さなくても'],
          meaning: { vi: 'Báo cáo phải nộp chậm nhất là thứ Sáu.' }
        },
        {
          before: '{病|びょう}{気|き}ですから、{薬|くすり}を {飲|の}ま',
          answer: 'なければ なりません',
          after: '。',
          distractors: ['なくても いいです', 'ないで ください', 'なければ いけませんか'],
          meaning: { vi: 'Vì bị ốm nên tôi phải uống thuốc.' }
        },
        {
          before: 'あした {朝|あさ} 6{時|じ}に ',
          answer: '{起|お}きなければ',
          after: ' なりません。',
          distractors: ['{起|お}かなければ', '{起|お}きないで', '{起|お}きなくても'],
          meaning: { vi: 'Sáng mai tôi phải dậy lúc 6 giờ.' }
        }
      ],
      highlights: ['なければ', 'なりません'],
      title: { vi: 'Phải ~ (V-なければなりません)' },
      explanation: {
        vi: 'V-なければ なりません nghĩa là phải làm gì. Lấy thể ない, bỏ い cuối rồi thêm ければ なりません. Ví dụ: {書|か}かない -> {書|か}かなければ なりません (phải viết). Nghĩa đen là "nếu không làm thì không được". Dạng rút gọn thân mật: V-なきゃ.'
      },

      examples: [
        {
          ja: 'レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}さなければ なりません。',
          meaning: { vi: 'Báo cáo phải nộp chậm nhất là thứ Sáu.' }
        },
        {
          ja: '{病|びょう}{気|き}ですから、{薬|くすり}を {飲|の}まなければ なりません。',
          meaning: { vi: 'Bị bệnh nên phải uống thuốc.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {持|も}って {来|こ}なければ なりませんか。',
            meaning: { vi: 'Tôi có phải mang thẻ bảo hiểm y tế đến không?' },

            dialogueGroup: 'qa-17-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'はい、{持|も}って {来|き}て ください。',
            meaning: { vi: 'Vâng, anh/chị mang đến nhé.' },

            dialogueGroup: 'qa-17-3-1',
            speaker: { name: 'うけつけ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'V-なくても いいです',
      flashcardSentences: [
        {
          ja: 'あしたは {来|こ}なくても いいです。',
          meaning: { vi: 'Ngày mai bạn không cần đến.' }
        },
        {
          ja: 'あした {来|こ}なければ なりませんか。',
          meaning: { vi: 'Ngày mai tôi có phải đến không?' }
        }
      ],
      clozes: [
        {
          before: 'きょうは {残|ざん}{業|ぎょう}し',
          answer: 'なくても',
          after: ' いいです。',
          distractors: ['なければ', 'ないで', 'ても'],
          meaning: { vi: 'Hôm nay không cần làm thêm giờ.' }
        },
        {
          before: '{問|もん}{題|だい}の {答|こた}えは ',
          answer: '{覚|おぼ}えなくても',
          after: ' いいです。',
          distractors: ['{覚|おぼ}えても', '{覚|おぼ}えらなくても', '{覚|おぼ}えなければ'],
          meaning: { vi: 'Không cần học thuộc câu trả lời.' }
        },
        {
          before:
            '「あした {出|しゅっ}{張|ちょう}しなくても いいですか。」「はい、{出|しゅっ}{張|ちょう}しなくても ',
          answer: 'いいです',
          after: '。」',
          distractors: ['いけません', 'なりません', 'いいですか'],
          meaning: { vi: 'Ngày mai tôi không cần đi công tác có được không? - Vâng, không cần.' }
        }
      ],
      highlights: ['なくても', 'いいです'],
      title: { vi: 'Không cần ~ (V-なくてもいいです)' },
      explanation: {
        vi: 'V-なくても いいです nghĩa là không cần làm. Lấy thể ない, bỏ い cuối rồi thêm くても いいです. Ví dụ: {書|か}かない → {書|か}かなくても いいです (không cần viết). Đừng nhầm với V-ないで ください (đừng làm).'
      },

      examples: [
        {
          ja: 'きょうは {残|ざん}{業|ぎょう}しなくても いいです。',
          meaning: { vi: 'Hôm nay anh/chị không cần làm thêm giờ.' }
        },
        {
          ja: '{問|もん}{題|だい}の {答|こた}えは {覚|おぼ}えなくても いいです。',
          meaning: { vi: 'Không cần học thuộc câu trả lời.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Được hỏi 〜なければ なりませんか (có phải làm không?): phải làm thì はい、〜なければ なりません, không cần thì いいえ、〜なくても いいです.\nĐược hỏi 〜なくても いいですか (không làm có được không?): được thì はい、〜なくても いいです, không được thì いいえ、〜なければ なりません.'
        },
        examples: [
          {
            ja: '{明|あ}{日|した} {出|しゅっ}{張|ちょう}しなくても いいですか。',
            meaning: { vi: 'Ngày mai tôi không đi công tác có được không?' },

            dialogueGroup: 'qa-17-4-1',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: 'はい、{出|しゅっ}{張|ちょう}しなくても いいです。',
            meaning: { vi: 'Vâng, anh/chị không cần đi công tác.' },

            dialogueGroup: 'qa-17-4-1',
            speaker: { name: '課長', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Topic は (を→は)',
      flashcardSentences: [
        {
          ja: '{肉|にく}は {食|た}べますが、{魚|さかな}は {食|た}べません。',
          meaning: { vi: 'Thịt thì tôi ăn, nhưng cá thì không.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {毎|まい}{日|にち} コーヒーを {飲|の}みます。お{茶|ちゃ}',
          answer: 'は',
          after: ' {飲|の}みません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống. (đối lập với cà phê)'
          }
        },
        {
          before: '{肉|にく}は {食|た}べます。{魚|さかな}',
          answer: 'は',
          after: ' {食|た}べません。',
          distractors: ['を', 'が', 'も'],
          meaning: { vi: 'Thịt thì tôi ăn. Còn cá thì tôi không ăn. (đối lập với thịt)' }
        },
        {
          before: '{上|うわ}{着|ぎ}',
          answer: 'は',
          after: ' {脱|ぬ}いで ください。{下|した}{着|ぎ}は {脱|ぬ}がなくても いいです。',
          distractors: ['を', 'が', 'も'],
          meaning: { vi: 'Áo khoác thì hãy cởi ra. Đồ lót thì không cần cởi. (đối lập hai thứ)' }
        }
      ],
      highlights: ['は'],
      title: { vi: 'Đưa chủ đề lên (を→は)' },
      explanation: {
        vi: 'Đưa thứ được nói tới lên đầu câu và thay を bằng は. Tiếng Việt thường dịch bằng "thì". Mẫu này hay dùng khi so sánh hai thứ đối lập.'
      },
      examples: [
        {
          ja: '{私|わたし}は {毎|まい}{日|にち} コーヒーを {飲|の}みます。お{茶|ちゃ}は {飲|の}みません。',
          meaning: { vi: 'Tôi uống cà phê mỗi ngày. Còn trà thì không uống.' }
        },
        {
          ja: '{肉|にく}は {食|た}べます。{魚|さかな}は {食|た}べません。',
          meaning: { vi: 'Thịt thì tôi ăn. Cá thì tôi không ăn.' }
        },
        {
          ja: '{上|うわ}{着|ぎ}は {脱|ぬ}いで ください。{下|した}{着|ぎ}は {脱|ぬ}がなくても いいです。',
          meaning: { vi: 'Áo khoác thì anh/chị cởi ra. Đồ lót thì không cần cởi.' }
        }
      ]
    },
    {
      pattern: 'N までに V',
      flashcardSentences: [
        {
          ja: '6{時|じ}までに {帰|かえ}らなければ なりません。',
          meaning: { vi: 'Tôi phải về nhà chậm nhất là 6 giờ. (nghĩa vụ, nói trang trọng)' }
        }
      ],
      clozes: [
        {
          before: 'レポートは {来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}',
          answer: 'までに',
          after: ' {出|だ}して ください。',
          distractors: ['まで', 'に', 'から'],
          meaning: { vi: 'Hãy nộp báo cáo chậm nhất là thứ Hai tuần sau. (hạn chót)' }
        },
        {
          before: '5{時|じ}',
          answer: 'まで',
          after: ' ここで {待|ま}って ください。',
          distractors: ['までに', 'に', 'から'],
          meaning: { vi: 'Hãy đợi ở đây đến 5 giờ. (đợi suốt cho đến lúc đó)' }
        },
        {
          before: '{本|ほん}は {金|きん}{曜|よう}{日|び}',
          answer: 'までに',
          after: ' {返|かえ}して ください。',
          distractors: ['まで', 'から', 'で'],
          meaning: { vi: 'Hãy trả sách chậm nhất là thứ Sáu. (hạn chót)' }
        }
      ],
      highlights: ['までに'],
      title: { vi: 'Chậm nhất là ~ (N までに V)' },
      explanation: {
        vi: 'N までに V: việc phải xong chậm nhất vào lúc N, đúng lúc N vẫn được. {金|きん}{曜|よう}{日|び}までに {出|だ}します là nộp chậm nhất vào thứ Sáu. Còn まで một mình là việc kéo dài suốt đến lúc đó. {金|きん}{曜|よう}{日|び}まで {休|やす}みます là nghỉ đến hết thứ Sáu.'
      },

      examples: [
        {
          ja: 'レポートは {来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}までに {出|だ}してください。',
          meaning: { vi: 'Anh/Chị nộp báo cáo chậm nhất là thứ Hai tuần sau nhé.' }
        },
        {
          ja: 'あしたは 6{時|じ}までに {起|お}きなければ なりません。',
          meaning: { vi: 'Ngày mai tôi phải dậy chậm nhất là 6 giờ.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{本|ほん}は いつまでに {返|かえ}さなければ なりませんか。',
            meaning: { vi: 'Tôi phải trả sách chậm nhất là khi nào?' },

            dialogueGroup: 'qa-17-6-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{来|らい}{週|しゅう}の {水|すい}{曜|よう}{日|び}までに {返|かえ}して ください。',
            meaning: { vi: 'Anh/Chị trả chậm nhất là thứ Tư tuần sau nhé.' },

            dialogueGroup: 'qa-17-6-1',
            speaker: { name: '係員', gender: 'female' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson17-sick',
      title: { vi: 'Ngày bị ốm' },
      titleJa: '{病|びょう}{気|き}の {日|ひ}',
      lines: [
        {
          ja: 'きのう ミラーさんは {熱|ねつ}が ありました。',
          meaning: { vi: 'Hôm qua anh Miller bị sốt.' }
        },
        {
          ja: 'のども {痛|いた}かったですから、{会|かい}{社|しゃ}を {休|やす}みました。',
          meaning: { vi: 'Họng cũng đau nên anh ấy nghỉ làm.' }
        },
        {
          ja: '{今日|きょう}も {会|かい}{社|しゃ}へ {行|い}きません。うちで {休|やす}みます。',
          meaning: { vi: 'Hôm nay anh ấy cũng không đi làm. Anh ấy nghỉ ở nhà.' }
        },
        {
          ja: 'でも、レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}さなければ なりません。',
          meaning: { vi: 'Nhưng báo cáo thì phải nộp chậm nhất là thứ Sáu.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Hôm qua anh Miller đau ở đâu?' },
          ja: 'きのう ミラーさんは どこが {痛|いた}かったですか。',
          choices: [
            { id: 'a', label: { vi: 'Họng' }, ja: 'のど' },
            { id: 'b', label: { vi: 'Chân' }, ja: '{足|あし}' },
            { id: 'c', label: { vi: 'Răng' }, ja: '{歯|は}' },
            { id: 'd', label: { vi: 'Bụng' }, ja: 'おなか' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Hôm nay anh Miller làm gì?' },
          ja: '{今日|きょう} ミラーさんは {何|なに}を しますか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Nghỉ ở nhà' },
              ja: 'うちで {休|やす}みます'
            },
            {
              id: 'b',
              label: { vi: 'Làm thêm giờ' },
              ja: '{残|ざん}{業|ぎょう}します'
            },
            {
              id: 'c',
              label: { vi: 'Đi công tác' },
              ja: '{出|しゅっ}{張|ちょう}します'
            },
            {
              id: 'd',
              label: { vi: 'Đi làm' },
              ja: '{会|かい}{社|しゃ}へ {行|い}きます'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Anh ấy phải nộp báo cáo chậm nhất là khi nào?' },
          ja: 'いつまでに レポートを {出|だ}さなければ なりませんか。',
          choices: [
            { id: 'a', label: { vi: 'Thứ Sáu' }, ja: '{金|きん}{曜|よう}{日|び}' },
            { id: 'b', label: { vi: 'Hôm nay' }, ja: '{今日|きょう}' },
            { id: 'c', label: { vi: 'Thứ Hai' }, ja: '{月|げつ}{曜|よう}{日|び}' },
            { id: 'd', label: { vi: 'Tháng sau' }, ja: '{来|らい}{月|げつ}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-clinic',
      title: { vi: 'Anh Miller bị cảm' },
      titleJa: 'ミラーさんの {風|か}{邪|ぜ}',
      lines: [
        {
          ja: 'ミラーさんは {風|か}{邪|ぜ}です。きのう {病|びょう}{院|いん}へ {行|い}きました。',
          meaning: { vi: 'Anh Miller bị cảm. Hôm qua anh ấy đã đi bệnh viện.' }
        },
        {
          ja: '{毎|まい}{日|にち} {薬|くすり}を {飲|の}まなければ なりません。',
          meaning: { vi: 'Anh ấy phải uống thuốc mỗi ngày.' }
        },
        {
          ja: '2、3{日|にち} お{風|ふ}{呂|ろ}に {入|はい}っては いけません。',
          meaning: { vi: 'Anh ấy không được tắm bồn trong hai, ba ngày.' }
        },
        {
          ja: '{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}から {会|かい}{社|しゃ}へ {行|い}っても いいです。',
          meaning: { vi: 'Từ thứ Hai tuần sau anh ấy được đi làm.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Hôm qua anh Miller đi đâu?' },
          ja: 'きのう ミラーさんは どこへ {行|い}きましたか。',
          choices: [
            { id: 'a', label: { vi: 'Bệnh viện' }, ja: '{病|びょう}{院|いん}' },
            { id: 'b', label: { vi: 'Công ty' }, ja: '{会|かい}{社|しゃ}' },
            { id: 'c', label: { vi: 'Ngân hàng' }, ja: '{銀|ぎん}{行|こう}' },
            {
              id: 'd',
              label: { vi: 'Thư viện' },
              ja: '{図|と}{書|しょ}{館|かん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Hôm nay anh ấy có được tắm bồn không?' },
          ja: '{今日|きょう} お{風|ふ}{呂|ろ}に {入|はい}っても いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { vi: 'Có, được' }, ja: 'はい、いいです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Từ khi nào anh ấy được đi làm?' },
          ja: 'いつから {会|かい}{社|しゃ}へ {行|い}っても いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Thứ Hai tuần sau' },
              ja: '{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}'
            },
            { id: 'b', label: { vi: 'Hôm nay' }, ja: '{今日|きょう}' },
            { id: 'c', label: { vi: 'Ngày mai' }, ja: 'あした' },
            { id: 'd', label: { vi: 'Tháng sau' }, ja: '{来|らい}{月|げつ}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-rules',
      title: { vi: 'Ở bệnh viện' },
      titleJa: '{病|びょう}{院|いん}で',
      lines: [
        {
          ja: 'この {病|びょう}{院|いん}は {禁|きん}{煙|えん}です。たばこを {吸|す}わないで ください。',
          meaning: { vi: 'Bệnh viện này cấm hút thuốc. Xin đừng hút thuốc.' }
        },
        {
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {持|も}って{来|こ}なければ なりません。',
          meaning: { vi: 'Phải mang thẻ bảo hiểm y tế đến.' }
        },
        {
          ja: '{上|うわ}{着|ぎ}は {脱|ぬ}いで ください。{靴|くつ}は {脱|ぬ}がなくても いいです。',
          meaning: { vi: 'Áo khoác thì cởi ra. Giày thì không cần cởi.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Có được hút thuốc trong bệnh viện này không?' },
          ja: 'この {病|びょう}{院|いん}で たばこを {吸|す}っても いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { vi: 'Có, được' }, ja: 'はい、いいです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Phải mang gì đến?' },
          ja: '{何|なに}を {持|も}って{来|こ}なければ なりませんか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Thẻ bảo hiểm y tế' },
              ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}'
            },
            { id: 'b', label: { vi: 'Hộ chiếu' }, ja: 'パスポート' },
            { id: 'c', label: { vi: 'Vé' }, ja: '{切|きっ}{符|ぷ}' },
            { id: 'd', label: { vi: 'Bản đồ' }, ja: '{地|ち}{図|ず}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Có phải cởi giày không?' },
          ja: '{靴|くつ}を {脱|ぬ}がなければ なりませんか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Không, không cần cởi' },
              ja: 'いいえ、{脱|ぬ}がなくても いいです'
            },
            {
              id: 'b',
              label: { vi: 'Có, phải cởi' },
              ja: 'はい、{脱|ぬ}がなければ なりません'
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
      title: { vi: 'Cơ thể và bệnh tật' },
      includeInQuiz: false,
      intro: { vi: 'Triệu chứng và bệnh thường gặp khi mô tả tình trạng sức khỏe.' },
      items: [
        {
          word: '{頭|あたま}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau đầu' }
        },
        {
          word: 'おなかが {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau bụng' }
        },
        {
          word: '{歯|は}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau răng' }
        },
        {
          word: 'のどが {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau họng' }
        },
        {
          word: '{熱|ねつ}が ある',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'bị sốt' }
        },
        {
          word: '{咳|せき}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'cơn ho' }
        },
        {
          word: '{鼻|はな}{水|みず}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'sổ mũi' }
        },
        {
          word: '{風|か}{邪|ぜ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bệnh cảm' }
        },
        {
          word: 'インフルエンザ',
          partOfSpeech: 'noun',
          meaning: { vi: 'influenza - cúm' }
        },
        {
          word: '{花|か}{粉|ふん}{症|しょう}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'dị ứng phấn hoa' }
        },
        {
          word: '{背|せ}{中|なか}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau lưng' }
        },
        {
          word: '{目|め}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau mắt' }
        },
        {
          word: '{耳|みみ}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'đau tai' }
        },
        {
          word: '{薬|くすり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thuốc (chữa bệnh)' }
        }
      ]
    }
  ]
};
