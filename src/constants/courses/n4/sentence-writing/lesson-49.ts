import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson49SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-られます (sonkeigo)',
      items: [
        {
          prompt: {
            vi: 'Giáo sư đến buổi nói chuyện lúc 7 giờ.',
            en: 'The professor will come to the lecture at 7:00. (respectful)'
          },
          ja: '{先|せん}{生|せい}は {７時|しちじ}に {講|こう}{演|えん}{会|かい}へ {来|こ}られます。'
        },
        {
          prompt: {
            vi: 'Trưởng phòng làm ở công ty này bao nhiêu năm rồi ạ?',
            en: 'How many years have you worked at this company? (to the department manager, respectful)'
          },
          ja: '{部|ぶ}{長|ちょう}は {何|なん}{年|ねん} この {会|かい}{社|しゃ}に {勤|つと}められていますか。'
        },
        {
          prompt: {
            vi: 'Giám đốc đọc báo mỗi sáng.',
            en: 'The company president reads the newspaper every morning. (respectful)'
          },
          ja: '{社|しゃ}{長|ちょう}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}まれます。'
        },
        {
          prompt: {
            vi: 'Thầy đã về rồi ạ.',
            en: 'The teacher has already gone home. (respectful)'
          },
          ja: '{先|せん}{生|せい}は もう {帰|かえ}られました。'
        },
        {
          prompt: {
            vi: 'Thầy đã nghỉ hè ở một lữ quán tại Kyoto.',
            en: 'The teacher spent the summer vacation at a Japanese-style inn in Kyoto. (respectful)'
          },
          ja: '{先|せん}{生|せい}は {夏|なつ}{休|やす}みを {京|きょう}{都|と}の {旅|りょ}{館|かん}で {過|す}ごされました。'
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
            vi: 'Giáo sư sẽ đợi ở bến xe buýt.',
            en: 'The professor will wait at the bus stop. (respectful)'
          },
          ja: '{先|せん}{生|せい}は バス{停|てい}で お{待|ま}ちに なります。'
        },
        {
          prompt: {
            vi: 'Thỉnh thoảng giám đốc đọc bài này.',
            en: 'The director reads this research paper once in a while. (use 所長, respectful)'
          },
          ja: '{所|しょ}{長|ちょう}は たまに この {論|ろん}{文|ぶん}を お{読|よ}みに なります。'
        },
        {
          prompt: {
            vi: 'Ai cũng có thể vào phòng này.',
            en: 'Anyone can enter this room. (respectful)'
          },
          ja: 'どなたでも この {部|へ}{屋|や}に お{入|はい}りに なれます。'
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
            vi: 'Thầy dùng món gì ạ?',
            en: 'What will you have to eat, Professor? (respectful)'
          },
          ja: '{先|せん}{生|せい}は {何|なに}を {召|め}し{上|あ}がりますか。'
        },
        {
          prompt: {
            vi: 'Xin hỏi quý danh là gì ạ? ...Tôi tên là Yamanaka.',
            en: 'May I ask your name? ...My name is Yamanaka. (respectful question, humble answer)'
          },
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。……{山|やま}{中|なか}と {申|もう}します。'
        },
        {
          prompt: {
            vi: 'Cuối tuần ngài định làm gì ạ?',
            en: 'What will you do on the weekend? (respectful)'
          },
          ja: '{週|しゅう}{末|まつ}は {何|なに}を なさいますか。'
        },
        {
          prompt: {
            vi: 'Thầy đã xem tin này chưa ạ?',
            en: 'Have you seen this news, Professor? (respectful)'
          },
          ja: '{先|せん}{生|せい}は この ニュースを ご{覧|らん}に なりましたか。'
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
            vi: 'Xin đợi ở bến xe buýt.',
            en: 'Please wait at the bus stop. (respectful)'
          },
          ja: 'バス{停|てい}で お{待|ま}ち ください。'
        },
        {
          prompt: {
            vi: 'Xin mời xem tài liệu này.',
            en: 'Please take a look at these materials. (respectful)'
          },
          ja: 'こちらの {資|し}{料|りょう}を ご{覧|らん} ください。'
        },
        {
          prompt: {
            vi: 'Xin gửi lời hỏi thăm đến phu nhân.',
            en: 'Please give my regards to your wife. (respectful)'
          },
          ja: '{奥|おく}{様|さま}に よろしく お{伝|つた}え ください。'
        },
        {
          prompt: {
            vi: 'Xin mời mọi người ngồi.',
            en: 'Please have a seat, everyone. (respectful)'
          },
          ja: 'みなさま、どうぞ お{掛|か}け ください。'
        }
      ]
    },
    {
      pattern: 'お/ご prefixes',
      items: [
        {
          prompt: {
            vi: 'Hãy chào hỏi thầy cô.',
            en: 'Please greet the teacher. (use the noun for "greeting" with ご)'
          },
          ja: '{先|せん}{生|せい}に ごあいさつを してください。'
        },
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
        },
        {
          prompt: {
            vi: 'Chúc mừng đám cưới của anh chị.',
            en: 'Congratulations on your marriage. (respectful)'
          },
          ja: 'ご{結|けっ}{婚|こん} おめでとう ございます。'
        },
        {
          prompt: {
            vi: 'Trời đã lạnh rồi, xin hãy giữ gìn sức khỏe.',
            en: 'It has gotten cold, so please take good care of yourself. (respectful)'
          },
          ja: '{寒|さむ}く なりましたから、どうぞ お{体|からだ}を {大|たい}{切|せつ}に して ください。'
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
