import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 17 (ない形, obligations, health). */
export const n5Lesson17: Lesson = {
  id: 'lesson-17',
  number: 17,
  title: { vi: 'Bạn phải uống thuốc' },
  focus: {
    vi: 'Mô tả triệu chứng, dùng thể ない cho phủ định và bắt buộc, và nêu hạn với ～までに.'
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
      meaning: { vi: 'lo lắng (động từ, 家族を～: lo cho gia đình)' }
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
      meaning: { vi: 'quan trọng, quý giá' }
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
      word: '{2|に}、{3|さん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hai, ba ngày' }
    },
    {
      word: '{2|に}、{3|さん}～',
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
      word: 'それから',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'rồi còn, thêm nữa là (đứng đầu câu, nói thêm một ý)' }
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
      word: 'どうしましたか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị bị sao ạ? (hỏi khi thấy người kia không ổn)' }
    },
    {
      word: '～が{痛|いた}いです。',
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
        { id: 'maria', name: 'マリア', gender: 'female' },
        { id: 'doctor', name: '先生', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'nurse',
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を{見|み}せてください。',
          meaning: { vi: 'Chị cho tôi xem thẻ bảo hiểm y tế ạ.' }
        },
        {
          speakerId: 'maria',
          ja: 'すみません、{忘|わす}れました。',
          meaning: { vi: 'Xin lỗi, tôi quên mang rồi.' }
        },
        {
          speakerId: 'nurse',
          ja: 'じゃ、{金|きん}{曜|よう}{日|び}までに{持|も}って{来|き}てください。',
          meaning: { vi: 'Vậy chị mang đến chậm nhất là thứ sáu nhé.' }
        },
        {
          speakerId: 'doctor',
          ja: 'どうしましたか？',
          meaning: { vi: 'Chị bị sao ạ?' }
        },
        {
          speakerId: 'maria',
          ja: '{熱|ねつ}があります。のども{痛|いた}いです。',
          meaning: { vi: 'Tôi bị sốt. Họng cũng đau.' }
        },
        {
          speakerId: 'doctor',
          ja: '{風|か}{邪|ぜ}ですね。この{薬|くすり}を{飲|の}んでください。お{酒|さけ}は{飲|の}まないでください。',
          meaning: { vi: 'Chị bị cảm rồi. Chị uống thuốc này nhé. Rượu thì chị đừng uống.' }
        },
        {
          speakerId: 'maria',
          ja: '{会|かい}{社|しゃ}を{休|やす}まなければなりませんか？',
          meaning: { vi: 'Tôi có phải nghỉ làm không ạ?' }
        },
        {
          speakerId: 'doctor',
          ja: 'いいえ、{休|やす}まなくてもいいです。でも、{残|ざん}{業|ぎょう}しないでください。',
          meaning: { vi: 'Không, chị không cần nghỉ. Nhưng chị đừng làm thêm giờ.' }
        },
        {
          speakerId: 'maria',
          ja: 'わかりました。ありがとうございました。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn bác sĩ.' }
        },
        {
          speakerId: 'doctor',
          ja: 'お{大|だい}{事|じ}に。',
          meaning: { vi: 'Chị giữ gìn sức khỏe nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson17-office',
      title: { vi: 'Nộp báo cáo' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'boss', name: '課長', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません、このレポートは{今日|きょう}、{出|だ}さなければなりませんか？',
          meaning: { vi: 'Xin lỗi, báo cáo này có phải nộp hôm nay không ạ?' }
        },
        {
          speakerId: 'boss',
          ja: 'いいえ、{今日|きょう}、{出|だ}さなくてもいいです。{金|きん}{曜|よう}{日|び}までに{出|だ}してください。',
          meaning: { vi: 'Không, hôm nay chưa cần nộp. Anh nộp chậm nhất là thứ sáu nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、わかりました。',
          meaning: { vi: 'Vâng, tôi hiểu rồi.' }
        },
        {
          speakerId: 'boss',
          ja: '{大|たい}{切|せつ}なレポートです。ですから、{忘|わす}れないでください。',
          meaning: { vi: 'Đây là báo cáo quan trọng. Vì vậy anh đừng quên nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{今日|きょう}は{残|ざん}{業|ぎょう}しなければなりませんか？',
          meaning: { vi: 'Vâng. Hôm nay tôi có phải làm thêm giờ không ạ?' }
        },
        {
          speakerId: 'boss',
          ja: 'いいえ、{残|ざん}{業|ぎょう}しなくてもいいですよ。{早|はや}く{帰|かえ}ってください。',
          meaning: { vi: 'Không, anh không cần làm thêm giờ đâu. Anh về sớm đi.' }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。',
          meaning: { vi: 'Cảm ơn anh.' }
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
          ja: 'ミラーさんは{病|びょう}{気|き}です。{私|わたし}はとても{心|しん}{配|ぱい}しています。',
          meaning: { vi: 'Anh Miller bị ốm. Tôi lo lắm.' }
        },
        {
          speakerId: 'yamada',
          ja: '{心|しん}{配|ぱい}しないでください。{2|に}、{3|さん}{日|にち}{休|やす}みますから、{大|だい}{丈|じょう}{夫|ぶ}ですよ。',
          meaning: { vi: 'Đừng lo. Anh ấy nghỉ hai, ba ngày nên sẽ ổn thôi.' }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。じゃ、{私|わたし}は{薬|くすり}を{持|も}って{行|い}きます。',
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
          ja: '{今日|きょう}はお{酒|さけ}を{飲|の}まない。',
          meaning: { vi: 'Hôm nay tôi không uống rượu. (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{今日|きょう}は{会|かい}{社|しゃ}へ',
          answer: '{行|い}かない',
          after: '。',
          distractors: ['{行|い}きない', '{行|い}わない', '{行|い}くない'],
          meaning: { vi: 'Hôm nay tôi không đi làm. (nói thân mật)' }
        },
        {
          before: '{朝|あさ}ごはんを',
          answer: '{食|た}べない',
          after: '。',
          distractors: ['{食|た}べらない', '{食|た}べかない', '{食|た}べるない'],
          meaning: { vi: 'Tôi không ăn sáng. (nói thân mật)' }
        },
        {
          before: '{今|こん}{晩|ばん}、{宿|しゅく}{題|だい}を',
          answer: 'しない',
          after: '。',
          distractors: ['さない', 'すない', 'しらない'],
          meaning: { vi: 'Tối nay tôi không làm bài tập. (nói thân mật)' }
        }
      ],
      title: { vi: 'Thể phủ định (thể ない)' },
      explanation: {
        vi: 'Thể ない là cách nói phủ định thân mật, dùng với bạn bè, người nhà. Khi nói lịch sự vẫn dùng ～ません. Thể ない còn là nền để ghép các mẫu ないでください, なければなりません, なくてもいいです trong bài này.'
      },
      link: {
        href: `${routes.practice.verbs.nai}#guide`,
        label: { vi: 'Xem cách đổi từ thể ます sang thể ない' }
      },
      examples: [
        {
          ja: '{今日|きょう}は{会|かい}{社|しゃ}へ{行|い}かない。',
          meaning: { vi: 'Hôm nay tôi không đi làm. (nói thân mật)' }
        },
        {
          ja: '{朝|あさ}ごはんを{食|た}べない。',
          meaning: { vi: 'Tôi không ăn sáng. (nói thân mật)' }
        },
        {
          ja: '{田|た}{中|なか}さんはパーティーに{来|こ}ない。',
          meaning: { vi: 'Anh Tanaka không đến bữa tiệc. (nói thân mật)' }
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      flashcardSentences: [
        { ja: '{心|しん}{配|ぱい}しないでください。', meaning: { vi: 'Đừng lo.' } }
      ],
      clozes: [
        {
          before: 'ここでたばこを',
          answer: '{吸|す}わないで',
          after: 'ください。',
          distractors: ['{吸|す}いないで', '{吸|す}あないで', '{吸|す}わなくて'],
          meaning: { vi: 'Xin đừng hút thuốc ở đây.' }
        },
        {
          before: '{心|しん}{配|ぱい}',
          answer: 'しないで',
          after: 'ください。',
          distractors: ['しなくて', 'さないで', 'しないて'],
          meaning: { vi: 'Đừng lo.' }
        },
        {
          before: '{今日|きょう}はお{風|ふ}{呂|ろ}に',
          answer: '{入|はい}らないで',
          after: 'ください。',
          distractors: ['{入|はい}りないで', '{入|はい}らなくて', '{入|はい}れないで'],
          meaning: { vi: 'Hôm nay anh/chị đừng tắm bồn.' }
        }
      ],
      title: { vi: 'Xin đừng ~ (V-ないでください)' },
      explanation: {
        vi: 'Lấy thể ない rồi thêm で ください để lịch sự nhờ ai đó đừng làm gì. Đây là dạng phủ định của V-て ください. Mẫu này còn dùng để nói người nghe không cần làm vậy, chẳng hạn khi bảo ai đó đừng lo.'
      },
      examples: [
        {
          ja: 'ここでたばこを{吸|す}わないでください。',
          meaning: { vi: 'Xin đừng hút thuốc ở đây.' }
        },
        { ja: '{心|しん}{配|ぱい}しないでください。', meaning: { vi: 'Đừng lo.' } },
        {
          ja: '{今日|きょう}はお{風|ふ}{呂|ろ}に{入|はい}らないでください。',
          meaning: { vi: 'Hôm nay anh/chị đừng tắm bồn.' }
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち}、{薬|くすり}を{飲|の}まなければなりません。',
          meaning: { vi: 'Tôi phải uống thuốc mỗi ngày. (nghĩa vụ, nói trang trọng)' }
        }
      ],
      clozes: [
        {
          before: 'レポートは{金|きん}{曜|よう}{日|び}までに',
          answer: '{出|だ}さなければ',
          after: 'なりません。',
          distractors: ['{出|だ}しなければ', '{出|だ}さないで', '{出|だ}さなくても'],
          meaning: { vi: 'Báo cáo phải nộp chậm nhất là thứ sáu.' }
        },
        {
          before: '{病|びょう}{気|き}ですから、{薬|くすり}を{飲|の}ま',
          answer: 'なければなりません',
          after: '。',
          distractors: ['なくてもいいです', 'ないでください', 'なければなりませんか'],
          meaning: { vi: 'Vì bị ốm nên tôi phải uống thuốc.' }
        },
        {
          before: 'あした、{朝|あさ}{6|ろく}{時|じ}に',
          answer: '{起|お}きなければ',
          after: 'なりません。',
          distractors: ['{起|お}かなければ', '{起|お}きないで', '{起|お}きなくても'],
          meaning: { vi: 'Sáng mai tôi phải dậy lúc 6 giờ.' }
        }
      ],
      title: { vi: 'Phải ~ (V-なければなりません)' },
      explanation: {
        vi: 'V-なければ なりません nghĩa là phải làm gì. Lấy thể ない, bỏ い cuối rồi thêm ければ なりません. Ví dụ: {書|か}かない → {書|か}かなければ なりません (phải viết). Nghĩa đen là "nếu không làm thì không được". Câu có ない và ません nhưng không phải câu phủ định. Cách nói khác cùng nghĩa: V-ないと いけません.'
      },

      examples: [
        {
          ja: 'レポートは{金|きん}{曜|よう}{日|び}までに{出|だ}さなければなりません。',
          meaning: { vi: 'Báo cáo phải nộp chậm nhất là thứ sáu.' }
        },
        {
          ja: '{病|びょう}{気|き}ですから、{薬|くすり}を{飲|の}まなければなりません。',
          meaning: { vi: 'Vì bị ốm nên tôi phải uống thuốc.' }
        },
        {
          ja: 'パスポートを{見|み}せないといけません。',
          meaning: { vi: 'Tôi phải xuất trình hộ chiếu.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Phải làm thì trả lời はい、～なければ なりません, hoặc nhờ thẳng bằng はい、V-て ください. Không cần làm thì xem điểm tiếp theo.'
        },
        examples: [
          {
            ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を{持|も}って{来|こ}なければなりませんか？',
            meaning: { vi: 'Tôi có phải mang thẻ bảo hiểm y tế đến không?' },

            dialogueGroup: 'qa-17-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'はい、{持|も}って{来|き}てください。',
            meaning: { vi: 'Vâng, anh mang đến nhé.' },

            dialogueGroup: 'qa-17-3-1',
            speaker: { name: '受付', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'V-なくても いいです',
      flashcardSentences: [
        {
          ja: 'あしたは{来|こ}なくてもいいです。',
          meaning: { vi: 'Ngày mai bạn không cần đến.' }
        },
        {
          ja: 'あした{来|こ}なければなりませんか？',
          meaning: { vi: 'Ngày mai tôi có phải đến không?' }
        }
      ],
      clozes: [
        {
          before: '{今日|きょう}は{残|ざん}{業|ぎょう}し',
          answer: 'なくても',
          after: 'いいです。',
          distractors: ['なければ', 'ないで', 'ても'],
          meaning: { vi: 'Hôm nay anh/chị không cần làm thêm giờ.' }
        },
        {
          before: '{問|もん}{題|だい}の{答|こた}えは',
          answer: '{覚|おぼ}えなくても',
          after: 'いいです。',
          distractors: ['{覚|おぼ}えても', '{覚|おぼ}えらなくても', '{覚|おぼ}えなければ'],
          meaning: { vi: 'Không cần học thuộc câu trả lời.' }
        },
        {
          before:
            '「あした{出|しゅっ}{張|ちょう}しなくてもいいですか？」「はい、{出|しゅっ}{張|ちょう}しなくても',
          answer: 'いいです',
          after: '。」',
          distractors: ['いけません', 'なりません', 'いいですか'],
          meaning: {
            vi: 'Ngày mai tôi không đi công tác có được không? - Được, anh/chị không cần đi.'
          }
        }
      ],
      title: { vi: 'Không cần ~ (V-なくてもいいです)' },
      explanation: {
        vi: 'V-なくても いいです nghĩa là không cần làm. Lấy thể ない, bỏ い cuối rồi thêm くても いいです. Ví dụ: {書|か}かない → {書|か}かなくても いいです (không cần viết). Đừng nhầm với V-ないで ください (đừng làm).'
      },

      examples: [
        {
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しなくてもいいです。',
          meaning: { vi: 'Hôm nay anh/chị không cần làm thêm giờ.' }
        },
        {
          ja: '{問|もん}{題|だい}の{答|こた}えは{覚|おぼ}えなくてもいいです。',
          meaning: { vi: 'Không cần học thuộc câu trả lời.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Được hỏi ～なければ なりませんか (có phải làm không?): phải làm thì はい、～なければ なりません, không cần thì いいえ、～なくても いいです.\nĐược hỏi ～なくても いいですか (không làm có được không?): được thì はい、～なくても いいです, không được thì いいえ、～なければ なりません.'
        },
        examples: [
          {
            ja: 'あした{出|しゅっ}{張|ちょう}しなくてもいいですか？',
            meaning: { vi: 'Ngày mai tôi không đi công tác có được không?' },

            dialogueGroup: 'qa-17-4-1',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: 'はい、{出|しゅっ}{張|ちょう}しなくてもいいです。',
            meaning: { vi: 'Được, anh không cần đi.' },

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
          ja: '{肉|にく}は{食|た}べますが、{魚|さかな}は{食|た}べません。',
          meaning: { vi: 'Thịt thì tôi ăn, nhưng cá thì không.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{毎|まい}{日|にち}コーヒーを{飲|の}みます。お{茶|ちゃ}',
          answer: 'は',
          after: '{飲|の}みません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống. (đối lập với cà phê)'
          }
        },
        {
          before: '{肉|にく}は{食|た}べます。{魚|さかな}',
          answer: 'は',
          after: '{食|た}べません。',
          distractors: ['を', 'が', 'も'],
          meaning: { vi: 'Thịt thì tôi ăn. Còn cá thì tôi không ăn. (đối lập với thịt)' }
        },
        {
          before: '{上|うわ}{着|ぎ}',
          answer: 'は',
          after: '{脱|ぬ}いでください。{下|した}{着|ぎ}は{脱|ぬ}がなくてもいいです。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Áo khoác thì anh/chị cởi ra nhé. Còn đồ lót thì không cần cởi. (đối lập hai thứ)'
          }
        }
      ],
      title: { vi: 'Đưa chủ đề lên (を→は)' },
      explanation: {
        vi: 'Đưa thứ được nói tới lên đầu câu và thay を bằng は. Tiếng Việt thường dịch bằng "thì". Mẫu này hay dùng khi so sánh hai thứ đối lập.'
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}コーヒーを{飲|の}みます。お{茶|ちゃ}は{飲|の}みません。',
          meaning: { vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống.' }
        },
        {
          ja: '{肉|にく}は{食|た}べます。{魚|さかな}は{食|た}べません。',
          meaning: { vi: 'Thịt thì tôi ăn. Còn cá thì tôi không ăn.' }
        },
        {
          ja: '{上|うわ}{着|ぎ}は{脱|ぬ}いでください。{下|した}{着|ぎ}は{脱|ぬ}がなくてもいいです。',
          meaning: { vi: 'Áo khoác thì anh/chị cởi ra nhé. Còn đồ lót thì không cần cởi.' }
        },
        {
          ja: '{資|し}{料|りょう}はここに{置|お}いてください。',
          meaning: { vi: 'Tài liệu thì anh/chị để ở đây nhé.' }
        }
      ]
    },
    {
      pattern: 'N までに V',
      flashcardSentences: [
        {
          ja: '{6|ろく}{時|じ}までに{帰|かえ}らなければなりません。',
          meaning: { vi: 'Chậm nhất là 6 giờ tôi phải về nhà. (nghĩa vụ, nói trang trọng)' }
        }
      ],
      clozes: [
        {
          before: 'レポートは{来|らい}{週|しゅう}の{月|げつ}{曜|よう}{日|び}',
          answer: 'までに',
          after: '{出|だ}してください。',
          distractors: ['まで', 'に', 'から'],
          meaning: { vi: 'Anh/Chị nộp báo cáo chậm nhất là thứ hai tuần sau nhé. (hạn chót)' }
        },
        {
          before: '{5|ご}{時|じ}',
          answer: 'まで',
          after: 'ここで{待|ま}ってください。',
          distractors: ['までに', 'に', 'から'],
          meaning: { vi: 'Anh/Chị đợi ở đây đến 5 giờ nhé. (đợi suốt cho đến lúc đó)' }
        },
        {
          before: '{本|ほん}は{金|きん}{曜|よう}{日|び}',
          answer: 'までに',
          after: '{返|かえ}してください。',
          distractors: ['まで', 'から', 'で'],
          meaning: { vi: 'Anh/Chị trả sách chậm nhất là thứ sáu nhé. (hạn chót)' }
        }
      ],
      title: { vi: 'Chậm nhất là ~ (N までに V)' },
      explanation: {
        vi: 'N までに V: việc phải xong chậm nhất vào lúc N, đúng lúc N vẫn được. {金|きん}{曜|よう}{日|び}までに {出|だ}します là nộp chậm nhất vào thứ sáu. Còn まで một mình là việc kéo dài suốt đến lúc đó. {金|きん}{曜|よう}{日|び}まで {休|やす}みます là nghỉ đến hết thứ sáu.'
      },

      examples: [
        {
          ja: 'レポートは{来|らい}{週|しゅう}の{月|げつ}{曜|よう}{日|び}までに{出|だ}してください。',
          meaning: { vi: 'Anh/Chị nộp báo cáo chậm nhất là thứ hai tuần sau nhé.' }
        },
        {
          ja: 'あしたは{6|ろく}{時|じ}までに{起|お}きなければなりません。',
          meaning: { vi: 'Ngày mai chậm nhất là 6 giờ tôi phải dậy.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{本|ほん}はいつまでに{返|かえ}さなければなりませんか？',
            meaning: { vi: 'Chậm nhất là khi nào tôi phải trả sách ạ?' },

            dialogueGroup: 'qa-17-6-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{来|らい}{週|しゅう}の{水|すい}{曜|よう}{日|び}までに{返|かえ}してください。',
            meaning: { vi: 'Anh trả chậm nhất là thứ tư tuần sau nhé.' },

            dialogueGroup: 'qa-17-6-1',
            speaker: { name: '係員', gender: 'female' }
          }
        ]
      }
    }
  ]
};
