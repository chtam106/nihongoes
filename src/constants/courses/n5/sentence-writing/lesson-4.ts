import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson4SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',

      items: [
        {
          prompt: 'Bây giờ là 9 giờ.',
          ja: '{今|いま}{9時|くじ}です。'
        },
        {
          prompt: 'Bây giờ là 10 giờ 5 phút.',
          ja: '{今|いま}{10|じゅう}{時|じ}{5|ご}{分|ふん}です。'
        },
        {
          prompt: 'Bây giờ là 7 giờ rưỡi.',
          ja: '{今|いま}{7時|しちじ}{半|はん}です。'
        },
        {
          prompt: 'Bây giờ là mấy giờ?',
          ja: '{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: 'Tokyo bây giờ là mấy giờ?',
          ja: '{東|とう}{京|きょう}は{今|いま}{何|なん}{時|じ}ですか？'
        },
        {
          prompt: 'Nhật Bản bây giờ là 8 giờ sáng.',
          ja: '{日|に}{本|ほん}は{今|いま}{午|ご}{前|ぜん}{8|はち}{時|じ}です。'
        },
        {
          prompt: 'Việt Nam bây giờ là 3 giờ chiều.',
          ja: 'ベトナムは{今|いま}{午|ご}{後|ご}{3|さん}{時|じ}です。'
        }
      ]
    },
    {
      pattern: 'V ます',
      items: [
        {
          prompt: 'Tôi học hàng ngày.',
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。'
        },
        {
          prompt: 'Mỗi sáng tôi dậy lúc 6 giờ.',
          ja: '{毎|まい}{朝|あさ}{6|ろく}{時|じ}に{起|お}きます。'
        },
        {
          prompt: 'Mỗi tối tôi đi ngủ lúc 11 giờ.',
          ja: '{毎|まい}{晩|ばん}{11|じゅういち}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: 'Hôm kia tôi không làm việc.',
          ja: 'おととい{働|はたら}きませんでした。'
        },
        {
          prompt: 'Hôm qua tôi nghỉ.',
          ja: 'きのう{休|やす}みました。'
        }
      ]
    },
    {
      pattern: 'V ますか',
      items: [
        {
          prompt: 'Hôm qua bạn có học không?',
          ja: 'きのう{勉|べん}{強|きょう}しましたか？'
        },
        {
          prompt: 'Tối qua anh có học bài không? (tối qua: きのうの晩) ...Có, tôi có học.',
          ja: 'きのうの{晩|ばん}、{勉|べん}{強|きょう}しましたか？……はい、{勉|べん}{強|きょう}しました。'
        },
        {
          prompt: 'Ngày mai bạn có làm việc không?',
          ja: 'あした{働|はたら}きますか？'
        },
        {
          prompt: 'Thứ bảy anh cũng làm việc à? ...Không, tôi không làm việc.',
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？……いいえ、{働|はたら}きません。'
        },
        {
          prompt: 'Sáng nay bạn dậy lúc mấy giờ?',
          ja: 'けさ{何|なん}{時|じ}に{起|お}きましたか？'
        }
      ]
    },
    {
      pattern: 'N (time) に V',
      items: [
        {
          prompt: 'Ngày mai tôi sẽ dậy lúc 6 giờ rưỡi.',
          ja: 'あした{6|ろく}{時|じ}{半|はん}に{起|お}きます。'
        },
        {
          prompt: 'Thứ hai tôi làm việc. (dùng に)',
          ja: '{月|げつ}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: 'Cuộc họp hôm nay sẽ kết thúc lúc 3 giờ.',
          ja: '{今日|きょう}の{会|かい}{議|ぎ}は{3|さん}{時|じ}に{終|お}わります。'
        },
        {
          prompt: 'Tối nay tôi đi ngủ lúc 10 giờ.',
          ja: '{今|こん}{晩|ばん}{10|じゅう}{時|じ}に{寝|ね}ます。'
        },
        {
          prompt: 'Phim sẽ kết thúc lúc 2 giờ.',
          ja: '{映|えい}{画|が}は{2|に}{時|じ}に{終|お}わります。'
        },
        {
          prompt: 'Kỳ thi sẽ kết thúc lúc 9 giờ.',
          ja: '{試|し}{験|けん}は{9時|くじ}に{終|お}わります。'
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      items: [
        {
          prompt: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.',
          ja: '{銀|ぎん}{行|こう}は{9時|くじ}から{3|さん}{時|じ}までです。'
        },
        {
          prompt: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.',
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{9時|くじ}から{5|ご}{時|じ}までです。'
        },
        {
          prompt: 'Cửa hàng bách hóa mở cửa từ 10 giờ đến 8 giờ.',
          ja: 'デパートは{10|じゅう}{時|じ}から{8|はち}{時|じ}までです。'
        },
        {
          prompt: 'Thư viện mở cửa từ 9 giờ đến 7 giờ.',
          ja: '{図|と}{書|しょ}{館|かん}は{9時|くじ}から{7時|しちじ}までです。'
        },
        {
          prompt: 'Giờ nghỉ trưa là từ 12 giờ đến 1 giờ.',
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}から{1|いち}{時|じ}までです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      items: [
        {
          prompt: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.',
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。'
        },
        {
          prompt: 'Tôi học vào thứ hai và thứ năm. (dùng に)',
          ja: '{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}に{勉|べん}{強|きょう}します。'
        },
        {
          prompt: 'Tôi làm việc vào thứ ba và thứ sáu. (dùng に)',
          ja: '{火|か}{曜|よう}{日|び}と{金|きん}{曜|よう}{日|び}に{働|はたら}きます。'
        },
        {
          prompt: 'Thứ tư và chủ nhật là ngày nghỉ.',
          ja: '{水|すい}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}は{休|やす}みです。'
        },
        {
          prompt: 'Cuộc họp và kỳ thi diễn ra vào ngày kia.',
          ja: '{会|かい}{議|ぎ}と{試|し}{験|けん}はあさってです。'
        }
      ]
    },
    {
      pattern: '～ ね',
      items: [
        {
          prompt: 'Hôm nay là thứ hai nhỉ.',
          ja: '{今日|きょう}は{月|げつ}{曜|よう}{日|び}ですね。'
        },
        {
          prompt: 'Bây giờ là 3 giờ nhỉ.',
          ja: '{今|いま}{3|さん}{時|じ}ですね。'
        },
        {
          prompt: 'Ngày mai được nghỉ nhỉ. (dùng 休みです)',
          ja: 'あしたは{休|やす}みですね。'
        },
        {
          prompt: 'Phim bắt đầu từ 7 giờ nhỉ.',
          ja: '{映|えい}{画|が}は{7時|しちじ}からですね。'
        },
        {
          prompt: 'Ngày nào tôi cũng làm việc đến 10 giờ. ...Vất vả quá nhỉ.',
          ja: '{毎|まい}{日|にち}{10|じゅう}{時|じ}まで{働|はたら}きます。……{大|たい}{変|へん}ですね。'
        },
        {
          prompt: 'Ngày nghỉ của bảo tàng mỹ thuật là thứ hai nhỉ.',
          ja: '{美|び}{術|じゅつ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}ですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Vất vả quá nhỉ. (đồng cảm với người nghe)',
      ja: '{大|たい}{変|へん}ですね。'
    }
  ]
};
