import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson11SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',

      items: [
        {
          prompt: {
            vi: 'Cho tôi một quả táo.',
            en: 'Please give me one apple.'
          },
          ja: 'りんごを{１|ひと}つください。'
        },
        {
          prompt: {
            vi: 'Trong lớp có 3 du học sinh. (dùng クラス)',
            en: 'There are three international students in the class. (use クラス)'
          },
          ja: 'クラスに{留|りゅう}{学|がく}{生|せい}が{３|さん}{人|にん}います。'
        }
      ]
    },
    {
      pattern: '{４人|よにん} / {１回|いっかい} / {３日|みっか}',
      items: [
        {
          prompt: {
            vi: 'Tôi đã đi Nhật 1 lần.',
            en: 'I went to Japan one time.'
          },
          ja: '{日|に}{本|ほん}へ{１回|いっかい}{行|い}きました。'
        },
        {
          prompt: {
            vi: 'Tôi đã nghỉ 3 ngày.',
            en: 'I took three days off.'
          },
          ja: '{３日|みっか}{休|やす}みました。'
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',

      items: [
        {
          prompt: {
            vi: 'Có mấy quả táo? (dùng は)',
            en: 'How many apples are there? (use は)'
          },
          ja: 'りんごはいくつありますか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị có mấy anh chị em? ...3 người. (dùng です)',
            en: 'How many brothers and sisters do you have? ...Three. (use です)'
          },
          ja: '{兄|きょう}{弟|だい}は{何|なん}{人|にん}ですか？……{３|さん}{人|にん}です。'
        }
      ]
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      items: [
        {
          prompt: {
            vi: 'Đến ga mất bao lâu? ...Đi bộ khoảng 10 phút. (câu trả lời dùng です)',
            en: 'How long does it take to get to the station? ...About 10 minutes on foot. (use です in the answer)'
          },
          ja: '{駅|えき}までどのくらいかかりますか？……{歩|ある}いて{１０分|じゅっぷん}ぐらいです。'
        },
        {
          prompt: {
            vi: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất khoảng 3 tiếng.',
            en: 'It takes about three hours from Tokyo to Osaka by Shinkansen.'
          },
          ja: '{東|とう}{京|きょう}から{大|おお}{阪|さか}まで{新|しん}{幹|かん}{線|せん}で{３|さん}{時|じ}{間|かん}ぐらいかかります。'
        }
      ]
    },
    {
      pattern: 'Period に Number {回|かい}',

      items: [
        {
          prompt: {
            vi: 'Mỗi tuần tôi đi thư viện 1 lần. (viết １回 ngay sau １週間に)',
            en: 'I go to the library once a week. (write １回 right after １週間に)'
          },
          ja: '{１週|いっしゅう}{間|かん}に{１回|いっかい}{図|と}{書|しょ}{館|かん}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Mỗi tháng tôi xem phim 2 lần. (viết ２回 ngay sau １か月に)',
            en: 'I watch movies twice a month. (write ２回 right after １か月に)'
          },
          ja: '{１|いっ}か{月|げつ}に{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。'
        }
      ]
    },
    {
      pattern: 'N / Quantity だけ',
      items: [
        {
          prompt: {
            vi: 'Ngày nghỉ chỉ có chủ nhật. (dùng です)',
            en: 'My only day off is Sunday. (use です, start with 休みは)'
          },
          ja: '{休|やす}みは{日|にち}{曜|よう}{日|び}だけです。'
        },
        {
          prompt: {
            vi: 'Anh Alex chỉ có một anh trai.',
            en: 'Alex has only one older brother.'
          },
          ja: 'アレックスさんはお{兄|にい}さんが{１人|ひとり}だけいます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cho tôi gửi bằng đường biển. (dùng お願いします)',
        en: 'By sea mail, please. (use お願いします)'
      },
      ja: '{船|ふな}{便|びん}でお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Vâng ạ. (nhân viên nói với khách, rất trang trọng)',
        en: 'Certainly. (said by staff to a customer, very formal)'
      },
      ja: 'かしこまりました。'
    },
    {
      prompt: {
        vi: 'Trời đẹp nhỉ. (dùng お天気)',
        en: "Nice weather, isn't it? (use お天気)"
      },
      ja: 'いいお{天|てん}{気|き}ですね。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đi ra ngoài đấy à? (chào hỏi khi gặp người quen đang ra khỏi nhà)',
        en: 'Are you going out? (a greeting to someone you know who is on their way out)'
      },
      ja: 'お{出|で}かけですか？'
    },
    {
      prompt: {
        vi: 'Tôi ra ga một lát. (đáp khi được hỏi đi đâu đấy)',
        en: "I'm just going to the station. (reply when asked where you are going)"
      },
      ja: 'ちょっと{駅|えき}まで。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đi nhé. (người ở lại nói với người đi)',
        en: 'See you later. / Have a good day. (said by the person staying to the person leaving)'
      },
      ja: '{行|い}ってらっしゃい。'
    },
    {
      prompt: {
        vi: 'Tôi đi đây. (người đi nói với người ở lại)',
        en: "I'm off. (said by the person leaving to the person staying)"
      },
      ja: '{行|い}ってきます。'
    }
  ]
};
