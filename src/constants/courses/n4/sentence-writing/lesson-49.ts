import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson49SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-られます (sonkeigo)',
      items: [
        {
          prompt: {
            en: 'The professor comes to the talk at seven.',
            vi: 'Giáo sư đến buổi nói chuyện lúc 7 giờ.'
          },
          ja: '{先|せん}{生|せい}は 7{時|じ}に {講|こう}{演|えん}{会|かい}へ {来|こ}られます。'
        },
        {
          prompt: {
            en: 'How many years has the manager worked at this company?',
            vi: 'Trưởng phòng làm ở công ty này bao nhiêu năm rồi ạ?'
          },
          ja: '{部|ぶ}{長|ちょう}は {何|なん}{年|ねん} この {会|かい}{社|しゃ}に {勤|つと}められていますか。'
        },
        {
          prompt: {
            en: 'The president reads the newspaper every morning.',
            vi: 'Giám đốc đọc báo mỗi sáng.'
          },
          ja: '{社|しゃ}{長|ちょう}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}まれます。'
        },
        {
          prompt: { en: 'The professor has already gone home.', vi: 'Thầy đã về rồi ạ.' },
          ja: '{先|せん}{生|せい}は もう {帰|かえ}られました。'
        },
        {
          prompt: {
            en: 'The professor spent the summer holidays at an inn in Kyoto.',
            vi: 'Thầy đã nghỉ hè ở một lữ quán tại Kyoto.'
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
            en: 'The president has already gone home.',
            vi: 'Giám đốc đã về nhà rồi.'
          },
          ja: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}りに なりました。'
        },
        {
          prompt: {
            en: 'The professor will wait at the bus stop.',
            vi: 'Giáo sư sẽ đợi ở bến xe buýt.'
          },
          ja: '{先|せん}{生|せい}は バス{停|てい}で お{待|ま}ちに なります。'
        },
        {
          prompt: {
            en: 'Occasionally the director reads this paper.',
            vi: 'Thỉnh thoảng giám đốc đọc bài này.'
          },
          ja: '{所|しょ}{長|ちょう}は たまに この {論|ろん}{文|ぶん}を お{読|よ}みに なります。'
        },
        {
          prompt: { en: 'Anyone may enter this room.', vi: 'Ai cũng có thể vào phòng này.' },
          ja: 'どなたでも この {部|へ}{屋|や}に お{入|はい}りに なれます。'
        },
        {
          prompt: {
            en: 'Around what time will the manager be back?',
            vi: 'Trưởng phòng khoảng mấy giờ thì về ạ?'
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
            en: 'Is Professor Ito there?',
            vi: 'Có thầy Ito ở đó không ạ?'
          },
          ja: '{伊|い}{藤|とう}{先|せん}{生|せい}は いらっしゃいますか。'
        },
        {
          prompt: { en: 'What would you like to eat, Professor?', vi: 'Thầy dùng món gì ạ?' },
          ja: '{先|せん}{生|せい}は {何|なに}を {召|め}し{上|あ}がりますか。'
        },
        {
          prompt: {
            en: 'May I have your name? ...My name is Yamanaka.',
            vi: 'Xin hỏi quý danh là gì ạ? ...Tôi tên là Yamanaka.'
          },
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。……{山|やま}{中|なか}と {申|もう}します。'
        },
        {
          prompt: {
            en: 'What will you be doing this weekend?',
            vi: 'Cuối tuần ngài định làm gì ạ?'
          },
          ja: '{週|しゅう}{末|まつ}は {何|なに}を なさいますか。'
        },
        {
          prompt: { en: 'Professor, have you seen this news?', vi: 'Thầy đã xem tin này chưa ạ?' },
          ja: '{先|せん}{生|せい}は この ニュースを ご{覧|らん}に なりましたか。'
        }
      ]
    },
    {
      pattern: 'お/ご 〜 ください',
      items: [
        {
          prompt: {
            en: 'Please come in.',
            vi: 'Xin mời vào.'
          },
          ja: 'どうぞ お{入|はい}り ください。'
        },
        {
          prompt: {
            en: 'Please wait at the bus stop.',
            vi: 'Xin đợi ở bến xe buýt.'
          },
          ja: 'バス{停|てい}で お{待|ま}ち ください。'
        },
        {
          prompt: { en: 'Please take a look at these materials.', vi: 'Xin mời xem tài liệu này.' },
          ja: 'こちらの {資|し}{料|りょう}を ご{覧|らん} ください。'
        },
        {
          prompt: {
            en: 'Please give my regards to your wife.',
            vi: 'Xin gửi lời hỏi thăm đến phu nhân.'
          },
          ja: '{奥|おく}{様|さま}に よろしく お{伝|つた}え ください。'
        },
        {
          prompt: {
            en: 'Please sit down, everyone.',
            vi: 'Xin mời mọi người ngồi.'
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
            en: 'Please give a greeting to the teacher.',
            vi: 'Hãy chào hỏi thầy cô.'
          },
          ja: '{先|せん}{生|せい}に ごあいさつを してください。'
        },
        {
          prompt: { en: 'Is your family well, Professor?', vi: 'Gia đình thầy có khỏe không ạ?' },
          ja: '{先|せん}{生|せい}の ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。'
        },
        {
          prompt: {
            en: 'Thank you for taking the time when you are so busy.',
            vi: 'Cảm ơn anh đã dành thời gian dù đang bận.'
          },
          ja: 'お{忙|いそが}しい ところ、ありがとう ございます。'
        },
        {
          prompt: { en: 'Congratulations on your wedding.', vi: 'Chúc mừng đám cưới của anh chị.' },
          ja: 'ご{結|けっ}{婚|こん} おめでとう ございます。'
        },
        {
          prompt: {
            en: 'It has gotten cold, so please take good care of yourself.',
            vi: 'Trời đã lạnh rồi, xin hãy giữ gìn sức khỏe.'
          },
          ja: '{寒|さむ}く なりましたから、どうぞ お{体|からだ}を {大|たい}{切|せつ}に して ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Class 1, Year 1', vi: 'Lớp 1 năm thứ nhất' },
      ja: '{一|いち}{年|ねん}{一|いっ}{組|くみ}'
    },
    {
      prompt: { en: 'to have a fever', vi: 'Bị sốt' },
      ja: '{熱|ねつ}を {出|だ}します'
    },
    {
      prompt: { en: 'Please give my regards.', vi: 'Cho tôi gửi lời hỏi thăm.' },
      ja: 'よろしく お{伝|つた}え ください。'
    },
    {
      prompt: { en: 'Excuse me for ending the call.', vi: 'Xin phép tôi cúp máy ạ.' },
      ja: '{失|しつ}{礼|れい} いたします。'
    }
  ]
};
