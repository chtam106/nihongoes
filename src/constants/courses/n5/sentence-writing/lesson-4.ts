import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson4SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',

      items: [
        {
          prompt: {
            vi: 'Bây giờ là 10 giờ 5 phút.',
            en: 'It is 10:05 now.'
          },
          ja: '{今|いま}{１０|じゅう}{時|じ}{５|ご}{分|ふん}です。'
        },
        {
          prompt: {
            vi: 'Tokyo bây giờ là mấy giờ?',
            en: 'What time is it in Tokyo now?'
          },
          ja: '{東|とう}{京|きょう}は{今|いま}{何|なん}{時|じ}ですか？'
        }
      ]
    },
    {
      pattern: 'V ます',
      items: [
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
        }
      ]
    },
    {
      pattern: 'V ますか',
      items: [
        {
          prompt: {
            vi: 'Tối qua anh/chị có học bài không? (tối qua: きのうの晩) ...Có, tôi có học.',
            en: 'Did you study last night? (last night: きのうの晩) ...Yes, I studied.'
          },
          ja: 'きのうの{晩|ばん}、{勉|べん}{強|きょう}しましたか？……はい、{勉|べん}{強|きょう}しました。'
        },
        {
          prompt: {
            vi: 'Thứ bảy anh/chị cũng làm việc à? ...Không, tôi không làm việc.',
            en: 'Do you work on Saturdays too? ...No, I do not work.'
          },
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？……いいえ、{働|はたら}きません。'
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
            vi: 'Cuộc họp hôm nay sẽ kết thúc lúc 3 giờ.',
            en: "Today's meeting will end at 3."
          },
          ja: '{今日|きょう}の{会|かい}{議|ぎ}は{３|さん}{時|じ}に{終|お}わります。'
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
        }
      ]
    },
    {
      pattern: '〜 ね',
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
            vi: 'Ngày nào tôi cũng làm việc đến 10 giờ. ...Vất vả quá nhỉ.',
            en: 'I work until 10 every day. ...That must be tough.'
          },
          ja: '{毎|まい}{日|にち}{１０|じゅう}{時|じ}まで{働|はたら}きます。……{大|たい}{変|へん}ですね。'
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
