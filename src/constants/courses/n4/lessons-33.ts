import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 33 (imperative/prohibitive, 〜という意味, 〜と言っていました, 〜と伝えて). */
export const n4Lesson33: Lesson = {
  id: 'lesson-33',
  number: 33,
  title: 'Biển ghi "Cấm vào"',
  focus:
    'Dùng thể mệnh lệnh và cấm chỉ, giải nghĩa với 〜という意味です, chuyển lời với 〜と言っていました và 〜と伝えていただけませんか.',
  vocab: [
    {
      word: '{逃|に}げます',
      partOfSpeech: 'verb',
      meaning: 'trốn, chạy trốn'
    },
    {
      word: '{騒|さわ}ぎます',
      partOfSpeech: 'verb',
      meaning: 'làm ồn, ồn ào'
    },
    {
      word: 'あきらめます',
      partOfSpeech: 'verb',
      meaning: 'bỏ cuộc, từ bỏ'
    },
    {
      word: '{投|な}げます',
      partOfSpeech: 'verb',
      meaning: 'ném'
    },
    {
      word: '{守|まも}ります',
      partOfSpeech: 'verb',
      meaning: 'giữ (lời hứa), tuân thủ (quy tắc)'
    },
    {
      word: '{始|はじ}まります',
      partOfSpeech: 'verb',
      meaning: 'bắt đầu [式が～: lễ]'
    },
    {
      word: '{出|しゅっ}{席|せき}します',
      partOfSpeech: 'verb',
      meaning: 'dự [会議に～: họp]'
    },
    {
      word: '{伝|つた}えます',
      partOfSpeech: 'verb',
      meaning: 'nói lại, truyền đạt'
    },
    {
      word: '{注|ちゅう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: 'chú ý [車に～: xe]'
    },
    {
      word: '{外|はず}します',
      partOfSpeech: 'verb',
      meaning: 'rời [席を～: ghế]'
    },
    {
      word: '{戻|もど}ります',
      partOfSpeech: 'verb',
      meaning: 'trở lại, quay về'
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: 'có [電話が～: điện thoại]'
    },
    {
      word: 'リサイクルします',
      partOfSpeech: 'verb',
      meaning: 'tái chế'
    },
    {
      word: 'だめ [な]',
      partOfSpeech: 'adjective',
      meaning: 'không được'
    },
    {
      word: '{同|おな}じ',
      partOfSpeech: 'adjective',
      meaning: 'giống, cùng'
    },
    {
      word: '{警|けい}{察|さつ}',
      partOfSpeech: 'noun',
      meaning: 'cảnh sát, sở cảnh sát'
    },
    {
      word: '{席|せき}',
      partOfSpeech: 'noun',
      meaning: 'ghế, chỗ ngồi'
    },
    {
      word: 'マーク',
      partOfSpeech: 'noun',
      meaning: 'mark - ký hiệu, biểu tượng'
    },
    {
      word: 'ボール',
      partOfSpeech: 'noun',
      meaning: 'ball - quả bóng'
    },
    {
      word: '{締|し}め{切|き}り',
      partOfSpeech: 'noun',
      meaning: 'hạn chót, hạn cuối'
    },
    {
      word: '{規|き}{則|そく}',
      partOfSpeech: 'noun',
      meaning: 'quy tắc'
    },
    {
      word: '{危|き}{険|けん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: 'nguy hiểm'
    },
    {
      word: '{使|し}{用|よう}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'cấm sử dụng'
    },
    {
      word: '{立|たち}{入|いり}{禁|きん}{止|し}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'cấm vào'
    },
    {
      word: '{徐|じょ}{行|こう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'chạy chậm, đi chậm'
    },
    {
      word: '{入|いり}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: 'lối vào'
    },
    {
      word: '{出|で}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: 'lối ra'
    },
    {
      word: '{非|ひ}{常|じょう}{口|ぐち}',
      partOfSpeech: 'noun',
      meaning: 'cửa thoát hiểm'
    },
    {
      word: '{無|む}{料|りょう}',
      partOfSpeech: 'adjective',
      meaning: 'miễn phí'
    },
    {
      word: '{割|わり}{引|びき}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'giảm giá'
    },
    {
      word: '{飲|の}み{放|ほう}{題|だい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'uống thoải mái (trả một giá)'
    },
    {
      word: '{使|し}{用|よう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'đang sử dụng'
    },
    {
      word: '{募|ぼ}{集|しゅう}{中|ちゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'đang tuyển'
    },
    {
      word: '～{中|ちゅう}',
      partOfSpeech: 'suffix',
      meaning: 'đang ~'
    },
    {
      word: 'どういう ～',
      partOfSpeech: 'determiner',
      meaning: '~ như thế nào, ~ gì'
    },
    {
      word: 'いくら',
      partOfSpeech: 'adverb',
      meaning: 'bao nhiêu; dù bao nhiêu [～ても]'
    },
    {
      word: 'もう',
      partOfSpeech: 'adverb',
      meaning: 'nữa (đi với phủ định)'
    },
    {
      word: 'あと ～',
      partOfSpeech: 'adverb',
      meaning: 'còn ~'
    },
    {
      word: '～ほど',
      partOfSpeech: 'particle',
      meaning: 'khoảng ~, tầm ~ (đứng sau số lượng, cách nói trang trọng)'
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{違|い}{反|はん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'đỗ xe sai quy định'
    },
    {
      word: '{罰|ばっ}{金|きん}',
      partOfSpeech: 'noun',
      meaning: 'tiền phạt'
    },
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: 'xảy ra'
    },
    {
      word: '{助|たす}け{合|あ}います',
      partOfSpeech: 'verb',
      meaning: 'giúp đỡ lẫn nhau'
    },
    {
      word: 'もともと',
      partOfSpeech: 'adverb',
      meaning: 'vốn là, nguyên là'
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: 'buồn'
    },
    {
      word: 'もっと',
      partOfSpeech: 'adverb',
      meaning: 'hơn nữa, thêm nữa'
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'chào hỏi (~を します: chào)'
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: 'đối phương'
    },
    {
      word: '{気|き}{持|も}ち',
      partOfSpeech: 'noun',
      meaning: 'tâm trạng, cảm giác'
    }
  ],
  phrases: [
    {
      word: 'もう だめです。{走|はし}れません。',
      partOfSpeech: 'expression',
      meaning: 'Không được nữa. Tôi không chạy thêm được.'
    },
    {
      word: '{頑|がん}{張|ば}れ。',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'expression',
      meaning: 'Cố lên!'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson33-parking',
      title: 'Chữ Hán này nghĩa là gì?',
      speakers: [
        { id: 'watt', name: 'ワット', gender: 'male' },
        { id: 'staff', name: '大学職員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'watt',
          ja: 'すみません。{車|くるま}に こんな {紙|かみ}が {貼|は}って あります。この {漢|かん}{字|じ}は {何|なん}と {読|よ}むんですか。',
          meaning: 'Xin lỗi. Có tờ giấy dán trên xe. Chữ Hán này đọc thế nào?'
        },
        {
          speakerId: 'staff',
          ja: '「{駐|ちゅう}{車|しゃ}{違|い}{反|はん}」と {読|よ}みます。',
          meaning: 'Đọc là "Chusha ihan".'
        },
        {
          speakerId: 'watt',
          ja: '{駐|ちゅう}{車|しゃ}{違|い}{反|はん}……、どういう {意|い}{味|み}ですか。',
          meaning: 'Chusha ihan... nghĩa là gì?'
        },
        {
          speakerId: 'staff',
          ja: '{駐|ちゅう}{車|しゃ}しては いけない {所|ところ}に {駐|ちゅう}{車|しゃ}した という {意|い}{味|み}です。どこに {止|と}めましたか。',
          meaning: 'Nghĩa là anh đỗ xe nơi không được đỗ. Anh đỗ ở đâu?'
        },
        {
          speakerId: 'watt',
          ja: '{駅|えき}{前|まえ}です。{雑|ざっ}{誌|し}を {買|か}いに {行|い}く 10{分|ぷん}だけ {止|と}めました……。',
          meaning: 'Trước ga. Tôi đỗ để mua tạp chí, chỉ 10 phút thôi...'
        },
        {
          speakerId: 'staff',
          ja: '{駅|えき}{前|まえ}は 10{分|ぷん}でも だめですよ。',
          meaning: 'Trước ga thì dù 10 phút cũng không được.'
        },
        {
          speakerId: 'watt',
          ja: 'そうですか。{罰|ばっ}{金|きん}を {払|はら}わなければ ならないんですか。',
          meaning: 'Thế à. Tôi phải nộp phạt à?'
        },
        {
          speakerId: 'staff',
          ja: 'はい、15,000{円|えん}です。',
          meaning: 'Vâng, 15.000 yên.'
        },
        {
          speakerId: 'watt',
          ja: 'えっ、15,000{円|えん}？ {雑|ざっ}{誌|し}は 300{円|えん} だけ なのに……。',
          meaning: 'Sao? 15.000 yên? Tạp chí chỉ 300 yên mà...'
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
          meaning: 'Nguy hiểm! Đừng chạy! (nói thân mật)'
        },
        { ja: '{頑|がん}{張|ば}れ！', meaning: 'Cố lên! (nói thân mật)' }
      ],
      clozes: [
        {
          before: '{危|あぶ}ない！ ',
          answer: '{逃|に}げろ',
          after: '！',
          distractors: ['{逃|に}げれ', '{逃|に}げよう', '{逃|に}げな'],
          meaning: 'Nguy hiểm! Chạy đi!'
        },
        {
          before: 'エレベーターを ',
          answer: '{使|つか}うな',
          after: '。',
          distractors: ['{使|つか}え', '{使|つか}わな', '{使|つか}いな'],
          meaning: 'Không được dùng thang máy.'
        },
        {
          before: '{頑|がん}{張|ば}',
          answer: 'れ',
          after: '！',
          distractors: ['ろ', 'る', 'な'],
          meaning: 'Cố lên!'
        }
      ],
      title: 'Thể mệnh lệnh và cấm chỉ',
      explanation:
        'Thể mệnh lệnh (ra lệnh trống không). Nhóm I: đổi âm trước ます từ hàng い sang hàng え: {書|か}きます→{書|か}け, {行|い}きます→{行|い}け. Nhóm II: bỏ ます, thêm ろ: {食|た}べます→{食|た}べろ. Nhóm III: します→しろ, {来|き}ます→{来|こ}い (đọc là こい). Thể cấm chỉ (cấm làm): thể từ điển + な: {走|はし}る→{走|はし}るな. Dùng trong tình huống khẩn cấp, cổ vũ thể thao, biển báo.',

      examples: [
        { ja: '{逃|に}げろ！', meaning: 'Chạy đi!' },
        { ja: 'エレベーターを {使|つか}うな。', meaning: 'Không dùng thang máy.' },
        { ja: '{止|と}まれ。', meaning: 'Dừng lại.' },
        { ja: '{入|はい}るな。', meaning: 'Cấm vào.' }
      ]
    },
    {
      pattern: 'V-ます なさい',
      flashcardSentences: [{ ja: '{早|はや}く {起|お}きなさい。', meaning: 'Dậy mau đi con.' }],
      clozes: [
        {
          before: '{早|はや}く {勉|べん}{強|きょう}',
          answer: 'しなさい',
          after: '。',
          distractors: ['しろなさい', 'するなさい', 'してなさい'],
          meaning: 'Mau học bài đi! (cha mẹ nói với con)'
        },
        {
          before: '{早|はや}く {寝|ね}',
          answer: 'なさい',
          after: '。',
          distractors: ['ろ', 'るな', 'ましょう'],
          meaning: 'Đi ngủ sớm đi con. (mệnh lệnh nhẹ, cha mẹ nói với con)'
        },
        {
          before: '{野|や}{菜|さい}も ',
          answer: '{食|た}べ',
          after: 'なさい。',
          distractors: ['{食|た}べる', '{食|た}べて', '{食|た}べろ'],
          meaning: 'Ăn cả rau nữa đi con.'
        }
      ],
      title: 'Mệnh lệnh nhẹ (〜なさい)',
      explanation:
        'Bỏ ます rồi thêm なさい: {勉|べん}{強|きょう}します -> {勉|べん}{強|きょう}しなさい, {食|た}べます -> {食|た}べなさい. Đây là lời bảo của cha mẹ với con, thầy cô với học trò, và hay gặp trong đề bài ({次|つぎ}の {文|ぶん}を {読|よ}みなさい). Nhẹ hơn thể mệnh lệnh ({書|か}け) nhưng vẫn không dùng với người trên.',

      examples: [{ ja: '{勉|べん}{強|きょう}しなさい。', meaning: 'Học đi.' }]
    },
    {
      pattern: 'X は Y と {書|か}いて あります / Y と {読|よ}みます',
      flashcardSentences: [
        {
          ja: 'この {漢|かん}{字|じ}は 「やま」と {読|よ}みます。',
          meaning: 'Chữ kanji này đọc là "yama".'
        },
        {
          ja: 'あそこに 「{止|と}まれ」と {書|か}いて あります。',
          meaning: 'Ở đằng kia có ghi "Dừng lại".'
        }
      ],

      clozes: [
        {
          before: 'あそこに 「{止|と}まれ」',
          answer: 'と',
          after: ' {書|か}いて あります。',
          distractors: ['を', 'が', 'に'],
          meaning: 'Ở đằng kia có ghi "Dừng lại".'
        },
        {
          before: 'あの {漢|かん}{字|じ}は ',
          answer: '{何|なん}',
          after: 'と {読|よ}むんですか。',
          distractors: ['どう', '{何|なに}を', 'どこ'],
          meaning: 'Chữ Hán kia đọc là gì vậy?'
        },
        {
          before: '{入|い}り{口|ぐち}に 「{禁|きん}{煙|えん}」と {書|か}いて ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'おきます', 'しまいます'],
          meaning: 'Ở lối vào có ghi "Cấm hút thuốc".'
        }
      ],
      title: 'Cách viết/đọc (〜と書いてあります)',
      explanation: 'Dùng と với {書|か}いてあります hoặc {読|よ}みます để nói cách viết/đọc.',

      examples: [
        {
          ja: 'あそこに「{止|と}まれ」と {書|か}いて あります。',
          meaning: 'Ở kia có viết "Tomare".'
        }
      ],
      answers: {
        examples: [
          {
            ja: 'あの {漢|かん}{字|じ}は {何|なん}と {読|よ}むんですか。',
            meaning: 'Chữ Hán kia đọc là gì?',

            dialogueGroup: 'qa-33-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '「いりぐち」と {読|よ}みます。',
            meaning: 'Đọc là "iriguchi".',

            dialogueGroup: 'qa-33-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',
      flashcardSentences: [
        {
          ja: '「{禁|きん}{煙|えん}」は たばこを {吸|す}うな という {意|い}{味|み}です。',
          meaning: '"Kin\'en" có nghĩa là cấm hút thuốc.'
        },
        {
          ja: 'この {漢|かん}{字|じ}は どういう {意|い}{味|み}ですか。',
          meaning: 'Chữ kanji này có nghĩa là gì?'
        }
      ],

      clozes: [
        {
          before: '「{立|たち}{入|いり}{禁|きん}{止|し}」は {入|はい}るな ',
          answer: 'という',
          after: ' {意|い}{味|み}です。',
          distractors: ['と', 'との', 'の'],
          meaning: '"Tachiiri kinshi" có nghĩa là không được vào.'
        },
        {
          before: 'この マークは ',
          answer: 'どういう',
          after: ' {意|い}{味|み}ですか。',
          distractors: ['どう', 'どの', 'どうして'],
          meaning: 'Ký hiệu này có nghĩa là gì?'
        },
        {
          before: '「{使|し}{用|よう}{中|ちゅう}」は いま {使|つか}って いる という ',
          answer: '{意|い}{味|み}',
          after: 'です。',
          distractors: ['こと', 'もの', 'よう'],
          meaning: '"Shiyouchuu" có nghĩa là đang có người dùng.'
        }
      ],
      title: 'Nghĩa (〜という意味です)',
      explanation: 'X は Y という {意|い}{味|み}です giải thích nghĩa.',

      examples: [
        {
          ja: '「{立|たち}{入|いり}{禁|きん}{止|し}」は {入|はい}るな という {意|い}{味|み}です。',
          meaning: '"Tachiiri kinshi" nghĩa là cấm vào.'
        }
      ],
      answers: {
        explanation: 'Hỏi nghĩa thì dùng どういう.',
        examples: [
          {
            ja: 'この マークは どういう {意|い}{味|み}ですか。',
            meaning: 'Ký hiệu này nghĩa là gì?',

            dialogueGroup: 'qa-33-4-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{洗|せん}{濯|たく}{機|き}で {洗|あら}える という {意|い}{味|み}です。',
            meaning: 'Nghĩa là giặt được bằng máy giặt.',

            dialogueGroup: 'qa-33-4-1',
            speaker: { name: '田中', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'Plain form + と {言|い}っていました',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは あした {来|こ}られないと {言|い}って いました。',
          meaning: 'Anh Tanaka nói ngày mai không đến được. (nhắn lại lời người đó dặn)'
        }
      ],

      clozes: [
        {
          before: 'グプタさんは いま {留|る}{守|す}',
          answer: 'だ',
          after: 'と {言|い}っていました。',
          distractors: ['な', 'です', 'の'],
          meaning: 'Anh Gupta nói là bây giờ anh ấy vắng nhà.'
        },
        {
          before:
            '{田|た}{中|なか}さんは あしたの {会|かい}{議|ぎ}に {出|しゅっ}{席|せき}しないと ',
          answer: '{言|い}っていました',
          after: '。',
          distractors: ['{言|い}いましょう', '{言|い}っていません', '{言|い}わないで'],
          meaning: 'Anh Tanaka nói là sẽ không dự cuộc họp ngày mai. (thuật lại lời người khác)'
        },
        {
          before: 'ミラーさんは 30{分|ぷん}ほど したら {戻|もど}る',
          answer: 'と',
          after: ' {言|い}っていました。',
          distractors: ['を', 'に', 'が'],
          meaning: 'Anh Miller nói là khoảng 30 phút nữa sẽ quay lại.'
        }
      ],
      title: 'Truyền lời (〜と言っていました)',
      explanation:
        'Thể thường + と{言|い}っていました nhắn lại cho người nghe lời người thứ ba đã nói. と{言|い}いました chỉ thuật lại ai đã nói gì, còn {言|い}っていました có thêm ý "tôi nhắn lại cho bạn".',

      examples: [
        {
          ja: 'グプタさんは いま {留|る}{守|す}だと {言|い}っていました。30{分|ぷん} ほど したら {戻|もど}るそうです。',
          meaning: 'Ông Gupta nói đang vắng, khoảng 30 phút nữa sẽ về.'
        }
      ]
    },
    {
      pattern: 'Plain form + と {伝|つた}えていただけませんか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんに {会|かい}{議|ぎ}は {3|さん}{時|じ}からだと {伝|つた}えて いただけませんか。',
          meaning: 'Anh có thể nhắn với anh Tanaka là cuộc họp bắt đầu lúc 3 giờ được không?'
        }
      ],

      clozes: [
        {
          before: '{渡|わた}{辺|なべ}さん',
          answer: 'に',
          after: ' あしたの パーティーは 6{時|じ}からだと {伝|つた}えていただけませんか。',
          distractors: ['を', 'が', 'で'],
          meaning:
            'Anh/chị nhắn giúp chị Watanabe là bữa tiệc ngày mai bắt đầu từ 6 giờ được không ạ?'
        },
        {
          before: '{会|かい}{議|ぎ}に {少|すこ}し {遅|おく}れると {伝|つた}えて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'もらいませんか', 'くれませんでしたか'],
          meaning: 'Anh/chị nhắn giúp là tôi sẽ đến họp muộn một chút được không ạ?'
        },
        {
          before: '「はい、わかりました。{伝|つた}えて ',
          answer: 'おきます',
          after: '。」',
          distractors: ['あります', 'しまいます', 'います'],
          meaning: 'Vâng, tôi hiểu rồi. Tôi sẽ nhắn lại.'
        }
      ],
      title: 'Nhờ chuyển lời (〜と伝えていただけませんか)',
      explanation: 'Dùng để lịch sự nhờ người nghe chuyển lời cho người khác.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみませんが、{渡|わた}{辺|なべ}さんに あしたの パーティーは 6{時|じ}からだと {伝|つた}えていただけませんか。',
            meaning:
              'Xin lỗi, anh/chị nhắn chị Watanabe bữa tiệc ngày mai bắt đầu từ 6 giờ được không?',

            dialogueGroup: 'qa-33-6-1',
            speaker: { name: '高橋', gender: 'male' }
          },
          {
            ja: 'はい、わかりました。{伝|つた}えて おきます。',
            meaning: 'Vâng, tôi hiểu rồi. Tôi sẽ nhắn lại.',

            dialogueGroup: 'qa-33-6-1',
            speaker: { name: '林', gender: 'female' }
          }
        ]
      }
    }
  ]
};
