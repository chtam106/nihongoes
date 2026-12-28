import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson49SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-られます (sonkeigo)',
      items: [
        {
          prompt: {
            vi: 'Trưởng phòng làm ở công ty này bao nhiêu năm rồi ạ? (kính ngữ, dùng ～られます)',
            en: 'How many years have you worked at this company? (to the department manager, respectful, use ～られます)'
          },
          ja: '{部|ぶ}{長|ちょう}は{何|なん}{年|ねん}この{会|かい}{社|しゃ}に{勤|つと}められていますか？'
        },
        {
          prompt: {
            vi: 'Thầy đã về rồi ạ. (kính ngữ, dùng ～られます)',
            en: 'The teacher has already gone home. (respectful, use ～られます)'
          },
          ja: '{先|せん}{生|せい}はもう{帰|かえ}られました。'
        }
      ]
    },
    {
      pattern: 'お V-ます-stem になります',
      items: [
        {
          prompt: {
            vi: 'Giám đốc đã về nhà rồi. (kính ngữ, dùng お～になります)',
            en: 'The company president has already gone home. (respectful, use お～になります)'
          },
          ja: '{社|しゃ}{長|ちょう}はもうお{帰|かえ}りになりました。'
        },
        {
          prompt: {
            vi: 'Khoảng mấy giờ trưởng phòng quay lại ạ? (kính ngữ, dùng お～になります)',
            en: 'Around what time will the department manager be back? (respectful, use お～になります)'
          },
          ja: '{部|ぶ}{長|ちょう}は{何|なん}{時|じ}ごろお{戻|もど}りになりますか？'
        }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      items: [
        {
          prompt: {
            vi: 'Có cô Ito ở đó không ạ? (kính ngữ)',
            en: 'Is Ms. Ito there? (she is a teacher, respectful)'
          },
          ja: '{伊|い}{藤|とう}{先|せん}{生|せい}はいらっしゃいますか？'
        },
        {
          prompt: {
            vi: 'Xin hỏi quý danh là gì ạ? ...Tôi tên là Yamanaka. (câu hỏi dùng kính ngữ, câu trả lời dùng động từ thường)',
            en: 'May I ask your name? ...My name is Yamanaka. (respectful question, ordinary verb in the answer)'
          },
          ja: 'お{名|な}{前|まえ}は{何|なん}とおっしゃいますか？……{山|やま}{中|なか}といいます。'
        }
      ]
    },
    {
      pattern: 'お／ご ～ ください',
      items: [
        {
          prompt: {
            vi: 'Xin mời vào. (kính ngữ)',
            en: 'Please come in. (respectful)'
          },
          ja: 'どうぞお{入|はい}りください。'
        },
        {
          prompt: {
            vi: 'Xin mời xem tài liệu này. (kính ngữ)',
            en: 'Please take a look at these materials. (respectful)'
          },
          ja: 'こちらの{資|し}{料|りょう}をご{覧|らん}ください。'
        }
      ]
    },
    {
      pattern: 'お／ご ＋ N / Adj',
      items: [
        {
          prompt: {
            vi: 'Gia đình thầy có khỏe không ạ? (kính ngữ)',
            en: 'Is your family well, Professor? (respectful)'
          },
          ja: '{先|せん}{生|せい}のご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị làm nghề gì ạ? (kính ngữ, dùng なさいます ở thể ～ています)',
            en: 'What do you do for a living? (respectful, use なさいます in the ～ています form)'
          },
          ja: 'お{仕|し}{事|ごと}は{何|なに}をなさっていますか？'
        }
      ]
    },
    {
      pattern: 'いらっしゃる (plain form)',
      items: [
        {
          prompt: {
            vi: 'Trưởng phòng về rồi à? (kính ngữ, nói với bạn thân, dùng お～になる)',
            en: 'Has the department manager gone home already? (respectful, to a close friend, use お～になる)'
          },
          ja: '{部|ぶ}{長|ちょう}はもうお{帰|かえ}りになった？'
        },
        {
          prompt: {
            vi: 'Giám đốc đang ở phòng họp đấy. (kính ngữ, nói với bạn thân)',
            en: 'The company president is in the meeting room. (respectful, to a close friend)'
          },
          ja: '{社|しゃ}{長|ちょう}は{会|かい}{議|ぎ}{室|しつ}にいらっしゃるよ。'
        }
      ]
    },
    {
      pattern: 'V-まして、～',
      items: [
        {
          prompt: {
            vi: 'Có tai nạn nên tàu bị trễ ạ. (rất lịch sự, dùng ～まして)',
            en: 'There was an accident, so the train was late. (very polite, use ～まして)'
          },
          ja: '{事|じ}{故|こ}がありまして、{電|でん}{車|しゃ}が{遅|おく}れました。'
        },
        {
          prompt: {
            vi: 'Tôi bị cảm nên đã nghỉ làm ạ. (rất lịch sự, dùng ～まして)',
            en: 'I caught a cold, so I took time off work. (very polite, use ～まして)'
          },
          ja: '{風邪|かぜ}をひきまして、{会|かい}{社|しゃ}を{休|やす}みました。'
        }
      ]
    },
    {
      pattern: 'V-ますので、～',
      items: [
        {
          prompt: {
            vi: 'Lát nữa tôi sẽ gọi điện, nên xin anh/chị đợi ở nhà ạ. (rất lịch sự, dùng ～ますので)',
            en: "I'll call you later, so please wait at home. (very polite, use ～ますので)"
          },
          ja: 'あとで{電|でん}{話|わ}しますので、うちでお{待|ま}ちください。'
        },
        {
          prompt: {
            vi: 'Tôi có việc bận nên xin phép về ạ. (rất lịch sự, dùng ～ますので)',
            en: "I have something to do, so I'll be leaving now. (very polite, use ～ますので)"
          },
          ja: '{用|よう}{事|じ}がありますので、{失|しつ}{礼|れい}します。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Lớp 2 khối 5',
        en: 'Fifth grade, Class 2'
      },
      ja: '{５|ご}{年|ねん}{２|に}{組|くみ}'
    },
    {
      prompt: {
        vi: 'Bị sốt (dùng 出します)',
        en: 'To come down with a fever (use 出します)'
      },
      ja: '{熱|ねつ}を{出|だ}します'
    },
    {
      prompt: {
        vi: 'Cho tôi gửi lời hỏi thăm.',
        en: 'Please give my regards.'
      },
      ja: 'よろしくお{伝|つた}えください。'
    },
    {
      prompt: {
        vi: 'Tôi xin phép ạ. (nói trước khi cúp máy, lịch sự hơn しつれいします)',
        en: 'Goodbye. (said before hanging up the phone, more polite than しつれいします)'
      },
      ja: '{失|しつ}{礼|れい}いたします。'
    }
  ]
};
