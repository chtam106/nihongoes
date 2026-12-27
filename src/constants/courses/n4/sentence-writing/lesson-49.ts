import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson49SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-られます (sonkeigo)',
      items: [
        {
          prompt: {
            vi: 'Trưởng phòng làm ở công ty này bao nhiêu năm rồi ạ?',
            en: 'How many years have you worked at this company? (to the department manager, respectful)'
          },
          ja: '{部|ぶ}{長|ちょう}は {何|なん}{年|ねん} この {会|かい}{社|しゃ}に {勤|つと}められていますか。'
        },
        {
          prompt: {
            vi: 'Thầy đã về rồi ạ.',
            en: 'The teacher has already gone home. (respectful)'
          },
          ja: '{先|せん}{生|せい}は もう {帰|かえ}られました。'
        }
      ]
    },
    {
      pattern: 'お V-ます-stem になります',
      items: [
        {
          prompt: {
            vi: 'Giám đốc đã về nhà rồi.',
            en: 'The company president has already gone home. (respectful)'
          },
          ja: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}りに なりました。'
        },
        {
          prompt: {
            vi: 'Trưởng phòng khoảng mấy giờ thì về ạ?',
            en: 'Around what time will the department manager be back? (respectful)'
          },
          ja: '{部|ぶ}{長|ちょう}は {何|なん}{時|じ}ごろ お{戻|もど}りに なりますか。'
        }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      items: [
        {
          prompt: {
            vi: 'Có cô Ito ở đó không ạ?',
            en: 'Is Ms. Ito there? (she is a teacher, respectful)'
          },
          ja: '{伊|い}{藤|とう}{先|せん}{生|せい}は いらっしゃいますか。'
        },
        {
          prompt: {
            vi: 'Xin hỏi quý danh là gì ạ? ...Tôi tên là Yamanaka.',
            en: 'May I ask your name? ...My name is Yamanaka. (respectful question, humble answer)'
          },
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。……{山|やま}{中|なか}と {申|もう}します。'
        }
      ]
    },
    {
      pattern: 'お/ご 〜 ください',
      items: [
        {
          prompt: {
            vi: 'Xin mời vào.',
            en: 'Please come in. (respectful)'
          },
          ja: 'どうぞ お{入|はい}り ください。'
        },
        {
          prompt: {
            vi: 'Xin mời xem tài liệu này.',
            en: 'Please take a look at these materials. (respectful)'
          },
          ja: 'こちらの {資|し}{料|りょう}を ご{覧|らん} ください。'
        }
      ]
    },
    {
      pattern: 'お/ご prefixes',
      items: [
        {
          prompt: {
            vi: 'Gia đình thầy có khỏe không ạ?',
            en: 'Is your family well, Professor? (respectful)'
          },
          ja: '{先|せん}{生|せい}の ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。'
        },
        {
          prompt: {
            vi: 'Cảm ơn anh đã dành thời gian dù đang bận.',
            en: 'Thank you for your time when you are so busy. (respectful)'
          },
          ja: 'お{忙|いそが}しい ところ、ありがとう ございます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Lớp 1 năm thứ nhất',
        en: 'First grade, Class 1'
      },
      ja: '{一|いち}{年|ねん}{一|いっ}{組|くみ}'
    },
    {
      prompt: {
        vi: 'Bị sốt',
        en: 'To come down with a fever'
      },
      ja: '{熱|ねつ}を {出|だ}します'
    },
    {
      prompt: {
        vi: 'Cho tôi gửi lời hỏi thăm.',
        en: 'Please give my regards.'
      },
      ja: 'よろしく お{伝|つた}え ください。'
    },
    {
      prompt: {
        vi: 'Xin phép tôi cúp máy ạ.',
        en: 'Goodbye. (humble, said before hanging up the phone)'
      },
      ja: '{失|しつ}{礼|れい} いたします。'
    }
  ]
};
