import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 50 (kenjougo I/II, お/ご します, special humble verbs). */
export const n4Lesson50: Lesson = {
  id: 'lesson-50',
  number: 50,
  title: { vi: 'Để tôi xách giúp túi cho ạ' },
  focus: {
    vi: 'Hạ thấp hành động của mình bằng お/ご 〜 します, động từ khiêm nhường đặc biệt, và 謙譲語 II như 参る, 申す.'
  },
  vocab: [
    {
      word: '{参|まい}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi, đến (khiêm nhường ngữ của いきます, きます)' }
    },
    {
      word: 'おります',
      partOfSpeech: 'verb',
      meaning: { vi: 'ở (khiêm nhường ngữ của います)' }
    },
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ăn, uống, nhận (khiêm nhường ngữ của たべます, のみます, もらいます)' }
    },
    {
      word: '{申|もう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nói, tên là ~ (khiêm nhường ngữ của いいます)' }
    },
    {
      word: 'いたします',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm (khiêm nhường ngữ của します)' }
    },
    {
      word: '{拝|はい}{見|けん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'xem (khiêm nhường ngữ của みます)' }
    },
    {
      word: '{存|ぞん}じます',
      partOfSpeech: 'verb',
      meaning: { vi: 'biết (khiêm nhường ngữ của しります)' }
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'hỏi, đến thăm (khiêm nhường ngữ của ききます, いきます)' }
    },
    {
      word: 'お{目|め}に かかります',
      partOfSpeech: 'verb',
      meaning: { vi: 'gặp (khiêm nhường ngữ của あいます)' }
    },
    {
      word: 'いれます',
      partOfSpeech: 'verb',
      meaning: { vi: 'pha [cà phê]' }
    },
    {
      word: '{用|よう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chuẩn bị sẵn' }
    },
    {
      word: '{私|わたくし}',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'tôi (khiêm nhường ngữ của わたし)' }
    },
    {
      word: 'ガイド',
      partOfSpeech: 'noun',
      meaning: { vi: 'guide - hướng dẫn viên du lịch' }
    },
    {
      word: 'メールアドレス',
      partOfSpeech: 'noun',
      meaning: { vi: 'mail address - địa chỉ email' }
    },
    {
      word: 'スケジュール',
      partOfSpeech: 'noun',
      meaning: { vi: 'schedule - lịch làm việc' }
    },
    {
      word: 'さ{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tuần sau nữa' }
    },
    {
      word: 'さ{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tháng sau nữa' }
    },
    {
      word: 'さ{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'năm sau nữa' }
    },
    {
      word: '{初|はじ}めに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'trước hết, đầu tiên' }
    },
    {
      word: '{緊|きん}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'hồi hộp' }
    },
    {
      word: '{賞|しょう}{金|きん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền thưởng' }
    },
    {
      word: 'きりん',
      partOfSpeech: 'noun',
      meaning: { vi: 'hươu cao cổ' }
    },
    {
      word: 'ころ',
      partOfSpeech: 'noun',
      meaning: { vi: 'lúc, thời (nhỏ ~)' }
    },
    {
      word: '{叶|かな}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'thành hiện thực [mơ ước ~]' }
    },
    {
      word: '{応|おう}{援|えん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'động viên' }
    },
    {
      word: '{心|こころ}から',
      partOfSpeech: 'adverb',
      meaning: { vi: 'từ đáy lòng' }
    },
    {
      word: '{感|かん}{謝|しゃ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'cảm ơn' }
    },
    {
      word: 'お{礼|れい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cảm ơn, lời cảm ơn' }
    },
    {
      word: '{迷|めい}{惑|わく}を かけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm phiền' }
    },
    {
      word: '{生|い}かします',
      partOfSpeech: 'verb',
      meaning: { vi: 'phát huy' }
    }
  ],
  phrases: [
    {
      word: 'お{元|げん}{気|き}で いらっしゃいますか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị có khỏe không ạ? (kính ngữ của お元気ですか)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson50-speech',
      title: { vi: 'Cảm ơn từ đáy lòng' },
      speakers: [
        { id: 'host', name: '司会', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: '{優|ゆう}{勝|しょう} おめでとう ございます。スピーチ、とても よかったです。',
          meaning: {
            vi: 'Xin chúc mừng anh đã giành giải nhất. Bài nói chuyện của anh rất tuyệt vời.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。',
          meaning: { vi: 'Cảm ơn anh.' }
        },
        {
          speakerId: 'host',
          ja: 'その とき、{緊|きん}{張|ちょう}しましたか。',
          meaning: { vi: 'Lúc đó anh có hồi hộp lắm không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、とても {緊|きん}{張|ちょう}しました。',
          meaning: { vi: 'Có, tôi đã rất hồi hộp.' }
        },
        {
          speakerId: 'host',
          ja: '{練|れん}{習|しゅう}は {大|たい}{変|へん} でしたか。',
          meaning: { vi: 'Anh luyện tập có vất vả không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{仕|し}{事|ごと}が {忙|いそが}しいので、あまり {時|じ}{間|かん}が ありませんでした。',
          meaning: { vi: 'Vâng. Vì công việc bận nên không có mấy thời gian để luyện tập.' }
        },
        {
          speakerId: 'host',
          ja: '{賞|しょう}{金|きん}は {何|なに}に {使|つか}いますか。',
          meaning: { vi: 'Anh sẽ dùng tiền thưởng vào việc gì?' }
        },
        {
          speakerId: 'miller',
          ja: 'ええと…… {動|どう}{物|ぶつ}が {好|す}きで、{小|ちい}さい ころから アフリカへ {行|い}きたいと {思|おも}っていました。',
          meaning: { vi: 'À... Tôi thích động vật, và từ nhỏ tôi đã mơ ước được đi châu Phi.' }
        },
        {
          speakerId: 'host',
          ja: 'アフリカへ {行|い}かれるんですね。',
          meaning: { vi: 'Thế là anh sẽ đi châu Phi à?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{自|し}{然|ぜん}の {中|なか}で きりんや ゾウを {見|み}たいです。',
          meaning: {
            vi: 'Vâng. Tôi muốn được ngắm hươu cao cổ và voi trong khung cảnh thiên nhiên ở châu Phi.'
          }
        },
        {
          speakerId: 'host',
          ja: '{子|こ}どもの ころの {夢|ゆめ}が {叶|かな}いますね。',
          meaning: { vi: 'Ước mơ thời nhỏ của anh sẽ trở thành hiện thực nhỉ.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。とても うれしいです。{心|こころ}から {応|おう}{援|えん}して くださった {皆|みな}さんに {感|かん}{謝|しゃ} いたします。ありがとう ございました。',
          meaning: {
            vi: 'Vâng. Tôi rất vui. Từ đáy lòng mình tôi xin cảm ơn tất cả mọi người đã động viên tôi. Xin cảm ơn mọi người.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      flashcardSentences: [
        {
          ja: '{荷|に}{物|もつ}を お{持|も}ち します。',
          meaning: { vi: 'Để tôi mang hành lý giúp ạ. (khiêm nhường)' }
        }
      ],
      clozes: [
        {
          before: '{江|え}{戸|ど}{東|とう}{京|きょう}{博|はく}{物|ぶつ}{館|かん}へ ',
          answer: 'ご',
          after: '{案|あん}{内|ない}します。',
          distractors: ['お', 'おご', 'おん'],
          meaning: { vi: 'Tôi xin dẫn quý khách đến bảo tàng Edo-Tokyo. (khiêm nhường)' }
        },
        {
          before: '{重|おも}そうですね。お',
          answer: '{持|も}ち',
          after: ' しましょうか。',
          distractors: ['{持|も}って', '{持|も}つ', '{持|も}た'],
          meaning: { vi: 'Trông nặng nhỉ. Để tôi xách giúp nhé? (khiêm nhường)' }
        },
        {
          before: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'ください', 'されます'],
          meaning: { vi: 'Trước tiên, tôi xin giải thích lịch trình hôm nay. (khiêm nhường)' }
        }
      ],
      highlights: ['お', 'ご', 'し'],
      title: { vi: 'Khiêm nhường ngữ I (お/ご 〜 します)' },
      explanation: {
        vi: '{謙|けん}{譲|じょう}{語|ご} I hạ thấp hành động của mình với người nghe: nhóm I/II dùng お + thân ます + します, nhóm III dùng ご + danh từ + します. Không dùng với thân một âm tiết (みます) hoặc động từ có dạng khiêm nhường riêng. Một số nhóm III dùng お ({電|でん}{話|わ}します, {約|やく}{束|そく}します).'
      },

      examples: [
        {
          ja: '{江|え}{戸|ど}{東|とう}{京|きょう} {博|はく}{物|ぶつ}{館|かん}へ ご{案|あん}{内|ない}します。',
          meaning: { vi: 'Chúng tôi sẽ dẫn các vị đến Bảo tàng Edo-Tokyo.' }
        },
        {
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。',
          meaning: { vi: 'Trước hết, tôi sẽ giải thích lịch làm việc hôm nay.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{重|おも}そうですね。お{持|も}ち しましょうか。',
            meaning: { vi: 'Trông có vẻ nặng quá nhỉ. Để tôi mang giúp anh/chị nhé?' },

            dialogueGroup: 'qa-50-1-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: { vi: 'Cảm ơn anh. Nhờ anh vậy.' },

            dialogueGroup: 'qa-50-1-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'Special humble verbs',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}の {写|しゃ}{真|しん}を {拝|はい}{見|けん}しました。',
          meaning: { vi: 'Tôi đã được xem ảnh của thầy. (khiêm nhường)' }
        },
        {
          ja: 'あした {先|せん}{生|せい}の お{宅|たく}に {伺|うかが}います。',
          meaning: { vi: 'Ngày mai tôi sẽ đến thăm nhà thầy. (khiêm nhường)' }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}の {奥|おく}{様|さま}に お{目|め}に ',
          answer: 'かかりました',
          after: '。',
          distractors: ['なりました', 'いたしました', 'いらっしゃいました'],
          meaning: { vi: 'Tôi đã được gặp phu nhân giám đốc. (khiêm nhường)' }
        },
        {
          before: 'あした {手|て}{伝|つだ}いに ',
          answer: '{伺|うかが}います',
          after: '。',
          distractors: ['いらっしゃいます', 'おいでに なります', '{召|め}し{上|あ}がります'],
          meaning: { vi: 'Ngày mai tôi sẽ đến giúp ạ. (khiêm nhường)' }
        },
        {
          before: '{先|せん}{生|せい}の {本|ほん}を ',
          answer: '{拝|はい}{見|けん}しました',
          after: '。',
          distractors: [
            'ご{覧|らん}に なりました',
            '{見|み}られました',
            'お{見|み}えに なりました'
          ],
          meaning: { vi: 'Tôi đã được xem sách của thầy. (khiêm nhường)' }
        }
      ],
      highlights: ['目', 'かか', '伺', '拝', '存'],
      title: { vi: 'Động từ khiêm nhường đặc biệt' },
      explanation: {
        vi: 'Một số động từ có dạng khiêm nhường riêng: あいます→お{目|め}にかかります, いきます/きます/ききます→{伺|うかが}います, みます→{拝|はい}{見|けん}します, しります→{存|ぞん}じます, たべます/のみます/もらいます→いただきます.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}の {奥|おく}{様|さま}に お{目|め}に かかりました。',
          meaning: { vi: 'Tôi đã gặp vợ giám đốc.' }
        },
        {
          ja: 'あした {手|て}{伝|つだ}いに {伺|うかが}います。',
          meaning: { vi: 'Ngày mai tôi sẽ đến giúp ạ.' }
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {東|とう}{京|きょう}に {住|す}んで おります。',
          meaning: { vi: 'Tôi sống ở Tokyo ạ. (khiêm nhường)' }
        },
        {
          ja: '{私|わたし}は ミラーと {申|もう}します。',
          meaning: { vi: 'Tôi tên là Miller. (khiêm nhường)' }
        },
        {
          ja: '{来|らい}{週|しゅう} {東|とう}{京|きょう}へ {参|まい}ります。',
          meaning: { vi: 'Tuần sau tôi sẽ đi đến Tokyo. (khiêm nhường)' }
        }
      ],

      clozes: [
        {
          before: 'わたくしは ミラーと ',
          answer: '{申|もう}します',
          after: '。',
          distractors: ['おっしゃいます', '{言|い}われます', 'いたします'],
          meaning: { vi: 'Tôi tên là Miller. (khiêm nhường)' }
        },
        {
          before: 'アメリカから ',
          answer: '{参|まい}りました',
          after: '。',
          distractors: ['いらっしゃいました', '{来|こ}られました', 'おいでに なりました'],
          meaning: { vi: 'Tôi đến từ Mỹ. (khiêm nhường)' }
        },
        {
          before: '{父|ちち}は いま {大|おお}{阪|さか}に ',
          answer: 'おります',
          after: '。',
          distractors: ['いらっしゃいます', 'ございます', 'まいります'],
          meaning: { vi: 'Bố tôi hiện đang ở Osaka. (khiêm nhường)' }
        }
      ],
      highlights: ['参', '申', 'いた', 'おり'],
      title: { vi: 'Khiêm nhường ngữ II (参る, 申す)' },
      explanation: {
        vi: '{謙|けん}{譲|じょう}{語|ご} II mô tả lịch sự hành vi của bản thân với người nghe: いきます/きます→{参|まい}ります, いいます→{申|もう}します, します→いたします, います→おります. Dùng khi nói về mình với người cần kính trọng.'
      },

      examples: [
        { ja: 'わたくしは ミラーと {申|もう}します。', meaning: { vi: 'Tôi tên là Miller.' } },
        { ja: 'アメリカから {参|まい}りました。', meaning: { vi: 'Tôi đến từ Mỹ.' } },
        { ja: '{失|しつ}{礼|れい} いたします。', meaning: { vi: 'Xin phép ạ.' } }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson50-thanks',
      title: { vi: 'Thư cảm ơn' },
      titleJa: 'お{礼|れい}の {手|て}{紙|がみ}',

      lines: [
        {
          ja: '{皆|みな}{様|さま}、お{元|げん}{気|き}で いらっしゃいますか。',
          meaning: { vi: 'Kính gửi mọi người, mọi người vẫn khỏe chứ ạ?' }
        },
        {
          ja: '{先|せん}{月|げつ} {日|に}{本|ほん}で {研|けん}{修|しゅう}を した とき、{大|たい}{変|へん} お{世|せ}{話|わ}に なりました。',
          meaning: {
            vi: 'Tháng trước khi thực tập ở Nhật, tôi đã được mọi người giúp đỡ rất nhiều.'
          }
        },
        {
          ja: '{工|こう}{場|じょう}を ご{案|あん}{内|ない} いただいて、たくさんの ことを {学|まな}びました。',
          meaning: {
            vi: 'Được mọi người dẫn đi tham quan nhà máy, tôi đã học được rất nhiều điều.'
          }
        },
        {
          ja: 'さ{来|らい}{週|しゅう}、{出|しゅっ}{張|ちょう}で また {東|とう}{京|きょう}へ {参|まい}ります。',
          meaning: { vi: 'Tuần sau nữa tôi sẽ lại đến Tokyo công tác.' }
        },
        {
          ja: 'その {時|とき}、ぜひ ごあいさつに {伺|うかが}いたいと {思|おも}っております。',
          meaning: { vi: 'Khi đó tôi rất mong được đến chào hỏi mọi người.' }
        },
        {
          ja: '{心|こころ}から お{礼|れい}を {申|もう}し{上|あ}げます。',
          meaning: { vi: 'Xin chân thành cảm ơn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Tháng trước người viết đã làm gì ở Nhật?' },
          ja: 'この {人|ひと}は {先|せん}{月|げつ} {日|に}{本|ほん}で {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Thực tập' },
              ja: '{研|けん}{修|しゅう}'
            },
            {
              id: 'b',
              label: { vi: 'Du lịch' },
              ja: '{旅|りょ}{行|こう}'
            },
            {
              id: 'c',
              label: { vi: 'Đám cưới' },
              ja: '{結|けっ}{婚|こん}{式|しき}'
            },
            {
              id: 'd',
              label: { vi: 'Chuyển nhà' },
              ja: '{引|ひ}っ{越|こ}し'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Tuần sau nữa người viết sẽ làm gì?' },
          ja: 'さ{来|らい}{週|しゅう} {何|なに}を する {予|よ}{定|てい}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Đến Tokyo công tác' },
              ja: '{出|しゅっ}{張|ちょう}で {東|とう}{京|きょう}へ {行|い}く'
            },
            {
              id: 'b',
              label: { vi: 'Về nước' },
              ja: '{国|くに}へ {帰|かえ}る'
            },
            {
              id: 'c',
              label: { vi: 'Xây nhà máy' },
              ja: '{工|こう}{場|じょう}を {作|つく}る'
            },
            {
              id: 'd',
              label: { vi: 'Kết hôn' },
              ja: '{結|けっ}{婚|こん}する'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'steps',
      title: { vi: 'Cách viết trên phong bì và bưu thiếp' },
      intro: {
        vi: '封筒・はがきのあて名 - cách viết tên và địa chỉ người nhận trên phong bì và bưu thiếp.'
      },
      steps: [
        {
          text: {
            vi: 'Mặt trước viết mã bưu điện (trong ô đỏ), địa chỉ, và họ tên người nhận kèm 様.'
          }
        },
        {
          text: { vi: 'Mặt sau viết địa chỉ và tên người gửi.' }
        },
        {
          text: { vi: 'Trên bưu thiếp gửi thầy cô của mình, dùng 先生 thay cho 様 sau tên.' }
        }
      ]
    },
    {
      kind: 'address',
      title: { vi: 'Mẫu địa chỉ người nhận' },
      intro: { vi: 'Thư viết từ trên xuống ở mặt trước, mã bưu điện ghi trong ô đỏ.' },
      sample: {
        ja: '〒530-0001\n{大|おお}{阪|さか}{府|ふ}{大|おお}{阪|さか}{市|し}{北|きた}{区|く}{梅|うめ}{田|だ}5-7-15\n{松|まつ}{本|もと} {正|ただし} {様|さま}'
      },
      parts: [
        { label: { vi: 'Mã bưu điện' }, ja: '〒530-0001' },
        {
          label: { vi: 'Tỉnh' },
          ja: '{大|おお}{阪|さか}{府|ふ}'
        },
        {
          label: { vi: 'Thành phố' },
          ja: '{大|おお}{阪|さか}{市|し}'
        },
        {
          label: { vi: 'Quận' },
          ja: '{北|きた}{区|く}'
        },
        {
          label: { vi: 'Khu phố' },
          ja: '{梅|うめ}{田|だ}5-7-15'
        },
        {
          label: { vi: 'Họ tên + 様' },
          ja: '{松|まつ}{本|もと} {正|ただし} {様|さま}'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{江|え}{戸|ど}{東|とう}{京|きょう} {博|はく}{物|ぶつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Bảo tàng Edo Tokyo' }
        },
        {
          word: 'ミュンヘン',
          partOfSpeech: 'noun',
          meaning: { vi: 'München (Đức)' }
        }
      ]
    }
  ]
};
