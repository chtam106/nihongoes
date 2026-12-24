import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson4SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',

      items: [
        {
          prompt: { en: "It is 9 o'clock now.", vi: 'Bây giờ là 9 giờ.' },
          ja: '{今|いま}{9時|くじ}です。'
        },
        {
          prompt: { en: 'It is 10:05 now.', vi: 'Bây giờ là 10 giờ 5 phút.' },
          ja: '{今|いま}{10|じゅう}{時|じ}{5|ご}{分|ふん}です。'
        },
        {
          prompt: { en: 'It is 7:30 now.', vi: 'Bây giờ là 7 giờ rưỡi.' },
          ja: '{今|いま}{7時|しちじ}{半|はん}です。'
        },
        {
          prompt: { en: 'What time is it now?', vi: 'Bây giờ mấy giờ?' },
          ja: '{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: { en: 'What time is it in Tokyo now?', vi: 'Bây giờ ở Tokyo là mấy giờ?' },
          ja: '{東|とう}{京|きょう}は{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: { en: 'It is 8 a.m. in London now.', vi: 'Bây giờ ở London là 8 giờ sáng.' },
          ja: 'ロンドンは{今|いま}{午|ご}{前|ぜん}{8|はち}{時|じ}です。'
        },
        {
          prompt: { en: 'It is 3 p.m. in Beijing now.', vi: 'Bây giờ ở Bắc Kinh là 3 giờ chiều.' },
          ja: 'ペキンは{今|いま}{午|ご}{後|ご}{3|さん}{時|じ}です。'
        }
      ]
    },
    {
      pattern: 'V ます',
      items: [
        {
          prompt: { en: 'I study every day.', vi: 'Tôi học hàng ngày.' },
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。'
        },
        {
          prompt: { en: 'I get up at 6 every morning.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
          ja: '{毎|まい}{朝|あさ}{6|ろく}{時|じ}に{起|お}きます。'
        },
        {
          prompt: { en: 'I go to bed at 11 every evening.', vi: 'Mỗi tối tôi ngủ lúc 11 giờ.' },
          ja: '{毎|まい}{晩|ばん}{11|じゅういち}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: {
            en: 'I did not work the day before yesterday.',
            vi: 'Hôm kia tôi không làm việc.'
          },
          ja: 'おととい{働|はたら}きませんでした。'
        },
        {
          prompt: { en: 'I rested yesterday.', vi: 'Hôm qua tôi đã nghỉ.' },
          ja: 'きのう{休|やす}みました。'
        }
      ]
    },
    {
      pattern: 'V ますか',
      items: [
        {
          prompt: { en: 'Did you study yesterday?', vi: 'Hôm qua bạn có học không?' },
          ja: 'きのう{勉|べん}{強|きょう}しましたか？'
        },
        {
          prompt: {
            en: 'Did you study last night? (last night: きのうの 晩) ...Yes, I did.',
            vi: 'Tối qua anh có học bài không? (tối qua: きのうの 晩) ...Có, tôi đã học.'
          },
          ja: 'きのうの{晩|ばん}{勉|べん}{強|きょう}しましたか？……はい、{勉|べん}{強|きょう}しました。'
        },
        {
          prompt: { en: 'Will you work tomorrow?', vi: 'Ngày mai bạn có làm việc không?' },
          ja: 'あした{働|はたら}きますか？'
        },
        {
          prompt: {
            en: 'Do you work on Saturdays too? ...No, I take the day off.',
            vi: 'Thứ Bảy anh cũng làm việc à? ...Không, tôi nghỉ.'
          },
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？……いいえ、{休|やす}みます。'
        },
        {
          prompt: {
            en: 'What time did you get up this morning?',
            vi: 'Sáng nay bạn dậy lúc mấy giờ?'
          },
          ja: 'けさ{何|なん}{時|じ}に{起|お}きましたか？'
        }
      ]
    },
    {
      pattern: 'N (time) に V',
      items: [
        {
          prompt: { en: 'I get up at 6:30.', vi: 'Tôi dậy lúc 6 giờ rưỡi.' },
          ja: '{6|ろく}{時|じ}{半|はん}に{起|お}きます。'
        },
        {
          prompt: { en: 'I work on Monday. (use に)', vi: 'Thứ hai tôi làm việc. (dùng に)' },
          ja: '{月|げつ}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: {
            en: 'The meeting finishes at 3 today.',
            vi: 'Hôm nay cuộc họp kết thúc lúc 3 giờ.'
          },
          ja: '{今日|きょう}{会|かい}{議|ぎ}は{3|さん}{時|じ}に{終|お}わります。'
        },
        {
          prompt: { en: 'I go to bed at 10 tonight.', vi: 'Tối nay tôi ngủ lúc 10 giờ.' },
          ja: '{今|こん}{晩|ばん}{10|じゅう}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: { en: 'The movie ends at 2.', vi: 'Phim kết thúc lúc 2 giờ.' },
          ja: '{映|えい}{画|が}は{2|に}{時|じ}に{終|お}わります。'
        },
        {
          prompt: { en: 'The exam finishes at 9.', vi: 'Kỳ thi kết thúc lúc 9 giờ.' },
          ja: '{試|し}{験|けん}は{9時|くじ}に{終|お}わります。'
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      items: [
        {
          prompt: { en: 'The bank is open from 9 to 3.', vi: 'Ngân hàng mở từ 9 giờ đến 3 giờ.' },
          ja: '{銀|ぎん}{行|こう}は{9時|くじ}から{3|さん}{時|じ}までです。'
        },
        {
          prompt: {
            en: 'The post office is open from 9 to 5.',
            vi: 'Bưu điện mở từ 9 giờ đến 5 giờ.'
          },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{9時|くじ}から{5|ご}{時|じ}までです。'
        },
        {
          prompt: {
            en: 'The department store is open from 10 to 8.',
            vi: 'Bách hóa mở từ 10 giờ đến 8 giờ.'
          },
          ja: 'デパートは{10|じゅう}{時|じ}から{8|はち}{時|じ}までです。'
        },
        {
          prompt: { en: 'The library is open from 9 to 7.', vi: 'Thư viện mở từ 9 giờ đến 7 giờ.' },
          ja: '{図|と}{書|しょ}{館|かん}は{9時|くじ}から{7時|しちじ}までです。'
        },
        {
          prompt: {
            en: 'Lunch break is from 12 to 1.',
            vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.'
          },
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}から{1|いち}{時|じ}までです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      items: [
        {
          prompt: {
            en: "The bank's days off are Saturday and Sunday.",
            vi: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.'
          },
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。'
        },
        {
          prompt: { en: 'I study on Monday and Thursday.', vi: 'Tôi học vào thứ hai và thứ năm.' },
          ja: '{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}に{勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            en: 'I work on Tuesday and Friday.',
            vi: 'Tôi làm việc vào thứ ba và thứ sáu.'
          },
          ja: '{火|か}{曜|よう}{日|び}と{金|きん}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: {
            en: 'Wednesday and Sunday are days off.',
            vi: 'Thứ tư và chủ nhật là ngày nghỉ.'
          },
          ja: '{水|すい}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}は{休|やす}みです。'
        },
        {
          prompt: {
            en: 'The meeting and the exam are the day after tomorrow.',
            vi: 'Cuộc họp và kỳ thi là ngày kia.'
          },
          ja: '{会|かい}{議|ぎ}と{試|し}{験|けん}はあさってです。'
        }
      ]
    },
    {
      pattern: '～ ね',
      items: [
        {
          prompt: { en: "Today is Monday, isn't it?", vi: 'Hôm nay là thứ hai nhỉ?' },
          ja: '{今日|きょう}は{月|げつ}{曜|よう}{日|び}ですね。'
        },
        {
          prompt: { en: "It is 3 o'clock now, isn't it?", vi: 'Bây giờ là 3 giờ nhỉ?' },
          ja: '{今|いま}{3|さん}{時|じ}ですね。'
        },
        {
          prompt: { en: "Tomorrow is a day off, isn't it?", vi: 'Ngày mai là ngày nghỉ nhỉ?' },
          ja: 'あしたは{休|やす}みですね。'
        },
        {
          prompt: { en: "The movie starts from 7, doesn't it?", vi: 'Phim bắt đầu từ 7 giờ nhỉ?' },
          ja: '{映|えい}{画|が}は{7時|しちじ}からですね。'
        },
        {
          prompt: {
            en: 'You work until ten every day? That is tough.',
            vi: 'Ngày nào anh cũng làm đến 10 giờ à? Vất vả nhỉ.'
          },
          ja: '{毎|まい}{日|にち}{10|じゅう}{時|じ}まで{働|はたら}きますか？{大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            en: "The art museum's day off is Monday, isn't it?",
            vi: 'Ngày nghỉ của bảo tàng mỹ thuật là thứ hai nhỉ.'
          },
          ja: '{美|び}{術|じゅつ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}ですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: "That's tough, isn't it? (sympathy)",
        vi: 'Vất vả quá nhỉ. (thông cảm)'
      },
      ja: '{大|たい}{変|へん}ですね。'
    }
  ]
};
