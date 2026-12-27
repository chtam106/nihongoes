import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson4SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',

      items: [
        {
          prompt: {
            vi: 'Bây giờ là 9 giờ.',
            en: "It is 9 o'clock now."
          },
          ja: '{今|いま}{９時|くじ}です。'
        },
        {
          prompt: {
            vi: 'Bây giờ là 10 giờ 5 phút.',
            en: 'It is 10:05 now.'
          },
          ja: '{今|いま}{１０|じゅう}{時|じ}{５|ご}{分|ふん}です。'
        },
        {
          prompt: {
            vi: 'Bây giờ là 7 giờ rưỡi.',
            en: 'It is half past seven now.'
          },
          ja: '{今|いま}{７時|しちじ}{半|はん}です。'
        },
        {
          prompt: {
            vi: 'Bây giờ là mấy giờ?',
            en: 'What time is it now?'
          },
          ja: '{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: {
            vi: 'Tokyo bây giờ là mấy giờ?',
            en: 'What time is it in Tokyo now?'
          },
          ja: '{東|とう}{京|きょう}は{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: {
            vi: 'Nhật Bản bây giờ là 8 giờ sáng.',
            en: 'It is 8 a.m. in Japan now.'
          },
          ja: '{日|に}{本|ほん}は{今|いま}{午|ご}{前|ぜん}{８|はち}{時|じ}です。'
        },
        {
          prompt: {
            vi: 'Việt Nam bây giờ là 3 giờ chiều.',
            en: 'It is 3 p.m. in Vietnam now.'
          },
          ja: 'ベトナムは{今|いま}{午|ご}{後|ご}{３|さん}{時|じ}です。'
        }
      ]
    },
    {
      pattern: 'V ます',
      items: [
        {
          prompt: {
            vi: 'Tôi học hàng ngày.',
            en: 'I study every day.'
          },
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            vi: 'Mỗi sáng tôi dậy lúc 6 giờ.',
            en: 'I get up at 6 every morning.'
          },
          ja: '{毎|まい}{朝|あさ}{６|ろく}{時|じ}に{起|お}きます。'
        },
        {
          prompt: {
            vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ.',
            en: 'I go to bed at 11 every night.'
          },
          ja: '{毎|まい}{晩|ばん}{１１|じゅういち}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: {
            vi: 'Hôm kia tôi không làm việc.',
            en: 'I did not work the day before yesterday.'
          },
          ja: 'おととい{働|はたら}きませんでした。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi nghỉ.',
            en: 'I took the day off yesterday. (use 休みます)'
          },
          ja: 'きのう{休|やす}みました。'
        }
      ]
    },
    {
      pattern: 'V ますか',
      items: [
        {
          prompt: {
            vi: 'Hôm qua bạn có học không?',
            en: 'Did you study yesterday?'
          },
          ja: 'きのう{勉|べん}{強|きょう}しましたか？'
        },
        {
          prompt: {
            vi: 'Tối qua anh có học bài không? (tối qua: きのうの晩) ...Có, tôi có học.',
            en: 'Did you study last night? (last night: きのうの晩) ...Yes, I studied.'
          },
          ja: 'きのうの{晩|ばん}、{勉|べん}{強|きょう}しましたか？……はい、{勉|べん}{強|きょう}しました。'
        },
        {
          prompt: {
            vi: 'Ngày mai bạn có làm việc không?',
            en: 'Will you work tomorrow?'
          },
          ja: 'あした{働|はたら}きますか？'
        },
        {
          prompt: {
            vi: 'Thứ bảy anh cũng làm việc à? ...Không, tôi không làm việc.',
            en: 'Do you work on Saturdays too? ...No, I do not work.'
          },
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？……いいえ、{働|はたら}きません。'
        },
        {
          prompt: {
            vi: 'Sáng nay bạn dậy lúc mấy giờ?',
            en: 'What time did you get up this morning?'
          },
          ja: 'けさ{何|なん}{時|じ}に{起|お}きましたか？'
        }
      ]
    },
    {
      pattern: 'N (time) に V',
      items: [
        {
          prompt: {
            vi: 'Ngày mai tôi sẽ dậy lúc 6 giờ rưỡi.',
            en: 'I will get up at half past six tomorrow.'
          },
          ja: 'あした{６|ろく}{時|じ}{半|はん}に{起|お}きます。'
        },
        {
          prompt: {
            vi: 'Thứ hai tôi làm việc. (dùng に)',
            en: 'I work on Monday. (use に)'
          },
          ja: '{月|げつ}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: {
            vi: 'Cuộc họp hôm nay sẽ kết thúc lúc 3 giờ.',
            en: "Today's meeting will end at 3."
          },
          ja: '{今日|きょう}の{会|かい}{議|ぎ}は{３|さん}{時|じ}に{終|お}わります。'
        },
        {
          prompt: {
            vi: 'Tối nay tôi đi ngủ lúc 10 giờ.',
            en: 'I will go to bed at 10 tonight.'
          },
          ja: '{今|こん}{晩|ばん}{１０|じゅう}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: {
            vi: 'Phim sẽ kết thúc lúc 2 giờ.',
            en: 'The movie will end at 2.'
          },
          ja: '{映|えい}{画|が}は{２|に}{時|じ}に{終|お}わります。'
        },
        {
          prompt: {
            vi: 'Kỳ thi sẽ kết thúc lúc 9 giờ.',
            en: 'The exam will end at 9.'
          },
          ja: '{試|し}{験|けん}は{９時|くじ}に{終|お}わります。'
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      items: [
        {
          prompt: {
            vi: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.',
            en: 'The bank is open from 9 to 3.'
          },
          ja: '{銀|ぎん}{行|こう}は{９時|くじ}から{３|さん}{時|じ}までです。'
        },
        {
          prompt: {
            vi: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.',
            en: 'The post office is open from 9 to 5.'
          },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{９時|くじ}から{５|ご}{時|じ}までです。'
        },
        {
          prompt: {
            vi: 'Cửa hàng bách hóa mở cửa từ 10 giờ đến 8 giờ.',
            en: 'The department store is open from 10 to 8.'
          },
          ja: 'デパートは{１０|じゅう}{時|じ}から{８|はち}{時|じ}までです。'
        },
        {
          prompt: {
            vi: 'Thư viện mở cửa từ 9 giờ đến 7 giờ.',
            en: 'The library is open from 9 to 7.'
          },
          ja: '{図|と}{書|しょ}{館|かん}は{９時|くじ}から{７時|しちじ}までです。'
        },
        {
          prompt: {
            vi: 'Giờ nghỉ trưa là từ 12 giờ đến 1 giờ.',
            en: 'The lunch break is from 12 to 1.'
          },
          ja: '{昼|ひる}{休|やす}みは{１２|じゅうに}{時|じ}から{１|いち}{時|じ}までです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      items: [
        {
          prompt: {
            vi: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.',
            en: "The bank's days off are Saturday and Sunday."
          },
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。'
        },
        {
          prompt: {
            vi: 'Tôi học vào thứ hai và thứ năm. (dùng に)',
            en: 'I study on Monday and Thursday. (use に)'
          },
          ja: '{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}に{勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            vi: 'Tôi làm việc vào thứ ba và thứ sáu. (dùng に)',
            en: 'I work on Tuesday and Friday. (use に)'
          },
          ja: '{火|か}{曜|よう}{日|び}と{金|きん}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: {
            vi: 'Thứ tư và chủ nhật là ngày nghỉ.',
            en: 'Wednesday and Sunday are days off.'
          },
          ja: '{水|すい}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}は{休|やす}みです。'
        },
        {
          prompt: {
            vi: 'Cuộc họp và kỳ thi diễn ra vào ngày kia.',
            en: 'The meeting and the exam are the day after tomorrow.'
          },
          ja: '{会|かい}{議|ぎ}と{試|し}{験|けん}はあさってです。'
        }
      ]
    },
    {
      pattern: '～ ね',
      items: [
        {
          prompt: {
            vi: 'Hôm nay là thứ hai nhỉ.',
            en: "Today is Monday, isn't it?"
          },
          ja: '{今日|きょう}は{月|げつ}{曜|よう}{日|び}ですね。'
        },
        {
          prompt: {
            vi: 'Bây giờ là 3 giờ nhỉ.',
            en: "It is 3 o'clock now, isn't it?"
          },
          ja: '{今|いま}{３|さん}{時|じ}ですね。'
        },
        {
          prompt: {
            vi: 'Ngày mai được nghỉ nhỉ. (dùng 休みです)',
            en: "Tomorrow is a day off, isn't it? (use 休みです)"
          },
          ja: 'あしたは{休|やす}みですね。'
        },
        {
          prompt: {
            vi: 'Phim bắt đầu từ 7 giờ nhỉ.',
            en: "The movie starts at 7, doesn't it? (use からです)"
          },
          ja: '{映|えい}{画|が}は{７時|しちじ}からですね。'
        },
        {
          prompt: {
            vi: 'Ngày nào tôi cũng làm việc đến 10 giờ. ...Vất vả quá nhỉ.',
            en: 'I work until 10 every day. ...That must be tough.'
          },
          ja: '{毎|まい}{日|にち}{１０|じゅう}{時|じ}まで{働|はたら}きます。……{大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            vi: 'Ngày nghỉ của bảo tàng mỹ thuật là thứ hai nhỉ.',
            en: "The art museum's day off is Monday, isn't it?"
          },
          ja: '{美|び}{術|じゅつ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}ですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Vất vả quá nhỉ. (đồng cảm với người nghe)',
        en: 'That must be tough. (showing sympathy to the listener)'
      },
      ja: '{大|たい}{変|へん}ですね。'
    }
  ]
};
