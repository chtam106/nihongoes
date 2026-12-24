import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 29 (V-ています state, V-てしまいました, それ/その/そう). */
export const n4Lesson29: Lesson = {
  id: 'lesson-29',
  number: 29,
  title: { vi: 'Chết rồi, tôi quên ô mất rồi' },
  focus: {
    vi: 'Mô tả trạng thái kết quả với V-ています, hoàn thành hoặc tiếc nuối với V-てしまいました, tham chiếu lại với それ/その/そう, và báo tìm thấy với ありました.'
  },
  vocab: [
    {
      word: '{開|あ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mở [ドアが～: cửa]' }
    },
    {
      word: '{閉|し}まります',
      partOfSpeech: 'verb',
      meaning: { vi: 'đóng [ドアが～: cửa]' }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'sáng [でんきが～: đèn]' }
    },
    {
      word: '{消|き}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tắt [でんきが～: đèn]' }
    },
    {
      word: '{壊|こわ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'hỏng [いすが～: ghế]' }
    },
    {
      word: '{割|わ}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'vỡ [コップが～: cốc]' }
    },
    {
      word: '{折|お}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'gãy [木が～: cây/cành]' }
    },
    {
      word: '{破|やぶ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'rách [かみが～: giấy]' }
    },
    {
      word: '{汚|よご}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'bẩn [ふくが～: quần áo]' }
    },
    {
      word: '{付|つ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'có, dính [ポケットが～: túi]' }
    },
    {
      word: '{外|はず}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'rơi, bung [ボタンが～: nút]' }
    },
    {
      word: '{止|と}まります',
      partOfSpeech: 'verb',
      meaning: { vi: 'dừng, đỗ [くるまが～: xe]' }
    },
    {
      word: 'まちがえます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhầm, làm sai' }
    },
    {
      word: '{落|お}とします',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm rơi, đánh rơi' }
    },
    {
      word: '{掛|か}かります',
      partOfSpeech: 'verb',
      meaning: { vi: 'khóa [かぎが～: khóa]' }
    },
    {
      word: 'ふきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'lau, chùi' }
    },
    {
      word: '{取|と}り{替|か}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'thay, thay thế' }
    },
    {
      word: '{片|かた}づけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dọn dẹp' }
    },
    {
      word: 'お{皿|さら}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái đĩa (đựng thức ăn)' }
    },
    {
      word: 'お{茶|ちゃ}{碗|わん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bát cơm, chén' }
    },
    {
      word: 'コップ',
      partOfSpeech: 'noun',
      meaning: { vi: 'cốc, ly' }
    },
    {
      word: 'ガラス',
      partOfSpeech: 'noun',
      meaning: { vi: 'thủy tinh, ly' }
    },
    {
      word: '{袋|ふくろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'túi, bao' }
    },
    {
      word: '{書|しょ}{類|るい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giấy tờ, tài liệu' }
    },
    {
      word: '{枝|えだ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cành cây' }
    },
    {
      word: '{駅|えき}{員|いん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhân viên nhà ga' }
    },
    {
      word: '{交|こう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồn cảnh sát, bốt cảnh sát' }
    },
    {
      word: 'スピーチ',
      partOfSpeech: 'noun',
      meaning: { vi: 'speech - diễn văn (~を します: đọc ~)' }
    },
    {
      word: '{返|へん}{事|じ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'trả lời (~を します: trả lời)' }
    },
    {
      word: 'お{先|さき}に どうぞ',
      partOfSpeech: 'expression',
      meaning: { vi: 'Mời anh/chị cứ về trước.' }
    },
    {
      word: '{今|いま}の {電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: '(chuyến) tàu điện vừa chạy' }
    },
    {
      word: '{忘|わす}れ{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ bỏ quên' }
    },
    {
      word: 'このくらい',
      partOfSpeech: 'adverb',
      meaning: { vi: 'cỡ tầm này, khoảng chừng này' }
    },
    {
      word: '～{側|がわ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'phía ~' }
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: { vi: 'pocket - túi áo, túi quần' }
    },
    {
      word: '～{辺|へん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'chỗ ~, khu vực ~' }
    },
    {
      word: '{覚|おぼ}えていません',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { vi: 'Tôi không nhớ.' }
    },
    {
      word: '{網|あみ}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'giá để hành lý' }
    },
    {
      word: '{確|たし}か',
      partOfSpeech: 'adverb',
      meaning: { vi: 'chắc là, nếu không nhầm' }
    },
    {
      word: 'よかった',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { vi: '[Ôi,] tốt quá. (an tâm)' }
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'động đất' }
    },
    {
      word: '{壁|かべ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tường' }
    },
    {
      word: '{針|はり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kim đồng hồ' }
    },
    {
      word: '{指|さ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chỉ vào, trỏ' }
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'trước ga' }
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổ, ngã' }
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'phía tây, hướng tây' }
    },
    {
      word: '～の{方|ほう}',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'bên ~, phía ~' }
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bốc cháy, cháy' }
    },
    {
      word: 'レポーター',
      partOfSpeech: 'noun',
      meaning: { vi: 'reporter - phóng viên' }
    }
  ],
  phrases: [
    {
      word: 'お{先|さき}に どうぞ。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Mời anh/chị cứ về trước.' }
    },
    {
      word: 'ああ、よかった。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Ôi, may quá.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson29-lost-bag',
      title: { vi: 'Tôi để quên đồ trên tàu' },
      speakers: [
        { id: 'lee', name: 'リー', gender: 'female' },
        { id: 'staff', name: '駅員', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'すみません。{今|いま}の {電|でん}{車|しゃ}に {忘|わす}れ{物|もの}を したんですが……。',
          meaning: { vi: 'Xin lỗi. Tôi để quên đồ trên chuyến tàu vừa rồi...' }
        },
        {
          speakerId: 'staff',
          ja: '{何|なに}を {忘|わす}れましたか。',
          meaning: { vi: 'Anh/chị để quên cái gì?' }
        },
        {
          speakerId: 'lee',
          ja: '{青|あお}い かばんです。この くらいの {大|おお}きさで、{外|そと}{側|がわ}に {大|おお}きな ポケットが {付|つ}いています。',
          meaning: { vi: 'Cái cặp màu xanh. Cỡ khoảng như thế này, bên ngoài có ngăn túi lớn.' }
        },
        {
          speakerId: 'staff',
          ja: 'どこに {置|お}きましたか。',
          meaning: { vi: 'Anh/chị để ở đâu?' }
        },
        {
          speakerId: 'lee',
          ja: 'はっきり {覚|おぼ}えていません。でも、{網|あみ}{棚|だな}の {上|うえ}に {置|お}いたと {思|おも}います。',
          meaning: { vi: 'Tôi không nhớ rõ. Nhưng tôi nghĩ để trên giá hành lý.' }
        },
        {
          speakerId: 'staff',
          ja: '{中|なか}に {何|なに}が {入|はい}っていますか。',
          meaning: { vi: 'Trong có gì?' }
        },
        {
          speakerId: 'lee',
          ja: '{確|たし}か、{本|ほん}と {傘|かさ}が {入|はい}っていたと {思|おも}います。',
          meaning: { vi: 'Nếu không nhầm thì có sách và ô.' }
        },
        {
          speakerId: 'staff',
          ja: 'では、{調|しら}べますから、{少|しょう}{々|しょう} お{待|ま}ちください。',
          meaning: { vi: 'Vậy tôi sẽ kiểm tra, anh/chị đợi một chút.' }
        },
        {
          speakerId: 'staff',
          ja: 'ありましたよ。',
          meaning: { vi: 'Có rồi đấy.' }
        },
        {
          speakerId: 'lee',
          ja: 'ああ、よかった。',
          meaning: { vi: 'Ôi, may quá.' }
        },
        {
          speakerId: 'staff',
          ja: 'かばんは {今|いま} {新|しん}{宿|じゅく}に あります。どう なさいますか。',
          meaning: { vi: 'Cặp bây giờ ở ga Shinjuku. Anh/chị định thế nào?' }
        },
        {
          speakerId: 'lee',
          ja: 'すぐ {取|と}りに {行|い}きます。',
          meaning: { vi: 'Tôi sẽ đi lấy ngay.' }
        },
        {
          speakerId: 'staff',
          ja: 'では、{新|しん}{宿|じゅく}の {駅|えき}{務|む}{室|しつ}へ {行|い}って ください。',
          meaning: { vi: 'Vậy anh/chị hãy đến văn phòng ga Shinjuku.' }
        },
        {
          speakerId: 'lee',
          ja: 'はい。ありがとう ございます。',
          meaning: { vi: 'Vâng. Xin cảm ơn anh.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      flashcardSentences: [
        {
          ja: 'ドアが {開|あ}いて います。',
          meaning: { vi: 'Cửa đang mở. (tả trạng thái, không nói ai mở)' }
        }
      ],
      clozes: [
        {
          before: '{窓|まど}が ',
          answer: '{割|わ}れて',
          after: ' います。',
          distractors: ['{割|わ}って', '{割|わ}られて', '{割|わ}れって'],
          meaning: { vi: 'Cửa sổ đang bị vỡ.' }
        },
        {
          before: '{電|でん}{気|き}が ',
          answer: 'ついて',
          after: ' います。',
          distractors: ['つけて', 'つって', 'ついって'],
          meaning: { vi: 'Đèn đang sáng.' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}の ドアが ',
          answer: '{閉|し}まって',
          after: ' います。',
          distractors: ['{閉|し}めて', '{閉|し}まりて', '{閉|し}めって'],
          meaning: { vi: 'Cửa phòng họp đang đóng.' }
        }
      ],
      highlights: ['て', 'い', 'ます'],
      title: { vi: 'Trạng thái kết quả (V-ています)' },
      explanation: {
        vi: 'Với nội động từ chỉ sự thay đổi, V-ています tả trạng thái hiện tại. Dùng が khi tả điều đang thấy trước mắt, dùng は khi sự vật đã là chủ đề. Các động từ hay dùng như vậy: {開|あ}きます, {閉|し}まります, つきます, {消|き}えます, {壊|こわ}れます, {割|わ}れます.'
      },

      examples: [
        { ja: '{窓|まど}が {割|わ}れています。', meaning: { vi: 'Cửa sổ bị vỡ.' } },
        { ja: '{電|でん}{気|き}が ついています。', meaning: { vi: 'Đèn sáng.' } },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}の ドアが {閉|し}まっています。',
          meaning: { vi: 'Cửa phòng họp đóng.' }
        },
        { ja: 'この いすは {壊|こわ}れて います。', meaning: { vi: 'Cái ghế này bị hỏng.' } }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}に {傘|かさ}を {忘|わす}れて しまいました。',
          meaning: { vi: 'Tôi lỡ để quên ô trên tàu điện.' }
        },
        {
          ja: 'レポートは もう {書|か}いて しまいました。',
          meaning: { vi: 'Tôi đã viết xong bản báo cáo rồi.' }
        },
        {
          ja: 'あしたまでに この {本|ほん}を {読|よ}んで しまいます。',
          meaning: { vi: 'Tôi sẽ đọc xong cuốn sách này trước ngày mai.' }
        }
      ],
      clozes: [
        {
          before: 'どこかで {財|さい}{布|ふ}を {落|お}として ',
          answer: 'しまいました',
          after: '。',
          distractors: ['しまいます', 'おきました', 'ありました'],
          meaning: { vi: 'Tôi đánh rơi ví ở đâu đó mất rồi. (tiếc nuối)' }
        },
        {
          before: '{漢|かん}{字|じ}の {宿|しゅく}{題|だい}は もう ',
          answer: 'やって',
          after: ' しまいました。',
          distractors: ['やりて', 'やった', 'やる'],
          meaning: { vi: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.' }
        },
        {
          before: '{昼|ひる}ごはんまでに レポートを {書|か}いて ',
          answer: 'しまいます',
          after: '。',
          distractors: ['しまいました', 'います', 'あります'],
          meaning: { vi: 'Tôi sẽ viết xong báo cáo trước bữa trưa.' }
        }
      ],
      highlights: ['て', 'しまい'],
      title: { vi: 'Hoàn thành hoặc tiếc nuối (V-てしまいました)' },
      explanation: {
        vi: 'V-てしまいました nghĩa là đã làm xong hẳn. Cũng diễn tả tiếc nuối hoặc việc xảy ra ngoài ý muốn. V-てしまいます nghĩa là sẽ làm xong hẳn trước một thời điểm ({昼|ひる}ごはんまでに {書|か}いて しまいます).'
      },

      examples: [
        {
          ja: '{昼|ひる}ごはんまでに レポートを {書|か}いて しまいます。',
          meaning: { vi: 'Trước giờ cơm trưa, tôi sẽ viết xong bản báo cáo.' }
        },
        {
          ja: '{持|も}って {来|き}た ワインは みんなで {飲|の}んで しまいました。',
          meaning: { vi: 'Mọi người uống hết rượu mang đến.' }
        },
        {
          ja: '{漢|かん}{字|じ}の {宿|しゅく}{題|だい}は もう やって しまいました。',
          meaning: { vi: 'Bài tập kanji tôi làm xong rồi.' }
        },
        {
          ja: 'どこかで {財|さい}{布|ふ}を {落|お}として しまいました。',
          meaning: { vi: 'Tôi đánh rơi ví ở đâu đó.' }
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{忘|わす}れ{物|もの}を {取|と}りに {事|じ}{務|む}{所|しょ}に {行|い}きます。',
          meaning: { vi: 'Tôi đến văn phòng để lấy đồ để quên. (nhấn vào nơi đến)' }
        }
      ],

      clozes: [
        {
          before: 'すぐ {交|こう}{番|ばん}',
          answer: 'に',
          after: ' {行|い}かないと。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Phải đi đến đồn cảnh sát ngay thôi.' }
        },
        {
          before: 'あした {病|びょう}{院|いん}',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Ngày mai tôi đi đến bệnh viện.' }
        },
        {
          before: '{今|こん}{晩|ばん}は {早|はや}く うち',
          answer: 'に',
          after: ' {帰|かえ}ります。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Tối nay tôi về nhà sớm.' }
        }
      ],
      highlights: ['に'],
      title: { vi: 'Đích đến với に' },
      explanation: {
        vi: 'Với {行|い}きます, {来|き}ます, {帰|かえ}ります, có thể dùng に thay cho へ để chỉ nơi đến.'
      },

      examples: [
        {
          ja: '{財|さい}{布|ふ}を {落|お}として しまったんです。',
          meaning: { vi: 'Tôi mất ví rồi.' },

          dialogueGroup: 'qa-3-29',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: 'すぐ {交|こう}{番|ばん}に {行|い}かないと。',
          meaning: { vi: 'Phải đi đồn cảnh sát ngay.' },

          dialogueGroup: 'qa-3-29',
          speaker: { name: 'ユキ', gender: 'female' }
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      flashcardSentences: [
        {
          ja: 'それは {困|こま}りましたね。',
          meaning: { vi: 'Vậy thì phiền quá nhỉ. (đáp lại câu "Tôi làm mất chìa khóa rồi.")' }
        }
      ],
      clozes: [
        {
          before: '「{財|さい}{布|ふ}を {落|お}として しまったんです。」「',
          answer: 'それ',
          after: 'は {大|たい}{変|へん}ですね。」',
          distractors: ['その', 'そう', 'あれ'],
          meaning: { vi: 'Tôi đánh rơi ví mất rồi. - Thế thì gay quá nhỉ.' }
        },
        {
          before: '「{早|はや}く {帰|かえ}ったら どうですか。」「ええ、',
          answer: 'そう',
          after: ' します。」',
          distractors: ['それ', 'その', 'ああ'],
          meaning: { vi: 'Bạn về sớm đi thì hơn? - Vâng, tôi sẽ làm vậy.' }
        },
        {
          before: '「{駅|えき}の {前|まえ}に {新|あたら}しい パン{屋|や}が できましたよ。」「',
          answer: 'その',
          after: ' {店|みせ}、もう {行|い}きました。」',
          distractors: ['それ', 'そう', 'この'],
          meaning: { vi: 'Trước ga mới mở một tiệm bánh mì đấy. - Tiệm đó tôi đến rồi.' }
        }
      ],
      highlights: ['それ', 'その', 'そう'],
      title: { vi: 'Tham chiếu lại (それ/その/そう)' },
      explanation: {
        vi: 'Trong hội thoại, それ chỉ điều vừa nói, その + danh từ chỉ thứ vừa nhắc tới, còn そう dùng để nhận lời làm theo gợi ý. Trong văn viết, その chỉ điều đã nói ở câu trước.'
      },
      examples: [
        {
          ja: '{財|さい}{布|ふ}を {落|お}として しまったんです。',
          meaning: { vi: 'Tôi mất ví.' },

          dialogueGroup: 'qa-1-29',
          speaker: { name: 'マリア', gender: 'female' }
        },
        {
          ja: 'それは {大|たい}{変|へん}ですね。',
          meaning: { vi: 'Thế thì gay nhỉ.' },

          dialogueGroup: 'qa-1-29',
          speaker: { name: '山田', gender: 'male' }
        },
        {
          ja: 'うちへ {帰|かえ}って、{休|やす}んだ ほうが いいですよ。',
          meaning: { vi: 'Anh/chị nên về nghỉ.' },

          dialogueGroup: 'qa-0-29',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: 'ええ、そう します。',
          meaning: { vi: 'Vâng, tôi sẽ làm vậy.' },
          dialogueGroup: 'qa-0-29',
          speaker: { name: 'ミラー', gender: 'male' }
        },
        {
          ja: '{駅|えき}の {前|まえ}に {新|あたら}しい パン{屋|や}が できましたよ。',
          meaning: { vi: 'Trước ga mới mở một tiệm bánh mì đấy.' },

          dialogueGroup: 'qa-2-29',
          speaker: { name: '林', gender: 'female' }
        },
        {
          ja: '……その {店|みせ}、もう {行|い}きました。',
          meaning: { vi: '...Tiệm đó tôi đi rồi.' },

          dialogueGroup: 'qa-2-29',
          speaker: { name: '小川', gender: 'male' }
        }
      ]
    },
    {
      pattern: 'ありました',
      flashcardSentences: [
        { ja: 'あ、{眼|め}{鏡|がね}、ありました。', meaning: { vi: 'À, kính đây rồi.' } }
      ],
      clozes: [
        {
          before: 'かばん、',
          answer: 'ありました',
          after: 'よ。',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: { vi: 'Tìm thấy cái cặp rồi đấy.' }
        },
        {
          before: '「{財|さい}{布|ふ}は ありましたか。」「はい、{交|こう}{番|ばん}に ',
          answer: 'ありました',
          after: '。」',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: { vi: 'Tìm thấy ví chưa? - Rồi, nó ở đồn cảnh sát.' }
        },
        {
          before: '「ミラーさんは？」「あ、あそこに ',
          answer: 'いました',
          after: '。」',
          distractors: ['ありました', 'います', 'いません'],
          meaning: { vi: 'Anh Miller đâu rồi? - À, thấy anh ấy ở đằng kia rồi.' }
        }
      ],
      highlights: ['あり', 'ました'],
      title: { vi: 'Tìm thấy (ありました)' },
      explanation: {
        vi: 'ありました dùng khi vừa tìm thấy thứ đang tìm ([かばんが] ありましたよ). Câu này nói người nói vừa tìm thấy, không phải "đã có" trong quá khứ.'
      },
      examples: [{ ja: 'かばん、ありましたよ。', meaning: { vi: 'Tìm thấy cặp rồi đấy.' } }]
    },
    {
      pattern: 'どこかで / どこかに',
      flashcardSentences: [
        {
          ja: 'どこかで {会|あ}った ことが ありますね。',
          meaning: { vi: 'Hình như chúng ta đã gặp nhau ở đâu đó rồi nhỉ.' }
        },
        {
          ja: '{鍵|かぎ}を どこかに {置|お}いて しまいました。',
          meaning: { vi: 'Tôi lỡ để chìa khóa ở đâu đó rồi.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どこかで',
          after: ' {財|さい}{布|ふ}を {落|お}として しまいました。',
          distractors: ['どこかに', 'どこでも', 'どこで'],
          meaning: { vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.' }
        },
        {
          before: '',
          answer: 'どこかに',
          after: ' {電|でん}{話|わ}が ありますか。',
          distractors: ['どこかで', 'どこにも', 'どこでも'],
          meaning: { vi: 'Ở đâu đó có điện thoại không?' }
        },
        {
          before: '「{休|やす}みは どこかへ {行|い}きましたか。」「いいえ、',
          answer: 'どこへも',
          after: ' {行|い}きませんでした。」',
          distractors: ['どこかへ', 'どこへ', 'どこでも'],
          meaning: { vi: 'Kỳ nghỉ bạn có đi đâu không? - Không, tôi không đi đâu cả.' }
        }
      ],
      highlights: ['どこ', 'か'],
      title: { vi: 'Ở đâu đó (どこかで/に)' },
      explanation: { vi: 'Sau どこか và なにか có thể lược を, へ nhưng phải giữ で, に.' },
      examples: [
        {
          ja: 'どこかで {財|さい}{布|ふ}を {落|お}として しまいました。',
          meaning: { vi: 'Tôi đánh rơi ví ở đâu đó.' }
        },
        {
          ja: 'どこかに {電|でん}{話|わ}が ありますか。',
          meaning: { vi: 'Có chỗ nào có điện thoại không?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson29-earthquake',
      title: { vi: 'Sau cơn động đất' },
      titleJa: '{地|じ}{震|しん}の あと',

      lines: [
        {
          ja: '{大|おお}きな {地|じ}{震|しん}が ありました。',
          meaning: { vi: 'Có trận động đất lớn.' }
        },
        {
          ja: '{壁|かべ}の {時|と}{計|けい}の {針|はり}が {止|と}まっていました。',
          meaning: { vi: 'Kim đồng hồ trên tường dừng lại.' }
        },
        {
          ja: '{駅|えき}{前|まえ}の {建|たて}{物|もの}が {倒|たお}れ、{西|にし}の {方|ほう}から {黒|くろ}い {煙|けむり}が {上|あ}がっていました。',
          meaning: { vi: 'Nhà trước ga đổ, khói đen bốc lên từ phía tây.' }
        },
        {
          ja: 'レポーターは カメラを {指|さ}して {説|せつ}{明|めい}しました。',
          meaning: { vi: 'Phóng viên chỉ vào máy quay và giải thích.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Đồng hồ thế nào?' },
          ja: '{時|と}{計|けい}は どう なりましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Dừng lại' },
              ja: '{止|と}まりました'
            },
            {
              id: 'b',
              label: { vi: 'Rơi khỏi tường' },
              ja: '{壁|かべ}から {落|お}ちました'
            },
            {
              id: 'c',
              label: { vi: 'Bị cháy' },
              ja: '{燃|も}えて いました'
            },
            {
              id: 'd',
              label: { vi: 'Vỡ tan' },
              ja: '{壊|こわ}れました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Phía tây có gì bốc lên?' },
          ja: '{西|にし}の {方|ほう}から {何|なに}が {上|あ}がっていましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Khói đen' },
              ja: '{黒|くろ}い {煙|けむり}'
            },
            {
              id: 'b',
              label: { vi: 'Mây trắng' },
              ja: '{白|しろ}い {雲|くも}'
            },
            {
              id: 'c',
              label: { vi: 'Mưa' },
              ja: '{雨|あめ}'
            },
            {
              id: 'd',
              label: { vi: 'Tuyết' },
              ja: '{雪|ゆき}'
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
      title: { vi: 'Trạng thái và vẻ ngoài' },
      introTerm: {
        ja: '{状|じょう}{態|たい}・{様|よう}{子|す}'
      },
      layout: 'stacked',
      rows: [
        { ja: '{太|ふと}っている', meaning: { vi: 'béo' } },
        { ja: 'やせている', meaning: { vi: 'gầy' } },
        { ja: '{膨|ふく}らんでいる', meaning: { vi: 'phồng' } },
        { ja: '{穴|あな}が {開|あ}いている', meaning: { vi: 'thủng lỗ' } },
        { ja: '{曲|ま}がっている', meaning: { vi: 'cong' } },
        { ja: 'ゆがんでいる', meaning: { vi: 'méo' } },
        { ja: 'へこんでいる', meaning: { vi: 'lõm' } },
        { ja: 'ねじれている', meaning: { vi: 'xoắn' } },
        { ja: '{欠|か}けている', meaning: { vi: 'sứt' } },
        { ja: 'ひびが {入|はい}っている', meaning: { vi: 'nứt' } },
        { ja: '{腐|くさ}っている', meaning: { vi: 'thiu' } },
        { ja: '{乾|かわ}いている', meaning: { vi: 'khô' } },
        { ja: 'ぬれている', meaning: { vi: 'ướt' } },
        { ja: '{凍|こお}っている', meaning: { vi: 'đóng băng' } }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{源|げん}{氏|じ}{物|もの}{語|がたり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Truyện Genji (tiểu thuyết thời Heian của Murasaki Shikibu)' }
        },
        {
          word: '{新|しん}{宿|じゅく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Shinjuku (Tokyo)' }
        }
      ]
    }
  ]
};
