import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 29 (V-ています state, V-てしまいました, それ/その/そう). */
export const n4Lesson29: Lesson = {
  id: 'lesson-29',
  number: 29,
  title: {
    en: 'Oh no, I left my umbrella',
    vi: 'Chết rồi, tôi quên ô mất rồi'
  },
  focus: {
    en: 'Describe resulting states with V-ています, express completion or regret with V-てしまいました, refer back with それ/その/そう, and report discovery with ありました.',
    vi: 'Mô tả trạng thái kết quả với V-ています, hoàn thành hoặc tiếc nuối với V-てしまいました, tham chiếu lại với それ/その/そう, và báo tìm thấy với ありました.'
  },
  vocab: [
    {
      word: '{開|あ}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to open [ドアが～: a door]', vi: 'mở [ドアが～: cửa]' }
    },
    {
      word: '{閉|し}まります',
      partOfSpeech: 'verb',
      meaning: { en: 'to close, to shut [ドアが～: a door]', vi: 'đóng [ドアが～: cửa]' }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to turn on [でんきが～: lights]', vi: 'sáng [でんきが～: đèn]' }
    },
    {
      word: '{消|き}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to go off, to go out [でんきが～: lights]', vi: 'tắt [でんきが～: đèn]' }
    },
    {
      word: '{壊|こわ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to break [いすが～: a chair]', vi: 'hỏng [いすが～: ghế]' }
    },
    {
      word: '{割|わ}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to break, to crack [コップが～: a glass]', vi: 'vỡ [コップが～: cốc]' }
    },
    {
      word: '{折|お}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to break, to snap [木が～: a tree/branch]', vi: 'gãy [木が～: cây/cành]' }
    },
    {
      word: '{破|やぶ}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to tear [かみが～: paper]', vi: 'rách [かみが～: giấy]' }
    },
    {
      word: '{汚|よご}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to get dirty [ふくが～: clothes]', vi: 'bẩn [ふくが～: quần áo]' }
    },
    {
      word: '{付|つ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to have, to be attached [ポケットが～: a pocket]',
        vi: 'có, dính [ポケットが～: túi]'
      }
    },
    {
      word: '{外|はず}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to come off [ボタンが～: a button]', vi: 'rơi, bung [ボタンが～: nút]' }
    },
    {
      word: '{止|と}まります',
      partOfSpeech: 'verb',
      meaning: { en: 'to stop [くるまが～: a car]', vi: 'dừng, đỗ [くるまが～: xe]' }
    },
    {
      word: 'まちがえます',
      partOfSpeech: 'verb',
      meaning: { en: 'to make a mistake', vi: 'nhầm, làm sai' }
    },
    {
      word: '{落|お}とします',
      partOfSpeech: 'verb',
      meaning: { en: 'to drop, to lose (something)', vi: 'làm rơi, đánh rơi' }
    },
    {
      word: '{掛|か}かります',
      partOfSpeech: 'verb',
      meaning: { en: 'to lock [かぎが～: a key/lock]', vi: 'khóa [かぎが～: khóa]' }
    },
    {
      word: 'ふきます',
      partOfSpeech: 'verb',
      meaning: { en: 'to wipe, to dry', vi: 'lau, chùi' }
    },
    {
      word: '{取|と}り{替|か}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to replace, to change', vi: 'thay, thay thế' }
    },
    {
      word: '{片|かた}づけます',
      partOfSpeech: 'verb',
      meaning: { en: 'to tidy up, to put in order', vi: 'dọn dẹp' }
    },
    {
      word: 'お{皿|さら}',
      partOfSpeech: 'noun',
      meaning: { en: 'plate, dish', vi: 'cái đĩa (đựng thức ăn)' }
    },
    {
      word: 'お{茶|ちゃ}{碗|わん}',
      partOfSpeech: 'noun',
      meaning: { en: 'rice bowl', vi: 'bát cơm, chén' }
    },
    {
      word: 'コップ',
      partOfSpeech: 'noun',
      meaning: { en: 'glass, cup', vi: 'cốc, ly' }
    },
    {
      word: 'ガラス',
      partOfSpeech: 'noun',
      meaning: { en: 'glass (material)', vi: 'thủy tinh, ly' }
    },
    {
      word: '{袋|ふくろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'bag', vi: 'túi, bao' }
    },
    {
      word: '{書|しょ}{類|るい}',
      partOfSpeech: 'noun',
      meaning: { en: 'documents, papers', vi: 'giấy tờ, tài liệu' }
    },
    {
      word: '{枝|えだ}',
      partOfSpeech: 'noun',
      meaning: { en: 'branch, twig', vi: 'cành cây' }
    },
    {
      word: '{駅|えき}{員|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'station staff', vi: 'nhân viên nhà ga' }
    },
    {
      word: '{交|こう}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: { en: 'police box', vi: 'đồn cảnh sát, bốt cảnh sát' }
    },
    {
      word: 'スピーチ',
      partOfSpeech: 'noun',
      meaning: {
        en: 'speech (~を します: to give a speech)',
        vi: 'speech - diễn văn (~を します: đọc ~)'
      }
    },
    {
      word: '{返|へん}{事|じ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'reply (~を します: to reply)', vi: 'trả lời (~を します: trả lời)' }
    },
    {
      word: 'お{先|さき}に どうぞ',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Please go ahead (I will stay a bit longer).',
        vi: 'Mời anh/chị cứ về trước.'
      }
    },
    {
      word: '{今|いま}の {電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'the train that just left', vi: '(chuyến) tàu điện vừa chạy' }
    },
    {
      word: '{忘|わす}れ{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'something left behind, forgotten item', vi: 'đồ bỏ quên' }
    },
    {
      word: 'このくらい',
      partOfSpeech: 'adverb',
      meaning: { en: 'about this size', vi: 'cỡ tầm này, khoảng chừng này' }
    },
    {
      word: '～{側|がわ}',
      partOfSpeech: 'suffix',
      meaning: { en: 'the ~ side', vi: 'phía ~' }
    },
    {
      word: 'ポケット',
      partOfSpeech: 'noun',
      meaning: { en: 'pocket', vi: 'pocket - túi áo, túi quần' }
    },
    {
      word: '～{辺|へん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'around ~, in the area of ~', vi: 'chỗ ~, khu vực ~' }
    },
    {
      word: '{覚|おぼ}えていません',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: { en: 'I do not remember.', vi: 'Tôi không nhớ.' }
    },
    {
      word: '{網|あみ}{棚|だな}',
      partOfSpeech: 'noun',
      meaning: { en: 'overhead luggage rack', vi: 'giá để hành lý' }
    },
    {
      word: '{確|たし}か',
      partOfSpeech: 'adverb',
      meaning: { en: 'if I remember correctly, probably', vi: 'chắc là, nếu không nhầm' }
    },
    {
      word: 'よかった',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: {
        en: 'Thank goodness. (relief)',
        vi: '[Ôi,] tốt quá. (an tâm)'
      }
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: { en: 'earthquake', vi: 'động đất' }
    },
    {
      word: '{壁|かべ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wall', vi: 'tường' }
    },
    {
      word: '{針|はり}',
      partOfSpeech: 'noun',
      meaning: { en: 'hand (of a clock), needle', vi: 'kim đồng hồ' }
    },
    {
      word: '{指|さ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to point (at)', vi: 'chỉ vào, trỏ' }
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'in front of the station', vi: 'trước ga' }
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall over, to collapse', vi: 'đổ, ngã' }
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: { en: 'west (direction)', vi: 'phía tây, hướng tây' }
    },
    {
      word: '～の{方|ほう}',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: { en: 'the ~ side, direction of ~', vi: 'bên ~, phía ~' }
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to burn', vi: 'bốc cháy, cháy' }
    },
    {
      word: 'レポーター',
      partOfSpeech: 'noun',
      meaning: { en: 'reporter', vi: 'reporter - phóng viên' }
    }
  ],
  phrases: [
    {
      word: 'お{先|さき}に どうぞ。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please go ahead.', vi: 'Mời anh/chị cứ về trước.' }
    },
    {
      word: 'ああ、よかった。',
      partOfSpeech: 'expression',
      meaning: { en: 'Oh, thank goodness.', vi: 'Ôi, may quá.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson29-lost-bag',
      title: { en: 'I left something on the train', vi: 'Tôi để quên đồ trên tàu' },
      speakers: [
        { id: 'lee', name: 'リー', gender: 'female' },
        { id: 'staff', name: '駅員', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'すみません。{今|いま}の {電|でん}{車|しゃ}に {忘|わす}れ{物|もの}を したんですが……。',
          meaning: {
            en: 'Excuse me. I left something on the train that just departed...',
            vi: 'Xin lỗi. Tôi để quên đồ trên chuyến tàu vừa rồi...'
          }
        },
        {
          speakerId: 'staff',
          ja: '{何|なに}を {忘|わす}れましたか。',
          meaning: { en: 'What did you forget?', vi: 'Anh/chị để quên cái gì?' }
        },
        {
          speakerId: 'lee',
          ja: '{青|あお}い かばんです。この くらいの {大|おお}きさで、{外|そと}{側|がわ}に {大|おお}きな ポケットが {付|つ}いています。',
          meaning: {
            en: 'A blue bag. About this size, with a big pocket on the outside.',
            vi: 'Cái cặp màu xanh. Cỡ khoảng như thế này, bên ngoài có ngăn túi lớn.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'どこに {置|お}きましたか。',
          meaning: { en: 'Where did you put it?', vi: 'Anh/chị để ở đâu?' }
        },
        {
          speakerId: 'lee',
          ja: 'はっきり {覚|おぼ}えていません。でも、{網|あみ}{棚|だな}の {上|うえ}に {置|お}いたと {思|おも}います。',
          meaning: {
            en: 'I do not remember clearly. But I think I put it on the overhead rack.',
            vi: 'Tôi không nhớ rõ. Nhưng tôi nghĩ để trên giá hành lý.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{中|なか}に {何|なに}が {入|はい}っていますか。',
          meaning: { en: 'What is inside?', vi: 'Trong có gì?' }
        },
        {
          speakerId: 'lee',
          ja: '{確|たし}か、{本|ほん}と {傘|かさ}が {入|はい}っていたと {思|おも}います。',
          meaning: {
            en: 'If I remember correctly, I think there was a book and an umbrella.',
            vi: 'Nếu không nhầm thì có sách và ô.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'では、{調|しら}べますから、{少|しょう}{々|しょう} お{待|ま}ちください。',
          meaning: {
            en: 'Well then, I will check, so please wait a moment.',
            vi: 'Vậy tôi sẽ kiểm tra, anh/chị đợi một chút.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'ありましたよ。',
          meaning: { en: 'We found it.', vi: 'Có rồi đấy.' }
        },
        {
          speakerId: 'lee',
          ja: 'ああ、よかった。',
          meaning: { en: 'Oh, thank goodness.', vi: 'Ôi, may quá.' }
        },
        {
          speakerId: 'staff',
          ja: 'かばんは {今|いま} {新|しん}{宿|じゅく}に あります。どう なさいますか。',
          meaning: {
            en: 'The bag is in Shinjuku now. What will you do?',
            vi: 'Cặp bây giờ ở ga Shinjuku. Anh/chị định thế nào?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'すぐ {取|と}りに {行|い}きます。',
          meaning: { en: 'I will go get it right away.', vi: 'Tôi sẽ đi lấy ngay.' }
        },
        {
          speakerId: 'staff',
          ja: 'では、{新|しん}{宿|じゅく}の {駅|えき}{務|む}{室|しつ}へ {行|い}って ください。',
          meaning: {
            en: 'Then please go to the Shinjuku station office.',
            vi: 'Vậy anh/chị hãy đến văn phòng ga Shinjuku.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい。ありがとう ございます。',
          meaning: { en: 'Yes. Thank you very much.', vi: 'Vâng. Xin cảm ơn anh.' }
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
          meaning: {
            en: 'The door is open. (describe the state, not who opened it)',
            vi: 'Cửa đang mở. (tả trạng thái, không nói ai mở)'
          }
        }
      ],
      clozes: [
        {
          before: '{窓|まど}が ',
          answer: '{割|わ}れて',
          after: ' います。',
          distractors: ['{割|わ}って', '{割|わ}られて', '{割|わ}れって'],
          meaning: { en: 'The window is broken.', vi: 'Cửa sổ đang bị vỡ.' }
        },
        {
          before: '{電|でん}{気|き}が ',
          answer: 'ついて',
          after: ' います。',
          distractors: ['つけて', 'つって', 'ついって'],
          meaning: { en: 'The light is on.', vi: 'Đèn đang sáng.' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}の ドアが ',
          answer: '{閉|し}まって',
          after: ' います。',
          distractors: ['{閉|し}めて', '{閉|し}まりて', '{閉|し}めって'],
          meaning: { en: 'The meeting room door is closed.', vi: 'Cửa phòng họp đang đóng.' }
        }
      ],
      highlights: ['て', 'い', 'ます'],
      title: { en: 'Resulting states (V-ています)', vi: 'Trạng thái kết quả (V-ています)' },
      explanation: {
        en: 'For intransitive change-of-state verbs, V-ています describes the current result. Use が for immediate observation; は when the topic is already established. Verbs used this way include {開|あ}きます, {閉|し}まります, つきます, {消|き}えます, {壊|こわ}れます and {割|わ}れます.',
        vi: 'Với nội động từ chỉ sự thay đổi, V-ています tả trạng thái hiện tại. Dùng が khi tả điều đang thấy trước mắt, dùng は khi sự vật đã là chủ đề. Các động từ hay dùng như vậy: {開|あ}きます, {閉|し}まります, つきます, {消|き}えます, {壊|こわ}れます, {割|わ}れます.'
      },

      examples: [
        {
          ja: '{窓|まど}が {割|わ}れています。',
          meaning: { en: 'The window is broken.', vi: 'Cửa sổ bị vỡ.' }
        },
        {
          ja: '{電|でん}{気|き}が ついています。',
          meaning: { en: 'The light is on.', vi: 'Đèn sáng.' }
        },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}の ドアが {閉|し}まっています。',
          meaning: { en: 'The meeting room door is closed.', vi: 'Cửa phòng họp đóng.' }
        },
        {
          ja: 'この いすは {壊|こわ}れて います。',
          meaning: { en: 'This chair is broken.', vi: 'Cái ghế này bị hỏng.' }
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}に {傘|かさ}を {忘|わす}れて しまいました。',
          meaning: {
            en: 'I left my umbrella on the train.',
            vi: 'Tôi lỡ để quên ô trên tàu điện.'
          }
        },
        {
          ja: 'レポートは もう {書|か}いて しまいました。',
          meaning: {
            en: "I've already finished writing the report.",
            vi: 'Tôi đã viết xong bản báo cáo rồi.'
          }
        },
        {
          ja: 'あしたまでに この {本|ほん}を {読|よ}んで しまいます。',
          meaning: {
            en: "I'll finish reading this book by tomorrow.",
            vi: 'Tôi sẽ đọc xong cuốn sách này trước ngày mai.'
          }
        }
      ],
      clozes: [
        {
          before: 'どこかで {財|さい}{布|ふ}を {落|お}として ',
          answer: 'しまいました',
          after: '。',
          distractors: ['しまいます', 'おきました', 'ありました'],
          meaning: {
            en: 'I dropped my wallet somewhere. (regret)',
            vi: 'Tôi đánh rơi ví ở đâu đó mất rồi. (tiếc nuối)'
          }
        },
        {
          before: '{漢|かん}{字|じ}の {宿|しゅく}{題|だい}は もう ',
          answer: 'やって',
          after: ' しまいました。',
          distractors: ['やりて', 'やった', 'やる'],
          meaning: {
            en: 'I have already finished the kanji homework.',
            vi: 'Bài tập chữ Hán thì tôi đã làm xong hết rồi.'
          }
        },
        {
          before: '{昼|ひる}ごはんまでに レポートを {書|か}いて ',
          answer: 'しまいます',
          after: '。',
          distractors: ['しまいました', 'います', 'あります'],
          meaning: {
            en: 'I will finish writing the report by lunch.',
            vi: 'Tôi sẽ viết xong báo cáo trước bữa trưa.'
          }
        }
      ],
      highlights: ['て', 'しまい'],
      title: {
        en: 'Completion or regret (V-てしまいました)',
        vi: 'Hoàn thành hoặc tiếc nuối (V-てしまいました)'
      },
      explanation: {
        en: 'V-てしまいました can mean finishing completely. It can also express regret or something done unintentionally. V-てしまいます means you will finish something by a certain time ({昼|ひる}ごはんまでに {書|か}いて しまいます).',
        vi: 'V-てしまいました nghĩa là đã làm xong hẳn. Cũng diễn tả tiếc nuối hoặc việc xảy ra ngoài ý muốn. V-てしまいます nghĩa là sẽ làm xong hẳn trước một thời điểm ({昼|ひる}ごはんまでに {書|か}いて しまいます).'
      },

      examples: [
        {
          ja: '{昼|ひる}ごはんまでに レポートを {書|か}いて しまいます。',
          meaning: {
            en: "I'll finish writing the report by lunch.",
            vi: 'Trước giờ cơm trưa, tôi sẽ viết xong bản báo cáo.'
          }
        },
        {
          ja: '{持|も}って {来|き}た ワインは みんなで {飲|の}んで しまいました。',
          meaning: {
            en: 'We drank all the wine that was brought.',
            vi: 'Mọi người uống hết rượu mang đến.'
          }
        },
        {
          ja: '{漢|かん}{字|じ}の {宿|しゅく}{題|だい}は もう やって しまいました。',
          meaning: {
            en: 'I have already finished my kanji homework.',
            vi: 'Bài tập kanji tôi làm xong rồi.'
          }
        },
        {
          ja: 'どこかで {財|さい}{布|ふ}を {落|お}として しまいました。',
          meaning: { en: 'I dropped my wallet somewhere.', vi: 'Tôi đánh rơi ví ở đâu đó.' }
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{忘|わす}れ{物|もの}を {取|と}りに {事|じ}{務|む}{所|しょ}に {行|い}きます。',
          meaning: {
            en: "I'm going to the office to pick up something I left. (stress the destination)",
            vi: 'Tôi đến văn phòng để lấy đồ để quên. (nhấn vào nơi đến)'
          }
        }
      ],

      clozes: [
        {
          before: 'すぐ {交|こう}{番|ばん}',
          answer: 'に',
          after: ' {行|い}かないと。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: 'I have to go to the police box right away.',
            vi: 'Phải đi đến đồn cảnh sát ngay thôi.'
          }
        },
        {
          before: 'あした {病|びょう}{院|いん}',
          answer: 'に',
          after: ' {行|い}きます。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: "I'm going to the hospital tomorrow.",
            vi: 'Ngày mai tôi đi đến bệnh viện.'
          }
        },
        {
          before: '{今|こん}{晩|ばん}は {早|はや}く うち',
          answer: 'に',
          after: ' {帰|かえ}ります。',
          distractors: ['で', 'を', 'が'],
          meaning: { en: "I'm going home early tonight.", vi: 'Tối nay tôi về nhà sớm.' }
        }
      ],
      highlights: ['に'],
      title: { en: 'Destination with に', vi: 'Đích đến với に' },
      explanation: {
        en: 'に can replace へ to mark a destination with {行|い}きます, {来|き}ます, and {帰|かえ}ります.',
        vi: 'Với {行|い}きます, {来|き}ます, {帰|かえ}ります, có thể dùng に thay cho へ để chỉ nơi đến.'
      },

      examples: [
        {
          ja: '{財|さい}{布|ふ}を {落|お}として しまったんです。',
          meaning: { en: 'I lost my wallet.', vi: 'Tôi mất ví rồi.' },

          dialogueGroup: 'qa-3-29'
        },
        {
          ja: 'すぐ {交|こう}{番|ばん}に {行|い}かないと。',
          meaning: {
            en: 'You must go to the police box right away.',
            vi: 'Phải đi đồn cảnh sát ngay.'
          },

          dialogueGroup: 'qa-3-29'
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      flashcardSentences: [
        {
          ja: 'それは {困|こま}りましたね。',
          meaning: {
            en: 'That\'s a problem. (reply to "I\'ve lost my key.")',
            vi: 'Vậy thì phiền quá nhỉ. (đáp lại câu "Tôi làm mất chìa khóa rồi.")'
          }
        }
      ],
      clozes: [
        {
          before: '「{財|さい}{布|ふ}を {落|お}として しまったんです。」「',
          answer: 'それ',
          after: 'は {大|たい}{変|へん}ですね。」',
          distractors: ['その', 'そう', 'あれ'],
          meaning: {
            en: "I dropped my wallet. - That's terrible.",
            vi: 'Tôi đánh rơi ví mất rồi. - Thế thì gay quá nhỉ.'
          }
        },
        {
          before: '「{早|はや}く {帰|かえ}ったら どうですか。」「ええ、',
          answer: 'そう',
          after: ' します。」',
          distractors: ['それ', 'その', 'ああ'],
          meaning: {
            en: "Why don't you go home early? - Yes, I'll do that.",
            vi: 'Bạn về sớm đi thì hơn? - Vâng, tôi sẽ làm vậy.'
          }
        },
        {
          before: '「{駅|えき}の {前|まえ}に {新|あたら}しい パン{屋|や}が できましたよ。」「',
          answer: 'その',
          after: ' {店|みせ}、もう {行|い}きました。」',
          distractors: ['それ', 'そう', 'この'],
          meaning: {
            en: 'A new bakery opened in front of the station. - I have already been to that shop.',
            vi: 'Trước ga mới mở một tiệm bánh mì đấy. - Tiệm đó tôi đến rồi.'
          }
        }
      ],
      highlights: ['それ', 'その', 'そう'],
      title: { en: 'Referring back (それ/その/そう)', vi: 'Tham chiếu lại (それ/その/そう)' },
      explanation: {
        en: 'In conversation, それ refers to what the other person just said; その + noun refers to something just mentioned; そう confirms you will act as suggested. In writing, その points back to something in the previous sentence.',
        vi: 'Trong hội thoại, それ chỉ điều vừa nói, その + danh từ chỉ thứ vừa nhắc tới, còn そう dùng để nhận lời làm theo gợi ý. Trong văn viết, その chỉ điều đã nói ở câu trước.'
      },
      examples: [
        {
          ja: '{財|さい}{布|ふ}を {落|お}として しまったんです。',
          meaning: { en: 'I lost my wallet.', vi: 'Tôi mất ví.' },

          dialogueGroup: 'qa-1-29'
        },
        {
          ja: 'それは {大|たい}{変|へん}ですね。',
          meaning: { en: 'That is terrible.', vi: 'Thế thì gay nhỉ.' },

          dialogueGroup: 'qa-1-29'
        },
        {
          ja: 'うちへ {帰|かえ}って、{休|やす}んだ ほうが いいですよ。',
          meaning: { en: 'You should go home and rest.', vi: 'Anh/chị nên về nghỉ.' },

          dialogueGroup: 'qa-0-29'
        },
        {
          ja: 'ええ、そう します。',
          meaning: { en: 'Yes, I will do that.', vi: 'Vâng, tôi sẽ làm vậy.' },
          dialogueGroup: 'qa-0-29'
        },
        {
          ja: '{駅|えき}の {前|まえ}に {新|あたら}しい パン{屋|や}が できましたよ。',
          meaning: {
            en: 'A new bakery has opened in front of the station.',
            vi: 'Trước ga mới mở một tiệm bánh mì đấy.'
          },

          dialogueGroup: 'qa-2-29'
        },
        {
          ja: '……その {店|みせ}、もう {行|い}きました。',
          meaning: { en: "...I've already been to that shop.", vi: '...Tiệm đó tôi đi rồi.' },

          dialogueGroup: 'qa-2-29'
        }
      ]
    },
    {
      pattern: 'ありました',
      flashcardSentences: [
        {
          ja: 'あ、{眼|め}{鏡|がね}、ありました。',
          meaning: { en: 'Oh, here are my glasses!', vi: 'À, kính đây rồi.' }
        }
      ],
      clozes: [
        {
          before: 'かばん、',
          answer: 'ありました',
          after: 'よ。',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: { en: 'I found the bag.', vi: 'Tìm thấy cái cặp rồi đấy.' }
        },
        {
          before: '「{財|さい}{布|ふ}は ありましたか。」「はい、{交|こう}{番|ばん}に ',
          answer: 'ありました',
          after: '。」',
          distractors: ['いました', 'ありません', 'あります'],
          meaning: {
            en: 'Did you find your wallet? - Yes, it was at the police box.',
            vi: 'Tìm thấy ví chưa? - Rồi, nó ở đồn cảnh sát.'
          }
        },
        {
          before: '「ミラーさんは？」「あ、あそこに ',
          answer: 'いました',
          after: '。」',
          distractors: ['ありました', 'います', 'いません'],
          meaning: {
            en: 'Where is Mr. Miller? - Oh, there he is, over there.',
            vi: 'Anh Miller đâu rồi? - À, thấy anh ấy ở đằng kia rồi.'
          }
        }
      ],
      highlights: ['あり', 'ました'],
      title: { en: 'Discovery (ありました)', vi: 'Tìm thấy (ありました)' },
      explanation: {
        en: 'ありました can report that the speaker has just found something ([かばんが] ありましたよ). It means "I found it", not that the thing was there in the past.',
        vi: 'ありました dùng khi vừa tìm thấy thứ đang tìm ([かばんが] ありましたよ). Câu này nói người nói vừa tìm thấy, không phải "đã có" trong quá khứ.'
      },
      examples: [
        {
          ja: 'かばん、ありましたよ。',
          meaning: { en: 'We found your bag.', vi: 'Tìm thấy cặp rồi đấy.' }
        }
      ]
    },
    {
      pattern: 'どこかで / どこかに',
      flashcardSentences: [
        {
          ja: 'どこかで {会|あ}った ことが ありますね。',
          meaning: {
            en: "We've met somewhere before, haven't we?",
            vi: 'Hình như chúng ta đã gặp nhau ở đâu đó rồi nhỉ.'
          }
        },
        {
          ja: '{鍵|かぎ}を どこかに {置|お}いて しまいました。',
          meaning: { en: "I've left my key somewhere.", vi: 'Tôi lỡ để chìa khóa ở đâu đó rồi.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どこかで',
          after: ' {財|さい}{布|ふ}を {落|お}として しまいました。',
          distractors: ['どこかに', 'どこでも', 'どこで'],
          meaning: { en: 'I dropped my wallet somewhere.', vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.' }
        },
        {
          before: '',
          answer: 'どこかに',
          after: ' {電|でん}{話|わ}が ありますか。',
          distractors: ['どこかで', 'どこにも', 'どこでも'],
          meaning: { en: 'Is there a phone somewhere?', vi: 'Ở đâu đó có điện thoại không?' }
        },
        {
          before: '「{休|やす}みは どこかへ {行|い}きましたか。」「いいえ、',
          answer: 'どこへも',
          after: ' {行|い}きませんでした。」',
          distractors: ['どこかへ', 'どこへ', 'どこでも'],
          meaning: {
            en: "Did you go anywhere during the holidays? - No, I didn't go anywhere.",
            vi: 'Kỳ nghỉ bạn có đi đâu không? - Không, tôi không đi đâu cả.'
          }
        }
      ],
      highlights: ['どこ', 'か'],
      title: { en: 'Somewhere (どこかで/に)', vi: 'Ở đâu đó (どこかで/に)' },
      explanation: {
        en: 'After どこか and なにか, the particles を and へ may be dropped, but で and に are kept.',
        vi: 'Sau どこか và なにか có thể lược を, へ nhưng phải giữ で, に.'
      },
      examples: [
        {
          ja: 'どこかで {財|さい}{布|ふ}を {落|お}として しまいました。',
          meaning: { en: 'I dropped my wallet somewhere.', vi: 'Tôi đánh rơi ví ở đâu đó.' }
        },
        {
          ja: 'どこかに {電|でん}{話|わ}が ありますか。',
          meaning: { en: 'Is there a phone somewhere?', vi: 'Có chỗ nào có điện thoại không?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson29-earthquake',
      title: { en: 'After the earthquake', vi: 'Sau cơn động đất' },
      titleJa: '{地|じ}{震|しん}の あと',

      lines: [
        {
          ja: '{大|おお}きな {地|じ}{震|しん}が ありました。',
          meaning: { en: 'There was a big earthquake.', vi: 'Có trận động đất lớn.' }
        },
        {
          ja: '{壁|かべ}の {時|と}{計|けい}の {針|はり}が {止|と}まっていました。',
          meaning: {
            en: 'The clock hand on the wall had stopped.',
            vi: 'Kim đồng hồ trên tường dừng lại.'
          }
        },
        {
          ja: '{駅|えき}{前|まえ}の {建|たて}{物|もの}が {倒|たお}れ、{西|にし}の {方|ほう}から {黒|くろ}い {煙|けむり}が {上|あ}がっていました。',
          meaning: {
            en: 'A building in front of the station collapsed, and black smoke was rising from the west.',
            vi: 'Nhà trước ga đổ, khói đen bốc lên từ phía tây.'
          }
        },
        {
          ja: 'レポーターは カメラを {指|さ}して {説|せつ}{明|めい}しました。',
          meaning: {
            en: 'The reporter pointed at the camera and explained.',
            vi: 'Phóng viên chỉ vào máy quay và giải thích.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What happened to the clock?', vi: 'Đồng hồ thế nào?' },
          ja: '{時|と}{計|けい}は どう なりましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'It stopped', vi: 'Dừng lại' },
              ja: '{止|と}まりました'
            },
            {
              id: 'b',
              label: { en: 'It fell off the wall', vi: 'Rơi khỏi tường' },
              ja: '{壁|かべ}から {落|お}ちました'
            },
            {
              id: 'c',
              label: { en: 'It was on fire', vi: 'Bị cháy' },
              ja: '{燃|も}えて いました'
            },
            {
              id: 'd',
              label: { en: 'It was broken into pieces', vi: 'Vỡ tan' },
              ja: '{壊|こわ}れました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What was rising from the west?', vi: 'Phía tây có gì bốc lên?' },
          ja: '{西|にし}の {方|ほう}から {何|なに}が {上|あ}がっていましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Black smoke', vi: 'Khói đen' },
              ja: '{黒|くろ}い {煙|けむり}'
            },
            {
              id: 'b',
              label: { en: 'White clouds', vi: 'Mây trắng' },
              ja: '{白|しろ}い {雲|くも}'
            },
            {
              id: 'c',
              label: { en: 'Rain', vi: 'Mưa' },
              ja: '{雨|あめ}'
            },
            {
              id: 'd',
              label: { en: 'Snow', vi: 'Tuyết' },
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
      title: { en: 'States and appearance', vi: 'Trạng thái và vẻ ngoài' },
      introTerm: {
        ja: '{状|じょう}{態|たい}・{様|よう}{子|す}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{太|ふと}っている',

          meaning: { en: 'to be overweight', vi: 'béo' }
        },
        {
          ja: 'やせている',
          meaning: { en: 'to be thin', vi: 'gầy' }
        },
        {
          ja: '{膨|ふく}らんでいる',

          meaning: { en: 'to be bulging', vi: 'phồng' }
        },
        {
          ja: '{穴|あな}が {開|あ}いている',

          meaning: { en: 'to have a hole', vi: 'thủng lỗ' }
        },
        {
          ja: '{曲|ま}がっている',

          meaning: { en: 'to be bent, curved', vi: 'cong' }
        },
        {
          ja: 'ゆがんでいる',
          meaning: { en: 'to be warped, distorted', vi: 'méo' }
        },
        {
          ja: 'へこんでいる',
          meaning: { en: 'to be dented', vi: 'lõm' }
        },
        {
          ja: 'ねじれている',
          meaning: { en: 'to be twisted', vi: 'xoắn' }
        },
        {
          ja: '{欠|か}けている',

          meaning: { en: 'to be chipped', vi: 'sứt' }
        },
        {
          ja: 'ひびが {入|はい}っている',

          meaning: { en: 'to be cracked', vi: 'nứt' }
        },
        {
          ja: '{腐|くさ}っている',

          meaning: { en: 'to be rotten', vi: 'thiu' }
        },
        {
          ja: '{乾|かわ}いている',

          meaning: { en: 'to be dry', vi: 'khô' }
        },
        {
          ja: 'ぬれている',
          meaning: { en: 'to be wet', vi: 'ướt' }
        },
        {
          ja: '{凍|こお}っている',

          meaning: { en: 'to be frozen', vi: 'đóng băng' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{源|げん}{氏|じ}{物|もの}{語|がたり}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'The Tale of Genji (Heian novel by Murasaki Shikibu)',
            vi: 'Truyện Genji (tiểu thuyết thời Heian của Murasaki Shikibu)'
          }
        },
        {
          word: '{新|しん}{宿|じゅく}',
          partOfSpeech: 'noun',
          meaning: { en: 'Shinjuku (Tokyo)', vi: 'Shinjuku (Tokyo)' }
        }
      ]
    }
  ]
};
