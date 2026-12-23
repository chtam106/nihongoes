import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 46 (V ところです, V-た ばかり, はずです). */
export const n4Lesson46: Lesson = {
  id: 'lesson-46',
  number: 46,
  title: {
    en: 'I just got home',
    vi: 'Tôi vừa mới về đến nhà'
  },
  focus: {
    en: 'Say something is about to happen, in progress, or just finished with V ところです, that it just happened with V-た ばかり, and that something is expected with はずです.',
    vi: 'Nói sắp xảy ra, đang diễn ra hoặc vừa xong với V ところです, vừa mới với V-た ばかり, và chắc là với はずです.'
  },
  vocab: [
    {
      word: '{渡|わた}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to hand over', vi: 'đưa, trao' }
    },
    {
      word: '{帰|かえ}って {来|き}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to come back, to return', vi: 'trở về' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to leave, to depart [バスが～: a bus]',
        vi: 'xuất phát, rời bến [xe buýt ~]'
      }
    },
    {
      word: '{届|とど}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to be delivered [荷物が～: a package]', vi: 'đến, được giao [hành lý ~]' }
    },
    {
      word: '{入|にゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to enter [大学に～: a university]', vi: 'nhập học [đại học ~]' }
    },
    {
      word: '{卒|そつ}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to graduate [大学を～: from a university]', vi: 'tốt nghiệp [đại học ~]' }
    },
    {
      word: '{焼|や}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to bake, to grill, to roast', vi: 'nướng, quay, đốt' }
    },
    {
      word: '{焼|や}けます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be baked/burned [パンが～/肉が～: bread/meat]',
        vi: 'nướng chín, cháy [bánh mì ~ / thịt ~]'
      }
    },
    {
      word: '{留|る}{守|す}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'absence from home', vi: 'vắng nhà, đi vắng' }
    },
    {
      word: '{宅|たく}{配|はい}{便|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'home delivery service', vi: 'dịch vụ chuyển phát tận nhà' }
    },
    {
      word: '{原|げん}{因|いん}',
      partOfSpeech: 'noun',
      meaning: { en: 'cause, reason', vi: 'nguyên nhân' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: { en: 'this way, here, I (polite)', vi: 'phía tôi, đây, tôi (kính ngữ)' }
    },
    {
      word: '～の {所|ところ}',
      partOfSpeech: 'expression',
      meaning: { en: 'around ~, near ~', vi: 'chỗ ~, gần ~' }
    },
    {
      word: '{半|はん}{年|とし}',
      partOfSpeech: 'noun',
      meaning: { en: 'half a year', vi: 'nửa năm' }
    },
    {
      word: 'ちょうど',
      partOfSpeech: 'adverb',
      meaning: { en: 'exactly, just', vi: 'vừa đúng, đúng' }
    },
    {
      word: 'たった{今|いま}',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'just now (with past tense for something just completed)',
        vi: 'vừa mới (dùng với thể quá khứ, biểu thị vừa hoàn thành)'
      }
    },
    {
      word: 'ガスサービスセンター',
      partOfSpeech: 'noun',
      meaning: { en: 'gas service center', vi: 'gas service center - trung tâm dịch vụ ga' }
    },
    {
      word: 'ガスレンジ',
      partOfSpeech: 'noun',
      meaning: { en: 'gas stove', vi: 'gas range - bếp ga' }
    },
    {
      word: '{具|ぐ}{合|あい}',
      partOfSpeech: 'noun',
      meaning: { en: 'condition, state', vi: 'tình trạng, trạng thái' }
    },
    {
      word: '{向|む}かいます',
      partOfSpeech: 'verb',
      meaning: { en: 'to head for, to go toward', vi: 'hướng tới, đi về phía' }
    },
    {
      word: 'ついて います',
      partOfSpeech: 'verb',
      meaning: { en: 'to be attached, to be on (a light)', vi: 'được gắn, đang bật (đèn)' }
    },
    {
      word: '{床|ゆか}',
      partOfSpeech: 'noun',
      meaning: { en: 'floor', vi: 'sàn nhà' }
    },
    {
      word: '{転|ころ}びます',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall down', vi: 'ngã' }
    },
    {
      word: 'ベル',
      partOfSpeech: 'noun',
      meaning: { en: 'doorbell', vi: 'bell - chuông cửa' }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to ring, to sound (a bell, a phone)', vi: 'reo, kêu (chuông, điện thoại)' }
    },
    {
      word: '{慌|あわ}てて',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adjective' },
      meaning: { en: 'hurriedly, in a panic', vi: 'vội vàng, hoảng hốt' }
    },
    {
      word: '{順|じゅん}{番|ばん}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'in order', vi: 'theo thứ tự' }
    },
    {
      word: '{出|で}{来|き}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: { en: 'event, incident', vi: 'sự việc' }
    }
  ],
  phrases: [
    {
      word: '{申|もう}し{訳|わけ}ありません。',
      partOfSpeech: 'expression',
      meaning: { en: 'I am sorry.', vi: 'Xin lỗi.' }
    },
    {
      word: 'どちら{様|さま}でしょうか。',
      partOfSpeech: 'expression',
      meaning: { en: 'May I ask who is calling?', vi: 'Ai đấy ạ?' }
    },
    {
      word: 'お{待|ま}たせしました。',
      partOfSpeech: 'expression',
      meaning: { en: 'Sorry to keep you waiting.', vi: 'Xin lỗi đã bắt anh/chị chờ lâu.' }
    },
    {
      word: '{今|いま} いいですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Is now a good time?', vi: 'Bây giờ có nói chuyện được không?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson46-gas',
      title: { en: 'They fixed it last week, but...', vi: 'Tuần trước mới sửa, vậy mà...' },
      speakers: [
        { id: 'staff', name: '係員', gender: 'male' },
        { id: 'thawaphon', name: 'タワポン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ガスサービスセンターです。',
          meaning: { en: 'Gas service center.', vi: 'Trung tâm dịch vụ ga nghe đây ạ.' }
        },
        {
          speakerId: 'thawaphon',
          ja: 'すみません。うちの ガスレンジの {具|ぐ}{合|あい}が {悪|わる}いんですが……',
          meaning: {
            en: 'Excuse me. Our gas stove is not working properly...',
            vi: 'Xin lỗi, cái bếp ga nhà tôi bị trục trặc...'
          }
        },
        {
          speakerId: 'staff',
          ja: 'どんな {具|ぐ}{合|あい}ですか。',
          meaning: { en: 'What seems to be wrong?', vi: 'Cụ thể như thế nào ạ?' }
        },
        {
          speakerId: 'thawaphon',
          ja: '{先|せん}{週|しゅう} {修|しゅう}{理|り}して もらった ばかり なのに、{火|ひ}が つきません。{危|あぶ}ない ので、すぐ {来|き}て ください。',
          meaning: {
            en: 'We just had it repaired last week, yet the flame will not light. It is dangerous, so please come right away.',
            vi: 'Tuần trước mới nhờ sửa thế mà lửa không lên. Nguy hiểm nên nhờ các anh đến ngay.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'かしこまりました。5{時|じ}ごろ {向|む}かいます。お{名|な}{前|まえ}と {住|じゅう}{所|しょ}を {教|おし}えて ください。',
          meaning: {
            en: 'Certainly. We will head over around five. Please tell me your name and address.',
            vi: 'Vâng ạ. Khoảng 5 giờ chúng tôi sẽ đến. Xin cho biết tên và địa chỉ.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'もしもし。5{時|じ}に {来|く}る はず だったんですが、まだ {来|き}ません。',
          meaning: {
            en: 'Hello. They were supposed to come at five, but they still have not arrived.',
            vi: 'A-lô, đáng lẽ 5 giờ người ta đến, thế mà vẫn chưa thấy đến.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{申|もう}し{訳|わけ}ありません。お{名|な}{前|まえ}を {教|おし}えて ください。',
          meaning: {
            en: 'I am sorry. Please tell me your name.',
            vi: 'Xin lỗi. Anh cho tôi xin tên.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'タワポンです。',
          meaning: { en: 'This is Thawaphon.', vi: 'Tôi là Thawaphon.' }
        },
        {
          speakerId: 'staff',
          ja: 'お{待|ま}たせしました。{今|いま} {向|む}かっている ところです。あと 10{分|ぷん} お{待|ま}ち ください。',
          meaning: {
            en: 'Sorry for the wait. We are on our way now. Please wait another ten minutes.',
            vi: 'Xin lỗi vì để anh chờ. Bây giờ nhân viên đang trên đường đến. Xin đợi thêm 10 phút nữa.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-る/ている/た ところです',
      flashcardSentences: [
        {
          ja: '{今|いま} ご{飯|はん}を {食|た}べて いる ところです。',
          meaning: {
            en: "I'm in the middle of eating right now. (stress being right in the middle of it)",
            vi: 'Bây giờ tôi đang ăn cơm. (nhấn mạnh đang ngay giữa lúc làm)'
          }
        },
        {
          ja: 'これから {出|で}かける ところです。',
          meaning: {
            en: "I'm just about to go out. (about to start)",
            vi: 'Tôi chuẩn bị ra ngoài đây. (sắp làm ngay)'
          }
        },
        {
          ja: '{今|いま} {家|うち}に {帰|かえ}った ところです。',
          meaning: {
            en: "I've just got home. (this very moment)",
            vi: 'Tôi vừa về đến nhà. (ngay lúc vừa xong)'
          }
        }
      ],
      clozes: [
        {
          before: '{会|かい}{議|ぎ}は これから ',
          answer: '{始|はじ}める',
          after: ' ところです。',
          distractors: ['{始|はじ}めた', '{始|はじ}めている', '{始|はじ}めて'],
          meaning: { en: 'The meeting is just about to start.', vi: 'Cuộc họp sắp bắt đầu đây.' }
        },
        {
          before: '{今|いま} {原|げん}{因|いん}を ',
          answer: '{調|しら}べている',
          after: ' ところです。',
          distractors: ['{調|しら}べる', '{調|しら}べた', '{調|しら}べて'],
          meaning: {
            en: "I'm looking into the cause right now.",
            vi: 'Bây giờ tôi đang tìm hiểu nguyên nhân.'
          }
        },
        {
          before: 'たった{今|いま} ',
          answer: '{帰|かえ}った',
          after: ' ところです。',
          distractors: ['{帰|かえ}る', '{帰|かえ}っている', '{帰|かえ}って'],
          meaning: { en: 'I have just got home.', vi: 'Tôi vừa mới về đến nhà.' }
        }
      ],
      highlights: ['ところ'],
      title: {
        en: 'About to / in progress / just done (V ところです)',
        vi: 'Sắp / đang / vừa xong (V ところです)'
      },
      explanation: {
        en: 'V-る ところです = about to do; V-ている ところです = in the middle of doing; V-た ところです = just finished. ところ literally means "point/ stage".',
        vi: 'V-る ところです là sắp làm, V-ている ところです là đang làm dở, V-た ところです là vừa làm xong. ところ nghĩa là "giai đoạn/lúc".'
      },

      examples: [
        {
          ja: '{会|かい}{議|ぎ}は これから {始|はじ}める ところです。',
          meaning: {
            en: 'The meeting is about to start now.',
            vi: 'Cuộc họp sắp bắt đầu bây giờ.'
          }
        },
        {
          ja: '{今|いま} {電|でん}{車|しゃ}に {乗|の}っている ところです。',
          meaning: {
            en: 'I am getting on the train right now.',
            vi: 'Bây giờ tôi đang chuẩn bị lên tàu.'
          }
        },
        {
          ja: '{原|げん}{因|いん}を {調|しら}べている ところです。',
          meaning: { en: 'I am checking the cause now.', vi: 'Bây giờ tôi đang xem nguyên nhân.' }
        },
        {
          ja: 'たった{今|いま} {帰|かえ}った ところです。',
          meaning: { en: 'I just got back.', vi: 'Tôi vừa mới về xong.' }
        }
      ]
    },
    {
      pattern: 'V-た ばかり',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}に {来|き}た ばかりです。',
          meaning: { en: "I've only just come to Japan.", vi: 'Tôi vừa mới đến Nhật.' }
        }
      ],
      clozes: [
        {
          before: '3{月|がつ}に {大|だい}{学|がく}を ',
          answer: '{卒|そつ}{業|ぎょう}した',
          after: ' ばかりです。',
          distractors: [
            '{卒|そつ}{業|ぎょう}する',
            '{卒|そつ}{業|ぎょう}して',
            '{卒|そつ}{業|ぎょう}し'
          ],
          meaning: {
            en: 'I just graduated from university in March.',
            vi: 'Tôi vừa mới tốt nghiệp đại học hồi tháng 3.'
          }
        },
        {
          before: '{先|せん}{月|げつ} {会|かい}{社|しゃ}に {入|はい}った ばかり',
          answer: 'なので',
          after: '、まだ よく わかりません。',
          distractors: ['ので', 'だので', 'なのに'],
          meaning: {
            en: "I only joined the company last month, so I don't know much yet.",
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa rõ lắm.'
          }
        },
        {
          before: '{先|せん}{週|しゅう} {買|か}った ',
          answer: 'ばかり',
          after: ' なのに、もう {壊|こわ}れました。',
          distractors: ['ところ', 'はず', 'つもり'],
          meaning: {
            en: 'I bought it only last week, but it is already broken.',
            vi: 'Mới mua tuần trước vậy mà đã hỏng rồi.'
          }
        }
      ],
      highlights: ['ばかり'],
      title: { en: 'Just did (V-た ばかり)', vi: 'Vừa mới làm (V-た ばかり)' },
      explanation: {
        en: 'V-た ばかり shows something happened a short time ago and the state still feels fresh.',
        vi: 'V-た ばかり cho thấy việc vừa mới xảy ra và trạng thái còn mới.'
      },
      examples: [
        {
          ja: '3{月|げつ}に {大|だい}{学|がく}を {卒|そつ}{業|ぎょう}した ばかりです。',
          meaning: {
            en: 'I just graduated from university in March.',
            vi: 'Tôi vừa mới tốt nghiệp đại học vào tháng 3.'
          }
        },
        {
          ja: '{先|せん}{月|げつ} {会|かい}{社|しゃ}に {入|はい}った ばかり なので、まだ よく わかりません。',
          meaning: {
            en: 'I just joined the company last month, so I still do not understand everything.',
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa nắm được hết.'
          }
        },
        {
          ja: '{先|せん}{週|しゅう} {買|か}った ばかり なのに、もう {壊|こわ}れました。',
          meaning: {
            en: 'I just bought it last week, yet it already broke.',
            vi: 'Tôi mới mua tuần trước, thế mà đã hỏng rồi.'
          }
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} はずです',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは もう {家|いえ}に {着|つ}いた はずです。',
          meaning: {
            en: 'Mr. Tanaka should be home by now. (sure, based on evidence)',
            vi: 'Chắc chắn anh Tanaka đã về đến nhà rồi. (chắc chắn dựa trên căn cứ)'
          }
        },
        {
          ja: '{田|た}{中|なか}さんが {遅|おく}れる はずが ありません。',
          meaning: {
            en: "There's no way Mr. Tanaka will be late. (sure, based on what you know)",
            vi: 'Anh Tanaka không thể nào đến muộn được. (chắc chắn dựa trên căn cứ)'
          }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは {会|かい}{議|ぎ}{室|しつ}に いる ',
          answer: 'はず',
          after: 'です。',
          distractors: ['ばかり', 'ところ', 'つもり'],
          meaning: {
            en: 'Mr. Miller should be in the meeting room. (a reasoned guess)',
            vi: 'Anh Miller chắc chắn đang ở phòng họp. (suy luận có căn cứ)'
          }
        },
        {
          before: 'さっき {駅|えき}から {電|でん}{話|わ}が あった から、もうすぐ ',
          answer: '{着|つ}く',
          after: ' はずです。',
          distractors: ['{着|つ}きます', '{着|つ}いて', '{着|つ}き'],
          meaning: {
            en: 'There was a call from the station a moment ago, so he should arrive soon.',
            vi: 'Lúc nãy có điện thoại từ ga gọi đến nên chắc là sắp tới rồi.'
          }
        },
        {
          before: 'きょうは {日|にち}{曜|よう}{日|び}だから、{銀|ぎん}{行|こう}は {休|やす}み',
          answer: 'の',
          after: ' はずです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            en: "It's Sunday, so the bank should be closed.",
            vi: 'Hôm nay là chủ nhật nên chắc ngân hàng nghỉ.'
          }
        }
      ],
      highlights: ['はず'],
      title: { en: 'Should be, expected to (はずです)', vi: 'Chắc là, lẽ ra (はずです)' },
      explanation: {
        en: 'Plain form + はずです expresses a logical expectation based on evidence. Negative: はずがありません / はずが ない.',
        vi: 'Thể thường + はずです: chắc chắn là, lẽ ra là. Người nói suy ra từ căn cứ có sẵn. Phủ định: はずがありません / はずが ない.'
      },
      examples: [
        {
          ja: 'ミラーさんは {会|かい}{議|ぎ}{室|しつ}に いる はずです。',
          meaning: {
            en: 'Mr. Miller should be in the meeting room.',
            vi: 'Anh Miller chắc chắn là có ở phòng họp.'
          }
        },
        {
          ja: 'さっき {駅|えき}から {電|でん}{話|わ}が あった から、もうすぐ {着|つ}く はずです。',
          meaning: {
            en: 'He called from the station earlier, so he should arrive soon.',
            vi: 'Lúc nãy anh ấy gọi từ ga, nên chắc chắn sẽ đến ngay bây giờ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson46-bell',
      title: { en: 'When the doorbell rang', vi: 'Khi chuông cửa reo' },
      titleJa: 'ベルが {鳴|な}った とき',

      lines: [
        {
          ja: 'きのうの {夕|ゆう}{方|がた}、{宅|たく}{配|はい}{便|びん}が {届|とど}く はずでした。',
          meaning: {
            en: 'A parcel was supposed to arrive yesterday evening.',
            vi: 'Chiều tối hôm qua đáng lẽ hàng chuyển phát sẽ đến.'
          }
        },
        {
          ja: 'でも、6{時|じ}に なっても {来|き}ませんでした。',
          meaning: {
            en: 'But even at six it had not come.',
            vi: 'Nhưng đến 6 giờ vẫn chưa thấy đến.'
          }
        },
        {
          ja: 'シャワーを {浴|あ}びて いる ところに、{玄|げん}{関|かん}の ベルが {鳴|な}りました。',
          meaning: {
            en: 'Just as I was taking a shower, the doorbell rang.',
            vi: 'Đúng lúc tôi đang tắm thì chuông cửa reo.'
          }
        },
        {
          ja: '{慌|あわ}てて {出|で}ましたが、{宅|たく}{配|はい}{便|びん}の {人|ひと}は {帰|かえ}った ばかりでした。',
          meaning: {
            en: 'I rushed out, but the delivery person had just left.',
            vi: 'Tôi vội chạy ra, nhưng người giao hàng vừa mới đi.'
          }
        },
        {
          ja: 'ドアに「{不|ふ}{在|ざい}{票|ひょう}」が はって ありました。',
          meaning: {
            en: 'A "missed delivery" notice was stuck on the door.',
            vi: 'Trên cửa có dán tờ "phiếu báo vắng nhà".'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What was the writer doing when the bell rang?',
            vi: 'Khi chuông reo, người viết đang làm gì?'
          },
          ja: 'ベルが {鳴|な}った とき、{何|なに}を していましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Taking a shower', vi: 'Đang tắm' },
              ja: 'シャワーを {浴|あ}びて いた'
            },
            {
              id: 'b',
              label: { en: 'Cooking', vi: 'Đang nấu ăn' },
              ja: '{料|りょう}{理|り}を {作|つく}って いた'
            },
            {
              id: 'c',
              label: { en: 'Sleeping', vi: 'Đang ngủ' },
              ja: '{寝|ね}て いた'
            },
            {
              id: 'd',
              label: { en: 'On the phone', vi: 'Đang gọi điện' },
              ja: '{電|でん}{話|わ}を して いた'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What was stuck on the door?', vi: 'Trên cửa có dán cái gì?' },
          ja: 'ドアに {何|なに}が はって ありましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A missed-delivery notice', vi: 'Phiếu báo vắng nhà' },
              ja: '{不|ふ}{在|ざい}{票|ひょう}'
            },
            {
              id: 'b',
              label: { en: 'A map', vi: 'Bản đồ' },
              ja: '{地|ち}{図|ず}'
            },
            {
              id: 'c',
              label: { en: 'A letter', vi: 'Lá thư' },
              ja: '{手|て}{紙|がみ}'
            },
            {
              id: 'd',
              label: { en: 'A photo', vi: 'Tấm ảnh' },
              ja: '{写|しゃ}{真|しん}'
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
      title: { en: 'Katakana word origins (English)', vi: 'Nguồn gốc từ katakana (tiếng Anh)' },
      intro: {
        en: 'Many loanwords came from European languages. Here are common English-origin examples by category.',
        vi: 'Nhiều từ katakana đến từ các ngôn ngữ châu Âu. Dưới đây là ví dụ tiếng Anh theo chủ đề.'
      },
      layout: 'stacked',
      rows: [
        { ja: 'ジャム', meaning: { en: 'jam', vi: 'mứt' } },
        { ja: 'クッキー', meaning: { en: 'cookie', vi: 'bánh quy' } },
        { ja: 'スカート', meaning: { en: 'skirt', vi: 'váy' } },
        { ja: 'スーツ', meaning: { en: 'suit', vi: 'com-lê' } },
        { ja: 'ストレス', meaning: { en: 'stress', vi: 'căng thẳng' } },
        { ja: 'スケジュール', meaning: { en: 'schedule', vi: 'lịch làm việc' } },
        { ja: 'トラブル', meaning: { en: 'trouble', vi: 'rắc rối' } }
      ]
    },
    {
      kind: 'list',
      title: {
        en: 'Katakana word origins (other languages)',
        vi: 'Nguồn gốc từ katakana (ngôn ngữ khác)'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'ビール',
          meaning: { en: 'beer (Dutch)', vi: 'bia (tiếng Hà Lan)' }
        },
        {
          ja: 'コーヒー',
          meaning: { en: 'coffee (Dutch)', vi: 'cà-phê (tiếng Hà Lan)' }
        },
        {
          ja: 'パン',
          meaning: { en: 'bread (Portuguese)', vi: 'bánh mì (tiếng Bồ Đào Nha)' }
        },
        {
          ja: 'レントゲン',
          meaning: { en: 'X-ray (German)', vi: 'X-quang (tiếng Đức)' }
        },
        {
          ja: 'ズボン',
          meaning: { en: 'trousers (French)', vi: 'quần dài (tiếng Pháp)' }
        },
        {
          ja: 'パスタ',
          meaning: { en: 'pasta (Italian)', vi: 'mì pasta (tiếng Ý)' }
        }
      ]
    }
  ]
};
