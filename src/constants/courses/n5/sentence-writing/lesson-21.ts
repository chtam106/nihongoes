import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson21SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ と{思|おも}います',

      items: [
        {
          prompt: {
            vi: 'Tôi nghĩ Nhật sẽ thắng.',
            en: 'I think Japan will win.'
          },
          ja: '{日|に}{本|ほん}が{勝|か}つと{思|おも}います。'
        },
        {
          prompt: {
            vi: 'Tôi thấy giao thông ở thị trấn này bất tiện.',
            en: 'I think transportation in this town is inconvenient.'
          },
          ja: 'この{町|まち}の{交|こう}{通|つう}は{不|ふ}{便|べん}だと{思|おも}います。'
        }
      ]
    },
    {
      pattern: '「～」／Plain form ＋ と{言|い}います',

      items: [
        {
          prompt: {
            vi: 'Anh Tanaka nói sẽ nghỉ việc ở công ty.',
            en: "Mr. Tanaka said he's going to quit the company."
          },
          ja: '{田|た}{中|なか}さんは{会|かい}{社|しゃ}を{辞|や}めると{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Alex nói: "Anh cẩn thận nhé."',
            en: 'Alex said, "Please be careful."'
          },
          ja: 'アレックスさんは「{気|き}をつけてください」と{言|い}いました。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      items: [
        {
          prompt: {
            vi: 'Bạn thích truyện tranh đúng không?',
            en: 'You like manga, right?'
          },
          ja: 'マンガが{好|す}きでしょう？'
        },
        {
          prompt: {
            vi: 'Ngày mai có lẽ tuyết sẽ rơi.',
            en: 'It will probably snow tomorrow.'
          },
          ja: 'あしたはたぶん{雪|ゆき}が{降|ふ}るでしょう。'
        }
      ]
    },
    {
      pattern: 'N1 で N2 が あります',
      items: [
        {
          prompt: {
            vi: 'Chủ nhật này có lễ hội ở công viên.',
            en: "There's a festival in the park this Sunday."
          },
          ja: '{日|にち}{曜|よう}{日|び}、{公|こう}{園|えん}でお{祭|まつ}りがあります。'
        },
        {
          prompt: {
            vi: 'Ngày mai ở trường có bài thi.',
            en: "There's an exam at school tomorrow."
          },
          ja: 'あした{学|がっ}{校|こう}で{試|し}{験|けん}があります。'
        }
      ]
    },
    {
      pattern: 'N で (situation)',
      items: [
        {
          prompt: {
            vi: 'Tôi đã nêu ý kiến trong cuộc họp.',
            en: 'I gave my opinion at the meeting.'
          },
          ja: '{会|かい}{議|ぎ}で{意|い}{見|けん}を{言|い}いました。'
        },
        {
          prompt: {
            vi: 'Không được dùng từ điển trong bài thi.',
            en: 'You must not use a dictionary in the exam.'
          },
          ja: '{試|し}{験|けん}で{辞|じ}{書|しょ}を{使|つか}ってはいけません。'
        }
      ]
    },
    {
      pattern: 'N でも V',
      items: [
        {
          prompt: {
            vi: 'Mình uống cà phê hay gì đó nhé?',
            en: 'Would you like to drink some coffee or something? (inviting)'
          },
          ja: 'コーヒーでも{飲|の}みませんか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn xem phim hay gì đó.',
            en: 'I want to see a movie or something.'
          },
          ja: '{映|えい}{画|が}でも{見|み}たいです。'
        }
      ]
    },
    {
      pattern: 'V-ないと',
      items: [
        {
          prompt: {
            vi: 'Tôi phải đi ngủ sớm...',
            en: 'I have to go to bed early... (use ～ないと)'
          },
          ja: '{早|はや}く{寝|ね}ないと……。'
        },
        {
          prompt: {
            vi: 'Tôi phải đi rồi...',
            en: 'I have to go now... (use ～ないと)'
          },
          ja: 'もう{行|い}かないと……。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Không còn cách nào khác.',
        en: "There's no other way. / It can't be helped."
      },
      ja: '{仕|し}{方|かた}がありません。'
    },
    {
      prompt: {
        vi: 'Lâu rồi không gặp nhỉ. (hơi trang trọng)',
        en: 'Long time no see. (a little formal)'
      },
      ja: 'しばらくですね。'
    },
    {
      prompt: {
        vi: 'Lâu lắm mới gặp nhỉ. (hay dùng nhất)',
        en: "It's been a long time. (the most common)"
      },
      ja: '{久|ひさ}しぶりですね。'
    },
    {
      prompt: {
        vi: 'Mình uống trà hay gì đó nhé?',
        en: 'Would you like to drink some tea or something? (inviting)'
      },
      ja: 'お{茶|ちゃ}でも{飲|の}みませんか？'
    },
    {
      prompt: {
        vi: 'Tôi phải xem mới được.',
        en: 'I have to watch it. (use ～ないと)'
      },
      ja: '{見|み}ないと。'
    },
    {
      prompt: {
        vi: 'Tôi phải về rồi...',
        en: 'I have to go home now... (use ～ないと)'
      },
      ja: 'もう{帰|かえ}らないと……。'
    },
    {
      prompt: {
        vi: 'tất nhiên',
        en: 'of course'
      },
      ja: 'もちろん'
    }
  ]
};
