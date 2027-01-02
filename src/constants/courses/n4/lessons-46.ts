import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 46 (V ところです, V-た ばかり, はずです). */
export const n4Lesson46: Lesson<Bilingual> = {
  id: 'lesson-46',
  number: 46,
  title: {
    vi: 'Tôi vừa mới về đến nhà',
    en: 'I just got home'
  },
  focus: {
    vi: 'Nói sắp xảy ra, đang diễn ra hoặc vừa xong với V ところです, vừa mới với V-た ばかり, và nói điều mình tin chắc với はずです.',
    en: 'Say that something is about to happen, is happening or has just finished with V ところです, that it happened only recently with V-た ばかり, and that you are sure of something for a reason with はずです.'
  },
  vocab: [
    {
      word: '{渡|わた}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đưa, trao',
        en: 'to hand over, to give'
      }
    },
    {
      word: '{帰|かえ}って{来|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trở về',
        en: 'to come back'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xuất phát, rời bến [バスが〜: xe buýt xuất phát]',
        en: 'to leave, to depart [バスが〜: a bus leaves]'
      }
    },
    {
      word: '{届|とど}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến, được giao [荷物が〜: đồ gửi được giao đến]',
        en: 'to arrive, to be delivered [荷物が〜: a package arrives]'
      }
    },
    {
      word: '{入|にゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập học [大学に〜: vào đại học]',
        en: 'to enter (a school) [大学に〜: to enter a university]'
      }
    },
    {
      word: '{焼|や}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nướng',
        en: 'to bake, to grill'
      }
    },
    {
      word: '{焼|や}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chín (khi nướng) [パンが〜: bánh mì chín, 肉が〜: thịt chín]',
        en: 'to be baked, to be grilled [パンが〜: bread is baked, 肉が〜: meat is grilled]'
      }
    },
    {
      word: '{留|る}{守|す}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vắng nhà, đi vắng',
        en: 'being away from home'
      }
    },
    {
      word: '{宅|たく}{配|はい}{便|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dịch vụ chuyển phát tận nhà, hàng chuyển phát tận nhà',
        en: 'home delivery service, a home delivery package'
      }
    },
    {
      word: '{原|げん}{因|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên nhân',
        en: 'cause'
      }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía tôi, tôi (người nói tự chỉ mình, lịch sự)',
        en: 'our side, I (a polite way to refer to yourself)'
      }
    },
    {
      word: '〜の{所|ところ}',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'chỗ ~, gần ~',
        en: 'the place by ~, near ~'
      }
    },
    {
      word: '{半|はん}{年|とし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nửa năm',
        en: 'half a year'
      }
    },
    {
      word: 'ちょうど',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vừa đúng, đúng',
        en: 'exactly, just'
      }
    },
    {
      word: 'たった{今|いま}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vừa mới (dùng với thể quá khứ, biểu thị vừa hoàn thành)',
        en: 'just now (used with the past tense, for something just completed)'
      }
    },
    {
      word: 'ガスサービスセンター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gas service center - trung tâm dịch vụ khí ga',
        en: 'gas service center'
      }
    },
    {
      word: 'ガスレンジ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gas range - bếp ga',
        en: 'gas stove'
      }
    },
    {
      word: '{具|ぐ}{合|あい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tình trạng tốt hay xấu (của máy móc, sức khỏe, ...; gần nghĩa với 調子)',
        en: "condition, good or bad (of a machine, one's health, ...; close to 調子)"
      }
    },
    {
      word: '{向|む}かいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hướng tới, đi về phía',
        en: 'to head for, to go toward'
      }
    },
    {
      word: 'ついています',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'may mắn, gặp may',
        en: 'to be lucky'
      }
    },
    {
      word: '{床|ゆか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sàn nhà',
        en: 'floor'
      }
    },
    {
      word: '{転|ころ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngã, vấp ngã (người, khi đang đi, chạy, ...)',
        en: 'to fall down, to trip and fall (a person walking, running, ...)'
      }
    },
    {
      word: 'ベル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bell - chuông (chuông cửa, chuông báo, ...)',
        en: 'bell (a doorbell, an alarm, ...)'
      }
    },
    {
      word: '{慌|あわ}てて',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vội vàng, hoảng hốt',
        en: 'in a hurry, in a panic'
      }
    },
    {
      word: '{順|じゅん}{番|ばん}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'theo thứ tự',
        en: 'in order'
      }
    },
    {
      word: '{出|で}{来|き}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự việc',
        en: 'event, incident'
      }
    }
  ],
  phrases: [
    {
      word: '{申|もう}し{訳|わけ}ありません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Thành thật xin lỗi ạ. (rất trang trọng, thường nói với khách)',
        en: "I'm very sorry. (formal)"
      }
    },
    {
      word: 'どちら{様|さま}でしょうか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin hỏi ai đấy ạ?',
        en: 'May I ask who this is?'
      }
    },
    {
      word: 'お{待|ま}たせしました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi đã bắt anh/chị chờ lâu.',
        en: 'Sorry to have kept you waiting.'
      }
    },
    {
      word: '{今|いま}いいですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Bây giờ có nói chuyện được không?',
        en: 'Is now a good time to talk?'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson46-gas',
      title: {
        vi: 'Tuần trước mới sửa, vậy mà...',
        en: 'It was only just fixed last week, but...'
      },
      summary: {
        vi: 'Anh Thawaphon gọi điện đến trung tâm dịch vụ khí ga vì bếp ga ở nhà bị hỏng.',
        en: 'Thawaphon calls the gas service center because his gas stove is not working.'
      },
      speakers: [
        {
          id: 'staff',
          name: '係員',
          gender: 'male'
        },
        {
          id: 'thawaphon',
          name: 'タワポン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ガスサービスセンターです。',
          meaning: {
            vi: 'Trung tâm dịch vụ khí ga nghe đây ạ.',
            en: 'Hello, gas service center.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'すみません。うちのガスレンジの{具|ぐ}{合|あい}が{悪|わる}いんですが……。',
          meaning: {
            vi: 'Xin lỗi, cái bếp ga nhà tôi bị trục trặc...',
            en: "Excuse me. There's something wrong with our gas stove..."
          }
        },
        {
          speakerId: 'staff',
          ja: 'どんな{具|ぐ}{合|あい}ですか？',
          meaning: {
            vi: 'Cụ thể như thế nào ạ?',
            en: 'What exactly is the problem?'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: '{先|せん}{週|しゅう}、{修|しゅう}{理|り}してもらったばかりなのに、{火|ひ}がつきません。{危|あぶ}ないので、すぐ{来|き}てください。',
          meaning: {
            vi: 'Tuần trước mới nhờ sửa thế mà lửa không lên. Nguy hiểm nên nhờ các anh đến ngay.',
            en: "I only just had it repaired last week, but it won't light. It's dangerous, so please come right away."
          }
        },
        {
          speakerId: 'staff',
          ja: 'かしこまりました。お{名|な}{前|まえ}を{教|おし}えてください。',
          meaning: {
            vi: 'Vâng ạ. Xin anh cho biết tên.',
            en: 'Certainly. Please tell me your name.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'タワポンです。',
          meaning: {
            vi: 'Tôi là Thawaphon.',
            en: 'This is Thawaphon.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'ありがとうございます。{今日|きょう}の{５|ご}{時|じ}に{行|い}きます。',
          meaning: {
            vi: 'Cảm ơn anh. 5 giờ hôm nay chúng tôi sẽ đến.',
            en: "Thank you. We'll be there at 5 o'clock today."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'わかりました。{５|ご}{時|じ}ですね。よろしくお{願|ねが}いします。{失|しつ}{礼|れい}します。',
          meaning: {
            vi: 'Vâng, 5 giờ nhé. Nhờ các anh giúp. Chào anh.',
            en: "All right, 5 o'clock. Thank you. Goodbye."
          }
        },
        {
          speakerId: 'staff',
          ja: 'はい、ガスサービスセンターです。',
          meaning: {
            vi: 'Vâng, trung tâm dịch vụ khí ga nghe đây ạ.',
            en: 'Hello, gas service center.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: '{昼|ひる}に{電|でん}{話|わ}したタワポンですが、{修|しゅう}{理|り}の{人|ひと}がまだ{来|き}ません。{５|ご}{時|じ}に{来|く}るはずだったんですが……。',
          meaning: {
            vi: 'Tôi là Thawaphon, lúc trưa có gọi. Thợ sửa vẫn chưa đến. Đáng lẽ 5 giờ là có người đến rồi...',
            en: "This is Thawaphon. I called around noon. The repair person still isn't here. They were supposed to come at 5 o'clock..."
          }
        },
        {
          speakerId: 'staff',
          ja: '{申|もう}し{訳|わけ}ありません。すぐ{調|しら}べます。',
          meaning: {
            vi: 'Thành thật xin lỗi anh. Tôi kiểm tra ngay ạ.',
            en: "I'm very sorry. I'll check right away."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'はい、お{願|ねが}いします。',
          meaning: {
            vi: 'Vâng, nhờ anh.',
            en: 'Yes, please.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'お{待|ま}たせしました。{今|いま}、{向|む}かっているところです。あと{１０分|じゅっぷん}お{待|ま}ちください。',
          meaning: {
            vi: 'Xin lỗi vì để anh chờ. Bây giờ nhân viên đang trên đường đến. Xin đợi thêm 10 phút nữa.',
            en: 'Sorry to have kept you waiting. Our staff member is on the way now. Please wait another 10 minutes.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict / V-ている / V-た ＋ ところです',
      flashcardSentences: [
        {
          ja: '{今|いま}ご{飯|はん}を{食|た}べているところです。',
          meaning: {
            vi: 'Bây giờ tôi đang ăn cơm. (nhấn mạnh đang ngay giữa lúc làm)',
            en: "I'm in the middle of eating right now. (stresses that you are right in the middle of it)"
          }
        },
        {
          ja: 'これから{出|で}かけるところです。',
          meaning: {
            vi: 'Tôi chuẩn bị ra ngoài đây. (sắp làm ngay)',
            en: "I'm just about to go out. (you will do it right away)"
          }
        },
        {
          ja: '{今|いま}、{家|うち}に{帰|かえ}ったところです。',
          meaning: {
            vi: 'Tôi vừa về đến nhà. (ngay lúc vừa xong)',
            en: "I've just gotten home. (it finished at this very moment)"
          }
        }
      ],
      clozes: [
        {
          before: '{会|かい}{議|ぎ}は{今|いま}から',
          answer: '{始|はじ}まる',
          after: 'ところです。',
          distractors: ['{始|はじ}まった', '{始|はじ}まっている', '{始|はじ}まって'],
          meaning: {
            vi: 'Cuộc họp sắp bắt đầu bây giờ.',
            en: 'The meeting is just about to start.'
          }
        },
        {
          before: '{今|いま}、{原|げん}{因|いん}を',
          answer: '{調|しら}べている',
          after: 'ところです。',
          distractors: ['{調|しら}べます', '{調|しら}べています', '{調|しら}べて'],
          meaning: {
            vi: 'Bây giờ tôi đang tìm hiểu nguyên nhân.',
            en: "I'm looking into the cause right now."
          }
        },
        {
          before: 'たった{今|いま}',
          answer: '{帰|かえ}った',
          after: 'ところです。',
          distractors: ['{帰|かえ}る', '{帰|かえ}っている', '{帰|かえ}って'],
          meaning: {
            vi: 'Tôi vừa mới về đến nhà.',
            en: 'I got home just now.'
          }
        }
      ],
      title: {
        vi: 'Sắp / đang / vừa xong',
        en: 'About to / in the middle of / just finished'
      },
      explanation: {
        vi: 'ところ ở đây chỉ thời điểm: việc đang ở giai đoạn nào.\n- Sắp làm, sắp xảy ra: thể nguyên dạng + ところです, hay đi với これから, {今|いま}から, ちょうど.\n- Đang làm dở: thể て + いる ところです, hay đi với {今|いま}.\n- Vừa xong đúng lúc này: thể た + ところです, hay đi với たった{今|いま}.\nところ là danh từ nên nối với phần sau giống danh từ: ところなんです, ところなので.',
        en: 'ところ here is a point in time: it tells you what stage something is at.\n- About to do it, about to happen: dictionary form + ところです, often with これから, {今|いま}から or ちょうど.\n- In the middle of doing it: て form + いる ところです, often with {今|いま}.\n- Finished at this very moment: た form + ところです, often with たった{今|いま}.\nところ is a noun, so it connects to what follows like a noun: ところなんです, ところなので.'
      },

      examples: [
        {
          ja: '{会|かい}{議|ぎ}は{今|いま}から{始|はじ}まるところです。',
          meaning: {
            vi: 'Cuộc họp sắp bắt đầu bây giờ.',
            en: 'The meeting is about to start now.'
          }
        },
        {
          ja: 'すみません。{今|いま}、{電|でん}{車|しゃ}に{乗|の}るところなんです。',
          meaning: {
            vi: 'Xin lỗi, bây giờ tôi sắp lên tàu.',
            en: "Sorry, I'm just about to get on the train."
          }
        },
        {
          ja: '{今|いま}、{原|げん}{因|いん}を{調|しら}べているところです。',
          meaning: {
            vi: 'Bây giờ tôi đang tìm hiểu nguyên nhân.',
            en: "I'm looking into the cause right now."
          }
        },
        {
          ja: 'たった{今|いま}{帰|かえ}ったところです。',
          meaning: {
            vi: 'Tôi vừa mới về đến nhà.',
            en: 'I got home just now.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Mẫu này hay dùng để trả lời câu hỏi もう 〜ましたか (đã ... chưa), cho biết việc đang ở giai đoạn nào.',
          en: 'This pattern is often the answer to もう 〜ましたか (have you ... yet?), to say what stage things are at.'
        },
        examples: [
          {
            ja: '{昼|ひる}ごはんはもう{食|た}べましたか？',
            meaning: {
              vi: 'Anh ăn trưa chưa?',
              en: 'Have you had lunch yet?'
            },
            dialogueGroup: 'qa-46-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、これから{食|た}べるところです。',
            meaning: {
              vi: 'Chưa, tôi sắp ăn đây.',
              en: "No, I'm just about to."
            },
            dialogueGroup: 'qa-46-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-た ばかり',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}に{来|き}たばかりです。',
          meaning: {
            vi: 'Tôi vừa mới đến Nhật.',
            en: "I've only just come to Japan."
          }
        }
      ],
      clozes: [
        {
          before: '{３|さん}{月|がつ}に{大|だい}{学|がく}を',
          answer: '{卒|そつ}{業|ぎょう}した',
          after: 'ばかりです。',
          distractors: [
            '{卒|そつ}{業|ぎょう}する',
            '{卒|そつ}{業|ぎょう}して',
            '{卒|そつ}{業|ぎょう}し'
          ],
          meaning: {
            vi: 'Tôi vừa mới tốt nghiệp đại học hồi tháng 3.',
            en: 'I just graduated from university in March.'
          }
        },
        {
          before: '{先|せん}{月|げつ}、{会|かい}{社|しゃ}に{入|はい}ったばかり',
          answer: 'なので',
          after: '、まだよくわかりません。',
          distractors: ['ので', 'だので', 'なのに'],
          meaning: {
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa rõ lắm.',
            en: "I only joined the company last month, so I don't know much yet."
          }
        },
        {
          before: '{先|せん}{週|しゅう}{買|か}った',
          answer: 'ばかり',
          after: 'なのに、もう{壊|こわ}れました。',
          distractors: ['ところ', 'まえ', 'ながら'],
          meaning: {
            vi: 'Mới mua tuần trước vậy mà đã hỏng rồi.',
            en: "I only bought it last week, but it's already broken."
          }
        }
      ],
      title: {
        vi: 'Vừa mới làm',
        en: 'Just did'
      },
      explanation: {
        vi: 'Việc xảy ra chưa lâu theo cảm nhận của người nói. Thời gian thật dài hay ngắn không quan trọng: việc từ tháng trước hay năm ngoái vẫn dùng được, miễn là người nói thấy còn mới.\nKhác với [V-た ところです](n4-46: V-dict / V-ている / V-た ＋ ところです): mẫu đó chỉ dùng khi việc vừa xong đúng lúc này.\nばかり nối với phần sau giống danh từ: ばかりなので (mới ... nên), ばかりなのに (mới ... vậy mà).',
        en: "Something happened not long ago in the speaker's mind. How much time has really passed does not matter: it can be last month or even last year, as long as it still feels recent to the speaker.\nThis differs from [V-た ところです](n4-46: V-dict / V-ている / V-た ＋ ところです), which is only for something finished at this very moment.\nばかり connects to what follows like a noun: ばかりなので (only just ..., so), ばかりなのに (only just ..., and yet)."
      },
      examples: [
        {
          ja: '{３|さん}{月|がつ}に{大|だい}{学|がく}を{卒|そつ}{業|ぎょう}したばかりです。',
          meaning: {
            vi: 'Tôi vừa mới tốt nghiệp đại học vào tháng 3.',
            en: 'I just graduated from university in March.'
          }
        },
        {
          ja: '{先|せん}{月|げつ}、{会|かい}{社|しゃ}に{入|はい}ったばかりなので、まだよくわかりません。',
          meaning: {
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa nắm được hết.',
            en: "I just joined the company last month, so I still don't understand everything."
          }
        },
        {
          ja: '{先|せん}{週|しゅう}{買|か}ったばかりなのに、もう{壊|こわ}れました。',
          meaning: {
            vi: 'Tôi mới mua tuần trước, thế mà đã hỏng rồi.',
            en: "I just bought it last week, and it's already broken."
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ はずです',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんはもう{家|うち}に{着|つ}いたはずです。',
          meaning: {
            vi: 'Chắc chắn anh Tanaka đã về đến nhà rồi. (chắc chắn dựa trên căn cứ)',
            en: 'Mr. Tanaka should be home by now. (you are sure because you have a reason)'
          }
        },
        {
          ja: '{田|た}{中|なか}さんが{遅|おく}れるはずがありません。',
          meaning: {
            vi: 'Anh Tanaka không thể nào đến muộn được. (chắc chắn dựa trên căn cứ)',
            en: "There's no way Mr. Tanaka will be late. (you are sure because you have a reason)"
          }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは{会|かい}{議|ぎ}{室|しつ}にいる',
          answer: 'はず',
          after: 'です。',
          distractors: ['ばかり', 'ところ', 'ながら'],
          meaning: {
            vi: 'Anh Miller chắc chắn đang ở phòng họp. (suy luận có căn cứ)',
            en: 'Mr. Miller should be in the meeting room. (a conclusion based on a reason)'
          }
        },
        {
          before: 'さっき{駅|えき}から{電|でん}{話|わ}があったから、もうすぐ',
          answer: '{着|つ}く',
          after: 'はずです。',
          distractors: ['{着|つ}きます', '{着|つ}いて', '{着|つ}き'],
          meaning: {
            vi: 'Lúc nãy anh ấy gọi từ ga, nên chắc chắn là sắp đến rồi.',
            en: 'He called from the station a little while ago, so he should be here soon.'
          }
        },
        {
          before: 'きょうは{日|にち}{曜|よう}{日|び}だから、{銀|ぎん}{行|こう}は{休|やす}み',
          answer: 'の',
          after: 'はずです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Hôm nay là chủ nhật nên chắc chắn ngân hàng nghỉ.',
            en: 'Today is Sunday, so the bank should be closed.'
          }
        }
      ],
      title: {
        vi: 'Chắc chắn là (có căn cứ)',
        en: 'Should be (with good reason)'
      },
      explanation: {
        vi: 'Người nói tin chắc một điều vì có căn cứ (đã nghe báo trước, đã xem lịch, ...): "chắc chắn là". Khác với [でしょう](n4-32: Plain form ＋ でしょう) chỉ là phỏng đoán, はずです phải có lý do rõ ràng.\n- Động từ: thể thường ({来|く}る はずです, {飲|の}まない はずです).\n- Tính từ い: giữ nguyên ({忙|いそが}しい はずです).\n- Tính từ な: giữ な ({上手|じょうず}な はずです).\n- Danh từ: thêm の ({留|る}{守|す}の はずです).\n- Tính từ な và danh từ ở dạng phủ định hoặc quá khứ: thể thường ({上手|じょうず}じゃない はずです, {留|る}{守|す}だった はずです).\nKhông dùng はずです cho việc mình tự quyết định. "Ngày mai tôi chắc chắn sẽ đi" là あした {必|かなら}ず {行|い}きます, không nói {行|い}く はずです.\nDạng quá khứ はずでした, はずだったんですが: đáng lẽ là vậy, nhưng thực tế lại khác.\nMuốn nói "không thể nào có chuyện đó" thì dùng はずが ありません.',
        en: 'The speaker is sure of something because there is a reason (they were told in advance, they checked the schedule, ...): "should be". Unlike [でしょう](n4-32: Plain form ＋ でしょう), which is only a guess, はずです needs a clear reason.\n- Verbs: plain form ({来|く}る はずです, {飲|の}まない はずです).\n- い-adjectives: no change ({忙|いそが}しい はずです).\n- な-adjectives: keep な ({上手|じょうず}な はずです).\n- Nouns: add の ({留|る}{守|す}の はずです).\n- な-adjectives and nouns in the negative or the past: plain form ({上手|じょうず}じゃない はずです, {留|る}{守|す}だった はずです).\nDo not use はずです for something you decide yourself. "I will definitely go tomorrow" is あした {必|かなら}ず {行|い}きます, not {行|い}く はずです.\nThe past form はずでした, はずだったんですが: it was supposed to be so, but things turned out differently.\nTo say "there is no way that ~", use はずが ありません.'
      },
      examples: [
        {
          ja: 'ミラーさんは{会|かい}{議|ぎ}{室|しつ}にいるはずです。',
          meaning: {
            vi: 'Anh Miller chắc chắn là có ở phòng họp.',
            en: 'Mr. Miller should be in the meeting room.'
          }
        },
        {
          ja: 'さっき{駅|えき}から{電|でん}{話|わ}があったから、もうすぐ{着|つ}くはずです。',
          meaning: {
            vi: 'Lúc nãy anh ấy gọi từ ga, nên chắc chắn là sắp đến rồi.',
            en: 'He called from the station a little while ago, so he should arrive soon.'
          }
        },
        {
          ja: '{課|か}{長|ちょう}はアメリカに{５|ご}{年|ねん}{住|す}んでいましたから、{英|えい}{語|ご}が{上手|じょうず}なはずです。',
          meaning: {
            vi: 'Tổ trưởng đã sống ở Mỹ 5 năm nên chắc chắn giỏi tiếng Anh.',
            en: 'The section chief lived in the US for five years, so he should be good at English.'
          }
        },
        {
          ja: '{隣|となり}の{人|ひと}は{旅|りょ}{行|こう}に{行|い}くと{言|い}っていましたから、{留|る}{守|す}のはずです。',
          meaning: {
            vi: 'Người hàng xóm nói là sẽ đi du lịch nên chắc chắn đang vắng nhà.',
            en: 'My neighbor said they were going on a trip, so they should be away.'
          }
        }
      ]
    }
  ]
};
