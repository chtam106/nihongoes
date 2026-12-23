import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 33 (imperative/prohibitive, 〜という意味, 〜と言っていました, 〜と伝えて). */
export const n4Lesson33: Lesson = {
  id: 'lesson-33',
  number: 33,
  title: {
    en: 'It says "Do not enter"',
    vi: 'Biển ghi "Cấm vào"'
  },
  focus: {
    en: 'Use imperative and prohibitive forms, explain meanings with 〜という意味です, relay messages with 〜と言っていました and 〜と伝えていただけませんか.',
    vi: 'Dùng thể mệnh lệnh và cấm chỉ, giải nghĩa với 〜という意味です, chuyển lời với 〜と言っていました và 〜と伝えていただけませんか.'
  },
  vocab: [
    {
      word: '{逃|に}げます',
      partOfSpeech: 'verb',
      meaning: { en: 'to run away, to escape', vi: 'trốn, chạy trốn' }
    },
    {
      word: '{騒|さわ}ぎます',
      partOfSpeech: 'verb',
      meaning: { en: 'to make noise, to clamor', vi: 'làm ồn, ồn ào' }
    },
    {
      word: 'あきらめます',
      partOfSpeech: 'verb',
      meaning: { en: 'to give up', vi: 'bỏ cuộc, từ bỏ' }
    },
    {
      word: '{投|な}げます',
      partOfSpeech: 'verb',
      meaning: { en: 'to throw', vi: 'ném' }
    },
    {
      word: '{守|まも}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to keep (a promise), to observe (rules)',
        vi: 'giữ (lời hứa), tuân thủ (quy tắc)'
      }
    },
    {
      word: '{始|はじ}まります',
      partOfSpeech: 'verb',
      meaning: { en: 'to begin [式が～: a ceremony]', vi: 'bắt đầu [式が～: lễ]' }
    },
    {
      word: '{出|しゅっ}{席|せき}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to attend [会議に～: a meeting]', vi: 'dự [会議に～: họp]' }
    },
    {
      word: '{伝|つた}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to convey, to pass on a message', vi: 'nói lại, truyền đạt' }
    },
    {
      word: '{注|ちゅう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to pay attention [車に～: to cars]', vi: 'chú ý [車に～: xe]' }
    },
    {
      word: '{外|はず}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to leave (a seat) [席を～: one seat]', vi: 'rời [席を～: ghế]' }
    },
    {
      word: '{戻|もど}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to return, to come back', vi: 'trở lại, quay về' }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: { en: 'to be, to exist [電話が～: a phone call]', vi: 'có [電話が～: điện thoại]' }
    },
    {
      word: 'リサイクルします',
      partOfSpeech: 'verb',
      meaning: { en: 'to recycle', vi: 'tái chế' }
    },
    {
      word: 'だめ [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'no good, not allowed', vi: 'không được' }
    },
    {
      word: '{同|おな}じ',
      partOfSpeech: 'adjective',
      meaning: { en: 'same', vi: 'giống, cùng' }
    },
    {
      word: '{警|けい}{察|さつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'police', vi: 'cảnh sát, sở cảnh sát' }
    },
    {
      word: '{席|せき}',
      partOfSpeech: 'noun',
      meaning: { en: 'seat', vi: 'ghế, chỗ ngồi' }
    },
    {
      word: 'マーク',
      partOfSpeech: 'noun',
      meaning: { en: 'mark, symbol', vi: 'mark - ký hiệu, biểu tượng' }
    },
    {
      word: 'ボール',
      partOfSpeech: 'noun',
      meaning: { en: 'ball', vi: 'ball - quả bóng' }
    },
    {
      word: '{締|し}め{切|き}り',
      partOfSpeech: 'noun',
      meaning: { en: 'deadline', vi: 'hạn chót, hạn cuối' }
    },
    {
      word: '{規|き}{則|そく}',
      partOfSpeech: 'noun',
      meaning: { en: 'rule, regulation', vi: 'quy tắc' }
    },
    {
      word: '{危|き}{険|けん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'danger', vi: 'nguy hiểm' }
    },
    {
      word: '{使|し}{用|よう}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'no use, use prohibited', vi: 'cấm sử dụng' }
    },
    {
      word: '{立|たち}{入|いり}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'no entry', vi: 'cấm vào' }
    },
    {
      word: '{徐|じょ}{行|こう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'slow down (traffic sign)', vi: 'chạy chậm, đi chậm' }
    },
    {
      word: '{入|いり}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: { en: 'entrance', vi: 'lối vào' }
    },
    {
      word: '{出|で}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: { en: 'exit', vi: 'lối ra' }
    },
    {
      word: '{非|ひ}{常|じょう}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: { en: 'emergency exit', vi: 'cửa thoát hiểm' }
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'adjective',
      meaning: { en: 'free of charge', vi: 'miễn phí' }
    },
    {
      word: '{割|わり}{引|びき}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'discount', vi: 'giảm giá' }
    },
    {
      word: '{飲|の}み{放|ほう}{題|だい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'verb' },
      meaning: { en: 'all-you-can-drink', vi: 'uống thoải mái (trả một giá)' }
    },
    {
      word: '{使|し}{用|よう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'verb' },
      meaning: { en: 'in use', vi: 'đang sử dụng' }
    },
    {
      word: '{募|ぼ}{集|しゅう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'now recruiting', vi: 'đang tuyển' }
    },
    {
      word: '～{中|ちゅう}',
      partOfSpeech: 'suffix',
      meaning: { en: 'in the process of ~', vi: 'đang ~' }
    },
    {
      word: 'どういう ～',
      partOfSpeech: 'determiner',
      meaning: { en: 'what kind of ~', vi: '~ như thế nào, ~ gì' }
    },
    {
      word: 'いくら',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'how much; no matter how much [～ても]',
        vi: 'bao nhiêu; dù bao nhiêu [～ても]'
      }
    },
    {
      word: 'もう',
      partOfSpeech: 'adverb',
      meaning: { en: 'any more (with negative)', vi: 'nữa (đi với phủ định)' }
    },
    {
      word: 'あと ～',
      partOfSpeech: 'adverb',
      meaning: { en: '~ more, ~ left', vi: 'còn ~' }
    },
    {
      word: '～ほど',
      partOfSpeech: 'particle',
      meaning: { en: 'about ~, to the extent of ~', vi: 'khoảng ~, tầm ~' }
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{違|い}{反|はん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'illegal parking', vi: 'đỗ xe sai quy định' }
    },
    {
      word: '{罰|ばっ}{金|きん}',
      partOfSpeech: 'noun',
      meaning: { en: 'fine, penalty', vi: 'tiền phạt' }
    },
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to occur, to happen', vi: 'xảy ra' }
    },
    {
      word: '{助|たす}け{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to help each other', vi: 'giúp đỡ lẫn nhau' }
    },
    {
      word: 'もともと',
      partOfSpeech: 'adverb',
      meaning: { en: 'originally, from the start', vi: 'vốn là, nguyên là' }
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'sad', vi: 'buồn' }
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: { en: 'more', vi: 'hơn nữa, thêm nữa' }
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'greeting (~を します: to greet)', vi: 'chào hỏi (~を します: chào)' }
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: { en: 'the other person, partner', vi: 'đối phương' }
    },
    {
      word: '{気|き}{持|も}ち',
      partOfSpeech: 'noun',
      meaning: { en: 'feeling, mood', vi: 'tâm trạng, cảm giác' }
    }
  ],
  phrases: [
    {
      word: 'もう だめです。{走|はし}れません。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I cannot go on. I cannot run anymore.',
        vi: 'Không được nữa. Tôi không chạy thêm được.'
      }
    },
    {
      word: '{頑|がん}{張|ば}れ。',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: { en: 'Hang in there! Do your best!', vi: 'Cố lên!' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson33-parking',
      title: { en: 'What does this kanji mean?', vi: 'Chữ Hán này nghĩa là gì?' },
      speakers: [
        { id: 'watt', name: 'ワット', gender: 'male' },
        { id: 'staff', name: '大学職員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'watt',
          ja: 'すみません。{車|くるま}に こんな {紙|かみ}が {貼|は}って あります。この {漢|かん}{字|じ}は {何|なん}と {読|よ}むんですか。',
          meaning: {
            en: 'Excuse me. A paper like this is pasted on my car. How do you read this kanji?',
            vi: 'Xin lỗi. Có tờ giấy dán trên xe. Chữ Hán này đọc thế nào?'
          }
        },
        {
          speakerId: 'staff',
          ja: '「{駐|ちゅう}{車|しゃ}{違|い}{反|はん}」と {読|よ}みます。',
          meaning: { en: 'It is read "chūshaihan."', vi: 'Đọc là "Chusha ihan".' }
        },
        {
          speakerId: 'watt',
          ja: '{駐|ちゅう}{車|しゃ}{違|い}{反|はん}……、どういう {意|い}{味|み}ですか。',
          meaning: {
            en: 'Illegal parking... what does it mean?',
            vi: 'Chusha ihan... nghĩa là gì?'
          }
        },
        {
          speakerId: 'staff',
          ja: '{駐|ちゅう}{車|しゃ}しては いけない {所|ところ}に {駐|ちゅう}{車|しゃ}した という {意|い}{味|み}です。どこに {止|と}めましたか。',
          meaning: {
            en: 'It means you parked where parking is not allowed. Where did you park?',
            vi: 'Nghĩa là anh đỗ xe nơi không được đỗ. Anh đỗ ở đâu?'
          }
        },
        {
          speakerId: 'watt',
          ja: '{駅|えき}{前|まえ}です。{雑|ざっ}{誌|し}を {買|か}いに {行|い}く 10{分|ぷん}だけ {止|と}めました……。',
          meaning: {
            en: 'In front of the station. I stopped for just ten minutes to buy a magazine...',
            vi: 'Trước ga. Tôi đỗ để mua tạp chí, chỉ 10 phút thôi...'
          }
        },
        {
          speakerId: 'staff',
          ja: '{駅|えき}{前|まえ}は 10{分|ぷん}でも だめですよ。',
          meaning: {
            en: 'Even ten minutes is not allowed in front of the station.',
            vi: 'Trước ga thì dù 10 phút cũng không được.'
          }
        },
        {
          speakerId: 'watt',
          ja: 'そうですか。{罰|ばっ}{金|きん}を {払|はら}わなければ ならないんですか。',
          meaning: { en: 'I see. Do I have to pay a fine?', vi: 'Thế à. Tôi phải nộp phạt à?' }
        },
        {
          speakerId: 'staff',
          ja: 'はい、15,000{円|えん}です。',
          meaning: { en: 'Yes, it is 15,000 yen.', vi: 'Vâng, 15.000 yên.' }
        },
        {
          speakerId: 'watt',
          ja: 'えっ、15,000{円|えん}？ {雑|ざっ}{誌|し}は 300{円|えん} だけ なのに……。',
          meaning: {
            en: 'What, 15,000 yen? The magazine was only 300 yen...',
            vi: 'Sao? 15.000 yên? Tạp chí chỉ 300 yên mà...'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Imperative / Prohibitive',
      flashcardSentences: [
        {
          ja: '{危|あぶ}ない！{走|はし}るな。',
          meaning: {
            en: "Watch out! Don't run! (casual)",
            vi: 'Nguy hiểm! Đừng chạy! (nói thân mật)'
          }
        },
        {
          ja: '{頑|がん}{張|ば}れ！',
          meaning: { en: 'Go for it! (casual)', vi: 'Cố lên! (nói thân mật)' }
        }
      ],
      clozes: [
        {
          before: '{危|あぶ}ない！ ',
          answer: '{逃|に}げろ',
          after: '！',
          distractors: ['{逃|に}げれ', '{逃|に}げよう', '{逃|に}げな'],
          meaning: { en: 'Danger! Run!', vi: 'Nguy hiểm! Chạy đi!' }
        },
        {
          before: 'エレベーターを ',
          answer: '{使|つか}うな',
          after: '。',
          distractors: ['{使|つか}え', '{使|つか}わな', '{使|つか}いな'],
          meaning: { en: "Don't use the elevator.", vi: 'Không được dùng thang máy.' }
        },
        {
          before: '{頑|がん}{張|ば}',
          answer: 'れ',
          after: '！',
          distractors: ['ろ', 'る', 'な'],
          meaning: { en: 'Hang in there!', vi: 'Cố lên!' }
        }
      ],
      highlights: ['ろ', 'な'],
      title: { en: 'Imperative and prohibitive forms', vi: 'Thể mệnh lệnh và cấm chỉ' },
      explanation: {
        en: 'Imperative (a blunt command). Group I: change the sound before ます from the い row to the え row: {書|か}きます→{書|か}け, {行|い}きます→{行|い}け. Group II: drop ます and add ろ: {食|た}べます→{食|た}べろ. Group III: します→しろ, {来|き}ます→{来|こ}い (read こい). Prohibitive (do not): dictionary form + な: {走|はし}る→{走|はし}るな. Used in emergencies, sports cheering, and signs.',
        vi: 'Thể mệnh lệnh (ra lệnh trống không). Nhóm I: đổi âm trước ます từ hàng い sang hàng え: {書|か}きます→{書|か}け, {行|い}きます→{行|い}け. Nhóm II: bỏ ます, thêm ろ: {食|た}べます→{食|た}べろ. Nhóm III: します→しろ, {来|き}ます→{来|こ}い (đọc là こい). Thể cấm chỉ (cấm làm): thể từ điển + な: {走|はし}る→{走|はし}るな. Dùng trong tình huống khẩn cấp, cổ vũ thể thao, biển báo.'
      },

      examples: [
        {
          ja: '{逃|に}げろ！',
          meaning: { en: 'Run away!', vi: 'Chạy đi!' }
        },
        {
          ja: 'エレベーターを {使|つか}うな。',
          meaning: { en: 'Do not use the elevator.', vi: 'Không dùng thang máy.' }
        },
        {
          ja: '{止|と}まれ。',
          meaning: { en: 'Stop.', vi: 'Dừng lại.' }
        },
        {
          ja: '{入|はい}るな。',
          meaning: { en: 'Do not enter.', vi: 'Cấm vào.' }
        }
      ]
    },
    {
      pattern: 'V-ます なさい',
      flashcardSentences: [
        {
          ja: '{早|はや}く {起|お}きなさい。',
          meaning: { en: 'Get up, quickly.', vi: 'Dậy mau đi con.' }
        }
      ],
      clozes: [
        {
          before: '{早|はや}く {勉|べん}{強|きょう}',
          answer: 'しなさい',
          after: '。',
          distractors: ['しろなさい', 'するなさい', 'してなさい'],
          meaning: {
            en: 'Study, now! (a parent to a child)',
            vi: 'Mau học bài đi! (cha mẹ nói với con)'
          }
        },
        {
          before: '{早|はや}く {寝|ね}',
          answer: 'なさい',
          after: '。',
          distractors: ['ろ', 'るな', 'ましょう'],
          meaning: {
            en: 'Go to bed early. (a mild order, parent to child)',
            vi: 'Đi ngủ sớm đi con. (mệnh lệnh nhẹ, cha mẹ nói với con)'
          }
        },
        {
          before: '{野|や}{菜|さい}も ',
          answer: '{食|た}べ',
          after: 'なさい。',
          distractors: ['{食|た}べる', '{食|た}べて', '{食|た}べろ'],
          meaning: { en: 'Eat your vegetables too.', vi: 'Ăn cả rau nữa đi con.' }
        }
      ],
      highlights: ['なさい'],
      title: { en: 'Soft command (〜なさい)', vi: 'Mệnh lệnh nhẹ (〜なさい)' },
      explanation: {
        en: 'Drop ます and add なさい: {勉|べん}{強|きょう}します -> {勉|べん}{強|きょう}しなさい, {食|た}べます -> {食|た}べなさい. It is what parents say to children and teachers to students, and it is common in test instructions ({次|つぎ}の {文|ぶん}を {読|よ}みなさい). It is softer than the imperative ({書|か}け), but still not used toward superiors.',
        vi: 'Bỏ ます rồi thêm なさい: {勉|べん}{強|きょう}します -> {勉|べん}{強|きょう}しなさい, {食|た}べます -> {食|た}べなさい. Đây là lời bảo của cha mẹ với con, thầy cô với học trò, và hay gặp trong đề bài ({次|つぎ}の {文|ぶん}を {読|よ}みなさい). Nhẹ hơn thể mệnh lệnh ({書|か}け) nhưng vẫn không dùng với người trên.'
      },

      examples: [
        {
          ja: '{勉|べん}{強|きょう}しなさい。',
          meaning: { en: 'Study.', vi: 'Học đi.' }
        }
      ]
    },
    {
      pattern: 'X は Y と {書|か}いて あります / Y と {読|よ}みます',
      flashcardSentences: [
        {
          ja: 'この {漢|かん}{字|じ}は 「やま」と {読|よ}みます。',
          meaning: { en: 'This kanji is read "yama".', vi: 'Chữ kanji này đọc là "yama".' }
        },
        {
          ja: 'あそこに 「{止|と}まれ」と {書|か}いて あります。',
          meaning: { en: 'It says "Stop" over there.', vi: 'Ở đằng kia có ghi "Dừng lại".' }
        }
      ],

      clozes: [
        {
          before: 'あそこに 「{止|と}まれ」',
          answer: 'と',
          after: ' {書|か}いて あります。',
          distractors: ['を', 'が', 'に'],
          meaning: { en: 'It says "Stop" over there.', vi: 'Ở đằng kia có ghi "Dừng lại".' }
        },
        {
          before: 'あの {漢|かん}{字|じ}は ',
          answer: '{何|なん}',
          after: 'と {読|よ}むんですか。',
          distractors: ['どう', '{何|なに}を', 'どこ'],
          meaning: { en: 'How do you read that kanji?', vi: 'Chữ Hán kia đọc là gì vậy?' }
        },
        {
          before: '{入|い}り{口|ぐち}に 「{禁|きん}{煙|えん}」と {書|か}いて ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'おきます', 'しまいます'],
          meaning: {
            en: 'At the entrance it says "No smoking".',
            vi: 'Ở lối vào có ghi "Cấm hút thuốc".'
          }
        }
      ],
      highlights: ['と', '書', '読'],
      title: {
        en: 'How it is written/read (〜と書いてあります)',
        vi: 'Cách viết/đọc (〜と書いてあります)'
      },
      explanation: {
        en: 'Use と with {書|か}いてあります or {読|よ}みます to say how something is written or read.',
        vi: 'Dùng と với {書|か}いてあります hoặc {読|よ}みます để nói cách viết/đọc.'
      },

      examples: [
        {
          ja: 'あそこに「{止|と}まれ」と {書|か}いて あります。',
          meaning: { en: 'It says "Stop" over there.', vi: 'Ở kia có viết "Tomare".' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'あの {漢|かん}{字|じ}は {何|なん}と {読|よ}むんですか。',
            meaning: { en: 'How do you read that kanji?', vi: 'Chữ Hán kia đọc là gì?' },

            dialogueGroup: 'qa-33-3-1'
          },
          {
            ja: '「いりぐち」と {読|よ}みます。',
            meaning: { en: 'It is read "iriguchi".', vi: 'Đọc là "iriguchi".' },

            dialogueGroup: 'qa-33-3-1'
          }
        ]
      }
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',
      flashcardSentences: [
        {
          ja: '「{禁|きん}{煙|えん}」は たばこを {吸|す}うな という {意|い}{味|み}です。',
          meaning: {
            en: '"Kin\'en" means "no smoking".',
            vi: '"Kin\'en" có nghĩa là cấm hút thuốc.'
          }
        },
        {
          ja: 'この {漢|かん}{字|じ}は どういう {意|い}{味|み}ですか。',
          meaning: { en: 'What does this kanji mean?', vi: 'Chữ kanji này có nghĩa là gì?' }
        }
      ],

      clozes: [
        {
          before: '「{立|たち}{入|いり}{禁|きん}{止|し}」は {入|はい}るな ',
          answer: 'という',
          after: ' {意|い}{味|み}です。',
          distractors: ['と', 'との', 'の'],
          meaning: {
            en: '"Tachiiri kinshi" means do not enter.',
            vi: '"Tachiiri kinshi" có nghĩa là không được vào.'
          }
        },
        {
          before: 'この マークは ',
          answer: 'どういう',
          after: ' {意|い}{味|み}ですか。',
          distractors: ['どう', 'どの', 'どうして'],
          meaning: { en: 'What does this mark mean?', vi: 'Ký hiệu này có nghĩa là gì?' }
        },
        {
          before: '「{使|し}{用|よう}{中|ちゅう}」は いま {使|つか}って いる という ',
          answer: '{意|い}{味|み}',
          after: 'です。',
          distractors: ['こと', 'もの', 'よう'],
          meaning: {
            en: '"Shiyouchuu" means it is in use now.',
            vi: '"Shiyouchuu" có nghĩa là đang có người dùng.'
          }
        }
      ],
      highlights: ['と', 'いう', '意', '味'],
      title: { en: 'Meaning (〜という意味です)', vi: 'Nghĩa (〜という意味です)' },
      explanation: {
        en: 'X は Y という {意|い}{味|み}です explains meaning.',
        vi: 'X は Y という {意|い}{味|み}です giải thích nghĩa.'
      },

      examples: [
        {
          ja: '「{立|たち}{入|いり}{禁|きん}{止|し}」は {入|はい}るな という {意|い}{味|み}です。',
          meaning: {
            en: '"No entry" means do not enter.',
            vi: '"Tachiiri kinshi" nghĩa là cấm vào.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'To ask what something means, use どういう.',
          vi: 'Hỏi nghĩa thì dùng どういう.'
        },
        examples: [
          {
            ja: 'この マークは どういう {意|い}{味|み}ですか。',
            meaning: { en: 'What does this mark mean?', vi: 'Ký hiệu này nghĩa là gì?' },

            dialogueGroup: 'qa-33-4-1'
          },
          {
            ja: '{洗|せん}{濯|たく}{機|き}で {洗|あら}える という {意|い}{味|み}です。',
            meaning: {
              en: 'It means it can be washed in a washing machine.',
              vi: 'Nghĩa là giặt được bằng máy giặt.'
            },

            dialogueGroup: 'qa-33-4-1'
          }
        ]
      }
    },
    {
      pattern: 'Plain form + と {言|い}っていました',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは あした {来|こ}られないと {言|い}って いました。',
          meaning: {
            en: "Mr. Tanaka said he can't come tomorrow. (passing on their message)",
            vi: 'Anh Tanaka nói ngày mai không đến được. (nhắn lại lời người đó dặn)'
          }
        }
      ],

      clozes: [
        {
          before: 'グプタさんは いま {留|る}{守|す}',
          answer: 'だ',
          after: 'と {言|い}っていました。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            en: 'Mr. Gupta said he was out now.',
            vi: 'Anh Gupta nói là bây giờ anh ấy vắng nhà.'
          }
        },
        {
          before:
            '{田|た}{中|なか}さんは あしたの {会|かい}{議|ぎ}に {出|しゅっ}{席|せき}しないと ',
          answer: '{言|い}っていました',
          after: '。',
          distractors: ['{言|い}いましょう', '{言|い}っていません', '{言|い}わないで'],
          meaning: {
            en: "Mr. Tanaka said he won't attend tomorrow's meeting. (passing on what he said)",
            vi: 'Anh Tanaka nói là sẽ không dự cuộc họp ngày mai. (thuật lại lời người khác)'
          }
        },
        {
          before: 'ミラーさんは 30{分|ぷん}ほど したら {戻|もど}る',
          answer: 'と',
          after: ' {言|い}っていました。',
          distractors: ['を', 'に', 'が'],
          meaning: {
            en: 'Mr. Miller said he would be back in about thirty minutes.',
            vi: 'Anh Miller nói là khoảng 30 phút nữa sẽ quay lại.'
          }
        }
      ],
      highlights: ['と', '言'],
      title: {
        en: 'Reported speech (〜と言っていました)',
        vi: 'Truyền lời (〜と言っていました)'
      },
      explanation: {
        en: 'Plain form + と{言|い}っていました passes on to the listener what a third person said. と{言|い}いました only reports that someone said it; {言|い}っていました adds "and I am passing it on to you".',
        vi: 'Thể thường + と{言|い}っていました nhắn lại cho người nghe lời người thứ ba đã nói. と{言|い}いました chỉ thuật lại ai đã nói gì, còn {言|い}っていました có thêm ý "tôi nhắn lại cho bạn".'
      },

      examples: [
        {
          ja: 'グプタさんは いま {留|る}{守|す}だと {言|い}っていました。30{分|ぷん} ほど したら {戻|もど}るそうです。',
          meaning: {
            en: 'Mr. Gupta said he is out now and will return in about 30 minutes.',
            vi: 'Ông Gupta nói đang vắng, khoảng 30 phút nữa sẽ về.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form + と {伝|つた}えていただけませんか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんに {会|かい}{議|ぎ}は 3{時|じ}からだと {伝|つた}えて いただけませんか。',
          meaning: {
            en: 'Could you tell Mr. Tanaka that the meeting starts at three?',
            vi: 'Anh có thể nhắn với anh Tanaka là cuộc họp bắt đầu lúc 3 giờ được không?'
          }
        }
      ],

      clozes: [
        {
          before: '{渡|わた}{辺|なべ}さん',
          answer: 'に',
          after: ' あしたの パーティーは 6{時|じ}からだと {伝|つた}えていただけませんか。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            en: "Could you tell Ms. Watanabe that tomorrow's party starts at six?",
            vi: 'Anh/chị nhắn giúp chị Watanabe là bữa tiệc ngày mai bắt đầu từ 6 giờ được không ạ?'
          }
        },
        {
          before: '{会|かい}{議|ぎ}に {少|すこ}し {遅|おく}れると {伝|つた}えて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'もらいませんか', 'くれませんでしたか'],
          meaning: {
            en: "Could you pass on that I'll be a little late for the meeting?",
            vi: 'Anh/chị nhắn giúp là tôi sẽ đến họp muộn một chút được không ạ?'
          }
        },
        {
          before: '「はい、わかりました。{伝|つた}えて ',
          answer: 'おきます',
          after: '。」',
          distractors: ['あります', 'しまいます', 'います'],
          meaning: {
            en: "Yes, understood. I'll pass that on.",
            vi: 'Vâng, tôi hiểu rồi. Tôi sẽ nhắn lại.'
          }
        }
      ],
      highlights: ['と', '伝'],
      title: {
        en: 'Could you pass on a message? (〜と伝えていただけませんか)',
        vi: 'Nhờ chuyển lời (〜と伝えていただけませんか)'
      },
      explanation: {
        en: 'Polite request to relay a message.',
        vi: 'Dùng để lịch sự nhờ người nghe chuyển lời cho người khác.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみませんが、{渡|わた}{辺|なべ}さんに あしたの パーティーは 6{時|じ}からだと {伝|つた}えていただけませんか。',
            meaning: {
              en: 'Excuse me, could you tell Ms. Watanabe that tomorrow party starts at six?',
              vi: 'Xin lỗi, anh/chị nhắn chị Watanabe bữa tiệc ngày mai bắt đầu từ 6 giờ được không?'
            },

            dialogueGroup: 'qa-33-6-1'
          },
          {
            ja: 'はい、わかりました。{伝|つた}えて おきます。',
            meaning: { en: "Sure, I'll pass it on.", vi: 'Vâng, tôi hiểu rồi. Tôi sẽ nhắn lại.' },

            dialogueGroup: 'qa-33-6-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson33-earthquake',
      title: { en: 'After the earthquake', vi: 'Sau động đất' },
      titleJa: '{地|じ}{震|しん}の あと',

      lines: [
        {
          ja: '{大|おお}きな {地|じ}{震|しん}が {起|お}きました。',
          meaning: { en: 'A big earthquake occurred.', vi: 'Có trận động đất lớn.' }
        },
        {
          ja: 'もともと {近|きん}{所|じょ}の {人|ひと}たちは あまり {話|はな}しませんでした。',
          meaning: {
            en: 'Originally the neighbors did not talk much.',
            vi: 'Vốn dĩ hàng xóm ít nói chuyện.'
          }
        },
        {
          ja: 'でも {地|じ}{震|しん}の あと、みんな {助|たす}け{合|あ}いました。あいさつも もっと {増|ふ}えました。',
          meaning: {
            en: 'But after the earthquake everyone helped each other. Greetings increased too.',
            vi: 'Nhưng sau động đất mọi người giúp nhau. Chào hỏi cũng nhiều hơn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What changed after the earthquake?',
            vi: 'Sau động đất có gì thay đổi?'
          },
          ja: '{地|じ}{震|しん}の あと、{何|なに}が {変|か}わりましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Neighbors helped each other more', vi: 'Hàng xóm giúp nhau hơn' },
              ja: '{近|きん}{所|じょ}の {人|ひと}が もっと {助|たす}け{合|あ}う'
            },
            {
              id: 'b',
              label: { en: 'Everyone moved away', vi: 'Mọi người chuyển đi hết' },
              ja: 'みんな {引|ひ}っ{越|こ}した'
            },
            {
              id: 'c',
              label: { en: 'The town became silent', vi: 'Thị trấn im lặng hơn' },
              ja: '{町|まち}が もっと {静|しず}かになった'
            },
            {
              id: 'd',
              label: { en: 'Schools closed forever', vi: 'Trường học đóng cửa vĩnh viễn' },
              ja: '{学|がっ}{校|こう}が ずっと {閉|し}まった'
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
      title: { en: 'Signs and symbols', vi: 'Biển báo và ký hiệu' },
      introTerm: {
        ja: '{標|ひょう}{識|しき}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{営|えい}{業|ぎょう}{中|ちゅう}',

          meaning: { en: 'open for business', vi: 'đang mở cửa' }
        },
        {
          ja: '{準|じゅん}{備|び}{中|ちゅう}',

          meaning: { en: 'preparing', vi: 'đang chuẩn bị' }
        },
        {
          ja: '{閉|へい}{店|てん}',

          meaning: { en: 'closed (store)', vi: 'đóng cửa' }
        },
        {
          ja: '{非|ひ}{常|じょう}{口|ぐち}',

          meaning: { en: 'emergency exit', vi: 'cửa thoát hiểm' }
        },
        {
          ja: '{禁|きん}{煙|えん}{席|せき}',

          meaning: { en: 'non-smoking seat', vi: 'ghế cấm hút thuốc' }
        },
        {
          ja: '{手|て}{洗|あら}い',

          meaning: { en: 'hand wash', vi: 'giặt tay' }
        }
      ]
    }
  ]
};
